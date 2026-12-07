import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell KVMSLabs what you are trying to solve. If we can help make it easier, we will show you how we would start.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        lines={["Let's build something", "together."]}
        intro="Tell us what you are trying to solve, whether it is something small you run into every day or something your whole team works around. If we can help make it easier, we will show you how we would start. If we cannot, we will say so."
      />

      <section className="py-20 lg:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <ContactForm />

          <aside className="space-y-10">
            <div>
              <h2 className="text-[14px] text-muted">Direct</h2>
              <ul className="mt-4 space-y-2 text-[16px] text-paper/90">
                <li>
                  <a href={`mailto:${site.contact.email}`} className="ulink">
                    {site.contact.email}
                  </a>
                </li>
                <li>{site.contact.phone}</li>
              </ul>
            </div>
            <div>
              <h2 className="text-[14px] text-muted">Office</h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-paper/90">
                {site.contact.address}
              </p>
            </div>
            <div>
              <h2 className="text-[14px] text-muted">Elsewhere</h2>
              <ul className="mt-4 flex flex-wrap gap-5 text-[16px]">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="ulink text-paper/90">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
