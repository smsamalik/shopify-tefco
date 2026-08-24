"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary-type";
import { TextInput, FieldLabel } from "./forms/Field";
import { CTASubmitButton } from "./CTAButton";
import { shipmentStatusLabel } from "@/lib/status-labels";

type Result = {
  reference: string;
  status: string;
  pickupCity: string;
  deliveryCity: string;
  updatedAt: string;
  kind: string;
};

export function TrackLookup({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setResult(null);
    const fd = new FormData(e.currentTarget);
    const reference = String(fd.get("reference") || "");
    const email = String(fd.get("email") || "");
    try {
      const res = await fetch(`/api/track?reference=${encodeURIComponent(reference)}&email=${encodeURIComponent(email)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setResult(json);
    } catch {
      setError(dict.trackPage.placeholderNote);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-white p-6 md:p-8">
        <div>
          <FieldLabel>{dict.trackPage.referenceLabel}</FieldLabel>
          <TextInput name="reference" required placeholder="PCL-BK-XXXXXX" />
        </div>
        <div className="mt-4">
          <FieldLabel>{dict.quoteForm.fields.email}</FieldLabel>
          <TextInput type="email" name="email" required />
        </div>
        <CTASubmitButton disabled={submitting} className="mt-6 w-full">
          {submitting ? "…" : dict.cta.trackShipment}
        </CTASubmitButton>
        {error && <p className="mt-4 text-sm text-muted">{error}</p>}
      </form>

      {result && (
        <div className="mt-6 rounded-xl border border-line bg-paper p-6">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">{result.reference}</div>
          <div className="mt-1 text-lg font-bold text-navy">{shipmentStatusLabel(result.status, locale)}</div>
          <div className="mt-2 text-sm text-ink">
            {result.pickupCity} → {result.deliveryCity}
          </div>
        </div>
      )}
    </div>
  );
}
