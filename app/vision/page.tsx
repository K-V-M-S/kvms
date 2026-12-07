import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Philosophy } from "@/components/sections/Philosophy";
import { Vision } from "@/components/sections/Vision";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Our vision",
  description:
    "The KVMSLabs philosophy: technology should be useful, accessible and built to solve real problems. Often the best innovation is making something difficult easier.",
};

export default function VisionPage() {
  return (
    <>
      <PageHeader
        label="Our vision"
        lines={["Useful technology,", "within reach."]}
        intro="We believe great technology is not necessarily complicated technology. Often the best innovation on offer is taking something difficult and making it easier. That is what we work on, and we want the result to be within reach of far more people than it usually is."
      />
      <Philosophy background={false} />
      <Vision />
      <FinalCTA />
    </>
  );
}
