"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import {
  RippleButton,
  RippleButtonRipples,
} from "@animate-ui/react/primitives/buttons/ripple";
import { site } from "@/lib/site";
import { duration, ease, spring } from "@/lib/motion";

/* No backend is wired up yet: submitting opens the visitor's mail client with
   the message composed. Replace `handleSubmit` with a POST to your endpoint
   (or a form service) when one exists. */

type FieldSpec = {
  name: string;
  label: string;
  placeholder: string;
  required: boolean;
  half?: boolean;
  type?: string;
};

const fields: FieldSpec[] = [
  { name: "name", label: "Your name", placeholder: "Jane Doe", required: true, half: true },
  { name: "org", label: "Organisation", placeholder: "Where you work", required: false, half: true },
  { name: "email", label: "Email", placeholder: "you@example.com", required: true, type: "email" },
];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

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
    <motion.form
      onSubmit={handleSubmit}
      className="grid gap-5"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
      initial="hidden"
      animate="show"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields
          .filter((f) => f.half)
          .map((f) => (
            <Field key={f.name} field={f} focused={focused} setFocused={setFocused} />
          ))}
      </div>
      {fields
        .filter((f) => !f.half)
        .map((f) => (
          <Field key={f.name} field={f} focused={focused} setFocused={setFocused} />
        ))}

      <motion.div variants={item}>
        <label htmlFor="message" className="mb-2 block text-[14px] text-muted">
          What are you trying to solve?
        </label>
        <div className="relative">
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            onFocus={() => setFocused("message")}
            onBlur={() => setFocused(null)}
            className="w-full resize-y rounded-lg border border-line bg-ink-2 px-4 py-3.5 text-[15.5px] text-paper outline-none placeholder:text-muted/70"
            placeholder="A few sentences about the problem is plenty to start."
          />
          <Underline on={focused === "message"} />
        </div>
      </motion.div>

      <motion.div variants={item} className="flex flex-wrap items-center gap-4">
        <RippleButton
          type="submit"
          hoverScale={1.03}
          tapScale={0.97}
          className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-paper px-7 py-3.5 text-[15px] font-medium text-ink"
        >
          <RippleButtonRipples color="rgba(4,6,14,0.22)" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={sent ? "sent" : "send"}
              className="inline-flex items-center gap-2.5"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: duration.quick, ease: ease.out }}
            >
              {sent ? "Message composed" : "Send message"}
              {sent ? (
                <Check size={16} />
              ) : (
                <ArrowRight
                  size={16}
                  className="transition-transform duration-400 group-hover:translate-x-1"
                />
              )}
            </motion.span>
          </AnimatePresence>
        </RippleButton>

        <p role="status" className="text-[14px] text-muted">
          {sent
            ? "Your mail client should be open with the message ready to send."
            : "This opens your mail client with the message composed."}
        </p>
      </motion.div>
    </motion.form>
  );
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
};

/** The focus ring grows from the centre instead of switching on. */
function Underline({ on }: { on: boolean }) {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-center rounded-full bg-gradient-to-r from-blue via-blue-soft to-teal"
      initial={false}
      animate={{ scaleX: on ? 1 : 0, opacity: on ? 1 : 0 }}
      transition={spring.soft}
    />
  );
}

function Field({
  field,
  focused,
  setFocused,
}: {
  field: FieldSpec;
  focused: string | null;
  setFocused: (v: string | null) => void;
}) {
  return (
    <motion.div variants={item}>
      <label htmlFor={field.name} className="mb-2 block text-[14px] text-muted">
        {field.label}
        {!field.required && <span className="text-muted/60"> (optional)</span>}
      </label>
      <div className="relative">
        <input
          id={field.name}
          name={field.name}
          type={field.type ?? "text"}
          required={field.required}
          placeholder={field.placeholder}
          onFocus={() => setFocused(field.name)}
          onBlur={() => setFocused(null)}
          className="w-full rounded-lg border border-line bg-ink-2 px-4 py-3.5 text-[15.5px] text-paper outline-none placeholder:text-muted/70"
        />
        <Underline on={focused === field.name} />
      </div>
    </motion.div>
  );
}
