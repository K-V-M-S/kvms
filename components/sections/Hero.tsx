"use client";

import dynamic from "next/dynamic";
import { Fragment, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { ease, spring } from "@/lib/motion";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

/* Split once at module scope rather than on every render. */
const INTRO = "We build applications, platforms and tools that make everyday life and professional work easier.".split(" ");

/* The object gets the whole frame. The words sit along the bottom edge, small
 * enough to read as a caption to it rather than compete with it. */

export function Hero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyFade = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  /* Holds full strength for the first part of the scroll so the turn it
     picks up is actually visible, then clears out. */
  const sceneFade = useTransform(scrollYProgress, [0, 0.28, 1], [1, 1, 0]);

  /* A little pointer lean, settled by a spring. */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, spring.pointer);
  const sy = useSpring(py, spring.pointer);
  const sceneX = useTransform(sx, [-0.5, 0.5], [16, -16]);
  const sceneY = useTransform(sy, [-0.5, 0.5], [11, -11]);

  function trackPointer(e: React.PointerEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <motion.section
      ref={section}
      data-hero
      onPointerMove={trackPointer}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      className="relative isolate grain flex min-h-[640px] flex-col justify-end overflow-hidden pb-14 pt-[72px] lg:h-[100svh] lg:min-h-[760px] lg:pb-16"
    >
      <motion.div
        style={
          reduce
            ? undefined
            : { opacity: sceneFade, x: sceneX, y: sceneY }
        }
        className="absolute inset-0 -z-10"
      >
        <motion.div
          className="h-full w-full"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.2, ease: ease.out }}
        >
          <HeroScene />
        </motion.div>
      </motion.div>

      {/* Keeps the caption readable where the disc crosses it */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[9] h-[52%] bg-gradient-to-t from-ink via-ink/88 to-transparent lg:h-[36%] lg:via-ink/70"
      />

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyFade }}
        className="shell relative"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-12">
          <div>
            {/* The choreography used to open at 0.45s, bring the line in at
                1.15s and the buttons at 1.5s. Measured from first paint on a
                throttled phone that put the first readable word most of a
                second after the page had arrived and the CTA a second and a
                half after that, which is a long time to look at an empty
                frame. The order is unchanged; the whole sequence is now over
                in about the time the old one took to start. */}
            <Heading
              as="h1"
              immediate
              delay={0.12}
              gap={0.05}
              lines={["Building useful technology", "for everyone."]}
              className="font-display text-[clamp(27px,3.3vw,46px)] font-normal leading-[1.08] tracking-[-0.032em] text-paper"
            />
            {/* The same settle `SplittingText` gave it, in CSS. The component
                is a client component that renders its words at `opacity: 0`
                until it hydrates, and this line sits above the fold. */}
            <p className="measure-tight mt-5 text-[16px] leading-[1.6] text-muted">
              {INTRO.map((word, i, arr) => (
                <Fragment key={word + i}>
                  <span
                    className="settle"
                    style={
                      { "--rise-delay": `${0.5 + i * 0.012}s` } as React.CSSProperties
                    }
                  >
                    {word}
                  </span>
                  {/* Outside the span, so it is an ordinary word space and an
                      ordinary place to break the line. */}
                  {i < arr.length - 1 ? " " : null}
                </Fragment>
              ))}
            </p>
          </div>

          <motion.div
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.09, delayChildren: 0.8 } },
            }}
            initial="hidden"
            animate="show"
            className="flex flex-wrap items-center gap-3 lg:justify-end lg:pb-1"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.97 },
                show: { opacity: 1, y: 0, scale: 1, transition: spring.soft },
              }}
            >
              <Magnetic strength={0.32} range={110} onlyOnHover disableOnTouch>
                <Button href="/products">Explore our products</Button>
              </Magnetic>
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, scale: 0.97 },
                show: { opacity: 1, y: 0, scale: 1, transition: spring.soft },
              }}
            >
              <Magnetic strength={0.26} range={100} onlyOnHover disableOnTouch>
                <Button href="/vision" variant="outline">
                  Discover our vision
                </Button>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
