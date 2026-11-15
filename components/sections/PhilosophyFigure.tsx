"use client";

import { motion, useReducedMotion } from "motion/react";
import { duration, ease } from "@/lib/motion";

/* ----------------------------------------------------------------------------
 * Three rings, one centre.
 *
 * A triangle, a square and a hexagon share a centre and turn at their own
 * speed in their own direction: separate figures, permanently interlocked.
 * That is the idea the section is about, drawn rather than described.
 *
 * Hovering a tenet below brings its own ring forward and quiets the others.
 * -------------------------------------------------------------------------- */

const C = 200; // centre of the viewBox

export type RingSpec = {
  sides: number;
  radius: number;
  spin: number; // seconds for a full turn; negative turns the other way
  color: string;
};

/* Index order matches the tenets listed under the figure. */
export const rings: RingSpec[] = [
  { sides: 3, radius: 68, spin: 44, color: "#1c7cf0" },   // sovereign
  { sides: 4, radius: 108, spin: -68, color: "#0fbf93" }, // symbiotic
  { sides: 6, radius: 150, spin: 96, color: "#7b4fe8" },  // intelligence
];

function vertices(sides: number, radius: number) {
  return Array.from({ length: sides }, (_, i) => {
    const a = -Math.PI / 2 + (i / sides) * Math.PI * 2;
    return [C + Math.cos(a) * radius, C + Math.sin(a) * radius] as const;
  });
}

export function PhilosophyFigure({ active }: { active: number | null }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 400"
      className="mx-auto w-full max-w-[min(78vw,430px)]"
      role="img"
      aria-label="A triangle, a square and a hexagon turning around one shared centre"
    >
      <defs>
        <radialGradient id="phil-core">
          <stop offset="0%" stopColor="#9fc4ff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#9fc4ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={C} cy={C} r={96} fill="url(#phil-core)" />

      {rings.map((ring, i) => {
        const pts = vertices(ring.sides, ring.radius);
        const lit = active === null || active === i;

        return (
          <motion.g
            key={ring.sides}
            style={{ transformOrigin: `${C}px ${C}px` }}
            animate={reduce ? undefined : { rotate: ring.spin > 0 ? 360 : -360 }}
            transition={{
              duration: Math.abs(ring.spin),
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <motion.g
              animate={{ opacity: lit ? 1 : 0.22 }}
              transition={{ duration: duration.base, ease: ease.out }}
            >
              <motion.polygon
                points={pts.map((p) => p.join(",")).join(" ")}
                fill="none"
                stroke={ring.color}
                strokeWidth={active === i ? 1.9 : 1.2}
                strokeOpacity={0.62}
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 1.5,
                  delay: 0.12 * i,
                  ease: ease.out,
                }}
              />
              {pts.map(([x, y], v) => (
                <motion.circle
                  key={v}
                  cx={x}
                  cy={y}
                  r={active === i ? 4.2 : 3}
                  fill={ring.color}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: duration.base,
                    delay: 0.5 + 0.12 * i + v * 0.05,
                    ease: ease.out,
                  }}
                  style={{ transformOrigin: `${x}px ${y}px` }}
                />
              ))}
            </motion.g>
          </motion.g>
        );
      })}

      {/* the shared centre */}
      <motion.circle
        cx={C}
        cy={C}
        r={5}
        fill="#eef2fb"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: duration.slow, delay: 0.9, ease: ease.out }}
        style={{ transformOrigin: `${C}px ${C}px` }}
      />
      <motion.circle
        cx={C}
        cy={C}
        r={14}
        fill="none"
        stroke="#eef2fb"
        strokeOpacity={0.22}
        initial={{ scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: duration.cinematic, delay: 1, ease: ease.out }}
        style={{ transformOrigin: `${C}px ${C}px` }}
      />
    </svg>
  );
}
