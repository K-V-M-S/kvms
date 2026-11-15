"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

/* No backend is wired up yet: submitting opens the visitor's mail client with
   the message composed. Replace `handleSubmit` with a POST to your endpoint
   (or a form service) when one exists. */

const field =
  "w-full rounded-lg border border-line bg-ink-2 px-4 py-3.5 text-[15.5px] text-paper placeholder:text-muted/70 transition-colors duration-300 focus:border-blue-soft/60";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `Enquiry from ${String(data.get("name") || "the KVMSLabs site")}`
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nOrganisation: ${data.get("org")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-[14px] text-muted">
            Your name
          </label>
          <input id="name" name="name" required className={field} placeholder="Jane Doe" />
        </div>
        <div>
          <label htmlFor="org" className="mb-2 block text-[14px] text-muted">
            Organisation <span className="text-muted/60">(optional)</span>
          </label>
          <input id="org" name="org" className={field} placeholder="Where you work" />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-[14px] text-muted">
          Email
        </label>
        <input id="email" name="email" type="email" required className={field} placeholder="you@example.com" />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-[14px] text-muted">
          What are you trying to solve?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className={`${field} resize-y`}
          placeholder="A few sentences about the problem is plenty to start."
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="group inline-flex items-center gap-2.5 rounded-full bg-paper px-7 py-3.5 text-[15px] font-medium text-ink transition-all duration-400 hover:-translate-y-px hover:shadow-[0_16px_50px_-18px_rgba(238,242,251,.65)]"
        >
          Send message
          <ArrowRight size={16} className="transition-transform duration-400 group-hover:translate-x-1" />
        </button>
        <p role="status" className="text-[14px] text-muted">
          {sent
            ? "Your mail client should be open with the message ready to send."
            : "This opens your mail client with the message composed."}
        </p>
      </div>
    </form>
  );
}
