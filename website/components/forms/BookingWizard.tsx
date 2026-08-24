"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary-type";
import { FieldLabel, TextInput, TextArea, CheckboxRow, FieldGrid } from "./Field";
import { AntiSpamFields } from "./AntiSpamFields";
import { CTASubmitButton } from "@/components/CTAButton";
import { SuccessCard } from "./SuccessCard";
import { vehicleTypeSlugs } from "@/lib/validation";

const STEP_COUNT = 6;

export function BookingWizard({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const f = dict.bookingForm.fields;

  const [values, setValues] = useState({
    shipmentType: searchParams.get("shipmentType") || "ftl",
    pickupCity: searchParams.get("pickupCity") || "",
    pickupAddress: "",
    deliveryCity: searchParams.get("deliveryCity") || "",
    deliveryAddress: "",
    additionalStops: "",
    pickupDate: searchParams.get("pickupDate") || "",
    timeWindow: "",
    cargoDescription: "",
    cargoCategory: searchParams.get("cargoCategory") || "",
    itemCount: "",
    weight: searchParams.get("weight") || "",
    dimensions: "",
    vehicleType: searchParams.get("vehicleType") || "recommend",
    customerType: "individual",
    companyName: "",
    contactName: "",
    mobile: searchParams.get("mobile") || "",
    email: "",
    vatNumber: "",
    poNumber: "",
    hazardousDetails: "",
    specialInstructions: "",
  });

  const [flags, setFlags] = useState({
    stackable: false,
    fragile: false,
    temperatureControlled: false,
    hazardous: false,
    loadingAssistance: false,
    unloadingAssistance: false,
  });

  function toggleFlag(key: keyof typeof flags) {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  }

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
      const res = await fetch("/api/bookings", { method: "POST", body: formData });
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
        title={dict.bookingForm.success.title}
        body={dict.bookingForm.success.body}
        referenceLabel={dict.bookingForm.success.referenceLabel}
        reference={reference}
        startOverLabel={dict.cta.startOver}
        startOverHref={`/${locale}/book`}
        downloadLabel={dict.cta.downloadSummary}
      />
    );
  }

  const stepLabels = [
    dict.bookingForm.steps.type,
    dict.bookingForm.steps.route,
    dict.bookingForm.steps.cargo,
    dict.bookingForm.steps.vehicle,
    dict.bookingForm.steps.customer,
    dict.bookingForm.steps.review,
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <StepIndicator step={step} labels={stepLabels} />

      <form
        onSubmit={(e) => (step === STEP_COUNT ? handleFinalSubmit(e) : e.preventDefault())}
        className="mt-8 rounded-2xl border border-line bg-white p-6 md:p-8"
      >
        <AntiSpamFields />
        {/* Hidden inputs carry every field forward regardless of which step is visible
            (fieldsets unmount between steps), so the final submit on step 6 posts the
            complete payload rather than only whatever the currently-visible step holds. */}
        {Object.entries(values).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}
        {Object.entries(flags).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v ? "true" : "false"} />
        ))}

        {step === 1 && (
          <fieldset className="flex flex-col gap-4">
            <legend className="mb-2 text-lg font-bold text-navy">{dict.bookingForm.steps.type}</legend>
            {(["ftl", "ltl", "dedicated", "recurring"] as const).map((t) => (
              <label
                key={t}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm font-medium ${
                  values.shipmentType === t ? "border-route-blue bg-route-blue/5" : "border-line"
                }`}
              >
                <input
                  type="radio"
                  name="shipmentType_choice"
                  checked={values.shipmentType === t}
                  onChange={() => set("shipmentType", t)}
                  className="h-4 w-4 text-route-blue"
                />
                {f[t]}
              </label>
            ))}
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 text-lg font-bold text-navy">{dict.bookingForm.steps.route}</legend>
            <FieldGrid>
              <Field label={f.pickupCity}>
                <TextInput value={values.pickupCity} onChange={(e) => set("pickupCity", e.target.value)} required />
              </Field>
              <Field label={f.deliveryCity}>
                <TextInput value={values.deliveryCity} onChange={(e) => set("deliveryCity", e.target.value)} required />
              </Field>
              <Field label={f.pickupAddress} optional={dict.common.optional}>
                <TextInput value={values.pickupAddress} onChange={(e) => set("pickupAddress", e.target.value)} />
              </Field>
              <Field label={f.deliveryAddress} optional={dict.common.optional}>
                <TextInput value={values.deliveryAddress} onChange={(e) => set("deliveryAddress", e.target.value)} />
              </Field>
              <Field label={f.additionalStops} optional={dict.common.optional}>
                <TextInput value={values.additionalStops} onChange={(e) => set("additionalStops", e.target.value)} />
              </Field>
              <Field label={f.pickupDate}>
                <TextInput type="date" value={values.pickupDate} onChange={(e) => set("pickupDate", e.target.value)} />
              </Field>
              <Field label={f.timeWindow} optional={dict.common.optional}>
                <TextInput value={values.timeWindow} onChange={(e) => set("timeWindow", e.target.value)} />
              </Field>
            </FieldGrid>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 text-lg font-bold text-navy">{dict.bookingForm.steps.cargo}</legend>
            <FieldGrid>
              <Field label={f.cargoDescription} optional={dict.common.optional}>
                <TextInput value={values.cargoDescription} onChange={(e) => set("cargoDescription", e.target.value)} />
              </Field>
              <Field label={f.cargoCategory} optional={dict.common.optional}>
                <TextInput value={values.cargoCategory} onChange={(e) => set("cargoCategory", e.target.value)} />
              </Field>
              <Field label={f.itemCount} optional={dict.common.optional}>
                <TextInput value={values.itemCount} onChange={(e) => set("itemCount", e.target.value)} />
              </Field>
              <Field label={f.weight} optional={dict.common.optional}>
                <TextInput value={values.weight} onChange={(e) => set("weight", e.target.value)} />
              </Field>
              <Field label={f.dimensions} optional={dict.common.optional}>
                <TextInput value={values.dimensions} onChange={(e) => set("dimensions", e.target.value)} />
              </Field>
            </FieldGrid>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <CheckboxRow name="stackable_ui" defaultChecked={flags.stackable} onChangeChecked={() => toggleFlag("stackable")}>
                {f.stackable}
              </CheckboxRow>
              <CheckboxRow name="fragile_ui" defaultChecked={flags.fragile} onChangeChecked={() => toggleFlag("fragile")}>
                {f.fragile}
              </CheckboxRow>
              <CheckboxRow
                name="temperatureControlled_ui"
                defaultChecked={flags.temperatureControlled}
                onChangeChecked={() => toggleFlag("temperatureControlled")}
              >
                {f.temperatureControlled}
              </CheckboxRow>
              <CheckboxRow name="hazardous_ui" defaultChecked={flags.hazardous} onChangeChecked={() => toggleFlag("hazardous")}>
                {f.hazardous}
              </CheckboxRow>
              <CheckboxRow
                name="loadingAssistance_ui"
                defaultChecked={flags.loadingAssistance}
                onChangeChecked={() => toggleFlag("loadingAssistance")}
              >
                {f.loadingAssistance}
              </CheckboxRow>
              <CheckboxRow
                name="unloadingAssistance_ui"
                defaultChecked={flags.unloadingAssistance}
                onChangeChecked={() => toggleFlag("unloadingAssistance")}
              >
                {f.unloadingAssistance}
              </CheckboxRow>
            </div>
            <Field label={f.hazardousDetails} optional={dict.common.optional}>
              <TextInput value={values.hazardousDetails} onChange={(e) => set("hazardousDetails", e.target.value)} />
            </Field>
            <Field label={f.specialInstructions} optional={dict.common.optional}>
              <TextArea
                value={values.specialInstructions}
                onChange={(e) => set("specialInstructions", e.target.value)}
              />
            </Field>
          </fieldset>
        )}

        {step === 4 && (
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-2 text-lg font-bold text-navy">{dict.bookingForm.steps.vehicle}</legend>
            {vehicleTypeSlugs.map((slug) => (
              <label
                key={slug}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 text-sm font-medium ${
                  values.vehicleType === slug ? "border-route-blue bg-route-blue/5" : "border-line"
                }`}
              >
                <input
                  type="radio"
                  name="vehicleType_choice"
                  checked={values.vehicleType === slug}
                  onChange={() => set("vehicleType", slug)}
                  className="h-4 w-4 text-route-blue"
                />
                {slug === "recommend" ? f.letPentacoreRecommend : slug}
              </label>
            ))}
          </fieldset>
        )}

        {step === 5 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 text-lg font-bold text-navy">{dict.bookingForm.steps.customer}</legend>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="radio"
                  checked={values.customerType === "individual"}
                  onChange={() => set("customerType", "individual")}
                />
                {f.individual}
              </label>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="radio"
                  checked={values.customerType === "company"}
                  onChange={() => set("customerType", "company")}
                />
                {f.company}
              </label>
            </div>
            <FieldGrid>
              {values.customerType === "company" && (
                <Field label={f.companyName}>
                  <TextInput value={values.companyName} onChange={(e) => set("companyName", e.target.value)} />
                </Field>
              )}
              <Field label={f.contactPerson}>
                <TextInput value={values.contactName} onChange={(e) => set("contactName", e.target.value)} required />
              </Field>
              <Field label={f.mobile}>
                <TextInput type="tel" value={values.mobile} onChange={(e) => set("mobile", e.target.value)} required />
              </Field>
              <Field label={f.email}>
                <TextInput type="email" value={values.email} onChange={(e) => set("email", e.target.value)} required />
              </Field>
              <Field label={f.vatNumber} optional={dict.common.optional}>
                <TextInput value={values.vatNumber} onChange={(e) => set("vatNumber", e.target.value)} />
              </Field>
              <Field label={f.poNumber} optional={dict.common.optional}>
                <TextInput value={values.poNumber} onChange={(e) => set("poNumber", e.target.value)} />
              </Field>
            </FieldGrid>
            <Field label={f.supportingDocuments} optional={dict.common.optional}>
              <input type="file" name="supportingDocuments" multiple className="text-sm" />
              <p className="mt-1 text-xs text-muted">{dict.common.uploadHint}</p>
            </Field>
          </fieldset>
        )}

        {step === 6 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 text-lg font-bold text-navy">{dict.bookingForm.review.title}</legend>
            <ReviewTable values={values} f={f} />
            <div className="flex flex-col gap-3 border-t border-line pt-5">
              <CheckboxRow name="consentTerms" required>
                {dict.bookingForm.review.consentTerms}
              </CheckboxRow>
              <CheckboxRow name="consentPrivacy" required>
                {dict.bookingForm.review.consentPrivacy}
              </CheckboxRow>
            </div>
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
              {submitting ? "…" : dict.cta.submitRequest}
            </CTASubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}

function StepIndicator({ step, labels }: { step: number; labels: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold">
      {labels.map((label, i) => {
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
            {n < labels.length && <span className="mx-1 h-px w-4 bg-line" />}
          </li>
        );
      })}
    </ol>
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

function ReviewTable({ values, f }: { values: Record<string, string>; f: Record<string, string> }) {
  const rows: [string, string][] = [
    [f.shipmentType, values.shipmentType],
    [f.pickupCity, values.pickupCity],
    [f.deliveryCity, values.deliveryCity],
    [f.pickupDate, values.pickupDate],
    [f.cargoDescription, values.cargoDescription],
    [f.weight, values.weight],
    [f.vehicleType, values.vehicleType],
    [f.contactPerson, values.contactName],
    [f.mobile, values.mobile],
    [f.email, values.email],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <dl className="divide-y divide-line rounded-lg border border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4 px-4 py-2.5 text-sm">
          <dt className="text-muted">{label}</dt>
          <dd className="font-medium text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
