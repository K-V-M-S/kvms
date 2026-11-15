import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "The terms that apply to the KVMSLabs website and services.",
};

export default function TermsPage() {
  return (
    <LegalPage
      label="Legal"
      title={["Terms and", "conditions"]}
      intro="The terms that apply to this website and to the services KVMSLabs provides. Last updated: add date."
      sections={[
        { heading: "Using this site", body: ["Set out acceptable use of the website and its content."] },
        { heading: "Intellectual property", body: ["State what KVMSLabs owns and what visitors may do with it."] },
        { heading: "Services and agreements", body: ["Explain that product and service engagements are governed by their own agreements."] },
        { heading: "Liability", body: ["Set out limitations of liability and any warranties given or excluded."] },
        { heading: "Changes", body: ["Explain how and when these terms may change."] },
        { heading: "Governing law", body: ["Name the governing law and the jurisdiction for disputes."] },
      ]}
    />
  );
}
