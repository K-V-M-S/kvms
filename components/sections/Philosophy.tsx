"use client";

import { motion } from "motion/react";
import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { duration, ease, inViewOnce } from "@/lib/motion";
import Particles from "@/components/vendor/reactbits/Particles";

const tones = ["#1c7cf0", "#0fbf93", "#7b4fe8"];

const tenets = [
  {
    word: "Sovereign",
    body: "You keep control. Of your data, your infrastructure and your ability to leave. Independence is a property of the architecture, not a promise in a contract.",
  },
  {
    word: "Symbiotic",
    body: "People and systems make each other better. Our software carries the repetitive load and hands back judgement, context and time to the person.",
  },
  {
    word: "Intelligence",
    body: "Understanding, applied. Intelligence is only worth building when it changes an outcome for someone: a faster answer, a safer decision, a door that opens.",
  },
];

export function Philosophy({
  /* Off when the page already has a particle field above this section, so
     two never run back to back and read as one continuous starfield. */
  background = true,
}: {
  background?: boolean;
} = {}) {

  return (
    <section className="relative isolate grain overflow-hidden border-t border-line py-28 lg:py-36">
      {/* The same dot field as the hero, so the page reads as one world. */}
      {background && (
      <div aria-hidden className="absolute inset-0 -z-20">
        <Particles
          particleColors={["#e8f1ff", "#5aa3ff", "#7b4fe8", "#f7941e"]}
          particleCount={1600}
          particleSpread={13}
          particleBaseSize={86}
          sizeRandomness={0.85}
          speed={0.1}
          cameraDistance={18}
          glow={0.8}
          twinkle={0.5}
          moveParticlesOnHover
          particleHoverFactor={0.7}
          clickBurst={false}
        />
      </div>
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(62% 55% at 50% 38%, rgba(4,6,14,.8), rgba(4,6,14,.4) 60%, transparent 78%)",
        }}
      />

      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel tone="violet" center>
            Our philosophy
          </SectionLabel>
          <Heading
            lines={["Intelligence that empowers.", "Technology that connects."]}
            className="display-md mt-6 text-[clamp(30px,4.6vw,56px)] text-paper"
          />
          <p className="measure mx-auto mt-7 text-[17px] leading-[1.7] text-muted">
            We call it <span className="text-paper">Sovereign Symbiotic
            Intelligence</span>: systems that stay under your control, work
            alongside the people who use them, and are intelligent in service
            of something real.
          </p>
        </div>

        <motion.div
          className="mt-6 grid gap-px overflow-hidden border border-line bg-line/70 backdrop-blur-md md:grid-cols-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
        >
          {tenets.map((t, i) => (
            <motion.div
              key={t.word}
              className="bg-ink-2/75 p-8 transition-colors duration-500 hover:bg-ink-3/80 lg:p-10"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
              }}
            >
              <p
                className="font-display text-[26px] font-light tracking-[-0.02em]"
                style={{ color: tones[i] }}
              >
                {t.word}
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-muted">
                {t.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
