import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/Section";
import { QuoteForm } from "@/components/forms/QuoteForm";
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
    title: dict.quoteForm.title,
    description: dict.quoteForm.subtitle,
    alternates: { canonical: `/${locale}/quote` },
    robots: { index: false, follow: true },
  };
}

export default async function QuotePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <Section tone="light" className="!py-12">
      <SectionHeading title={dict.quoteForm.title} subtitle={dict.quoteForm.subtitle} center />
      <div className="mt-10">
        <QuoteForm locale={locale} dict={dict} />
      </div>
    </Section>
  );
}
