"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type VehicleType = {
  id: string;
  slug: string;
  nameEn: string;
  nameAr: string;
  bestUseEn: string;
  bestUseAr: string;
  cargoEn: string;
  cargoAr: string;
  suitability: string;
  availabilityNote: string | null;
  active: boolean;
};

const inputCls = "w-full rounded-lg border border-line px-3 py-2 text-sm";

export function VehicleTypePanel({ initial }: { initial: VehicleType[] }) {
  const router = useRouter();

  return (
    <section>
      <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Vehicle Types</h2>
      <div className="mt-3 flex flex-col gap-3">
        {initial.map((vt) => (
          <VehicleRow key={vt.id} vt={vt} onChanged={() => router.refresh()} />
        ))}
      </div>
    </section>
  );
}

function VehicleRow({ vt, onChanged }: { vt: VehicleType; onChanged: () => void }) {
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(vt);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      await fetch(`/api/admin/vehicle-types/${vt.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      setEditing(false);
      onChanged();
    } finally {
      setSaving(false);
    }
  }

  if (!editing) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-line bg-white p-4">
        <div>
          <span className="font-semibold text-navy">{vt.nameEn}</span>
          <span className="ms-2 text-sm text-muted">{vt.nameAr}</span>
          <span className="ms-3 rounded-full bg-paper px-2 py-0.5 text-xs font-semibold text-muted">
            {vt.suitability}
          </span>
        </div>
        <button onClick={() => setEditing(true)} className="text-xs font-semibold text-route-blue">
          Edit
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 rounded-xl border border-route-blue bg-white p-4 sm:grid-cols-2">
      <input value={values.nameEn} onChange={(e) => setValues((v) => ({ ...v, nameEn: e.target.value }))} className={inputCls} />
      <input value={values.nameAr} dir="rtl" onChange={(e) => setValues((v) => ({ ...v, nameAr: e.target.value }))} className={inputCls} />
      <input
        value={values.bestUseEn}
        onChange={(e) => setValues((v) => ({ ...v, bestUseEn: e.target.value }))}
        className={inputCls}
        placeholder="Best use (EN)"
      />
      <input
        value={values.bestUseAr}
        dir="rtl"
        onChange={(e) => setValues((v) => ({ ...v, bestUseAr: e.target.value }))}
        className={inputCls}
        placeholder="Best use (AR)"
      />
      <input
        value={values.cargoEn}
        onChange={(e) => setValues((v) => ({ ...v, cargoEn: e.target.value }))}
        className={inputCls}
        placeholder="Typical cargo (EN)"
      />
      <input
        value={values.cargoAr}
        dir="rtl"
        onChange={(e) => setValues((v) => ({ ...v, cargoAr: e.target.value }))}
        className={inputCls}
        placeholder="Typical cargo (AR)"
      />
      <select
        value={values.suitability}
        onChange={(e) => setValues((v) => ({ ...v, suitability: e.target.value }))}
        className={inputCls}
      >
        <option value="FTL">FTL</option>
        <option value="LTL">LTL</option>
        <option value="FTL/LTL">FTL/LTL</option>
      </select>
      <input
        value={values.availabilityNote || ""}
        onChange={(e) => setValues((v) => ({ ...v, availabilityNote: e.target.value }))}
        className={inputCls}
        placeholder="Availability note (optional)"
      />
      <div className="flex gap-2 sm:col-span-2">
        <button onClick={save} disabled={saving} className="rounded-lg bg-route-blue px-4 py-2 text-sm font-semibold text-white">
          {saving ? "Saving…" : "Save"}
        </button>
        <button onClick={() => setEditing(false)} className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-navy">
          Cancel
        </button>
      </div>
    </div>
  );
}
