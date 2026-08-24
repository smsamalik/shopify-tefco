"use client";

import { CTAButton } from "@/components/CTAButton";

export function SuccessCard({
  title,
  body,
  referenceLabel,
  reference,
  startOverLabel,
  startOverHref,
  downloadLabel,
}: {
  title: string;
  body: string;
  referenceLabel: string;
  reference: string;
  startOverLabel: string;
  startOverHref: string;
  downloadLabel: string;
}) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-line bg-white p-8 text-center shadow-lg shadow-navy/5 print:shadow-none">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-route-green/10">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
          <path d="M7 14L12 19L21 9" stroke="#05a359" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 className="mt-5 text-xl font-bold text-navy">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>

      <div className="mt-6 inline-flex flex-col items-center rounded-lg bg-paper px-6 py-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted">{referenceLabel}</span>
        <span className="mt-1 text-lg font-bold tracking-wide text-route-blue" dir="ltr">
          {reference}
        </span>
      </div>

      <div className="mt-7 flex flex-wrap justify-center gap-3 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg border-2 border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
        >
          {downloadLabel}
        </button>
        <CTAButton href={startOverHref} variant="ghost">
          {startOverLabel}
        </CTAButton>
      </div>
    </div>
  );
}
