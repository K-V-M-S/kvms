"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

const commitments = [
  {
    title: "Purpose-driven innovation",
    body: "We start with a problem worth solving, not a technology looking for a use. If it does not make something measurably better for the people using it, we do not ship it.",
    tone: "#1c7cf0",
  },
  {
    title: "Human-centric technology",
    body: "Software should fit the way people already work and think. We design for clarity first, so the people using our products spend their attention on their work, not on the interface.",
    tone: "#0fbf93",
  },
  {
    title: "Security-first engineering",
    body: "Security is part of the architecture, not a layer applied at the end. Data stays where it belongs, access is deliberate, and every system is built to be auditable.",
    tone: "#f7941e",
  },
  {
    title: "Intelligent software ecosystems",
    body: "Our products are designed to work together. Shared foundations mean each new piece makes the others more capable instead of adding another silo.",
    tone: "#7b4fe8",
  },
  {
    title: "Technology for everyone",
    body: "A large enterprise and a single person should both be able to use what we build. Accessibility, affordability and plain language are design requirements.",
    tone: "#5aa3ff",
  },
];

export function Purpose() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section className="relative border-t border-line py-28 lg:py-36">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>Who we are</SectionLabel>
          <AnimatedHeading
            lines={["Building technology", "with purpose."]}
            className="display-md mt-6 text-[clamp(34px,5vw,58px)] text-paper"
          />
          <p className="measure-tight mt-6 text-[16.5px] leading-[1.7] text-muted">
            KVMSLabs is a software company working on problems that matter —
            for businesses, institutions, communities and the people inside
            them. We believe technology earns its place by making something
            genuinely better, not merely faster.
          </p>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {commitments.map((c, i) => {
            const open = active === i;
            return (
              <li key={c.title}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-expanded={open}
                  className="group block w-full py-6 text-left"
                >
                  <span className="flex items-center gap-4">
                    <span
                      className="h-[7px] w-[7px] shrink-0 rounded-full transition-all duration-500"
                      style={{
                        background: open ? c.tone : "#1a2340",
                        boxShadow: open ? `0 0 18px ${c.tone}` : "none",
                      }}
                    />
                    <span
                      className={`font-display text-[clamp(21px,2.6vw,30px)] font-light tracking-[-0.025em] transition-colors duration-400 ${
                        open ? "text-paper" : "text-muted"
                      }`}
                    >
                      {c.title}
                    </span>
                  </span>
                  <motion.span
                    initial={false}
                    animate={{
                      height: open ? "auto" : 0,
                      opacity: open ? 1 : 0,
                    }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="block overflow-hidden"
                  >
                    <span className="measure block pl-[27px] pt-3 text-[15.5px] leading-[1.7] text-muted">
                      {c.body}
                    </span>
                  </motion.span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
