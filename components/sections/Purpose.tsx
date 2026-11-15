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
import { StepRail, usePinnedSteps } from "@/components/motion/usePinnedSteps";
import { duration, ease, inViewOnce, spring } from "@/lib/motion";

const commitments = [
  {
    title: "Purpose-driven innovation",
    body: "We start with a problem worth solving, not a technology looking for a use. If it does not make something measurably better for the people using it, we do not ship it.",
    tone: "#1c7cf0",
  },
  {
    title: "Human-centric technology",
    body: "Software should fit the way people already work and think. We design for clarity first, so the people using our products spend their attention on their work, not on the interface.",
    tone: "#0fbf93",
  },
  {
    title: "Security-first engineering",
    body: "Security is part of the architecture, not a layer applied at the end. Data stays where it belongs, access is deliberate, and every system is built to be auditable.",
    tone: "#f7941e",
  },
  {
    title: "Intelligent software ecosystems",
    body: "Our products are designed to work together. Shared foundations mean each new piece makes the others more capable instead of adding another silo.",
    tone: "#7b4fe8",
  },
  {
    title: "Technology for everyone",
    body: "A large enterprise and a single person should both be able to use what we build. Accessibility, affordability and plain language are design requirements.",
    tone: "#5aa3ff",
  },
];

/* The section holds still while you scroll past it and the commitments open
 * one at a time. On a phone it is an ordinary accordion you tap through. */

export function Purpose() {
  const { index, goTo, progress, wrapperProps, stickyProps } = usePinnedSteps(
    commitments.length,
    52
  );

  return (
    <section {...wrapperProps} className={`${wrapperProps.className} border-t border-line`}>
      <div {...stickyProps} className={`${stickyProps.className} py-28 lg:py-0`}>
        <div className="shell grid w-full gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <SectionLabel>Who we are</SectionLabel>
            <Heading
              lines={["Building technology", "with purpose."]}
              className="display-md mt-6 text-[clamp(34px,5vw,58px)] text-paper"
            />
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inViewOnce}
              transition={{ duration: duration.slow, delay: 0.3, ease: ease.out }}
              className="measure-tight mt-6 text-[16.5px] leading-[1.7] text-muted"
            >
              KVMSLabs is a software company working on problems that matter —
              for businesses, institutions, communities and the people inside
              them. We believe technology earns its place by making something
              genuinely better, not merely faster.
            </motion.p>

            <StepRail
              progress={progress}
              count={commitments.length}
              index={index}
              tone={commitments[index].tone}
            />
          </div>

          <AccordionRoot
            type="single"
            value={`c${index}`}
            className="border-y border-line"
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
                    className="group flex w-full items-center gap-4 py-6 text-left"
                  >
                    <span className="relative h-[7px] w-[7px] shrink-0">
                      <span className="absolute inset-0 rounded-full bg-line" />
                      <span
                        className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-data-[state=open]:opacity-100"
                        style={{ background: c.tone, boxShadow: `0 0 18px ${c.tone}` }}
                      />
                    </span>
                    <span className="font-display text-[clamp(21px,2.6vw,30px)] font-light tracking-[-0.025em] text-muted transition-colors duration-400 group-hover:text-paper/80 group-data-[state=open]:text-paper">
                      {c.title}
                    </span>
                    <span
                      aria-hidden
                      className="ml-auto block h-px w-8 shrink-0 bg-line transition-colors duration-500 group-data-[state=open]:bg-blue-soft/60"
                    />
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionContent
                  transition={{ ...spring.soft, stiffness: 240 }}
                  className="overflow-hidden"
                >
                  <p className="measure block pb-6 pl-[27px] text-[15.5px] leading-[1.7] text-muted">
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
