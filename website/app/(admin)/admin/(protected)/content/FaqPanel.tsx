"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Faq = {
  id: string;
  order: number;
  questionEn: string;
  answerEn: string;
  questionAr: string;
  answerAr: string;
  published: boolean;
};

const inputCls = "w-full rounded-lg border border-line px-3 py-2 text-sm";

export function FaqPanel({ initial }: { initial: Faq[] }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);

  async function createFaq(fd: FormData) {
    await fetch("/api/admin/faqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(fd)),
    });
    setAdding(false);
    router.refresh();
  }

  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wide text-muted">FAQs</h2>
        <button
          onClick={() => setAdding((v) => !v)}
          className="rounded-lg border border-navy px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy hover:text-white"
        >
          {adding ? "Cancel" : "Add FAQ"}
        </button>
      </div>

      {adding && (
        <form
          action={createFaq}
          className="mt-3 grid grid-cols-1 gap-3 rounded-xl border border-line bg-white p-4 sm:grid-cols-2"
        >
          <input name="questionEn" placeholder="Question (English)" className={inputCls} required />
          <input name="questionAr" placeholder="السؤال (عربي)" dir="rtl" className={inputCls} required />
          <textarea name="answerEn" placeholder="Answer (English)" className={`${inputCls} sm:col-span-1`} rows={2} required />
          <textarea name="answerAr" placeholder="الإجابة (عربي)" dir="rtl" className={`${inputCls} sm:col-span-1`} rows={2} required />
          <button className="rounded-lg bg-route-blue px-4 py-2 text-sm font-semibold text-white sm:col-span-2">
            Save
          </button>
        </form>
      )}

      <div className="mt-3 flex flex-col gap-3">
        {initial.map((faq) => (
          <FaqRow key={faq.id} faq={faq} onChanged={() => router.refresh()} />
        ))}
      </div>
    </section>
  );
}

function FaqRow({ faq, onChanged }: { faq: Faq; onChanged: () => void }) {
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(faq);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      await fetch(`/api/admin/faqs/${faq.id}`, {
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

  async function remove() {
    if (!confirm("Delete this FAQ?")) return;
    await fetch(`/api/admin/faqs/${faq.id}`, { method: "DELETE" });
    onChanged();
  }

  if (!editing) {
    return (
      <div className="rounded-xl border border-line bg-white p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-semibold text-navy">{faq.questionEn}</div>
            <div className="mt-1 text-sm text-muted">{faq.answerEn}</div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button onClick={() => setEditing(true)} className="text-xs font-semibold text-route-blue">
              Edit
            </button>
            <button onClick={remove} className="text-xs font-semibold text-signal-red">
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 rounded-xl border border-route-blue bg-white p-4 sm:grid-cols-2">
      <input
        value={values.questionEn}
        onChange={(e) => setValues((v) => ({ ...v, questionEn: e.target.value }))}
        className={inputCls}
      />
      <input
        value={values.questionAr}
        dir="rtl"
        onChange={(e) => setValues((v) => ({ ...v, questionAr: e.target.value }))}
        className={inputCls}
      />
      <textarea
        value={values.answerEn}
        onChange={(e) => setValues((v) => ({ ...v, answerEn: e.target.value }))}
        className={inputCls}
        rows={2}
      />
      <textarea
        value={values.answerAr}
        dir="rtl"
        onChange={(e) => setValues((v) => ({ ...v, answerAr: e.target.value }))}
        className={inputCls}
        rows={2}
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
