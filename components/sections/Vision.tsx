"use client";

import { Heading } from "@/components/ui/Heading";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Vision() {
  return (
    <section className="relative isolate overflow-hidden py-32 lg:py-44">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(90,163,255,.7), transparent)",
        }}
      />

      <div className="shell text-center">
        <SectionLabel center>
          Our vision
        </SectionLabel>
        <Heading
          lines={["Making difficult", "things easier."]}
          className="display mx-auto mt-7 text-[clamp(38px,7vw,92px)] text-paper"
        />
        <p className="measure mx-auto mt-9 text-[17px] leading-[1.75] text-muted">
          We believe great technology is not necessarily complicated
          technology. Sometimes the best innovation on offer is simply taking
          something difficult and making it easier, for the person at home, the
          team at work, the teacher, the developer and the group organising
          something together.
        </p>
        <p className="measure mx-auto mt-6 text-[17px] leading-[1.75] text-paper/85">
          That is the work: understand a real problem, then turn it into
          something people can genuinely use.
        </p>
      </div>
    </section>
  );
}
