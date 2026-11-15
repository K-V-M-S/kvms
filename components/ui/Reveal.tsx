"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { inViewOnce, rise, stagger } from "@/lib/motion";

/** A group whose children arrive in sequence. Children opt in with
 *  `<RevealItem>`; anything else just fades with the group. */
export function Reveal({
  children,
  delay = 0,
  gap = 0.08,
  className,
}: {
  children: ReactNode;
  delay?: number;
  gap?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
    >
      {children}
    </motion.div>
  );
}

/** A single step inside a `Reveal`. */
export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={rise}>
      {children}
    </motion.div>
  );
}

/** Standalone rise — for one-off elements with no group around them. */
export function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
