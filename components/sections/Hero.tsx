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
import {
  CursorFollow,
  CursorContainer,
  CursorProvider,
} from "@animate-ui/react/primitives/cursor";
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic";
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { duration, ease, spring } from "@/lib/motion";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

const pillars = [
  "Sovereign — technology you own and control",
  "Symbiotic — people and systems, working together",
  "Intelligent — software that understands context",
];

/* The opening is one choreographed sequence, not a pile of fades:
 *   label -> headline words -> supporting line -> buttons -> pillars
 * Then scroll takes over: the copy lifts away and blurs while the field
 * settles back, so the hero hands off instead of simply scrolling past. */

export function Hero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -170]);
  const copyFade = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const copyBlur = useTransform(
    scrollYProgress,
    [0, 0.6],
    ["blur(0px)", "blur(12px)"]
  );
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const cueFade = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  /* Pointer parallax. Raw values are written on move; springs do the easing,
     so the layers settle instead of tracking the cursor exactly. */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, spring.pointer);
  const sy = useSpring(py, spring.pointer);

  const copyX = useTransform(sx, [-0.5, 0.5], [14, -14]);
  const copyTilt = useTransform(sy, [-0.5, 0.5], [-3.5, 3.5]);
  const pillX = useTransform(sx, [-0.5, 0.5], [34, -34]);
  const pillY = useTransform(sy, [-0.5, 0.5], [16, -16]);

  function trackPointer(e: React.PointerEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <CursorProvider>
      <CursorContainer asChild>
        <motion.section
          ref={section}
          data-hero
          onPointerMove={trackPointer}
          onPointerLeave={() => {
            px.set(0);
            py.set(0);
          }}
          className="relative isolate grain min-h-[760px] overflow-hidden pb-24 pt-[72px] lg:h-[100svh] lg:min-h-[820px] lg:pb-0"
        >
          {/* Ambient field */}
          <div
            aria-hidden
            className="absolute inset-0 -z-20"
            style={{
              background:
                "radial-gradient(55% 45% at 50% 68%, rgba(28,124,240,.22), transparent 70%)," +
                "radial-gradient(45% 40% at 12% 78%, rgba(123,79,232,.16), transparent 70%)," +
                "radial-gradient(40% 35% at 88% 24%, rgba(15,191,147,.12), transparent 70%)",
            }}
          />

          <motion.div
            style={reduce ? undefined : { y: sceneY, scale: sceneScale }}
            className="absolute inset-x-0 bottom-[-4%] top-[52%] -z-10 origin-bottom lg:top-[38%] lg:bottom-[-24%]"
          >
            <HeroScene />
          </motion.div>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-ink to-transparent"
          />
          {/* keeps the copy legible where it crosses the field */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-[9] h-[70%] bg-gradient-to-b from-ink via-ink/85 to-transparent lg:h-[58%] lg:via-ink/72"
          />

          <div className="shell relative flex h-full flex-col">
            <motion.div
              style={
                reduce
                  ? undefined
                  : {
                      y: copyY,
                      opacity: copyFade,
                      filter: copyBlur,
                      x: copyX,
                      rotateX: copyTilt,
                    }
              }
              className="pt-16 text-center [transform-style:preserve-3d] [perspective:900px] lg:pt-20"
            >
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: duration.slow, delay: 0.15, ease: ease.out }}
                className="mb-6 text-[15px] text-muted [text-shadow:0_2px_16px_rgba(4,6,14,.95)]"
              >
                <span className="mr-2 inline-block h-[6px] w-[6px] rounded-full bg-blue align-middle" />
                Sovereign Symbiotic Intelligence
              </motion.p>

              <Heading
                as="h1"
                immediate
                delay={0.3}
                gap={0.06}
                lines={["Technology that moves", "humanity forward."]}
                className="display mx-auto text-[clamp(40px,8.2vw,104px)] text-paper [text-shadow:0_4px_40px_rgba(4,6,14,.75)]"
              />

              <SplittingText
                text="We build intelligent, secure and meaningful software that empowers businesses, connects communities and creates a better digital future."
                type="words"
                stagger={0.012}
                delay={1.05}
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: duration.base, ease: ease.out }}
                className="measure mx-auto mt-7 text-[17px] leading-[1.65] text-paper/75 [text-shadow:0_2px_16px_rgba(4,6,14,.98),0_0_34px_rgba(4,6,14,.9)]"
              />

              <motion.div
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.09, delayChildren: 1.45 } },
                }}
                initial="hidden"
                animate="show"
                className="mt-9 flex flex-wrap items-center justify-center gap-3"
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 16, scale: 0.96 },
                    show: { opacity: 1, y: 0, scale: 1, transition: spring.soft },
                  }}
                >
                  <Magnetic strength={0.35} range={120} onlyOnHover disableOnTouch>
                    <Button href="/products">Explore our products</Button>
                  </Magnetic>
                </motion.div>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 16, scale: 0.96 },
                    show: { opacity: 1, y: 0, scale: 1, transition: spring.soft },
                  }}
                >
                  <Magnetic strength={0.28} range={110} onlyOnHover disableOnTouch>
                    <Button href="/vision" variant="outline">
                      Discover our vision
                    </Button>
                  </Magnetic>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Philosophy pills — echo the four figures in the mark, and sit on
                their own parallax layer so the hero has depth. */}
            <motion.div
              style={reduce ? undefined : { x: pillX, y: pillY, opacity: copyFade }}
              className="mt-auto hidden pb-12 lg:block"
            >
              <ul className="ml-auto w-fit space-y-2.5 text-right">
                {pillars.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: 28, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: duration.slow,
                      delay: 1.8 + i * 0.12,
                      ease: ease.out,
                    }}
                    className={`rounded-full border px-5 py-2.5 text-[14px] backdrop-blur-md ${
                      i === 0
                        ? "border-transparent bg-paper text-ink"
                        : "border-line/80 bg-ink-2/50 text-muted"
                    }`}
                  >
                    {p}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Scroll cue */}
          <motion.div
            aria-hidden
            style={reduce ? undefined : { opacity: cueFade }}
            className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex"
          >
            <motion.span
              className="h-10 w-[1px] origin-top bg-gradient-to-b from-blue-soft/70 to-transparent"
              animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: ease.inOut }}
            />
          </motion.div>

          {/* Teaches the click interaction without a line of instructional copy */}
          <CursorFollow side="bottom" align="start" sideOffset={18}>
            <span className="hidden select-none rounded-full border border-line/70 bg-ink-2/80 px-3 py-1.5 text-[12.5px] text-muted backdrop-blur-md lg:inline-block">
              click to crystallise
            </span>
          </CursorFollow>
        </motion.section>
      </CursorContainer>
    </CursorProvider>
  );
}
