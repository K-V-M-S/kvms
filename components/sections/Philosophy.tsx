"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { draw, duration, ease, inViewOnce, spring } from "@/lib/motion";

const tenets = [
  {
    word: "Sovereign",
    tone: "#1c7cf0",
    body: "You keep control. Of your data, your infrastructure and your ability to leave. Independence is a property of the architecture, not a promise in a contract.",
  },
  {
    word: "Symbiotic",
    tone: "#0fbf93",
    body: "People and systems make each other better. Our software carries the repetitive load and hands back judgement, context and time to the person.",
  },
  {
    word: "Intelligence",
    tone: "#7b4fe8",
    body: "Understanding, applied. Intelligence is only worth building when it changes an outcome for someone — a faster answer, a safer decision, a door that opens.",
  },
];

/* Three clusters, one shared web — the shape of the idea. */
const nodes = [
  { x: 120, y: 90, r: 5, c: "#1c7cf0" },
  { x: 60, y: 160, r: 3, c: "#1c7cf0" },
  { x: 175, y: 178, r: 3.4, c: "#1c7cf0" },
  { x: 400, y: 60, r: 3.2, c: "#0fbf93" },
  { x: 460, y: 140, r: 5, c: "#0fbf93" },
  { x: 350, y: 168, r: 3, c: "#0fbf93" },
  { x: 700, y: 110, r: 5, c: "#7b4fe8" },
  { x: 640, y: 185, r: 3.2, c: "#7b4fe8" },
  { x: 760, y: 52, r: 3, c: "#7b4fe8" },
  { x: 290, y: 120, r: 2.4, c: "#8894b4" },
  { x: 560, y: 108, r: 2.4, c: "#8894b4" },
];

const links: [number, number][] = [
  [0, 1], [0, 2], [1, 2], [0, 9], [9, 4], [3, 4], [4, 5], [3, 5],
  [4, 10], [10, 6], [6, 7], [6, 8], [7, 8], [2, 5], [5, 7], [9, 3], [10, 8],
];

export function Philosophy() {
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, amount: 0.2 });
  const show = inView;

  return (
    <section className="relative isolate grain overflow-hidden border-t border-line py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 30%, rgba(28,124,240,.14), transparent 70%)," +
            "radial-gradient(50% 50% at 85% 80%, rgba(123,79,232,.14), transparent 70%)",
        }}
      />

      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel tone="violet" center>
            Our philosophy
          </SectionLabel>
          <Heading
            lines={["Intelligence that empowers.", "Technology that connects."]}
            className="display-md mt-6 text-[clamp(30px,4.6vw,56px)] text-paper"
          />
          <p className="measure mx-auto mt-7 text-[17px] leading-[1.7] text-muted">
            We call it <span className="text-paper">Sovereign Symbiotic
            Intelligence</span>: systems that stay under your control, work
            alongside the people who use them, and are intelligent in service
            of something real.
          </p>
        </div>

        {/* The web */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <motion.svg
            ref={svgRef}
            initial="hidden"
            animate={show ? "show" : "hidden"}
            viewBox="0 0 820 240" className="w-full" role="img" aria-label="Three connected clusters representing sovereign, symbiotic and intelligent systems">
            {links.map(([a, b], i) => (
              <motion.line
                key={i}
                x1={nodes[a].x}
                y1={nodes[a].y}
                x2={nodes[b].x}
                y2={nodes[b].y}
                stroke="#2b3a63"
                strokeWidth={1}
                variants={draw}
                custom={i}
              />
            ))}
            {nodes.map((n, i) => (
              <motion.circle
                key={i}
                cx={n.x}
                cy={n.y}
                r={n.r}
                fill={n.c}
                variants={{
                  hidden: { scale: 0, opacity: 0 },
                  show: {
                    scale: 1,
                    opacity: 1,
                    transition: { ...spring.snappy, delay: 0.45 + i * 0.05 },
                  },
                }}
                style={{ transformOrigin: `${n.x}px ${n.y}px` }}
              />
            ))}
          </motion.svg>
        </div>

        <motion.div
          className="mt-6 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
        >
          {tenets.map((t) => (
            <motion.div
              key={t.word}
              className="bg-ink-2 p-8 lg:p-10"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
              }}
            >
              <p
                className="font-display text-[26px] font-light tracking-[-0.02em]"
                style={{ color: t.tone }}
              >
                {t.word}
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-muted">
                {t.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
