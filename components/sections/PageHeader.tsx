import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function PageHeader({
  label,
  lines,
  intro,
  tone = "blue",
}: {
  label: string;
  lines: string[];
  intro: string;
  tone?: "blue" | "teal" | "amber" | "violet";
}) {
  const glow = {
    blue: "rgba(28,124,240,.18)",
    teal: "rgba(15,191,147,.16)",
    amber: "rgba(247,148,30,.14)",
    violet: "rgba(123,79,232,.18)",
  }[tone];

  return (
    <section className="relative isolate grain overflow-hidden border-b border-line pb-20 pt-[150px] lg:pb-28 lg:pt-[190px]">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(60% 70% at 15% 0%, ${glow}, transparent 70%)`,
        }}
      />
      <div className="shell">
        <SectionLabel tone={tone}>{label}</SectionLabel>
        <AnimatedHeading
          as="h1"
          lines={lines}
          className="display mt-7 text-[clamp(38px,6.6vw,88px)] text-paper"
        />
        <p className="measure mt-8 text-[17.5px] leading-[1.7] text-muted">
          {intro}
        </p>
      </div>
    </section>
  );
}
