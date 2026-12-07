"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";

/* ---------------------------------------------------------------------------
 * The hero object: a fine dotted globe with a disc of light cutting through it.
 *
 * Two populations in one draw call:
 *   - a lat/long grid shell, ~11k points, which reads as rings of light
 *   - an equatorial disc, ~7k points, turning faster at the centre than at the
 *     rim the way a real disc does
 *
 * At rest it simply turns. A ripple of brightness crosses it every few seconds,
 * and on click one starts from where you clicked. Light only, so the form
 * never breaks.
 * ------------------------------------------------------------------------- */

const CYCLE = 7.0; // seconds between automatic ripples
const R = 1.0; // sphere radius, everything else is relative to it

function makeRandom(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const vertex = /* glsl */ `
  uniform highp float uTime;
  uniform highp vec4  uPulses[3];   // xyz origin, w start time (w < -900 = idle)
  uniform vec3  uPointer;
  uniform float uPointScale;
  uniform float uSizeMul;
  uniform float uPixelRatio;  // gl_PointSize is in device pixels

  attribute float aSize;
  attribute float aKind;   // 0 = shell, 1 = disc, 2 = ambient dust
  attribute float aRadius; // disc only: distance from the axis
  attribute float aSeed;

  varying float vGlow;
  varying float vKind;
  varying float vShade;
  varying float vDepth;
  varying float vRad;
  varying float vSeed;

  /* A ring of brightness expanding from a point. */
  float ripple(vec3 p, vec3 origin, float age) {
    float alive = step(0.0, age);
    float d = distance(p, origin) - age * 1.15;
    float band = exp(-d * d * 46.0);
    return alive * band * exp(-age * 1.05);
  }

  void main() {
    vec3 pos = position;

    /* The disc shears: inner rings come round faster than outer ones. */
    if (aKind > 0.5 && aKind < 1.5) {
      float w = uTime * (0.055 / max(aRadius, 0.22));
      float s = sin(w), c = cos(w);
      pos = vec3(pos.x * c - pos.z * s, pos.y, pos.x * s + pos.z * c);
    }

    float glow = ripple(pos, vec3(0.0), mod(uTime, ${CYCLE.toFixed(1)}) - 0.4);
    for (int i = 0; i < 3; i++) {
      float t0 = uPulses[i].w;
      glow = max(glow, step(-900.0, t0) * ripple(pos, uPulses[i].xyz, uTime - t0));
    }

    /* The pointer leans the field very slightly, for depth rather than play. */
    vec3 away = pos - uPointer;
    pos += normalize(away + 0.0001) * exp(-dot(away, away) * 1.1) * 0.035;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);

    vGlow = glow;
    vKind = aKind;
    vRad = aRadius;
    vSeed = aSeed;
    /* Shade runs across the body so it reads as lit from one side. */
    vShade = clamp(pos.x * 0.24 + pos.y * 0.20 + 0.64, 0.0, 1.0);
    vDepth = clamp((-mv.z - 2.3) / 2.2, 0.0, 1.0);

    float twinkle = 0.86 + 0.14 * sin(uTime * 0.7 + aSeed * 42.0);
    gl_PointSize = aSize * twinkle * uSizeMul * (1.0 + glow * 0.4) * uPixelRatio * (uPointScale / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragment = /* glsl */ `
  uniform vec3  uShellDim;
  uniform vec3  uShellLit;
  uniform vec3  uDiscInner;
  uniform vec3  uDiscOuter;
  uniform vec3  uDustWarm;   // orange
  uniform vec3  uDustDeep;   // red
  uniform float uGlow;        // 0 = sharp pass, 1 = soft bloom pass
  uniform float uOpacity;

  varying float vGlow;
  varying float vKind;
  varying float vShade;
  varying float vDepth;
  varying float vRad;
  varying float vSeed;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = dot(c, c);
    if (d > 0.25) discard;

    float sharp = smoothstep(0.25, 0.0, d);
    float a = mix(sharp * sharp, sharp * sharp * sharp, uGlow);

    float isDust = step(1.5, vKind);
    float isDisc = vKind * (1.0 - isDust);

    vec3 shell = mix(uShellDim, uShellLit, vShade);
    /* The disc runs warm at the centre and cools toward the rim. */
    vec3 disc = mix(uDiscInner, uDiscOuter, smoothstep(0.3, 1.12, vRad));
    /* Each mote sits somewhere between orange and red. */
    vec3 dust = mix(uDustWarm, uDustDeep, smoothstep(0.25, 0.85, vSeed));
    vec3 col = mix(mix(shell, disc, isDisc), dust, isDust);
    col = mix(col, vec3(1.0), vGlow * 0.2);

    float lit = (0.55 + vShade * 0.5) * (1.0 + isDisc * 0.45) * (1.0 - vDepth * 0.34);
    lit = mix(lit, 0.44 + vShade * 0.22, isDust);

    float body = mix(lit, vGlow * 0.18 + 0.05, uGlow);

    gl_FragColor = vec4(col, a * body * uOpacity * (1.0 + vGlow * 0.3));
  }
`;

type Pulse = { x: number; y: number; z: number; t: number };

function Field({
  still,
  shellRows,
  shellCols,
  discCount,
  dustCount,
  pointScale,
  baseZ,
}: {
  still: boolean;
  shellRows: number;
  shellCols: number;
  discCount: number;
  dustCount: number;
  pointScale: number;
  baseZ: number;
}) {
  const sharp = useRef<THREE.ShaderMaterial>(null);
  const bloom = useRef<THREE.ShaderMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const pulses = useRef<Pulse[]>([]);
  const now = useRef(0);
  /* Pointer position across the hero, -1..1. Read every frame, never stored in
     React state, so moving the mouse costs no re-render. */
  const lean = useRef({ x: 0, y: 0 });
  const spin = useRef({ yaw: 0, pitch: 0.3 });
  const { size, camera } = useThree();

  const geometry = useMemo(() => {
    const rand = makeRandom(20261116);
    const shellCount = shellRows * shellCols;
    const total = shellCount + discCount + dustCount;

    const pos = new Float32Array(total * 3);
    const psize = new Float32Array(total);
    const kind = new Float32Array(total);
    const radius = new Float32Array(total);
    const seed = new Float32Array(total);

    /* Shell: an even lat/long grid, so latitude rings stay readable. */
    let i = 0;
    for (let row = 0; row < shellRows; row++) {
      const phi = ((row + 0.5) / shellRows) * Math.PI;
      const sinPhi = Math.sin(phi);
      for (let col = 0; col < shellCols; col++) {
        const theta = ((col + (row % 2) * 0.5) / shellCols) * Math.PI * 2;
        pos[i * 3] = R * sinPhi * Math.cos(theta);
        pos[i * 3 + 1] = R * Math.cos(phi);
        pos[i * 3 + 2] = R * sinPhi * Math.sin(theta);
        psize[i] = 0.55 + rand() * 0.75;
        kind[i] = 0;
        radius[i] = 0;
        seed[i] = rand();
        i++;
      }
    }

    /* Disc: denser toward the middle, barely any thickness. */
    for (let k = 0; k < discCount; k++) {
      const rr = 0.26 + Math.pow(rand(), 0.66) * 0.96;
      const a = rand() * Math.PI * 2;
      const thickness = (rand() + rand() + rand() - 1.5) * 0.032;
      pos[i * 3] = rr * Math.cos(a);
      pos[i * 3 + 1] = thickness * (1.3 - rr * 0.6);
      pos[i * 3 + 2] = rr * Math.sin(a);
      psize[i] = 0.55 + rand() * 1.25;
      kind[i] = 1;
      radius[i] = rr;
      seed[i] = rand();
      i++;
    }

    /* Ambient dust, out in the empty space around the globe. Kept clear of
       the body itself so it reads as depth rather than noise. */
    for (let k = 0; k < dustCount; k++) {
      let x = 0, y = 0, z = 0;
      for (let tries = 0; tries < 8; tries++) {
        x = (rand() * 2 - 1) * 3.3;
        y = (rand() * 2 - 1) * 2.1;
        z = (rand() * 2 - 1) * 1.6;
        if (x * x + y * y + z * z > 1.7 * 1.7) break;
      }
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      psize[i] = 0.5 + rand() * 0.95;
      kind[i] = 2;
      radius[i] = 0;
      seed[i] = rand();
      i++;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(psize, 1));
    g.setAttribute("aKind", new THREE.BufferAttribute(kind, 1));
    g.setAttribute("aRadius", new THREE.BufferAttribute(radius, 1));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
  }, [shellRows, shellCols, discCount, dustCount]);

  const uniforms = useMemo(() => {
    const base = {
      uTime: { value: 0 },
      uPulses: {
        value: [
          new THREE.Vector4(0, 0, 0, -1000),
          new THREE.Vector4(0, 0, 0, -1000),
          new THREE.Vector4(0, 0, 0, -1000),
        ],
      },
      uPointer: { value: new THREE.Vector3(0, 0, 20) },
      uPointScale: { value: pointScale },
      uPixelRatio: { value: 1 },
      uShellDim: { value: new THREE.Color("#3f79cc") },
      uShellLit: { value: new THREE.Color("#e8f1ff") },
      uDiscInner: { value: new THREE.Color("#ffb152") },
      uDiscOuter: { value: new THREE.Color("#7b4fe8") },
      uDustWarm: { value: new THREE.Color("#f7941e") },
      uDustDeep: { value: new THREE.Color("#df3b16") },
    };
    return {
      sharp: { ...base, uSizeMul: { value: 1 }, uGlow: { value: 0 }, uOpacity: { value: 1 } },
      bloom: { ...base, uSizeMul: { value: 3.2 }, uGlow: { value: 1 }, uOpacity: { value: 1 } },
    };
  }, [pointScale]);

  /* The globe answers the pointer: moving across the hero turns it, and the
     canvas sits under the copy, so the listener goes on the hero element. */
  useEffect(() => {
    if (still) return;
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero) return;
    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      lean.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      lean.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => {
      lean.current.x = 0;
      lean.current.y = 0;
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [still]);

  /* Clicking anywhere in the hero starts a ripple from that point. */
  useEffect(() => {
    if (still) return;
    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest?.("[data-hero]")) return;
      const cam = camera as THREE.PerspectiveCamera;
      const half = Math.tan((cam.fov * Math.PI) / 360) * cam.position.z;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pulses.current.push({
        x: nx * half * (size.width / size.height),
        y: ny * half,
        z: 0,
        t: now.current,
      });
      if (pulses.current.length > 3) pulses.current.shift();
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [still, camera, size.width, size.height]);

  useFrame(({ clock, camera: cam, gl }, delta) => {
    const maps = [sharp.current?.uniforms, bloom.current?.uniforms];
    if (!maps[0] || !maps[1]) return;

    const dpr = gl.getPixelRatio();
    for (const m of maps) m!.uPixelRatio.value = dpr;

    const t = still ? 3.4 : clock.getElapsedTime();
    now.current = t;
    for (const m of maps) m!.uTime.value = t;

    for (let i = 0; i < 3; i++) {
      const p = pulses.current[i];
      for (const m of maps) {
        m!.uPulses.value[i].set(p?.x ?? 0, p?.y ?? 0, p?.z ?? 0, p ? p.t : -1000);
      }
    }

    if (!still) {
      const c = cam as THREE.PerspectiveCamera;
      /* Frame-rate independent damping, so everything trails rather than
         snapping. */
      const k0 = 1 - Math.exp(-delta * 3.2);
      const half = Math.tan((c.fov * Math.PI) / 360) * c.position.z;
      const px = lean.current.x * half * (size.width / size.height);
      const py = -lean.current.y * half;
      for (const m of maps) m!.uPointer.value.set(px, py, 0);

      /* The pointer only leans it; scrolling is what turns it and pulls it
         toward you. */
      const scroll = Math.min(
        1.6,
        window.scrollY / Math.max(1, window.innerHeight)
      );
      const targetYaw = lean.current.x * 0.1 + scroll * 2.1;
      const targetPitch = 0.3 - lean.current.y * 0.07;

      /* Dolly rather than scale, so perspective opens up as it comes forward
         and the points stay crisp. */
      const dolly = Math.min(1, scroll);
      c.position.z += (baseZ - baseZ * 0.5 * dolly - c.position.z) * k0;

      spin.current.yaw += (targetYaw - spin.current.yaw) * k0;
      spin.current.pitch += (targetPitch - spin.current.pitch) * k0;

      if (group.current) {
        group.current.rotation.y = spin.current.yaw;
        group.current.rotation.x = spin.current.pitch;
        /* z stays put: the pose you land on is the pose it keeps. */
      }
    }
  });

  return (
    <group ref={group} rotation={[0.3, 0, -0.24]}>
      <points geometry={geometry} frustumCulled={false} renderOrder={0}>
        <shaderMaterial
          ref={bloom}
          uniforms={uniforms.bloom}
          vertexShader={vertex}
          fragmentShader={fragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points geometry={geometry} frustumCulled={false} renderOrder={1}>
        <shaderMaterial
          ref={sharp}
          uniforms={uniforms.sharp}
          vertexShader={vertex}
          fragmentShader={fragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function HeroScene() {
  const reduce = useReducedMotion();
  const still = !!reduce;
  const host = useRef<HTMLDivElement>(null);

  /* The field is ~22k points a frame. Once the hero has scrolled away there is
     nothing to look at, so stop drawing it, otherwise it competes with the
     rest of the page for every frame and scrolling feels heavy. */
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = host.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin: "100px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const compact =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches;
  const baseZ = compact ? 4.3 : 3.6;

  return (
    <div ref={host} className="h-full w-full">
    <Canvas
      /* The whole performance cost of the site is this canvas. At DPR 2 on a
         1440 viewport it renders 3015x1884, 5.7M pixels, and `antialias`
         put MSAA on top of that: mobile LCP measured 3.2s against a 1.5s
         budget, and the same page with the canvas suppressed measured 0.7s.
         Nothing here has a hard edge to alias -- it is a point cloud with
         soft, round sprites -- so MSAA was paying for an artefact the
         material does not have. The shader reads `gl.getPixelRatio()` into
         `uPixelRatio` and scales the points by it, so a lower ratio comes
         out the same size, just cheaper. */
      dpr={[1, compact ? 1.5 : 1.75]}
      camera={{ position: [0, 0, baseZ], fov: 40 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={still || !onScreen ? "never" : "always"}
      aria-hidden
    >
      <Field
        baseZ={baseZ}
        still={still}
        shellRows={compact ? 48 : 66}
        shellCols={compact ? 98 : 136}
        discCount={compact ? 4200 : 8000}
        dustCount={compact ? 700 : 1250}
        pointScale={compact ? 4.2 : 5.6}
      />
    </Canvas>
    </div>
  );
}
