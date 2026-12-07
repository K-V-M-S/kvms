"use client";

import { Fragment } from "react";
import { motion } from "motion/react";

import { duration, ease, inViewOnce } from "@/lib/motion";

/* Headlines lift word by word out of a mask. The mask is a real clip, so the
   words arrive from behind the line above rather than just fading.

   Two engines, one movement. Below the fold Motion drives it, because it has
   to wait for the heading to be scrolled into view anyway. Above the fold
   (`immediate`) the same rise runs as a CSS animation, so the words are
   already in the HTML and paint without waiting for hydration. */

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

  /* Above the fold the entrance runs in CSS, so the words are in the HTML at
     their real opacity and paint before any JavaScript arrives. Under Motion
     the server sent them with `opacity: 0` inline, which turned the headline
     into something that could not appear until the bundle had loaded, parsed
     and hydrated -- the whole of a 3.2s mobile LCP was that wait. The stagger
     is the same arithmetic, moved to `animation-delay`. */
  if (immediate) {
    const Tag = as;
    let w = 0;
    return (
      <Tag className={className}>
        {lines.map((line, li) => (
          <Fragment key={line + li}>
            {li > 0 ? " " : null}
            <span className="block overflow-hidden pt-[0.22em] -mt-[0.22em] pb-[0.14em]">
              {line.split(" ").map((word, wi, arr) => {
                const at = delay + w * gap;
                w += 1;
                return (
                  <Fragment key={word + wi}>
                    <span className="inline-block overflow-hidden align-bottom">
                      <span
                        className="rise"
                        style={
                          { "--rise-delay": `${at}s` } as React.CSSProperties
                        }
                      >
                        {word}
                      </span>
                    </span>
                    {/* The space between words sits outside the clip. Inside
                        it, a trailing space at the end of an inline-block adds
                        no width and the parent's `overflow: hidden` eats it,
                        so the words butt together -- and it is also where the
                        line is allowed to break, which a clipped space never
                        offers. */}
                    {wi < arr.length - 1 ? " " : null}
                  </Fragment>
                );
              })}
            </span>
          </Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
    >
      {lines.map((line, li) => (
        <Fragment key={line + li}>
          {/* A space between the line boxes, so the accessible name reads
              "technology for" and not "technologyfor". Between block
              children it collapses away visually. */}
          {li > 0 ? " " : null}
        <span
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
        </Fragment>
      ))}
    </MotionTag>
  );
}
