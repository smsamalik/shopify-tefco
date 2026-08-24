"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary-type";
import { FieldLabel, TextInput, Select, CheckboxRow, FieldGrid } from "./Field";
import { AntiSpamFields } from "./AntiSpamFields";
import { CTASubmitButton } from "@/components/CTAButton";
import { SuccessCard } from "./SuccessCard";
import { attachmentKinds } from "@/lib/validation";

const STEP_COUNT = 4;

export function OperatorWizard({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const f = dict.operatorForm.fields;

  const [values, setValues] = useState({
    fullName: "",
    idNumber: "",
    nationality: "",
    mobile: "",
    email: "",
    city: "",
    ownershipStatus: "",
    vehicleCategory: "",
    make: "",
    model: "",
    year: "",
    plateNumber: "",
    registrationExpiry: "",
    insuranceExpiry: "",
    operatingCard: "",
    trailerType: "",
    preferredRoutes: "",
    vehicleCount: "",
    driverAvailability: "",
  });

  function set<K extends keyof typeof values>(key: K, v: (typeof values)[K]) {
    setValues((prev) => ({ ...prev, [key]: v }));
  }

  async function handleFinalSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    formData.set("locale", locale);
    try {
      const res = await fetch("/api/operators", { method: "POST", body: formData });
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
        title={dict.operatorForm.success.title}
        body={dict.operatorForm.success.body}
        referenceLabel={dict.operatorForm.success.referenceLabel}
        reference={reference}
        startOverLabel={dict.cta.startOver}
        startOverHref={`/${locale}/owner-operators/apply`}
        downloadLabel={dict.cta.downloadSummary}
      />
    );
  }

  const stepLabels = [
    dict.operatorForm.steps.personal,
    dict.operatorForm.steps.vehicle,
    dict.operatorForm.steps.documents,
    dict.operatorForm.steps.consent,
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        {stepLabels.map((label, i) => {
          const n = i + 1;
          const active = n === step;
          const done = n < step;
          return (
            <li key={label} className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  active ? "bg-route-blue text-white" : done ? "bg-route-green text-white" : "bg-line text-muted"
                }`}
              >
                {n}
              </span>
              <span className={active ? "text-navy" : "text-muted"}>{label}</span>
              {n < stepLabels.length && <span className="mx-1 h-px w-4 bg-line" />}
            </li>
          );
        })}
      </ol>

      <form
        onSubmit={(e) => (step === STEP_COUNT ? handleFinalSubmit(e) : e.preventDefault())}
        className="mt-8 rounded-2xl border border-line bg-white p-6 md:p-8"
      >
        <AntiSpamFields />
        {Object.entries(values).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}

        {step === 1 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 text-lg font-bold text-navy">{dict.operatorForm.steps.personal}</legend>
            <FieldGrid>
              <Field label={f.fullName}>
                <TextInput value={values.fullName} onChange={(e) => set("fullName", e.target.value)} required />
              </Field>
              <Field label={f.idNumber}>
                <TextInput value={values.idNumber} onChange={(e) => set("idNumber", e.target.value)} required />
              </Field>
              <Field label={f.nationality}>
                <TextInput value={values.nationality} onChange={(e) => set("nationality", e.target.value)} required />
              </Field>
              <Field label={f.city}>
                <TextInput value={values.city} onChange={(e) => set("city", e.target.value)} required />
              </Field>
              <Field label={f.mobile}>
                <TextInput type="tel" value={values.mobile} onChange={(e) => set("mobile", e.target.value)} required />
              </Field>
              <Field label={f.email}>
                <TextInput type="email" value={values.email} onChange={(e) => set("email", e.target.value)} required />
              </Field>
            </FieldGrid>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 text-lg font-bold text-navy">{dict.operatorForm.steps.vehicle}</legend>
            <FieldGrid>
              <Field label={f.ownershipStatus} optional={dict.common.optional}>
                <TextInput value={values.ownershipStatus} onChange={(e) => set("ownershipStatus", e.target.value)} />
              </Field>
              <Field label={f.vehicleCategory} optional={dict.common.optional}>
                <TextInput value={values.vehicleCategory} onChange={(e) => set("vehicleCategory", e.target.value)} />
              </Field>
              <Field label={f.make} optional={dict.common.optional}>
                <TextInput value={values.make} onChange={(e) => set("make", e.target.value)} />
              </Field>
              <Field label={f.model} optional={dict.common.optional}>
                <TextInput value={values.model} onChange={(e) => set("model", e.target.value)} />
              </Field>
              <Field label={f.year} optional={dict.common.optional}>
                <TextInput value={values.year} onChange={(e) => set("year", e.target.value)} />
              </Field>
              <Field label={f.plateNumber} optional={dict.common.optional}>
                <TextInput value={values.plateNumber} onChange={(e) => set("plateNumber", e.target.value)} />
              </Field>
              <Field label={f.registrationExpiry} optional={dict.common.optional}>
                <TextInput type="date" value={values.registrationExpiry} onChange={(e) => set("registrationExpiry", e.target.value)} />
              </Field>
              <Field label={f.insuranceExpiry} optional={dict.common.optional}>
                <TextInput type="date" value={values.insuranceExpiry} onChange={(e) => set("insuranceExpiry", e.target.value)} />
              </Field>
              <Field label={f.operatingCard} optional={dict.common.optional}>
                <TextInput value={values.operatingCard} onChange={(e) => set("operatingCard", e.target.value)} />
              </Field>
              <Field label={f.trailerType} optional={dict.common.optional}>
                <TextInput value={values.trailerType} onChange={(e) => set("trailerType", e.target.value)} />
              </Field>
              <Field label={f.preferredRoutes} optional={dict.common.optional}>
                <TextInput value={values.preferredRoutes} onChange={(e) => set("preferredRoutes", e.target.value)} />
              </Field>
              <Field label={f.vehicleCount} optional={dict.common.optional}>
                <TextInput value={values.vehicleCount} onChange={(e) => set("vehicleCount", e.target.value)} />
              </Field>
              <Field label={f.driverAvailability} optional={dict.common.optional}>
                <Select value={values.driverAvailability} onChange={(e) => set("driverAvailability", e.target.value)}>
                  <option value="">—</option>
                  <option value="self">{locale === "ar" ? "أقود بنفسي" : "I drive myself"}</option>
                  <option value="employed">{locale === "ar" ? "لدي سائق موظف" : "I employ a driver"}</option>
                  <option value="both">{locale === "ar" ? "كلاهما" : "Both"}</option>
                </Select>
              </Field>
            </FieldGrid>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 text-lg font-bold text-navy">{dict.operatorForm.documents.title}</legend>
            <p className="text-sm text-muted">{dict.operatorForm.documents.body}</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {attachmentKinds.map((kind) => (
                <div key={kind}>
                  <FieldLabel optional={kind === "other" ? dict.common.optional : undefined}>
                    {dict.operatorForm.documents.types[kind]}
                  </FieldLabel>
                  <input
                    type="file"
                    name={`document_${kind}`}
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    multiple={kind === "vehicle_photo" || kind === "other"}
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-xs"
                  />
                </div>
              ))}
            </div>
            <p className="rounded-lg bg-paper p-4 text-xs leading-relaxed text-muted">
              {dict.operatorForm.documents.secureNote}
            </p>
          </fieldset>
        )}

        {step === 4 && (
          <fieldset className="flex flex-col gap-4">
            <legend className="mb-1 text-lg font-bold text-navy">{dict.operatorForm.steps.consent}</legend>
            <CheckboxRow name="consentAccuracy" required>
              {dict.operatorForm.consent.accuracy}
            </CheckboxRow>
            <CheckboxRow name="consentVerification" required>
              {dict.operatorForm.consent.verification}
            </CheckboxRow>
            <CheckboxRow name="consentPrivacy" required>
              {dict.operatorForm.consent.privacy}
            </CheckboxRow>
            <CheckboxRow name="consentNoGuarantee" required>
              {dict.operatorForm.consent.noGuarantee}
            </CheckboxRow>
          </fieldset>
        )}

        {error && <p className="mt-4 text-sm font-medium text-signal-red">{error}</p>}

        <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1}
            className="rounded-lg px-5 py-2.5 text-sm font-semibold text-navy disabled:opacity-0"
          >
            {dict.cta.back}
          </button>
          {step < STEP_COUNT ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEP_COUNT, s + 1))}
              className="rounded-lg bg-route-blue px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0559b8]"
            >
              {dict.cta.next}
            </button>
          ) : (
            <CTASubmitButton disabled={submitting}>
              {submitting ? "…" : dict.cta.submitApplication}
            </CTASubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({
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
