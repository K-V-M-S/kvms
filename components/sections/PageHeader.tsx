import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Threads from "@/components/vendor/reactbits/Threads";

const tones = {
  blue: { line: "#2f6fd0", accent: "#5aa3ff", glow: "rgba(28,124,240,.18)" },
  teal: { line: "#13a583", accent: "#4fe0bd", glow: "rgba(15,191,147,.16)" },
  amber: { line: "#d98a2b", accent: "#ffc46b", glow: "rgba(247,148,30,.14)" },
  violet: { line: "#6b47c8", accent: "#a78bff", glow: "rgba(123,79,232,.18)" },
} as const;

export function PageHeader({
  label,
  lines,
  intro,
  tone = "blue",
}: {
  label: string;
  lines: string[];
  intro: string;
  tone?: keyof typeof tones;
}) {
  const t = tones[tone];

  return (
    <section className="relative isolate grain overflow-hidden border-b border-line pb-20 pt-[150px] lg:pb-28 lg:pt-[190px]">
      {/* Threads runs behind the header, keyed to the page's own accent. */}
      <div aria-hidden className="absolute inset-0 -z-20 opacity-60">
        <Threads
          color={t.line}
          accentColor={t.accent}
          amplitude={1.2}
          distance={0.38}
          lineCount={58}
          speed={0.4}
          thickness={0.5}
          softness={1.6}
          angle={14}
          brightness={1.1}
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            `radial-gradient(70% 80% at 20% 40%, rgba(4,6,14,.9), rgba(4,6,14,.5) 55%, transparent 75%),` +
            `radial-gradient(60% 70% at 15% 0%, ${t.glow}, transparent 70%)`,
        }}
      />
      <div className="shell relative">
        <SectionLabel tone={tone}>{label}</SectionLabel>
        <Heading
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
