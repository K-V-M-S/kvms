"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";

/* ---------------------------------------------------------------------------
 * "Order, propagating."
 *
 * A drifting nebula of light. Every few seconds a front expands outward; where
 * it passes, the drift snaps into the geometry of the KVMSLabs mark — a
 * crystalline core inside four crossing orbits — the orbit wireframe ignites,
 * and then the whole thing dissolves back into drift. The four coloured bodies
 * ride those same orbits, so when the structure resolves they are already on
 * it. Clicking anywhere in the hero fires another front from that point.
 *
 * On load the field arrives scattered and already ordered, gathers inward into
 * the mark, holds, and releases into drift.
 *
 * Everything moves in the vertex shader. Per frame the CPU computes four orbit
 * positions and writes a handful of uniforms; nothing else.
 * ------------------------------------------------------------------------- */

const ORBITS = [
  { color: "#1c7cf0", radius: 2.52, tilt: [0.06, 0.0, 0.1], speed: 0.2, phase: 0.2 },
  { color: "#0fbf93", radius: 2.92, tilt: [0.62, 0.4, -0.3], speed: -0.15, phase: 2.0 },
  { color: "#f7941e", radius: 2.66, tilt: [-0.55, 0.9, 0.25], speed: 0.13, phase: 3.5 },
  { color: "#7b4fe8", radius: 3.18, tilt: [1.02, -0.5, 0.4], speed: -0.1, phase: 5.2 },
] as const;

/* Timings, in seconds. */
const INTRO_GATHER = 2.1; // scattered -> assembled
const INTRO_HOLD = 2.4; // structure stays whole
const INTRO_END = 3.6; // released into drift
const CYCLE = 5.6; // between automatic fronts

const orbitMatrix = (tilt: readonly number[]) =>
  new THREE.Matrix4().makeRotationFromEuler(
    new THREE.Euler(tilt[0], tilt[1], tilt[2])
  );

/** Position on orbit `i` at angle `a`, in world space. */
function orbitPoint(i: number, a: number, out = new THREE.Vector3()) {
  const o = ORBITS[i];
  out.set(Math.cos(a) * o.radius, 0, Math.sin(a) * o.radius);
  return out.applyMatrix4(orbitMatrix(o.tilt));
}

/** How far out the field sits during the opening gather. */
function gatherAt(t: number) {
  const k = Math.min(1, Math.max(0, t / INTRO_GATHER));
  const eased = k * k * (3 - 2 * k);
  return 1.75 + (1 - 1.75) * eased;
}

function makeRandom(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/* Shared between the particle field and the orbit wireframe, so both read the
   same fronts and ignite together. */
const COMMON = /* glsl */ `
  uniform highp float uTime;
  uniform highp vec4 uPulses[3];   // xyz origin, w start time (w < -900 = unused)

  /* A front races out; order snaps on behind it, holds, then dissolves. */
  float wave(vec3 p, vec3 origin, float age) {
    float alive = step(0.0, age);
    float d = distance(p, origin) - age * 4.2;
    float arrive = 1.0 - smoothstep(-0.06, 0.55, d);
    float hold = 1.0 - smoothstep(1.35, 3.7, age);
    return alive * arrive * hold;
  }

  float orderAt(vec3 p) {
    float gate = step(${INTRO_END.toFixed(1)}, uTime);
    float o = gate * wave(p, vec3(0.0), mod(uTime - ${INTRO_END.toFixed(1)}, ${CYCLE.toFixed(1)}) - 0.7);
    for (int i = 0; i < 3; i++) {
      float t0 = uPulses[i].w;
      o = max(o, step(-900.0, t0) * wave(p, uPulses[i].xyz, uTime - t0));
    }
    float intro = 1.0 - smoothstep(${INTRO_HOLD.toFixed(1)}, ${INTRO_END.toFixed(1)}, uTime);
    return clamp(max(o, intro), 0.0, 1.0);
  }

  float gatherNow() {
    return mix(1.75, 1.0, smoothstep(0.0, ${INTRO_GATHER.toFixed(1)}, uTime));
  }
`;

const fieldVertex = /* glsl */ `
  ${COMMON}

  uniform vec3  uAcc[4];      // live orbit body positions
  uniform vec3  uAccCol[4];
  uniform vec3  uPointer;
  uniform float uPointScale;
  uniform float uSizeMul;

  attribute vec3  aTarget;    // the ordered position
  attribute vec3  aSeed;
  attribute float aSize;

  varying float vOrder;
  varying float vDepth;
  varying float vFade;        // opening fade, computed once per vertex
  varying vec4  vTint;        // rgb + how much of it to use

  /* Cheap, near divergence-free drift. */
  vec3 drift(vec3 p, float t) {
    return vec3(
      sin(p.y * 0.90 + t * 0.31) + cos(p.z * 0.70 - t * 0.19),
      sin(p.z * 0.80 - t * 0.24) + cos(p.x * 0.60 + t * 0.28),
      sin(p.x * 0.70 + t * 0.17) + cos(p.y * 0.85 - t * 0.26)
    );
  }

  void main() {
    float order = orderAt(position);

    vec3 organic = position + drift(position * 0.45, uTime) * (0.3 + aSeed.x * 0.34);
    vec3 pos = mix(organic, aTarget, smoothstep(0.0, 1.0, order)) * gatherNow();

    /* The pointer pushes a soft dent through the field. */
    vec3 away = pos - uPointer;
    float pd = dot(away, away);
    pos += normalize(away + 0.0001) * exp(-pd * 0.22) * 0.5;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);

    vec3 tint = vec3(0.0);
    float weight = 0.0;
    for (int i = 0; i < 4; i++) {
      vec3 d = pos - uAcc[i];
      float w = 1.0 / (1.0 + dot(d, d) * 1.7);
      tint += uAccCol[i] * w;
      weight += w;
    }
    vTint = vec4(tint / max(weight, 0.0001), clamp(weight * 1.15, 0.0, 0.88));

    vOrder = order;
    vFade = smoothstep(0.0, 0.8, uTime);
    vDepth = clamp((-mv.z - 4.0) / 9.0, 0.0, 1.0);

    /* Chaos is soft and diffuse; order is fine and precise. */
    gl_PointSize = aSize * (1.0 - order * 0.45) * uSizeMul * (uPointScale / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const fieldFragment = /* glsl */ `
  uniform vec3  uDeep;
  uniform vec3  uBright;
  uniform float uGlow;        // 0 = sharp pass, 1 = soft bloom pass

  varying float vOrder;
  varying float vDepth;
  varying float vFade;
  varying vec4  vTint;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = dot(c, c);
    if (d > 0.25) discard;

    float sharp = smoothstep(0.25, 0.0, d);
    float soft = smoothstep(0.25, 0.0, d);
    float a = mix(sharp * sharp, soft * soft * soft, uGlow);

    vec3 base = mix(uDeep, uBright, clamp(0.3 + vOrder * 0.8 - vDepth * 0.25, 0.0, 1.0));
    vec3 col = mix(base, vTint.rgb, vTint.a);

    /* The bloom pass only shows where the field has crystallised. */
    float body = mix(0.5 + vOrder * 0.5, vOrder * vOrder * 0.055, uGlow);
    gl_FragColor = vec4(col, a * body * (1.0 - vDepth * 0.34) * vFade);
  }
`;

/* The four orbits, drawn as line segments that ignite with the front. */
const wireVertex = /* glsl */ `
  ${COMMON}

  attribute vec3 aColor;
  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    float order = orderAt(position);
    /* Wires ignite as the structure lands, not while it is still scattered. */
    float settle = smoothstep(0.7, 1.9, uTime);
    float fade = smoothstep(0.0, 0.8, uTime);
    vAlpha = order * order * 0.52 * settle * fade;
    vColor = aColor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position * gatherNow(), 1.0);
  }
`;

const wireFragment = /* glsl */ `
  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(vColor, vAlpha);
  }
`;

type Pulse = { x: number; y: number; z: number; t: number };

function Field({
  still,
  count,
  pointScale,
}: {
  still: boolean;
  count: number;
  pointScale: number;
}) {
  const sharp = useRef<THREE.ShaderMaterial>(null);
  const bloom = useRef<THREE.ShaderMaterial>(null);
  const wire = useRef<THREE.ShaderMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const bodies = useRef<(THREE.Group | null)[]>([null, null, null, null]);
  const pulses = useRef<Pulse[]>([]);
  const now = useRef(0);
  const { size, camera } = useThree();

  const geometry = useMemo(() => {
    const rand = makeRandom(20261115);
    const home = new Float32Array(count * 3);
    const target = new Float32Array(count * 3);
    const seed = new Float32Array(count * 3);
    const psize = new Float32Array(count);

    const golden = Math.PI * (3 - Math.sqrt(5));
    const shellCount = Math.floor(count * 0.42);
    const perRing = Math.ceil((count - shellCount) / 4);
    const v = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      /* Drifting home: a thick shell of noise. */
      const r = 1.15 + Math.pow(rand(), 0.62) * 3.5;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      home[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      home[i * 3 + 1] = r * Math.cos(phi) * 0.78;
      home[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      /* Ordered target: a crystalline core inside the four orbits. */
      if (i < shellCount) {
        const y = 1 - (i / Math.max(1, shellCount - 1)) * 2;
        const ring = Math.sqrt(Math.max(0, 1 - y * y));
        const a = golden * i;
        const rr = 1.58 + (rand() - 0.5) * 0.035;
        target[i * 3] = Math.cos(a) * ring * rr;
        target[i * 3 + 1] = y * rr;
        target[i * 3 + 2] = Math.sin(a) * ring * rr;
      } else {
        const n = i - shellCount;
        const o = n % 4;
        /* Evenly spaced along the orbit, so the crystallised ring is clean. */
        orbitPoint(o, (Math.floor(n / 4) / perRing) * Math.PI * 2, v);
        const spread = 0.028;
        target[i * 3] = v.x + (rand() - 0.5) * spread;
        target[i * 3 + 1] = v.y + (rand() - 0.5) * spread;
        target[i * 3 + 2] = v.z + (rand() - 0.5) * spread;
      }

      seed[i * 3] = rand();
      seed[i * 3 + 1] = rand();
      seed[i * 3 + 2] = rand();
      psize[i] = 0.6 + rand() * 1.85;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(home, 3));
    g.setAttribute("aTarget", new THREE.BufferAttribute(target, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(psize, 1));
    return g;
  }, [count]);

  /* Orbit wireframe: four closed polylines in their own accent colour. */
  const wireGeometry = useMemo(() => {
    const SEGMENTS = 150;
    const pos: number[] = [];
    const col: number[] = [];
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();

    ORBITS.forEach((o, idx) => {
      const c = new THREE.Color(o.color);
      for (let k = 0; k < SEGMENTS; k++) {
        orbitPoint(idx, (k / SEGMENTS) * Math.PI * 2, a);
        orbitPoint(idx, ((k + 1) / SEGMENTS) * Math.PI * 2, b);
        pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
        col.push(c.r, c.g, c.b, c.r, c.g, c.b);
      }
    });

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aColor", new THREE.Float32BufferAttribute(col, 3));
    return g;
  }, []);

  const uniforms = useMemo(() => {
    const pulseSlots = [
      new THREE.Vector4(0, 0, 0, -1000),
      new THREE.Vector4(0, 0, 0, -1000),
      new THREE.Vector4(0, 0, 0, -1000),
    ];
    const base = {
      uTime: { value: 0 },
      uPulses: { value: pulseSlots },
      uAcc: { value: ORBITS.map(() => new THREE.Vector3(99, 99, 99)) },
      uAccCol: { value: ORBITS.map((o) => new THREE.Color(o.color)) },
      uPointer: { value: new THREE.Vector3(0, 0, 40) },
      uPointScale: { value: pointScale },
      uDeep: { value: new THREE.Color("#1b4fb0") },
      uBright: { value: new THREE.Color("#e4eeff") },
    };
    return {
      sharp: { ...base, uSizeMul: { value: 1 }, uGlow: { value: 0 } },
      bloom: { ...base, uSizeMul: { value: 2.8 }, uGlow: { value: 1 } },
      wire: { uTime: base.uTime, uPulses: base.uPulses },
    };
  }, [pointScale]);

  /* A click anywhere in the hero sends another front through the field. */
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

  useFrame(({ clock, pointer, camera: cam }) => {
    /* Write through the materials: R3F owns the uniform maps once mounted. */
    const maps = [sharp.current?.uniforms, bloom.current?.uniforms, wire.current?.uniforms];
    if (!maps[0] || !maps[1] || !maps[2]) return;

    const t = still ? INTRO_HOLD : clock.getElapsedTime();
    now.current = t;
    for (const m of maps) m!.uTime.value = t;

    const gather = still ? 1 : gatherAt(t);

    /* Four bodies riding the orbits the particles snap onto. */
    for (let i = 0; i < 4; i++) {
      const o = ORBITS[i];
      const a = still ? o.phase : t * o.speed + o.phase;
      const p = orbitPoint(i, a).multiplyScalar(gather);
      maps[0]!.uAcc.value[i].copy(p);
      maps[1]!.uAcc.value[i].copy(p);
      bodies.current[i]?.position.copy(p);
    }

    for (let i = 0; i < 3; i++) {
      const p = pulses.current[i];
      for (const m of maps) {
        m!.uPulses?.value[i].set(p?.x ?? 0, p?.y ?? 0, p?.z ?? 0, p ? p.t : -1000);
      }
    }

    if (!still) {
      const c = cam as THREE.PerspectiveCamera;
      const half = Math.tan((c.fov * Math.PI) / 360) * c.position.z;
      const px = pointer.x * half * (size.width / size.height);
      const py = pointer.y * half;
      maps[0]!.uPointer.value.set(px, py, 0);
      maps[1]!.uPointer.value.set(px, py, 0);
      if (group.current) group.current.rotation.y = t * 0.038;
    }
  });

  return (
    <group ref={group}>
      {/* soft bloom underneath, sharp field on top */}
      <points geometry={geometry} frustumCulled={false} renderOrder={0}>
        <shaderMaterial
          ref={bloom}
          uniforms={uniforms.bloom}
          vertexShader={fieldVertex}
          fragmentShader={fieldFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments geometry={wireGeometry} frustumCulled={false} renderOrder={1}>
        <shaderMaterial
          ref={wire}
          uniforms={uniforms.wire}
          vertexShader={wireVertex}
          fragmentShader={wireFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      <points geometry={geometry} frustumCulled={false} renderOrder={2}>
        <shaderMaterial
          ref={sharp}
          uniforms={uniforms.sharp}
          vertexShader={fieldVertex}
          fragmentShader={fieldFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {ORBITS.map((o, i) => (
        <group
          key={o.color}
          ref={(el) => {
            bodies.current[i] = el;
          }}
        >
          <mesh>
            <sphereGeometry args={[0.062, 18, 18]} />
            <meshBasicMaterial color={o.color} toneMapped={false} />
          </mesh>
          <mesh scale={3.1}>
            <sphereGeometry args={[0.062, 18, 18]} />
            <meshBasicMaterial
              color={o.color}
              transparent
              opacity={0.13}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function HeroScene() {
  const reduce = useReducedMotion();
  const still = !!reduce;
  const compact =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches;

  return (
    <Canvas
      dpr={[1, compact ? 1.6 : 1.75]}
      camera={{ position: [0, 0, compact ? 8.6 : 10.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"}
      aria-hidden
    >
      <Field
        still={still}
        count={compact ? 9000 : 17000}
        pointScale={compact ? 46 : 36}
      />
    </Canvas>
  );
}
