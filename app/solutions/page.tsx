import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Solutions } from "@/components/sections/Solutions";
import { Principles } from "@/components/sections/Principles";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "How KVMSLabs software serves enterprises, businesses, government and institutions, education, communities and individuals.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        label="Solutions"
        lines={["The same foundation,", "shaped to the work."]}
        intro="A hospital, a school, a growing business and a single person have very different constraints and the same right to software that works. These are the places our technology is designed to serve, and what changes when it does."
        tone="amber"
      />
      <Solutions />
      <Principles />
      <FinalCTA />
    </>
  );
}
