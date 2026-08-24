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
    title: dict.ownerOperatorPage.hero.headline,
    description: dict.ownerOperatorPage.hero.subhead,
    alternates: { canonical: `/${locale}/owner-operators` },
  };
}

export default async function OwnerOperatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => `/${locale}${path}`;
  const d = dict.ownerOperatorPage;

  return (
    <>
      <Section tone="navy" className="!py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-widest text-[#7fb8f5]">
              {dict.home.operatorRecruit.eyebrow}
            </div>
            <h1 className="text-3xl font-extrabold leading-tight text-white md:text-4xl">{d.hero.headline}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">{d.hero.subhead}</p>
            <div className="mt-7">
              <CTAButton href={p("/owner-operators/apply")} size="lg">
                {d.cta}
              </CTAButton>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/5 p-6">
              <VehicleGraphic kind="trailer" className="w-full" />
            </div>
            <div className="rounded-xl bg-white/5 p-6">
              <VehicleGraphic kind="heavy-truck" className="w-full" />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <p className="max-w-3xl text-base leading-relaxed text-ink">{d.intro}</p>
      </Section>

      <Section tone="paper">
        <SectionHeading title={d.benefitsTitle} />
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {d.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2.5 rounded-lg border border-line bg-white p-4 text-sm text-ink">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-route-blue" />
              {b}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="light">
        <SectionHeading title={d.howToJoinTitle} />
        <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {d.steps.map((step, i) => (
            <li key={step} className="rounded-xl border border-line bg-white p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                {i + 1}
              </div>
              <p className="mt-3 text-sm font-medium leading-relaxed text-ink">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper">
        <div className="rounded-xl border border-line bg-white p-6 md:p-8">
          <h2 className="text-lg font-bold text-navy">{d.requirementsTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{d.requirementsBody}</p>
          <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">{d.disclaimer}</p>
        </div>
        <div className="mt-8 text-center">
          <CTAButton href={p("/owner-operators/apply")} size="lg">
            {d.cta}
          </CTAButton>
        </div>
      </Section>

      <ServiceJsonLd
        name={d.hero.headline}
        description={d.hero.subhead}
        url={`${siteConfig.url}/${locale}/owner-operators`}
      />
      <BreadcrumbJsonLd
        items={[
          { name: dict.meta.siteName, url: `${siteConfig.url}/${locale}` },
          { name: dict.nav.ownerOperators, url: `${siteConfig.url}/${locale}/owner-operators` },
        ]}
      />
    </>
  );
}
