import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Solutions } from "@/components/sections/Solutions";
import { Principles } from "@/components/sections/Principles";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Who KVMSLabs builds for: individuals, organisations, educators, developers and communities, and what changes when the software actually fits.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        label="Solutions"
        lines={["Built for the people", "who will use it."]}
        intro="A person at home, a team at work, a teacher, a developer and a community group have very different days and the same need for software that actually fits. These are the people we build for, and what changes when we get it right."
      />
      <Solutions />
      <Principles />
      <FinalCTA />
    </>
  );
}
