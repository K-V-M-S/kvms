"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic";
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { duration, ease, spring } from "@/lib/motion";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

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
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  /* Holds full strength for the first part of the scroll so the turn it
     picks up is actually visible, then clears out. */
  const sceneFade = useTransform(scrollYProgress, [0, 0.28, 1], [1, 1, 0]);

  /* A little pointer lean, settled by a spring. */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, spring.pointer);
  const sy = useSpring(py, spring.pointer);
  const sceneX = useTransform(sx, [-0.5, 0.5], [8, -8]);
  const sceneY = useTransform(sy, [-0.5, 0.5], [6, -6]);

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
      {/* Ambient wash */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(50% 45% at 52% 44%, rgba(28,124,240,.16), transparent 70%)," +
            "radial-gradient(38% 34% at 72% 62%, rgba(247,148,30,.10), transparent 70%)," +
            "radial-gradient(42% 38% at 22% 30%, rgba(123,79,232,.10), transparent 70%)",
        }}
      />

      <motion.div
        style={
          reduce
            ? undefined
            : { scale: sceneScale, opacity: sceneFade, x: sceneX, y: sceneY }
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
            <Heading
              as="h1"
              immediate
              delay={0.45}
              gap={0.05}
              lines={["Technology that moves", "humanity forward."]}
              className="font-display text-[clamp(27px,3.3vw,46px)] font-normal leading-[1.08] tracking-[-0.032em] text-paper"
            />
            <SplittingText
              text="Intelligent, secure and meaningful software for businesses, institutions and the people inside them."
              type="words"
              stagger={0.012}
              delay={1.15}
              initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: duration.base, ease: ease.out }}
              className="measure-tight mt-5 text-[16px] leading-[1.6] text-muted"
            />
          </div>

          <motion.div
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.09, delayChildren: 1.5 } },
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
