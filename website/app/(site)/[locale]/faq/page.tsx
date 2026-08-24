import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getFaqs } from "@/lib/content";
import { Section, SectionHeading } from "@/components/Section";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/StructuredData";
import { siteConfig } from "@/lib/site-config";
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
    title: dict.faqPage.title,
    description: dict.faqPage.intro,
    alternates: { canonical: `/${locale}/faq` },
  };
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const faqs = await getFaqs(locale);

  return (
    <>
      <Section tone="navy" className="!py-14">
        <SectionHeading eyebrow={dict.nav.faq} title={dict.faqPage.title} dark />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">{dict.faqPage.intro}</p>
      </Section>

      <Section tone="light">
        <div className="mx-auto max-w-3xl">
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      <FaqJsonLd items={faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: dict.meta.siteName, url: `${siteConfig.url}/${locale}` },
          { name: dict.faqPage.title, url: `${siteConfig.url}/${locale}/faq` },
        ]}
      />
    </>
  );
}
