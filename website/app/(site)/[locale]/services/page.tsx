import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/StructuredData";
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
    title: dict.servicesPage.title,
    description: dict.servicesPage.intro,
    alternates: { canonical: `/${locale}/services` },
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => `/${locale}${path}`;

  return (
    <>
      <Section tone="navy" className="!py-14">
        <SectionHeading eyebrow={dict.nav.services} title={dict.servicesPage.title} dark />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">{dict.servicesPage.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <CTAButton href={p("/book")}>{dict.cta.bookShipment}</CTAButton>
          <CTAButton href={p("/quote")} variant="ghost" className="!text-white hover:!bg-white/10">
            {dict.cta.requestQuote}
          </CTAButton>
        </div>
      </Section>

      <Section tone="light">
        <h2 className="text-xl font-bold text-navy">{dict.servicesPage.listTitle}</h2>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {dict.servicesPage.services.map((s) => (
            <li key={s} className="rounded-lg border border-line bg-paper p-4 text-sm font-medium text-ink">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-white p-6">
            <h3 className="text-lg font-bold text-navy">{dict.nav.ftl}</h3>
            <p className="mt-2 text-sm text-muted">{dict.ftlPage.intro}</p>
            <CTAButton href={p("/services/ftl")} variant="outline" className="mt-4">
              {dict.cta.learnMore}
            </CTAButton>
          </div>
          <div className="rounded-xl border border-line bg-white p-6">
            <h3 className="text-lg font-bold text-navy">{dict.nav.ltl}</h3>
            <p className="mt-2 text-sm text-muted">{dict.ltlPage.intro}</p>
            <CTAButton href={p("/services/ltl")} variant="outline" className="mt-4">
              {dict.cta.learnMore}
            </CTAButton>
          </div>
        </div>
      </Section>

      <ServiceJsonLd name={dict.servicesPage.title} description={dict.servicesPage.intro} url={`${siteConfig.url}/${locale}/services`} />
      <BreadcrumbJsonLd
        items={[
          { name: dict.meta.siteName, url: `${siteConfig.url}/${locale}` },
          { name: dict.servicesPage.title, url: `${siteConfig.url}/${locale}/services` },
        ]}
      />
    </>
  );
}
