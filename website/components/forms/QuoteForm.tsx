"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary-type";
import { FieldLabel, TextInput, TextArea, Select, FieldGrid } from "./Field";
import { AntiSpamFields } from "./AntiSpamFields";
import { CTASubmitButton } from "@/components/CTAButton";
import { SuccessCard } from "./SuccessCard";

export function QuoteForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const f = dict.quoteForm.fields;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    formData.set("locale", locale);
    try {
      const res = await fetch("/api/quotes", { method: "POST", body: formData });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || dict.common.error.generic);
      setReference(json.reference);
    } catch {
      setError(dict.common.error.generic);
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) {
    return (
      <SuccessCard
        title={dict.quoteForm.success.title}
        body={dict.quoteForm.success.body}
        referenceLabel={dict.quoteForm.success.referenceLabel}
        reference={reference}
        startOverLabel={dict.cta.startOver}
        startOverHref={`/${locale}/quote`}
        downloadLabel={dict.cta.downloadSummary}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-6 md:p-8">
      <AntiSpamFields />
      <FieldGrid>
        <FieldRow label={f.pickupCity}>
          <TextInput name="pickupCity" required />
        </FieldRow>
        <FieldRow label={f.deliveryCity}>
          <TextInput name="deliveryCity" required />
        </FieldRow>
        <FieldRow label={f.shipmentType}>
          <Select name="shipmentType" required defaultValue="ftl">
            <option value="ftl">{dict.bookingForm.fields.ftl}</option>
            <option value="ltl">{dict.bookingForm.fields.ltl}</option>
          </Select>
        </FieldRow>
        <FieldRow label={f.vehicleType}>
          <TextInput name="vehicleType" />
        </FieldRow>
        <FieldRow label={f.cargoDescription}>
          <TextInput name="cargoDescription" />
        </FieldRow>
        <FieldRow label={f.weightOrSize}>
          <TextInput name="weightOrSize" />
        </FieldRow>
        <FieldRow label={f.requiredDate}>
          <TextInput type="date" name="requiredDate" />
        </FieldRow>
        <FieldRow label={f.name}>
          <TextInput name="name" required />
        </FieldRow>
        <FieldRow label={f.company} optional={dict.common.optional}>
          <TextInput name="company" />
        </FieldRow>
        <FieldRow label={f.mobile}>
          <TextInput type="tel" name="mobile" required />
        </FieldRow>
        <FieldRow label={f.email}>
          <TextInput type="email" name="email" required />
        </FieldRow>
      </FieldGrid>
      <div className="mt-5">
        <FieldLabel optional={dict.common.optional}>{f.notes}</FieldLabel>
        <TextArea name="notes" />
      </div>

      {error && <p className="mt-4 text-sm font-medium text-signal-red">{error}</p>}

      <CTASubmitButton disabled={submitting} className="mt-6 w-full">
        {submitting ? "…" : dict.cta.submit}
      </CTASubmitButton>
    </form>
  );
}

function FieldRow({
  label,
  optional,
  children,
}: {
  label: string;
  optional?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <FieldLabel optional={optional}>{label}</FieldLabel>
      {children}
    </div>
  );
}
