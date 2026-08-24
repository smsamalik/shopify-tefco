import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { termsClauses } from "@/lib/legal-content";
import { Section, SectionHeading } from "@/components/Section";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : defaultLocale;
  const dict = getDictionary(locale);
  return {
    title: dict.legal.termsTitle,
    alternates: { canonical: `/${locale}/terms` },
  };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const clauses = termsClauses(locale);

  return (
    <Section tone="light" className="!py-14">
      <SectionHeading title={dict.legal.termsTitle} subtitle={`${dict.legal.lastUpdated}: 2026`} />
      <div className="mt-8 max-w-3xl space-y-8">
        {clauses.map((c) => (
          <div key={c.heading}>
            <h2 className="text-lg font-bold text-navy">{c.heading}</h2>
            {c.body.map((p, i) => (
              <p key={i} className="mt-2 text-sm leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}
