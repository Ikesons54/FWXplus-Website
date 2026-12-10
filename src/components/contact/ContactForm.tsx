"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/config/site";
import { budgets, inquiryTypes, MESSAGE_MAX, parseContact, timelines, type ContactErrors } from "@/lib/contact";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "mt-2 block w-full rounded-md border bg-white px-4 py-3 text-base text-ink placeholder:text-slate focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20";

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-heading text-sm font-semibold text-navy">
        {label}
        {required ? <span className="text-gold-deep"> *</span> : <span className="font-normal text-slate"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [messageLength, setMessageLength] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const border = (key: keyof ContactErrors) => (errors[key] ? "border-red-600" : "border-border-grey");
  const describedBy = (key: keyof ContactErrors) => (errors[key] ? `${key}-error` : undefined);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const { errors: found } = parseContact(raw);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(raw),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
        form.reset();
        setMessageLength(0);
        setStatus("success");
      } else {
        if (body.errors) setErrors(body.errors);
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="rounded-md border-t-4 border-gold bg-light-grey p-8 focus:outline-none">
        <h2 className="font-heading text-2xl font-semibold text-navy">Your inquiry has been received.</h2>
        <p className="mt-3 text-base leading-relaxed text-charcoal">
          Thank you for contacting FWXplus. Your message has been submitted successfully.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded font-heading text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="form-intro">
      <div>
        <h2 className="font-heading text-2xl font-semibold text-navy">Tell us what you have in mind.</h2>
        <p id="form-intro" className="mt-2 text-base text-charcoal">
          Share the details below so we can better understand your inquiry.
        </p>
      </div>

      {hasErrors && status !== "error" && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-md border border-red-600 bg-red-50 p-4 text-sm font-medium text-red-800 focus:outline-none">
          Please review the highlighted fields.
        </div>
      )}

      {status === "error" && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-md border border-red-600 bg-red-50 p-5 focus:outline-none">
          <p className="font-heading text-base font-semibold text-red-800">We couldn’t submit your inquiry.</p>
          <p className="mt-2 text-sm leading-relaxed text-red-800">
            Something went wrong while submitting your message. Please review the form and try again. If the issue continues, email us
            directly at{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline">
              {site.email}
            </a>
            .
          </p>
        </div>
      )}

      {/* Honeypot: hidden from people and screen readers, catches simple bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" required error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" placeholder="Your full name"
            aria-invalid={!!errors.name} aria-describedby={describedBy("name")} className={`${inputClass} ${border("name")}`} />
        </Field>
        <Field id="email" label="Email address" required error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="name@example.com"
            aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className={`${inputClass} ${border("email")}`} />
        </Field>
      </div>

      <Field id="inquiryType" label="Inquiry type" required error={errors.inquiryType}>
        <select id="inquiryType" name="inquiryType" defaultValue=""
          aria-invalid={!!errors.inquiryType} aria-describedby={describedBy("inquiryType")} className={`${inputClass} ${border("inquiryType")}`}>
          <option value="" disabled>Select an inquiry type</option>
          {inquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </Field>

      <Field id="message" label="Message" required error={errors.message}>
        <textarea id="message" name="message" rows={6} maxLength={MESSAGE_MAX + 500}
          placeholder="Tell us about your project, idea, challenge or inquiry."
          onChange={(e) => setMessageLength(e.target.value.length)}
          aria-invalid={!!errors.message} aria-describedby={["message-count", describedBy("message")].filter(Boolean).join(" ")}
          className={`${inputClass} ${border("message")}`} />
        <p id="message-count" className={`mt-1 text-right text-xs ${messageLength > MESSAGE_MAX ? "text-red-700" : "text-slate"}`}>
          {messageLength.toLocaleString()} / {MESSAGE_MAX.toLocaleString()}
        </p>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="organization" label="Organization">
          <input id="organization" name="organization" type="text" autoComplete="organization" placeholder="Company or organization name"
            className={`${inputClass} border-border-grey`} />
        </Field>
        <Field id="website" label="Website">
          <input id="website" name="website" type="url" autoComplete="url" placeholder="https://example.com"
            className={`${inputClass} border-border-grey`} />
        </Field>
        <Field id="budget" label="Estimated budget">
          <select id="budget" name="budget" defaultValue="" className={`${inputClass} border-border-grey`}>
            <option value="">Select a range</option>
            {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </Field>
        <Field id="timeline" label="Expected timeline">
          <select id="timeline" name="timeline" defaultValue="" className={`${inputClass} border-border-grey`}>
            <option value="">Select a timeline</option>
            {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
      </div>

      <p className="text-sm leading-relaxed text-slate">
        By submitting this form, you acknowledge that the information you provide will be processed to respond to your inquiry in
        accordance with our{" "}
        <Link href="/privacy" className="font-semibold text-navy underline decoration-gold underline-offset-2">Privacy Policy</Link>.
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-11 items-center justify-center rounded-md bg-gold px-6 py-3 font-heading text-sm font-semibold text-navy transition-colors hover:bg-[#e0bd4d] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Send Inquiry"}
      </button>
    </form>
  );
}
