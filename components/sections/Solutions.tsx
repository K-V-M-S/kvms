"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Building2,
  Store,
  Landmark,
  GraduationCap,
  Users,
  User,
  type LucideIcon,
} from "lucide-react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

type Sector = {
  key: string;
  label: string;
  icon: LucideIcon;
  problem: string;
  value: string;
  points: string[];
  tone: string;
};

const sectors: Sector[] = [
  {
    key: "enterprises",
    label: "Enterprises",
    icon: Building2,
    problem:
      "Large organisations run on systems that were never designed to talk to each other, and the cost of that gap grows every year.",
    value:
      "We build software that connects what already exists, adds intelligence where it changes a decision, and keeps sensitive data under the organisation's own control.",
    points: ["Systems that interoperate", "Decisions backed by context", "Data sovereignty by default"],
    tone: "#1c7cf0",
  },
  {
    key: "businesses",
    label: "Businesses",
    icon: Store,
    problem:
      "Growing businesses pay for a dozen tools and still do the important work by hand.",
    value:
      "We replace the manual work between tools with software that fits how the business actually runs — small enough to adopt, strong enough to rely on.",
    points: ["Less manual handling", "Adoptable in weeks", "Priced to be reachable"],
    tone: "#0fbf93",
  },
  {
    key: "government",
    label: "Government & institutions",
    icon: Landmark,
    problem:
      "Public institutions carry obligations around accountability, continuity and privacy that most commercial software does not take seriously.",
    value:
      "We engineer for auditability and long service life, so systems can be inspected, maintained and trusted by the people they serve.",
    points: ["Auditable by design", "Built for long service life", "Privacy as an obligation"],
    tone: "#f7941e",
  },
  {
    key: "education",
    label: "Education",
    icon: GraduationCap,
    problem:
      "Institutions want to use modern technology without surrendering student data or locking themselves into one vendor.",
    value:
      "We build open, teachable systems — software that institutions can understand, extend and keep, and that students can learn from.",
    points: ["Open and extensible", "Student data stays home", "No vendor lock-in"],
    tone: "#7b4fe8",
  },
  {
    key: "communities",
    label: "Communities",
    icon: Users,
    problem:
      "The groups doing the most local good usually have the least access to good software.",
    value:
      "We treat community-scale problems as real engineering problems, and build tools that work without a technical team behind them.",
    points: ["Works without an IT team", "Low cost to operate", "Designed for shared use"],
    tone: "#5aa3ff",
  },
  {
    key: "individuals",
    label: "Individuals",
    icon: User,
    problem:
      "Everyday software asks people to give up control of their own information in exchange for convenience.",
    value:
      "We build for the person first: clear interfaces, honest defaults, and ownership of what you put in.",
    points: ["You own your data", "Honest defaults", "Clear, quiet interfaces"],
    tone: "#0fbf93",
  },
];

export function Solutions() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const s = sectors[active];

  return (
    <section
      id="solutions"
      className="relative border-t border-line py-28 lg:py-36"
    >
      <div className="shell">
        <div className="max-w-3xl">
          <SectionLabel tone="amber">Where it applies</SectionLabel>
          <AnimatedHeading
            lines={["One foundation,", "many kinds of work."]}
            className="display-md mt-6 text-[clamp(34px,5vw,62px)] text-paper"
          />
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-16">
          <ul className="flex flex-col">
            {sectors.map((sec, i) => {
              const on = i === active;
              const Icon = sec.icon;
              return (
                <li key={sec.key}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-center gap-4 border-b border-line py-5 text-left"
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.4}
                      className="shrink-0 transition-colors duration-400"
                      style={{ color: on ? sec.tone : "#8894b4" }}
                    />
                    <span
                      className={`font-display text-[clamp(20px,2.3vw,27px)] font-light tracking-[-0.02em] transition-colors duration-400 ${
                        on ? "text-paper" : "text-muted group-hover:text-paper/80"
                      }`}
                    >
                      {sec.label}
                    </span>
                    <span
                      className="ml-auto h-px flex-1 origin-right transition-transform duration-500"
                      style={{
                        background: sec.tone,
                        transform: on ? "scaleX(1)" : "scaleX(0)",
                        maxWidth: 64,
                      }}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative min-h-[380px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={s.key}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="panel relative overflow-hidden rounded-xl p-8 lg:p-10"
              >
                <div
                  aria-hidden
                  className="absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl"
                  style={{ background: `${s.tone}22` }}
                />
                <p className="text-[13.5px] text-muted">The problem</p>
                <p className="measure mt-3 text-[17px] leading-[1.65] text-paper/90">
                  {s.problem}
                </p>
                <p className="mt-8 text-[13.5px] text-muted">How we help</p>
                <p className="measure mt-3 text-[17px] leading-[1.65] text-paper/90">
                  {s.value}
                </p>
                <ul className="mt-9 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="rounded-full border border-line px-4 py-2 text-[13.5px] text-muted"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
