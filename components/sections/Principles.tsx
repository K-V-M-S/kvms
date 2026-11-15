"use client";

import { motion } from "motion/react";
import {
  Lightbulb,
  ShieldCheck,
  HeartHandshake,
  Layers,
  Sprout,
  RefreshCw,
} from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { duration, ease, inViewOnce, spring } from "@/lib/motion";

const principles = [
  {
    icon: Lightbulb,
    title: "Innovation with purpose",
    body: "New for its own sake is noise. We build when there is a problem worth the effort and a person on the other side of it.",
    tone: "#1c7cf0",
  },
  {
    icon: ShieldCheck,
    title: "Security by design",
    body: "Threat modelling, least privilege and encryption are part of the first design review, not the last one.",
    tone: "#0fbf93",
  },
  {
    icon: HeartHandshake,
    title: "Human-centric engineering",
    body: "We design around the person doing the work — their constraints, their vocabulary, their day.",
    tone: "#f7941e",
  },
  {
    icon: Layers,
    title: "Scalable architecture",
    body: "The same system should serve ten people and ten thousand without being rewritten in between.",
    tone: "#7b4fe8",
  },
  {
    icon: Sprout,
    title: "Meaningful impact",
    body: "We measure our work by what changes for the people using it, not by what ships.",
    tone: "#5aa3ff",
  },
  {
    icon: RefreshCw,
    title: "Continuous evolution",
    body: "Software is never finished. We keep what we build maintained, documented and honest about its limits.",
    tone: "#0fbf93",
  },
];

/* The grid fills diagonally rather than row by row, so it reads as one move
 * rather than six. Hovering a cell lifts it and warms its own accent. */

export function Principles() {
  return (
    <section className="border-t border-line py-28 lg:py-36">
      <div className="shell">
        <div>
          <SectionLabel>How we work</SectionLabel>
          <Heading
            lines={["Six commitments we", "hold ourselves to."]}
            className="display-md mt-6 text-[clamp(32px,4.6vw,56px)] text-paper"
          />
        </div>

        <motion.div
          className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
        >
          {principles.map((p, i) => {
            const Icon = p.icon;
            const diagonal = (i % 3) + Math.floor(i / 3);
            return (
              <motion.div
                key={p.title}
                className="group relative bg-ink p-8 lg:p-10"
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: duration.slow,
                      ease: ease.out,
                      delay: diagonal * 0.05,
                    },
                  },
                }}
                whileHover="hover"
                initial="rest"
                animate="rest"
              >
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(70% 60% at 20% 0%, ${p.tone}1f, transparent 70%)`,
                  }}
                  variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                  transition={{ duration: duration.base, ease: ease.out }}
                />
                <motion.div
                  variants={{
                    rest: { y: 0, rotate: 0 },
                    hover: { y: -3, rotate: -6 },
                  }}
                  transition={spring.snappy}
                  className="relative"
                >
                  <Icon size={22} strokeWidth={1.3} style={{ color: p.tone }} />
                </motion.div>
                <h3 className="relative mt-7 font-display text-[21px] font-light tracking-[-0.02em] text-paper">
                  {p.title}
                </h3>
                <p className="relative mt-3 text-[15.5px] leading-[1.7] text-muted">
                  {p.body}
                </p>
                <motion.span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-px w-full origin-left"
                  style={{ background: p.tone }}
                  variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                  transition={{ duration: duration.base, ease: ease.out }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
