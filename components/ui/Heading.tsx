"use client";

import { motion } from "motion/react";

import { duration, ease, inViewOnce } from "@/lib/motion";

/* Headlines lift word by word out of a mask. The mask is a real clip, so the
   words arrive from behind the line above rather than just fading. */

/* Declared once, never during render. */
const TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  div: motion.div,
} as const;

export type HeadingTag = keyof typeof TAGS;

const word = {
  hidden: { y: "115%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: duration.cinematic, ease: ease.out },
  },
};

export function Heading({
  lines,
  as = "h2",
  className = "",
  delay = 0,
  gap = 0.055,
  /** Play on mount instead of when scrolled into view (above-the-fold copy). */
  immediate = false,
}: {
  lines: string[];
  as?: HeadingTag;
  className?: string;
  delay?: number;
  gap?: number;
  immediate?: boolean;
}) {
  const MotionTag = TAGS[as];

  return (
    <MotionTag
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      initial="hidden"
      {...(immediate
        ? { animate: "show" }
        : { whileInView: "show", viewport: inViewOnce })}
    >
      {lines.map((line, li) => (
        <span
          key={line + li}
          className="block overflow-hidden pt-[0.22em] -mt-[0.22em] pb-[0.14em]"
        >
          {line.split(" ").map((w, wi) => (
            <span key={w + wi} className="inline-block overflow-hidden align-bottom">
              <motion.span className="inline-block" variants={word}>
                {w}
                {wi < line.split(" ").length - 1 ? " " : ""}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </MotionTag>
  );
}
