import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Particles from "@/components/vendor/reactbits/Particles";

/* Each page keeps its own accent, but every palette carries the hero's pale
   blue and a warm mote, so the headers read as the same world as the globe. */
const tones = {
  blue: { dots: ["#e8f1ff", "#5aa3ff", "#1c7cf0", "#f7941e"], glow: "rgba(28,124,240,.16)" },
  teal: { dots: ["#e8f1ff", "#4fe0bd", "#0fbf93", "#f7941e"], glow: "rgba(15,191,147,.14)" },
  amber: { dots: ["#fff0db", "#ffc46b", "#f7941e", "#5aa3ff"], glow: "rgba(247,148,30,.13)" },
  violet: { dots: ["#e8f1ff", "#a78bff", "#7b4fe8", "#f7941e"], glow: "rgba(123,79,232,.16)" },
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
    <section className="relative isolate grain overflow-hidden border-b border-line pb-16 pt-[136px] lg:pb-24 lg:pt-[168px]">
      {/* The same dot language as the hero, keyed to this page's accent. */}
      <div aria-hidden className="absolute inset-0 -z-20">
        <Particles
          particleColors={[...t.dots]}
          particleCount={1500}
          particleSpread={12}
          particleBaseSize={82}
          sizeRandomness={0.85}
          speed={0.09}
          cameraDistance={18}
          glow={0.8}
          twinkle={0.45}
          moveParticlesOnHover
          particleHoverFactor={0.6}
          clickBurst={false}
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            `radial-gradient(58% 68% at 24% 46%, rgba(4,6,14,.72), rgba(4,6,14,.3) 60%, transparent 80%),` +
            `radial-gradient(60% 70% at 15% 0%, ${t.glow}, transparent 70%)`,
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
