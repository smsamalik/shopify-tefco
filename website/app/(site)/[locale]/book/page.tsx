import type { Metadata } from "next";
import { Suspense } from "react";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/Section";
import { BookingWizard } from "@/components/forms/BookingWizard";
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
    title: dict.bookingForm.title,
    alternates: { canonical: `/${locale}/book` },
    robots: { index: false, follow: true },
  };
}

export default async function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <Section tone="light" className="!py-12">
      <SectionHeading title={dict.bookingForm.title} center />
      <div className="mt-10">
        <Suspense>
          <BookingWizard locale={locale} dict={dict} />
        </Suspense>
      </div>
    </Section>
  );
}
