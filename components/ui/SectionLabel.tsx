"use client";

import { motion } from "motion/react";
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting";
import { duration, ease, spring } from "@/lib/motion";

const tones = {
  blue: "#1c7cf0",
  teal: "#0fbf93",
  amber: "#f7941e",
  violet: "#7b4fe8",
} as const;

/** A small technical badge: a filled chip carrying the brand dot, then the
 *  label in its own outlined cell. The chip lands first, then the words. */
export function SectionLabel({
  children,
  tone = "blue",
  center = false,
}: {
  children: string;
  tone?: keyof typeof tones;
  center?: boolean;
}) {
  const c = tones[tone];

  return (
    <div className={center ? "flex justify-center" : "flex"}>
      <motion.div
        className="inline-flex items-stretch overflow-hidden rounded-[5px] border"
        style={{ borderColor: `${c}59` }}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: duration.base, ease: ease.out }}
      >
        <motion.span
          aria-hidden
          className="flex w-[26px] shrink-0 items-center justify-center"
          style={{ background: c }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ ...spring.soft, delay: 0.08 }}
        >
          <span className="h-[5px] w-[5px] rounded-full bg-ink" />
        </motion.span>

        <SplittingText
          text={children.toUpperCase()}
          type="words"
          stagger={0.05}
          delay={0.18}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.base, ease: ease.out }}
          className="border-l px-2.5 py-[5px] font-mono text-[11px] uppercase leading-[1.5] tracking-[0.16em]"
          style={{ borderColor: `${c}59`, color: c }}
          inView
          inViewOnce
        />
      </motion.div>
    </div>
  );
}
