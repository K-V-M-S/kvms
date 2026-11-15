"use client";

import { motion } from "motion/react";
import {
  Tabs,
  TabsContent,
  TabsContents,
  TabsHighlight,
  TabsHighlightItem,
  TabsList,
  TabsTrigger,
} from "@animate-ui/react/primitives/tabs";
import {
  Building2,
  Store,
  Landmark,
  GraduationCap,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { usePinnedSteps } from "@/components/motion/usePinnedSteps";
import { duration, ease, spring } from "@/lib/motion";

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
      "We replace the manual work between tools with software that fits how the business actually runs: small enough to adopt, strong enough to rely on.",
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
      "We build open, teachable systems: software that institutions can understand, extend and keep, and that students can learn from.",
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
];

/* A shared highlight slides between sectors rather than each row lighting up
 * on its own: one object moving, so the eye tracks it. The panel measures and
 * animates its own height as the content changes. */

export function Solutions() {
  const { index, goTo, wrapperProps, stickyProps } = usePinnedSteps(
    sectors.length,
    32
  );
  const active = sectors[index];

  return (
    <section
      {...wrapperProps}
      id="solutions"
      className={`${wrapperProps.className} border-t border-line`}
    >
      <div {...stickyProps} className={`${stickyProps.className} py-28 lg:py-0`}>
      <div className="shell w-full">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <SectionLabel tone="amber">Where it applies</SectionLabel>
            <Heading
              lines={["One foundation,", "many kinds of work."]}
              className="display-md mt-6 text-[clamp(34px,5vw,62px)] text-paper"
            />
          </div>
        </div>

        <Tabs
          value={active.key}
          orientation="vertical"
          className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-16"
        >
          <TabsList className="flex flex-col lg:h-full">
            <TabsHighlight
              className="rounded-lg bg-ink-2"
              transition={{ ...spring.soft, stiffness: 260 }}
            >
              {sectors.map((sec, i) => {
                const Icon = sec.icon;
                return (
                  <TabsHighlightItem
                    key={sec.key}
                    value={sec.key}
                    className="w-full lg:flex-1"
                  >
                    <TabsTrigger
                      value={sec.key}
                      onClick={() => goTo(i)}
                      className="group flex w-full items-center gap-4 border-b border-line px-3 py-5 text-left lg:h-full"
                    >
                      <Icon
                        size={19}
                        strokeWidth={1.4}
                        className="shrink-0 text-muted transition-colors duration-400 group-data-[state=active]:text-paper"
                        style={{ color: undefined }}
                      />
                      <span className="font-display text-[clamp(20px,2.3vw,27px)] font-light tracking-[-0.02em] text-muted transition-colors duration-400 group-hover:text-paper/80 group-data-[state=active]:text-paper">
                        {sec.label}
                      </span>
                      <span
                        className="ml-auto h-[2px] w-0 rounded-full transition-all duration-500 group-data-[state=active]:w-10"
                        style={{ background: sec.tone }}
                      />
                    </TabsTrigger>
                  </TabsHighlightItem>
                );
              })}
            </TabsHighlight>
          </TabsList>

          <TabsContents>
            {sectors.map((s) => (
              <TabsContent key={s.key} value={s.key}>
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.base, ease: ease.out }}
                  className="panel relative flex h-full flex-col overflow-hidden rounded-xl p-8 lg:min-h-[var(--pin-block)] lg:p-10"
                >
                  <motion.div
                    aria-hidden
                    className="absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl"
                    style={{ background: `${s.tone}22` }}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: duration.cinematic, ease: ease.out }}
                  />
                  <p className="text-[13.5px] text-muted">The problem</p>
                  <p className="measure mt-3 text-[17px] leading-[1.65] text-paper/90">
                    {s.problem}
                  </p>
                  <p className="mt-8 text-[13.5px] text-muted">How we help</p>
                  <p className="measure mt-3 text-[17px] leading-[1.65] text-paper/90">
                    {s.value}
                  </p>
                  <motion.ul
                    className="mt-9 flex flex-wrap gap-1.5 lg:mt-auto lg:pt-9"
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } } }}
                    initial="hidden"
                    animate="show"
                  >
                    {s.points.map((p) => (
                      <motion.li
                        key={p}
                        variants={{
                          hidden: { opacity: 0, y: 8, scale: 0.96 },
                          show: { opacity: 1, y: 0, scale: 1, transition: spring.soft },
                        }}
                        className="whitespace-nowrap rounded-full border border-line px-3 py-1.5 text-[12px] text-muted"
                      >
                        {p}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </TabsContent>
            ))}
          </TabsContents>
        </Tabs>
      </div>
      </div>
    </section>
  );
}
