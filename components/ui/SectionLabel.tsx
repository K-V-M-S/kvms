"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting";
import { duration, ease, spring } from "@/lib/motion";

/* The one accent, and the lighter step of it that is safe to set as
   text at this size. The badge used to take a hue per page and per
   product, which meant four different label colours could appear in
   a single scroll. There is one now. */
const FILL = "#1c7cf0";
const INK = "#5aa3ff";

/** A small technical badge that assembles itself when it scrolls into view:
 *  the outline draws around the box, the accent chip wipes in from the left,
 *  its indicator pings once like a system coming online, the label resolves
 *  character by character, and a hairline runs out to the side. The outline
 *  thins out as it travels, so the badge reads as the head of a measuring
 *  rule rather than a closed box sitting on its own. */
export function SectionLabel({
  children,
  center = false,
}: {
  children: string;
  center?: boolean;
}) {
  const reduce = useReducedMotion();
  const gradientId = `label-edge-${useId().replace(/:/g, "")}`;

  /* The hairline that runs out from the badge and fades. On centred labels it
     runs both ways so the badge stays the middle of the rule. */
  const rule = (dir: "left" | "right") => (
    <motion.span
      aria-hidden
      className="hidden h-px self-center sm:block"
      style={{
        width: 56,
        transformOrigin: dir === "right" ? "left" : "right",
        background: `linear-gradient(to ${dir}, ${FILL}4d, transparent)`,
      }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, delay: 0.55, ease: ease.out }}
    />
  );

  return (
    <div className={center ? "flex justify-center" : "flex"}>
      {center && rule("left")}

      <motion.div
        className="relative inline-flex items-stretch"
        /* Reduced motion gets the finished state: a plain drawn border. */
        style={reduce ? { border: `1px solid ${FILL}59` } : undefined}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: duration.base, ease: ease.out }}
      >
        {/* The outline is a stroked rect rather than a CSS border so it can
            draw itself and carry a gradient. pathLength=1 makes the dash
            maths size-independent; the 2px stroke clips to a crisp 1px. */}
        {!reduce && (
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={FILL} stopOpacity="0.55" />
                <stop offset="0.55" stopColor={FILL} stopOpacity="0.3" />
                <stop offset="1" stopColor={FILL} stopOpacity="0.08" />
              </linearGradient>
            </defs>
            <motion.rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="2"
              pathLength={1}
              strokeDasharray="1 1"
              initial={{ strokeDashoffset: 1 }}
              whileInView={{ strokeDashoffset: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.85, ease: ease.out }}
            />
          </svg>
        )}

        <motion.span
          aria-hidden
          className="relative flex w-[26px] shrink-0 items-center justify-center overflow-hidden"
          style={{ background: FILL }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ ...spring.soft, delay: 0.1 }}
        >
          {/* A single ping, the way a status light settles after power-up. */}
          <motion.span
            className="absolute h-1.5 w-1.5 rounded-full bg-ink"
            initial={{ scale: 1, opacity: 0.55 }}
            whileInView={{ scale: 3.6, opacity: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.1, delay: 0.5, ease: ease.out }}
          />
          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
        </motion.span>

        <SplittingText
          text={children}
          type="chars"
          stagger={0.022}
          delay={0.26}
          initial={{ opacity: 0, filter: "blur(4px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: duration.base, ease: ease.out }}
          className="border-l px-2.5 py-1.5 font-mono text-[12px] leading-[1.5] tracking-[0.01em]"
          style={{
            borderColor: `${FILL}59`,
            color: INK,
            background: `linear-gradient(to right, ${FILL}14, transparent)`,
          }}
          inView
          inViewOnce
        />
      </motion.div>

      {rule("right")}
    </div>
  );
}
