"use client";

import { useCallback, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

/* ----------------------------------------------------------------------------
 * Pinned steps
 *
 * A section holds still while you scroll past it, and its content advances one
 * step at a time. Scroll position is the only source of truth: the page never
 * has its scrolling intercepted or re-timed, we just read how far through the
 * section you are and map that to an index. Clicking a step scrolls you to it
 * rather than fighting the scroll.
 *
 * Pinning is desktop-only. On phones the section lays out normally and the
 * steps stay tappable.
 * -------------------------------------------------------------------------- */

const DESKTOP = "(min-width: 1024px)";

export function usePinnedSteps(count: number, stepVh = 55) {
  const wrapper = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapper,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia(DESKTOP).matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = Math.min(count - 1, Math.max(0, Math.floor(v * count)));
    setIndex((prev) => (prev === next ? prev : next));
  });

  /* Clicking a step takes you to where that step lives on the page. */
  const goTo = useCallback(
    (i: number) => {
      setIndex(i);
      const el = wrapper.current;
      if (!el || !window.matchMedia(DESKTOP).matches) return;
      const top = el.offsetTop;
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      window.scrollTo({
        top: top + (scrollable * (i + 0.5)) / count,
        behavior: "smooth",
      });
    },
    [count]
  );

  /** Spread on the outer <section>. */
  const wrapperProps = {
    ref: wrapper,
    style: { ["--pin-h" as string]: `calc(100svh + ${count * stepVh}vh)` },
    className: "relative lg:h-[var(--pin-h)]",
  };

  /** Spread on the element that should hold still. */
  const stickyProps = {
    className: "lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center",
  };

  return { index, goTo, progress: scrollYProgress, wrapperProps, stickyProps };
}

/* The measure: one hairline that fills as you move through the section, with
   the step count at either end. A pinned section needs to say how much is
   left, but it does not need a widget to do it. */
export function StepRail({
  progress,
  count,
  index,
  tone,
}: {
  progress: MotionValue<number>;
  count: number;
  index: number;
  tone: string;
}) {
  const fill = useTransform(progress, (v) => Math.min(1, Math.max(0, v)));

  return (
    <div className="mt-10 hidden items-center gap-3.5 lg:flex">
      <span
        className="font-mono text-[11px] tabular-nums tracking-[0.16em]"
        style={{ color: tone }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="relative block h-px w-[168px] bg-line">
        <motion.span
          className="absolute inset-y-0 left-0 w-full origin-left"
          style={{ background: tone, scaleX: fill }}
        />
      </span>
      <span className="font-mono text-[11px] tabular-nums tracking-[0.16em] text-muted/70">
        {String(count).padStart(2, "0")}
      </span>
    </div>
  );
}
