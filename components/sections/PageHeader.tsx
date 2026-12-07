import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import PatternWaves from "@/components/vendor/reactbits/PatternWaves";

/* The dot field is quiet until the pointer passes over it, then it bulges
   like a lens. It used to be tinted a different hue per page, which made the
   header the loudest colour on a page that has no hero globe to justify it.
   It is a light step of the neutral ramp now, the same on every page, so the
   texture reads as the material of the site rather than as decoration. It is
   a mid step rather than a light one: the pastel tints it replaced were dark
   enough to sit under a headline, and a light grey at the same opacity is
   not. */
export const FIELD = "#6b7799";

export function PageHeader({
  label,
  lines,
  intro,
}: {
  label: string;
  lines: string[];
  intro: string;
}) {
  return (
    <section className="relative isolate grain overflow-hidden pb-16 pt-[136px] lg:pb-24 lg:pt-[168px]">
      {/* A lit halftone surface: the material the pages are cut from. */}
      <div aria-hidden className="absolute inset-0 -z-20">
        <PatternWaves
          preset="silk"
          color={FIELD}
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
            /* The words get a calm side and the texture gets the other,
               rather than the headline sitting on top of a moving halftone.
               A radial scrim could not do this: the field's bright lobes
               travel, so the quiet area has to be the whole text column. */
            `linear-gradient(to right, rgba(4,6,14,.94) 0%, rgba(4,6,14,.88) 32%, rgba(4,6,14,.42) 58%, rgba(4,6,14,.08) 78%, transparent 92%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-t from-ink to-transparent"
      />
      <div className="shell relative">
        <SectionLabel>{label}</SectionLabel>
        <Heading
          as="h1"
          lines={lines}
          className="display mt-7 text-[clamp(30px,4.2vw,56px)] text-paper"
        />
        <p className="measure mt-7 text-[16px] leading-[1.7] text-muted">
          {intro}
        </p>
      </div>
    </section>
  );
}
