"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary-type";
import { CTASubmitButton } from "./CTAButton";

export function BookingPanel({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const router = useRouter();
  const [form, setForm] = useState({
    pickupCity: "",
    deliveryCity: "",
    pickupDate: "",
    shipmentType: "ftl",
    vehicleType: "recommend",
    cargoCategory: "",
    weight: "",
    mobile: "",
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(form as Record<string, string>);
    router.push(`/${locale}/book?${params.toString()}`);
  }

  const inputCls =
    "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-route-blue focus:outline-none focus:ring-2 focus:ring-route-blue/20";
  const labelCls = "mb-1.5 block text-xs font-semibold text-muted";

  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-xl shadow-navy/10 md:p-8">
      <h2 className="text-lg font-bold text-navy">{dict.home.bookingPanel.title}</h2>
      <p className="mt-1 text-sm text-muted">{dict.home.bookingPanel.subtitle}</p>

      <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className={labelCls}>{dict.home.bookingPanel.pickupCity}</label>
          <input
            required
            className={inputCls}
            value={form.pickupCity}
            onChange={(e) => update("pickupCity", e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>{dict.home.bookingPanel.deliveryCity}</label>
          <input
            required
            className={inputCls}
            value={form.deliveryCity}
            onChange={(e) => update("deliveryCity", e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>{dict.home.bookingPanel.pickupDate}</label>
          <input
            type="date"
            className={inputCls}
            value={form.pickupDate}
            onChange={(e) => update("pickupDate", e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>{dict.home.bookingPanel.shipmentType}</label>
          <select className={inputCls} value={form.shipmentType} onChange={(e) => update("shipmentType", e.target.value)}>
            <option value="ftl">{dict.bookingForm.fields.ftl}</option>
            <option value="ltl">{dict.bookingForm.fields.ltl}</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>{dict.home.bookingPanel.cargoCategory}</label>
          <input
            className={inputCls}
            value={form.cargoCategory}
            onChange={(e) => update("cargoCategory", e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>{dict.home.bookingPanel.weight}</label>
          <input className={inputCls} value={form.weight} onChange={(e) => update("weight", e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>{dict.home.bookingPanel.contact}</label>
          <input
            type="tel"
            required
            className={inputCls}
            value={form.mobile}
            onChange={(e) => update("mobile", e.target.value)}
          />
        </div>
        <div className="flex items-end">
          <CTASubmitButton className="w-full">{dict.home.bookingPanel.submit}</CTASubmitButton>
        </div>
      </form>
      <p className="mt-4 text-xs leading-relaxed text-muted">{dict.home.bookingPanel.disclaimer}</p>
    </div>
  );
}
