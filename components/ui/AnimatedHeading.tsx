"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ElementType } from "react";

/** Reveals a headline line by line with a soft mask lift. */
export function AnimatedHeading({
  lines,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: {
  lines: string[];
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const show = reduce || inView;

  return (
    <Tag className={className} ref={ref}>
      {lines.map((line, i) => (
        <span key={line + i} className="block overflow-hidden pt-[0.22em] -mt-[0.22em] pb-[0.14em]">
          <motion.span
            className="block"
            initial={reduce ? undefined : { y: "110%" }}
            animate={show ? { y: "0%" } : { y: "110%" }}
            transition={{
              duration: 1,
              delay: delay + i * 0.09,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
