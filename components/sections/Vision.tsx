"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Vision() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 1, 0.3]);
  const lift = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden border-t border-line py-32 lg:py-44"
    >
      <motion.div
        aria-hidden
        style={reduce ? undefined : { opacity: glow, y: lift }}
        className="absolute inset-x-0 bottom-[-30%] -z-10 h-[70%]"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(60% 100% at 50% 100%, rgba(28,124,240,.38), transparent 70%)",
          }}
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(90,163,255,.7), transparent)",
        }}
      />

      <div className="shell text-center">
        <SectionLabel tone="teal" center>
          Our vision
        </SectionLabel>
        <AnimatedHeading
          lines={["Building a better", "digital tomorrow."]}
          className="display mx-auto mt-7 text-[clamp(38px,7vw,92px)] text-paper"
        />
        <p className="measure mx-auto mt-9 text-[17.5px] leading-[1.75] text-muted">
          We want a digital world where capable software is not a privilege.
          Where a hospital, a school, a small business and a single person all
          have access to systems that are intelligent, secure and genuinely
          theirs. That is a long project, and it is the one we have chosen.
        </p>
        <p className="measure mx-auto mt-6 text-[17.5px] leading-[1.75] text-paper/85">
          Every product we release is a step toward it.
        </p>
      </div>
    </section>
  );
}
