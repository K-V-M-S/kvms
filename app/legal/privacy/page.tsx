import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How KVMSLabs handles personal information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Legal"
      title={["Privacy policy"]}
      intro="How KVMSLabs collects, uses and protects personal information. Last updated: add date."
      sections={[
        {
          heading: "What we collect",
          body: ["Describe the categories of personal data collected through this site and your products, and how each is collected."],
        },
        {
          heading: "How we use it",
          body: ["State the purposes and the lawful basis for each category of processing."],
        },
        {
          heading: "Who we share it with",
          body: ["List processors, sub-processors and any transfers outside your jurisdiction."],
        },
        {
          heading: "How long we keep it",
          body: ["State retention periods, or the criteria used to determine them."],
        },
        {
          heading: "Your rights",
          body: ["Describe access, correction, deletion, portability and objection rights, and how to exercise them."],
        },
        {
          heading: "Contact",
          body: ["Name the data controller and give a contact address for privacy enquiries."],
        },
      ]}
    />
  );
}
