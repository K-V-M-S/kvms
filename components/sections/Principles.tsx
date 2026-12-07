"use client";

import { motion } from "motion/react";
import {
  Lightbulb,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  Layers,
  RefreshCw,
} from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { duration, ease, inViewOnce, spring } from "@/lib/motion";

const principles = [
  {
    icon: Lightbulb,
    title: "Useful first",
    body: "We build when there is a problem worth solving and a person on the other side of it. New on its own is not a reason to ship.",
  },
  {
    icon: Sparkles,
    title: "Simple by design",
    body: "The complexity belongs in our work, not in yours. A product should make sense the first time someone opens it.",
  },
  {
    icon: HeartHandshake,
    title: "Made to be reachable",
    body: "Different people, different devices, different budgets. Using what we build should not depend on having the best of anything.",
  },
  {
    icon: ShieldCheck,
    title: "Dependable and secure",
    body: "People trust our products with their work and their data. That is a requirement in the first design review, not a revision in the last.",
  },
  {
    icon: Layers,
    title: "Built to grow",
    body: "The same product should serve one person and a whole organisation without being rewritten somewhere in between.",
  },
  {
    icon: RefreshCw,
    title: "Maintained, not abandoned",
    body: "Software is never finished. We keep what we release working, documented and honest about what it does and does not do.",
  },
];


/* The grid fills diagonally rather than row by row, so it reads as one move
 * rather than six. Each cell used to carry a hue of its own, which turned six
 * equal commitments into what looked like six categories. Hovering one now
 * raises it a surface step and draws the accent along its bottom edge, so the
 * colour marks the thing you are pointing at instead of marking nothing. */

export function Principles() {
  return (
    <section className="py-28 lg:py-36">
      <div className="shell">
        <div>
          <SectionLabel>How we work</SectionLabel>
          <Heading
            lines={["Six commitments we", "hold ourselves to."]}
            className="display-md mt-6 text-[clamp(32px,4.6vw,56px)] text-paper"
          />
        </div>

        <motion.div
          className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
        >
          {principles.map((p, i) => {
            const Icon = p.icon;
            const diagonal = (i % 3) + Math.floor(i / 3);
            return (
              /* Two elements, because one cannot do both jobs: a string
                 whileHover makes a component its own variant root, which would
                 cut it off from the grid's hidden -> show sequence. So the
                 outer cell takes the entrance from the grid, and the inner one
                 owns the rest/hover choreography for its decoration. */
              <motion.div
                key={p.title}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: duration.slow,
                      ease: ease.out,
                      delay: diagonal * 0.05,
                    },
                  },
                }}
              >
                <motion.div
                  className="group relative h-full bg-ink p-8 lg:p-10"
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                >
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-ink-3"
                    variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                    transition={{ duration: duration.base, ease: ease.out }}
                  />
                  <motion.div
                    variants={{
                      rest: { y: 0, rotate: 0 },
                      hover: { y: -3, rotate: -6 },
                    }}
                    transition={spring.snappy}
                    className="relative"
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.3}
                      className="text-muted transition-colors duration-300 group-hover:text-paper"
                    />
                  </motion.div>
                  <h3 className="relative mt-7 font-display text-[21px] font-light tracking-[-0.02em] text-paper">
                    {p.title}
                  </h3>
                  <p className="relative mt-3 text-[15px] leading-[1.7] text-muted">
                    {p.body}
                  </p>
                  <motion.span
                    aria-hidden
                    className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent"
                    variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                    transition={{ duration: duration.base, ease: ease.out }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
