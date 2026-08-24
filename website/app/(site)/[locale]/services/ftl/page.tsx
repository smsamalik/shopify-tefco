import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";
import { VehicleGraphic } from "@/components/VehicleGraphic";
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
    title: dict.ftlPage.title,
    description: dict.ftlPage.intro,
    alternates: { canonical: `/${locale}/services/ftl` },
  };
}

export default async function FtlPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => `/${locale}${path}`;

  return (
    <>
      <Section tone="navy" className="!py-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={dict.nav.ftl} title={dict.ftlPage.title} dark />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80">{dict.ftlPage.intro}</p>
          </div>
          <div className="rounded-xl bg-white/5 p-8">
            <VehicleGraphic kind="trailer" className="w-full" />
          </div>
        </div>
      </Section>

      <Section tone="light">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-navy">{dict.ftlPage.suitableTitle}</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {dict.ftlPage.suitablePoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-ink">
                  <Dot />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-navy">{dict.ftlPage.processTitle}</h2>
            <ol className="mt-5 flex flex-col gap-3">
              {dict.home.howItWorks.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-ink">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <div className="rounded-2xl bg-route-blue p-8 text-center md:p-12">
          <h2 className="text-2xl font-extrabold text-white">{dict.ftlPage.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-white/85">{dict.ftlPage.ctaBody}</p>
          <CTAButton
            href={p("/book?shipmentType=ftl")}
            variant="secondary"
            size="lg"
            className="mt-6 !bg-white !text-route-blue hover:!bg-white/90"
          >
            {dict.cta.bookShipment}
          </CTAButton>
        </div>
      </Section>

      <ServiceJsonLd name={dict.ftlPage.title} description={dict.ftlPage.intro} url={`${siteConfig.url}/${locale}/services/ftl`} />
      <BreadcrumbJsonLd
        items={[
          { name: dict.meta.siteName, url: `${siteConfig.url}/${locale}` },
          { name: dict.nav.services, url: `${siteConfig.url}/${locale}/services` },
          { name: dict.ftlPage.title, url: `${siteConfig.url}/${locale}/services/ftl` },
        ]}
      />
    </>
  );
}

function Dot() {
  return <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-route-blue" />;
}
