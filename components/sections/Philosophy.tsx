"use client";

import { motion } from "motion/react";
import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { duration, ease, inViewOnce } from "@/lib/motion";
import PatternWaves from "@/components/vendor/reactbits/PatternWaves";
import { FIELD } from "./PageHeader";

const tenets = [
  {
    word: "Useful",
    body: "A product has to do something for somebody. We measure our work by whether it makes a task easier, not by how much of it we managed to ship.",
  },
  {
    word: "Accessible",
    body: "Useful to a few people and out of reach for everyone else is not good enough. We build for a range of people, devices, budgets and levels of confidence.",
  },
  {
    word: "Practical",
    body: "We work on problems that exist now, with solutions people can adopt now. An idea becomes a product only when someone can actually pick it up and use it.",
  },
]

export function Philosophy({
  /* Off when the page already has a particle field above this section, so
     two never run back to back and read as one continuous starfield. */
  background = true,
}: {
  background?: boolean;
} = {}) {

  return (
    <section className="relative isolate grain overflow-hidden py-28 lg:py-36">
      {/* The same dot field as the hero, so the page reads as one world. */}
      {background && (
      <div aria-hidden className="absolute inset-0 -z-20">
        <PatternWaves
          preset="silk"
          color={FIELD}
          backgroundColor="#04060e"
          opacity={0.95}
          fade="edges"
          fadeSize={0.65}
          speed={0.5}
          interactive
          cursorSize={46}
          cursorStrength={0.55}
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
          <SectionLabel center>
            Our philosophy
          </SectionLabel>
          <Heading
            lines={["Great technology is not", "complicated technology."]}
            className="display-md mt-6 text-[clamp(30px,4.6vw,56px)] text-paper"
          />
          <p className="measure mx-auto mt-7 text-[17px] leading-[1.7] text-muted">
            Our philosophy fits in a line: technology should be{" "}
            <span className="text-paper">useful, accessible and built to solve
            real problems</span>. Often the most valuable thing software can do
            is take something difficult and make it straightforward.
          </p>
        </div>

        <motion.div
          className="mt-6 grid gap-px overflow-hidden border border-line bg-line/70 backdrop-blur-md md:grid-cols-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
        >
          {tenets.map((t) => (
            <motion.div
              key={t.word}
              className="bg-ink-2/75 p-8 transition-colors duration-500 hover:bg-ink-3/80 lg:p-10"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
              }}
            >
              {/* The three tenets used to be three different hues, which read
                  as a colour code for something that is not coded. They are
                  one voice; the size carries the hierarchy. */}
              <p className="font-display text-[26px] font-light tracking-[-0.02em] text-paper">
                {t.word}
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-muted">
                {t.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
