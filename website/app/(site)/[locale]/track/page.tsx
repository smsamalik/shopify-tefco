import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/Section";
import { TrackLookup } from "@/components/TrackLookup";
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
    title: dict.trackPage.title,
    description: dict.trackPage.body,
    alternates: { canonical: `/${locale}/track` },
    robots: { index: false, follow: true },
  };
}

export default async function TrackPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <Section tone="light" className="!py-14">
      <SectionHeading title={dict.trackPage.title} subtitle={dict.trackPage.body} center />
      <p className="mx-auto mt-2 max-w-lg text-center text-xs text-muted">{dict.trackPage.placeholderNote}</p>
      <div className="mt-10">
        <TrackLookup locale={locale} dict={dict} />
      </div>
    </Section>
  );
}
