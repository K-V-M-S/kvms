import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Purpose } from "@/components/sections/Purpose";
import { Principles } from "@/components/sections/Principles";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Rise } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About us",
  description:
    "KVMSLabs is a technology company that builds applications, web applications, software and tools for individuals, organisations, educators, developers and communities.",
};

/* EDIT: replace with the real company history, team and milestones. */
const story = [
  {
    heading: "Why we exist",
    body: "Plenty of difficult things stay difficult simply because nobody has got round to making them easier. That gap is where we work. We look for the friction in everyday life and in professional work, and we build something that takes it out.",
  },
  {
    heading: "How we build",
    body: "Small teams, close to the problem. We would rather spend an extra week understanding how something actually works today than ship a solution to a problem nobody has. Clarity, accessibility and plain language are requirements in the first design review, not revisions in the last one.",
  },
  {
    heading: "What we are working toward",
    body: "A growing set of products that are genuinely useful on their own and work well together: practical, properly maintained, and within reach of the people who need them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About us"
        lines={["A technology company", "that builds products."]}
        intro="KVMSLabs builds applications, web applications, software and tools for individuals, organisations, educators, developers and communities. We are interested in one question above all: what is harder than it needs to be, and can we make it easier?"
      />

      <section className="py-24 lg:py-32">
        <div className="shell grid gap-14 lg:grid-cols-3 lg:gap-12">
          {story.map((s, i) => (
            <Rise key={s.heading} delay={i * 0.08}>
              <h2 className="font-display text-[26px] font-light tracking-[-0.025em] text-paper">
                {s.heading}
              </h2>
              <p className="mt-5 text-[16px] leading-[1.75] text-muted">
                {s.body}
              </p>
            </Rise>
          ))}
        </div>
      </section>

      <Purpose />
      <Principles />
      <FinalCTA />
    </>
  );
}
