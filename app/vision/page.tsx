import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Philosophy } from "@/components/sections/Philosophy";
import { Vision } from "@/components/sections/Vision";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Our vision",
  description:
    "Sovereign Symbiotic Intelligence: the KVMSLabs philosophy, and the digital future we are working toward.",
};

export default function VisionPage() {
  return (
    <>
      <PageHeader
        label="Our vision"
        lines={["Technology should", "belong to everyone."]}
        intro="We are working toward a digital world where capable software is not a privilege, where the systems people depend on are intelligent, secure, interconnected and genuinely theirs. Our philosophy has a name: Sovereign Symbiotic Intelligence."
        tone="violet"
      />
      <Philosophy background={false} />
      <Vision />
      <FinalCTA />
    </>
  );
}
