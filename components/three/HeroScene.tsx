"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";

/* The mark has four figures orbiting a code glyph. The scene keeps that
   structure: a breathing field of light at the centre, four coloured
   bodies in orbit, and the two arcs that bracket them. */

const NODES = [
  { color: "#1c7cf0", radius: 2.5, tilt: 0.05, speed: 0.2, phase: 0.2 },
  { color: "#0fbf93", radius: 2.9, tilt: 0.66, speed: -0.15, phase: 2.0 },
  { color: "#f7941e", radius: 2.65, tilt: -0.55, speed: 0.13, phase: 3.5 },
  { color: "#7b4fe8", radius: 3.15, tilt: 1.02, speed: -0.1, phase: 5.2 },
];

/* Deterministic pseudo-random so the field is identical on every render. */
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
  uniform float uTime;
  attribute float aSize;
  varying float vMix;
  void main() {
    vec3 n = normalize(position);
    float w =
      sin(position.x * 1.9 + uTime * 0.55) *
      cos(position.y * 1.7 - uTime * 0.42) *
      sin(position.z * 2.1 + uTime * 0.31);
    vec3 p = position + n * w * 0.26;
    vMix = w * 0.5 + 0.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (30.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragment = /* glsl */ `
  precision mediump float;
  uniform vec3 uCool;
  uniform vec3 uWarm;
  varying float vMix;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.02, d);
    vec3 col = mix(uCool, uWarm, clamp(vMix, 0.0, 1.0));
    gl_FragColor = vec4(col, a * 0.5);
  }
`;

function Field({ still }: { still: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => {
    const count = 2800;
    const pos = new Float32Array(count * 3);
    const size = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));
    const rand = makeRandom(20260115);
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const radius = 1.52;
      pos[i * 3] = Math.cos(theta) * r * radius;
      pos[i * 3 + 1] = y * radius;
      pos[i * 3 + 2] = Math.sin(theta) * r * radius;
      size[i] = 0.6 + rand() * 1.9;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    return g;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCool: { value: new THREE.Color("#1452b8") },
      uWarm: { value: new THREE.Color("#dce9ff") },
    }),
    []
  );

  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (still) return;
    if (mat.current) mat.current.uniforms.uTime.value = clock.getElapsedTime();
    if (group.current) group.current.rotation.y = clock.getElapsedTime() * 0.055;
  });

  return (
    <group ref={group}>
      <points geometry={geometry}>
        <shaderMaterial
          ref={mat}
          uniforms={uniforms}
          vertexShader={vertex}
          fragmentShader={fragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      {/* inner light */}
      <mesh scale={0.34}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#5f9dff" transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <mesh scale={0.12}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#e8f1ff" toneMapped={false} />
      </mesh>
    </group>
  );
}

function arcPoints(radius: number, from: number, to: number) {
  const pts: [number, number, number][] = [];
  const steps = 96;
  for (let i = 0; i <= steps; i++) {
    const a = from + ((to - from) * i) / steps;
    pts.push([Math.cos(a) * radius, Math.sin(a) * radius, 0]);
  }
  return pts;
}

/** The two brackets from the mark, held around the field. */
function Brackets({ still }: { still: boolean }) {
  const g = useRef<THREE.Group>(null);
  const top = useMemo(() => arcPoints(2.05, 0.28, Math.PI - 0.28), []);
  const bottom = useMemo(() => arcPoints(2.05, Math.PI + 0.42, Math.PI * 2 - 0.42), []);
  useFrame(({ clock }) => {
    if (still || !g.current) return;
    g.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.14) * 0.09;
  });
  return (
    <group ref={g}>
      <Line points={top} color="#2f7ae8" lineWidth={2} transparent opacity={0.55} />
      <Line points={bottom} color="#2f7ae8" lineWidth={2} transparent opacity={0.55} />
    </group>
  );
}

function Orbit({
  color,
  radius,
  tilt,
  speed,
  phase,
  still,
}: (typeof NODES)[number] & { still: boolean }) {
  const node = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const pts = useMemo(() => arcPoints(radius, 0, Math.PI * 2), [radius]);

  useFrame(({ clock }) => {
    const t = still ? phase : clock.getElapsedTime() * speed + phase;
    const x = Math.cos(t) * radius;
    const y = Math.sin(t) * radius;
    node.current?.position.set(x, y, 0);
    halo.current?.position.set(x, y, 0);
  });

  return (
    <group rotation={[tilt * 0.9, tilt * 0.5, tilt * 0.3]}>
      <Line points={pts} color={color} lineWidth={1} transparent opacity={0.14} />
      <mesh ref={node}>
        <sphereGeometry args={[0.075, 20, 20]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[0.22, 20, 20]} />
        <meshBasicMaterial color={color} transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

function Dust({ still }: { still: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const geom = useMemo(() => {
    const n = 360;
    const arr = new Float32Array(n * 3);
    const rand = makeRandom(7731);
    for (let i = 0; i < n; i++) {
      const r = 3.6 + rand() * 4;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.6;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (still || !ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.015;
  });

  return (
    <points ref={ref} geometry={geom}>
      <pointsMaterial size={0.026} color="#8fb0e6" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Rig({ still }: { still: boolean }) {
  useFrame((state, delta) => {
    if (still) return;
    const k = Math.min(1, delta * 1.5);
    state.camera.position.x += (state.pointer.x * 0.5 - state.camera.position.x) * k;
    state.camera.position.y += (state.pointer.y * 0.28 - state.camera.position.y) * k;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  const reduce = useReducedMotion();
  const still = !!reduce;

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"}
      aria-hidden
    >
      <Field still={still} />
      <Brackets still={still} />
      <Dust still={still} />
      {NODES.map((n) => (
        <Orbit key={n.color} {...n} still={still} />
      ))}
      <Rig still={still} />
    </Canvas>
  );
}
