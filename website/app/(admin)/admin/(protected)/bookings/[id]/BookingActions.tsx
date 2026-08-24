"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { shipmentStatuses } from "@/lib/status-labels";

export function BookingActions({
  id,
  status,
  quotedPrice,
}: {
  id: string;
  status: string;
  quotedPrice: string | null;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [newStatus, setNewStatus] = useState(status);
  const [price, setPrice] = useState(quotedPrice || "");
  const [note, setNote] = useState("");

  async function save() {
    setSaving(true);
    try {
      await fetch(`/api/admin/requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, quotedPrice: price, note: note || undefined }),
      });
      setNote("");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  const selectCls = "w-full rounded-lg border border-line px-3 py-2 text-sm";

  return (
    <div className="rounded-xl border border-line bg-white p-6">
      <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Update</h2>

      <label className="mt-4 block text-xs font-semibold text-muted">Status</label>
      <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} className={`mt-1 ${selectCls}`}>
        {shipmentStatuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <label className="mt-4 block text-xs font-semibold text-muted">Quoted price</label>
      <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 1,200 SAR" className={`mt-1 ${selectCls}`} />

      <label className="mt-4 block text-xs font-semibold text-muted">Add internal note</label>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        className={`mt-1 ${selectCls}`}
        placeholder="Visible to Pentacore staff only"
      />

      <button
        onClick={save}
        disabled={saving}
        className="mt-4 w-full rounded-lg bg-route-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0559b8] disabled:opacity-60"
      >
        {saving ? "Saving…" : "Save changes"}
      </button>
    </div>
  );
}
