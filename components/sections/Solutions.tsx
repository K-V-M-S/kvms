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
  User,
  Building2,
  GraduationCap,
  Code2,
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
};

const sectors: Sector[] = [
  {
    key: "individuals",
    label: "Individuals",
    icon: User,
    problem:
      "Everyday tasks end up spread across apps that were never meant to work together, and the small friction adds up over a week.",
    value:
      "We build applications and tools that take a familiar task and make it quicker and clearer to get through, without asking anyone to learn a new system first.",
    points: ["Quick to pick up", "Runs on ordinary devices", "No manual required"],
  },
  {
    key: "organisations",
    label: "Organisations",
    icon: Building2,
    problem:
      "Teams lose hours to work that software should be handling: re-entering the same information, chasing updates, moving things between tools by hand.",
    value:
      "We build software that fits the way an organisation already works and takes out the steps that should never have needed a person in the first place.",
    points: ["Fewer manual steps", "Fits existing workflows", "Straightforward to hand over"],
  },
  {
    key: "educators",
    label: "Educators",
    icon: GraduationCap,
    problem:
      "Teaching, marking and coordinating happen across tools that rarely account for how a classroom actually runs day to day.",
    value:
      "We build digital solutions for the practical side of teaching, learning and collaboration, so more of the day goes to the teaching itself.",
    points: ["Built around the classroom", "Easy to share with students", "Little setup to get going"],
  },
  {
    key: "developers",
    label: "Developers",
    icon: Code2,
    problem:
      "A good share of engineering time goes to the work around the work: setting things up, repeating yourself, and bridging the gaps between tools.",
    value:
      "We build tools and platforms that take the routine parts of software development and technical workflows off the critical path.",
    points: ["Less repetition", "Fits existing toolchains", "Documented properly"],
  },
  {
    key: "communities",
    label: "Communities",
    icon: Users,
    problem:
      "Groups organising around a shared need usually have the least access to software that was built with them in mind.",
    value:
      "We build practical digital products for shared use: tools a group can run themselves, without a technical team standing behind them.",
    points: ["Runs without an IT team", "Low cost to operate", "Made for shared use"],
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
      className={wrapperProps.className}
    >
      <div {...stickyProps} className={`${stickyProps.className} py-28 lg:py-0`}>
      <div className="shell w-full">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <SectionLabel>Who we build for</SectionLabel>
            <Heading
              lines={["Different people,", "the same starting point."]}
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
                      />
                      <span className="font-display text-[clamp(20px,2.3vw,27px)] font-light tracking-[-0.02em] text-muted transition-colors duration-400 group-hover:text-paper/80 group-data-[state=active]:text-paper">
                        {sec.label}
                      </span>
                      {/* One bar, one colour: the accent marks which sector is
                          open. Five sectors meant five hues before, and the
                          colour then told you nothing the position did not. */}
                      <span
                        aria-hidden
                        className="ml-auto h-[2px] w-10 origin-right scale-x-0 rounded-full bg-accent transition-transform duration-400 group-data-[state=active]:scale-x-100"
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
                  <p className="text-[13px] text-muted">The problem</p>
                  <p className="measure mt-3 text-[17px] leading-[1.65] text-paper/90">
                    {s.problem}
                  </p>
                  <p className="mt-8 text-[13px] text-muted">How we help</p>
                  <p className="measure mt-3 text-[17px] leading-[1.65] text-paper/90">
                    {s.value}
                  </p>
                  <motion.ul
                    className="mt-9 flex flex-wrap gap-1.5"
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
