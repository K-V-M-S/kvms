"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic";
import { Heading } from "@/components/ui/Heading";
import { duration, ease, inViewOnce, spring } from "@/lib/motion";

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden border-t border-line">
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 120% at 20% 0%, rgba(123,79,232,.16), transparent 65%)," +
            "radial-gradient(60% 110% at 90% 100%, rgba(15,191,147,.12), transparent 65%)",
        }}
        initial={{ opacity: 0, scale: 1.15 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={inViewOnce}
        transition={{ duration: 1.6, ease: ease.out }}
      />
      <div className="shell py-28 lg:py-36">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Heading
            lines={["Have an idea that could", "make a difference?"]}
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
              Let&rsquo;s turn meaningful ideas into powerful technology. Tell
              us what you are trying to solve — we will tell you honestly
              whether we are the right people to build it.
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
                    className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-paper px-7 py-4 text-[15.5px] font-medium text-ink"
                  >
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 -z-10 bg-gradient-to-r from-blue/20 via-transparent to-teal/20"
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
