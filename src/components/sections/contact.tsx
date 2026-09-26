"use client";

import { useActionState, useState } from "react";
import { sendContact, type ContactState } from "@/app/actions";
import { site } from "@/data/site";
import { SplitReveal } from "@/components/split-reveal";
import { Magnetic } from "@/components/magnetic";

const field =
  "peer w-full border-b border-line bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-muted/70";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="group relative flex flex-col gap-1">
      <span className="label transition-colors group-focus-within:text-accent">{label}</span>
      {children}
      <span aria-hidden className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-focus-within:scale-x-100" />
    </label>
  );
}

export function Contact() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section id="contact" className="container-x scroll-mt-20 py-24" aria-labelledby="contact-title">
      <span className="label">07 / Contact</span>
      <SplitReveal
        as="h2"
        id="contact-title"
        inView
        stagger={0.07}
        className="display mt-6 max-w-5xl text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
        tokens={[{ text: "Have an idea worth" }, { text: "building properly?", em: true, className: "text-accent" }]}
      />

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Magnetic strength={0.2}>
          <a href={`mailto:${site.email}`} className="link-underline inline-block text-xl md:text-3xl">
            {site.email} ↗
          </a>
        </Magnetic>
        <button
          onClick={copy}
          className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-fg hover:text-fg"
          aria-live="polite"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>

      <form action={action} className="mt-16 grid max-w-3xl gap-8 md:grid-cols-2" noValidate>
        <Field label="Name">
          <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </Field>
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
        </Field>
        <div className="md:col-span-2">
          <Field label="Message">
            <textarea name="message" required rows={4} className={`${field} resize-none`} placeholder="Tell me about the project, role or idea…" />
          </Field>
        </div>
        <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <div className="flex flex-wrap items-center gap-6 md:col-span-2">
          <Magnetic>
            <button type="submit" disabled={pending} className="btn btn-fill disabled:opacity-60">
              {pending ? "Sending…" : "Send message"} <span aria-hidden>↗</span>
            </button>
          </Magnetic>
          <p role="status" aria-live="polite" className={state?.ok ? "text-green-500" : "text-accent"}>
            {state?.message}
          </p>
        </div>
      </form>
    </section>
  );
}
