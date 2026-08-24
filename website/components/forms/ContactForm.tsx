"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary-type";
import { enquiryTypes } from "@/lib/validation";
import { FieldLabel, TextInput, TextArea, Select } from "./Field";
import { AntiSpamFields } from "./AntiSpamFields";
import { CTASubmitButton } from "@/components/CTAButton";

export function ContactForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    formData.set("locale", locale);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: formData });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || dict.common.error.generic);
      setDone(true);
    } catch {
      setError(dict.common.error.generic);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl border border-route-green/30 bg-route-green/5 p-6 text-sm font-medium text-navy">
        {dict.contactPage.success}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <AntiSpamFields />
      <div>
        <FieldLabel>{dict.contactPage.enquiryTypeLabel}</FieldLabel>
        <Select name="enquiryType" required defaultValue="BUSINESS">
          {enquiryTypes.map((t) => (
            <option key={t} value={t}>
              {dict.contactPage.enquiryTypes[t]}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <FieldLabel>{dict.quoteForm.fields.name}</FieldLabel>
        <TextInput name="name" required />
      </div>
      <div>
        <FieldLabel optional={dict.common.optional}>{dict.quoteForm.fields.company}</FieldLabel>
        <TextInput name="company" />
      </div>
      <div>
        <FieldLabel>{dict.quoteForm.fields.email}</FieldLabel>
        <TextInput type="email" name="email" required />
      </div>
      <div>
        <FieldLabel optional={dict.common.optional}>{dict.quoteForm.fields.mobile}</FieldLabel>
        <TextInput type="tel" name="mobile" />
      </div>
      <div>
        <FieldLabel>{dict.quoteForm.fields.notes}</FieldLabel>
        <TextArea name="message" required rows={5} />
      </div>
      {error && <p className="text-sm font-medium text-signal-red">{error}</p>}
      <CTASubmitButton disabled={submitting}>{submitting ? "…" : dict.cta.sendMessage}</CTASubmitButton>
    </form>
  );
}
