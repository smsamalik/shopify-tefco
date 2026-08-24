"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/admin/login", { method: "POST", body: fd });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error || "Invalid email or password.");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls =
    "w-full rounded-lg border border-line px-3.5 py-2.5 text-sm focus:border-route-blue focus:outline-none focus:ring-2 focus:ring-route-blue/20";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-navy">Email</label>
        <input type="email" name="email" required className={inputCls} autoComplete="username" />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-navy">Password</label>
        <input type="password" name="password" required className={inputCls} autoComplete="current-password" />
      </div>
      {error && <p className="text-sm font-medium text-signal-red">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="mt-1 rounded-lg bg-route-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0559b8] disabled:opacity-60"
      >
        {submitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
