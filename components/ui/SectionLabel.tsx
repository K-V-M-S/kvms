"use client";

import { motion } from "motion/react";
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting";
import { duration, ease } from "@/lib/motion";

const dots = {
  blue: "bg-blue",
  teal: "bg-teal",
  amber: "bg-amber",
  violet: "bg-violet",
} as const;

/** Small label with a brand dot. The dot pulses once as the label lands, and
 *  the words arrive one at a time. */
export function SectionLabel({
  children,
  tone = "blue",
  center = false,
}: {
  children: string;
  tone?: keyof typeof dots;
  center?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[14px] text-muted ${
        center ? "justify-center" : ""
      }`}
    >
      <motion.span
        className={`h-[6px] w-[6px] shrink-0 rounded-full ${dots[tone]}`}
        initial={{ scale: 0 }}
        whileInView={{ scale: [0, 1.9, 1] }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: duration.slow, ease: ease.out, times: [0, 0.45, 1] }}
      />
      <SplittingText
        text={children}
        type="words"
        stagger={0.045}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: duration.base, ease: ease.out }}
        inView
        inViewOnce
      />
    </p>
  );
}
