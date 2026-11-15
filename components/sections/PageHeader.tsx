import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import PatternWaves from "@/components/vendor/reactbits/PatternWaves";

/* Each page keeps its own accent. The grid is quiet until the pointer passes
   over it, then it bulges like a lens. */
const tones = {
  blue: { from: "#1c7cf0", to: "#8fc0ff", glow: "#5aa3ff", wash: "rgba(28,124,240,.16)" },
  teal: { from: "#0fbf93", to: "#9af0da", glow: "#4fe0bd", wash: "rgba(15,191,147,.14)" },
  amber: { from: "#f7941e", to: "#ffd9a3", glow: "#ffc46b", wash: "rgba(247,148,30,.13)" },
  violet: { from: "#7b4fe8", to: "#cbb6ff", glow: "#a78bff", wash: "rgba(123,79,232,.16)" },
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
    <section className="relative isolate grain overflow-hidden pb-16 pt-[136px] lg:pb-24 lg:pt-[168px]">
      {/* A lit halftone surface, keyed to this page's accent. */}
      <div aria-hidden className="absolute inset-0 -z-20">
        <PatternWaves
          preset="silk"
          color={t.to}
          backgroundColor="#04060e"
          opacity={0.95}
          fade="edges"
          fadeSize={0.65}
          speed={0.5}
          interactive
          cursorSize={46}
          cursorStrength={0.55}
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            `radial-gradient(58% 68% at 24% 46%, rgba(4,6,14,.6), rgba(4,6,14,.22) 60%, transparent 80%),` +
            `radial-gradient(60% 70% at 15% 0%, ${t.wash}, transparent 70%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-t from-ink to-transparent"
      />
      <div className="shell relative">
        <SectionLabel tone={tone}>{label}</SectionLabel>
        <Heading
          as="h1"
          lines={lines}
          className="display mt-7 text-[clamp(30px,4.2vw,56px)] text-paper"
        />
        <p className="measure mt-7 text-[16.5px] leading-[1.7] text-muted">
          {intro}
        </p>
      </div>
    </section>
  );
}
