"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Area = { id: string; nameEn: string; nameAr: string; region: string | null; active: boolean };
const inputCls = "w-full rounded-lg border border-line px-3 py-2 text-sm";

export function ServiceAreaPanel({ initial }: { initial: Area[] }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);

  async function createArea(fd: FormData) {
    await fetch("/api/admin/service-areas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(fd)),
    });
    setAdding(false);
    router.refresh();
  }

  async function toggleActive(area: Area) {
    await fetch(`/api/admin/service-areas/${area.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !area.active }),
    });
    router.refresh();
  }

  async function remove(id: string) {
    if (!confirm("Remove this service area?")) return;
    await fetch(`/api/admin/service-areas/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Service Areas</h2>
        <button
          onClick={() => setAdding((v) => !v)}
          className="rounded-lg border border-navy px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy hover:text-white"
        >
          {adding ? "Cancel" : "Add City"}
        </button>
      </div>

      {adding && (
        <form action={createArea} className="mt-3 flex flex-wrap gap-3 rounded-xl border border-line bg-white p-4">
          <input name="nameEn" placeholder="City (English)" className={`${inputCls} w-48`} required />
          <input name="nameAr" placeholder="المدينة (عربي)" dir="rtl" className={`${inputCls} w-48`} required />
          <input name="region" placeholder="Region (optional)" className={`${inputCls} w-40`} />
          <button className="rounded-lg bg-route-blue px-4 py-2 text-sm font-semibold text-white">Save</button>
        </form>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {initial.map((a) => (
          <div
            key={a.id}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${
              a.active ? "border-line bg-white" : "border-line bg-paper text-muted line-through"
            }`}
          >
            <span>
              {a.nameEn} / {a.nameAr}
            </span>
            <button onClick={() => toggleActive(a)} className="text-xs font-semibold text-route-blue">
              {a.active ? "Hide" : "Show"}
            </button>
            <button onClick={() => remove(a.id)} className="text-xs font-semibold text-signal-red">
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
