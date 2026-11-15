import {
  Lightbulb,
  ShieldCheck,
  HeartHandshake,
  Layers,
  Sprout,
  RefreshCw,
} from "lucide-react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const principles = [
  {
    icon: Lightbulb,
    title: "Innovation with purpose",
    body: "New for its own sake is noise. We build when there is a problem worth the effort and a person on the other side of it.",
    tone: "#1c7cf0",
  },
  {
    icon: ShieldCheck,
    title: "Security by design",
    body: "Threat modelling, least privilege and encryption are part of the first design review, not the last one.",
    tone: "#0fbf93",
  },
  {
    icon: HeartHandshake,
    title: "Human-centric engineering",
    body: "We design around the person doing the work — their constraints, their vocabulary, their day.",
    tone: "#f7941e",
  },
  {
    icon: Layers,
    title: "Scalable architecture",
    body: "The same system should serve ten people and ten thousand without being rewritten in between.",
    tone: "#7b4fe8",
  },
  {
    icon: Sprout,
    title: "Meaningful impact",
    body: "We measure our work by what changes for the people using it, not by what ships.",
    tone: "#5aa3ff",
  },
  {
    icon: RefreshCw,
    title: "Continuous evolution",
    body: "Software is never finished. We keep what we build maintained, documented and honest about its limits.",
    tone: "#0fbf93",
  },
];

export function Principles() {
  return (
    <section className="border-t border-line py-28 lg:py-36">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel>How we work</SectionLabel>
            <AnimatedHeading
              lines={["Six commitments we", "hold ourselves to."]}
              className="display-md mt-6 text-[clamp(32px,4.6vw,56px)] text-paper"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={(i % 3) * 0.08} className="bg-ink">
                <div className="group h-full p-8 transition-colors duration-500 hover:bg-ink-2 lg:p-10">
                  <Icon
                    size={22}
                    strokeWidth={1.3}
                    style={{ color: p.tone }}
                    className="transition-transform duration-500 group-hover:-translate-y-0.5"
                  />
                  <h3 className="mt-7 font-display text-[21px] font-light tracking-[-0.02em] text-paper">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.7] text-muted">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
