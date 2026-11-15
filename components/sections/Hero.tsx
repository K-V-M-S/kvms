"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { Button } from "@/components/ui/Button";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

const pillars = [
  "Sovereign — technology you own and control",
  "Symbiotic — people and systems, working together",
  "Intelligent — software that understands context",
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section data-hero className="relative isolate grain min-h-[760px] overflow-hidden pb-24 pt-[72px] lg:h-[100svh] lg:min-h-[820px] lg:pb-0">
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
      <div className="absolute inset-x-0 bottom-[-4%] top-[46%] -z-10 lg:top-[38%] lg:bottom-[-24%]">
        <HeroScene />
      </div>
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
        <div className="pt-16 text-center lg:pt-20">
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="mb-6 text-[15px] text-muted [text-shadow:0_2px_16px_rgba(4,6,14,.95)]"
          >
            <span className="mr-2 inline-block h-[6px] w-[6px] rounded-full bg-blue align-middle" />
            Sovereign Symbiotic Intelligence
          </motion.p>

          <AnimatedHeading
            as="h1"
            delay={0.15}
            lines={["Technology that moves", "humanity forward."]}
            className="display mx-auto text-[clamp(40px,8.2vw,104px)] text-paper [text-shadow:0_4px_40px_rgba(4,6,14,.75)]"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="measure mx-auto mt-7 text-[17px] leading-[1.65] text-paper/75 [text-shadow:0_2px_16px_rgba(4,6,14,.98),0_0_34px_rgba(4,6,14,.9)]"
          >
            We build intelligent, secure and meaningful software that empowers
            businesses, connects communities and creates a better digital
            future.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <Button href="/products">Explore our products</Button>
            <Button href="/vision" variant="outline">
              Discover our vision
            </Button>
          </motion.div>
        </div>

        {/* Philosophy pills — echo the four figures in the mark */}
        <div className="mt-auto hidden pb-12 lg:block">
          <ul className="ml-auto w-fit space-y-2.5 text-right">
            {pillars.map((p, i) => (
              <motion.li
                key={p}
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 1 + i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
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
        </div>
      </div>
    </section>
  );
}
