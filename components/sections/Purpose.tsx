"use client";

import { motion } from "motion/react";
import {
  Root as AccordionRoot,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from "@animate-ui/react/primitives/radix-ui/accordion";
import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { usePinnedSteps } from "@/components/motion/usePinnedSteps";
import { duration, ease, inViewOnce, spring } from "@/lib/motion";

const commitments = [
  {
    title: "Start with the problem",
    body: "Every product begins with something that is harder than it should be. If we cannot name who runs into it and why it matters to them, we do not start building.",
  },
  {
    title: "Useful before clever",
    body: "A product earns its place by being used. We would rather release something small that people reach for every day than something ambitious that nobody opens twice.",
  },
  {
    title: "Simple on purpose",
    body: "Simplicity takes work. We spend the extra time on the design so that the person using the product does not have to spend extra time working us out.",
  },
  {
    title: "Accessible by default",
    body: "Plain language, keyboard access, sensible defaults and modest hardware requirements. If something only works for people with the best setup, it is not finished.",
  },
  {
    title: "Built to be kept",
    body: "We maintain what we release. Software that is left to rot stops being useful, so the years after launch are part of the product, not an afterthought.",
  },
];

/* The section holds still while you scroll past it and the commitments open
 * one at a time. On a phone it is an ordinary accordion you tap through. */

export function Purpose() {
  const { index, goTo, wrapperProps, stickyProps } = usePinnedSteps(
    commitments.length,
    34
  );

  return (
    <section {...wrapperProps}>
      <div {...stickyProps} className={`${stickyProps.className} py-28 lg:py-0`}>
        <div className="shell grid w-full gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <SectionLabel>Who we are</SectionLabel>
            <Heading
              lines={["We build products", "people actually use."]}
              className="display-md mt-6 text-[clamp(34px,5vw,58px)] text-paper"
            />
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inViewOnce}
              transition={{ duration: duration.slow, delay: 0.3, ease: ease.out }}
              className="measure-tight mt-6 text-[16px] leading-[1.7] text-muted"
            >
              KVMSLabs is a technology company. We design and build
              applications, web applications, software and tools, and we
              release them as products. Every one of them starts with the same
              question: what is harder than it needs to be, and can we make it
              easier?
            </motion.p>
          </div>

          <AccordionRoot
            type="single"
            value={`c${index}`}
            className="border-y border-line lg:h-[var(--pin-block)]"
          >
            {commitments.map((c, i) => (
              <AccordionItem
                key={c.title}
                value={`c${i}`}
                className="border-b border-line last:border-b-0"
              >
                <AccordionHeader>
                  <AccordionTrigger
                    onClick={() => goTo(i)}
                    className="group flex w-full items-center gap-4 py-4 text-left"
                  >
                    <span className="relative h-2 w-2 shrink-0">
                      <span className="absolute inset-0 rounded-full bg-line" />
                      {/* Each commitment used to carry its own hue, so the
                          dot changed colour as the section stepped. The step
                          is what is being shown, not the colour. */}
                      <span className="absolute inset-0 rounded-full bg-accent opacity-0 transition-opacity duration-500 group-data-[state=open]:opacity-100" />
                    </span>
                    <span className="font-display text-[clamp(19px,2.1vw,25px)] font-light tracking-[-0.025em] text-muted transition-colors duration-400 group-hover:text-paper/80 group-data-[state=open]:text-paper">
                      {c.title}
                    </span>
                    <span
                      aria-hidden
                      className="ml-auto block h-px w-8 shrink-0 bg-line transition-colors duration-500 group-data-[state=open]:bg-accent-soft/60"
                    />
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionContent
                  transition={{ ...spring.soft, stiffness: 240 }}
                  className="overflow-hidden"
                >
                  <p className="measure block pb-5 pl-7 text-[15px] leading-[1.65] text-muted">
                    {c.body}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </AccordionRoot>
        </div>
      </div>
    </section>
  );
}
