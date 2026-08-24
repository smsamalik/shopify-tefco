import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/Section";
import { OperatorWizard } from "@/components/forms/OperatorWizard";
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
    title: dict.operatorForm.title,
    description: dict.operatorForm.subtitle,
    alternates: { canonical: `/${locale}/owner-operators/apply` },
    robots: { index: false, follow: true },
  };
}

export default async function OperatorApplyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <Section tone="light" className="!py-12">
      <SectionHeading title={dict.operatorForm.title} subtitle={dict.operatorForm.subtitle} center />
      <div className="mt-10">
        <OperatorWizard locale={locale} dict={dict} />
      </div>
    </Section>
  );
}
