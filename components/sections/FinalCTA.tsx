"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic";
import { Heading } from "@/components/ui/Heading";
import { duration, ease, inViewOnce, spring } from "@/lib/motion";

export function FinalCTA() {
  return (
    <section data-surface="base" className="relative isolate overflow-hidden">
      <div className="shell py-28 lg:py-36">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Heading
            lines={["Something that should", "be easier than it is?"]}
            className="display-md text-[clamp(32px,5vw,64px)] text-paper"
          />
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inViewOnce}
              transition={{ duration: duration.slow, delay: 0.3, ease: ease.out }}
              className="measure-tight text-[17px] leading-[1.7] text-muted"
            >
              Tell us what you are trying to solve. If it is something we can
              help make easier, we will show you how we would start. If it is
              not, we will say so.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inViewOnce}
              transition={{ duration: duration.slow, delay: 0.45, ease: ease.out }}
              className="mt-8 inline-block"
            >
              <Magnetic strength={0.4} range={140} onlyOnHover disableOnTouch>
                <motion.div whileHover="on" initial="off" animate="off">
                  <Link
                    href="/contact"
                    className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-paper px-7 py-4 text-[15px] font-medium text-ink"
                  >
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 -z-10 bg-accent/15"
                      variants={{ off: { opacity: 0 }, on: { opacity: 1 } }}
                      transition={{ duration: duration.base }}
                    />
                    Start a conversation
                    <motion.span
                      variants={{ off: { x: 0 }, on: { x: 5 } }}
                      transition={spring.snappy}
                    >
                      <ArrowRight size={17} />
                    </motion.span>
                  </Link>
                </motion.div>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
