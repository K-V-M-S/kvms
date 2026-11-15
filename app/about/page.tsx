import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Purpose } from "@/components/sections/Purpose";
import { Principles } from "@/components/sections/Principles";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About us",
  description:
    "KVMSLabs is a software company building technology with purpose — intelligent, secure and human-centric systems for businesses, institutions and communities.",
};

/* EDIT — replace with the real company history, team and milestones. */
const story = [
  {
    heading: "Why we exist",
    body: "Most software is built to make a business more efficient. That is a reasonable goal, and it is not a sufficient one. We started KVMSLabs to work on the other half of the question: what does technology owe the people on the other side of it?",
  },
  {
    heading: "How we build",
    body: "Small teams, close to the problem. We would rather spend an extra week understanding how something actually works today than ship a solution to a problem nobody has. Security, accessibility and plain language are requirements in the first design review, not revisions in the last one.",
  },
  {
    heading: "What we are working toward",
    body: "A set of products that share one foundation and work better together than apart — intelligent, interoperable, and owned by the people who run them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About us"
        lines={["A software company", "with a point of view."]}
        intro="KVMSLabs builds innovative software that solves real problems, simplifies people's lives, empowers businesses and contributes something back. We believe technology should not simply exist to make businesses more efficient — it should create meaningful value for everyone."
      />

      <section className="border-b border-line py-24 lg:py-32">
        <div className="shell grid gap-14 lg:grid-cols-3 lg:gap-12">
          {story.map((s, i) => (
            <Reveal key={s.heading} delay={i * 0.08}>
              <h2 className="font-display text-[26px] font-light tracking-[-0.025em] text-paper">
                {s.heading}
              </h2>
              <p className="mt-5 text-[16px] leading-[1.75] text-muted">
                {s.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <Purpose />
      <Principles />
      <FinalCTA />
    </>
  );
}
