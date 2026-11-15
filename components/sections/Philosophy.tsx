"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { duration, ease, inViewOnce } from "@/lib/motion";
import { PhilosophyFigure, rings } from "./PhilosophyFigure";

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

export function Philosophy() {
  /* Hovering a tenet brings its own ring forward in the figure above. */
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative isolate grain overflow-hidden border-t border-line py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 30%, rgba(28,124,240,.14), transparent 70%)," +
            "radial-gradient(50% 50% at 85% 80%, rgba(123,79,232,.14), transparent 70%)",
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

        <div className="relative mx-auto mt-14 max-w-xl">
          <PhilosophyFigure active={active} />
        </div>

        <motion.div
          className="mt-6 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
        >
          {tenets.map((t, i) => (
            <motion.div
              key={t.word}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="bg-ink-2 p-8 transition-colors duration-500 hover:bg-ink-3 lg:p-10"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
              }}
            >
              <p
                className="font-display text-[26px] font-light tracking-[-0.02em]"
                style={{ color: rings[i].color }}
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
