import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";
import { BreadcrumbJsonLd } from "@/components/StructuredData";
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
    title: dict.aboutPage.title,
    description: dict.aboutPage.intro,
    alternates: { canonical: `/${locale}/about` },
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => `/${locale}${path}`;
  const d = dict.aboutPage;

  return (
    <>
      <Section tone="navy" className="!py-14">
        <SectionHeading eyebrow={dict.nav.about} title={d.title} dark />
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/85">{d.intro}</p>
      </Section>

      <Section tone="light">
        <div className="rounded-2xl bg-paper p-8 md:p-12">
          <p className="mx-auto max-w-3xl text-center text-lg font-semibold leading-relaxed text-navy">{d.mission}</p>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading title={d.valuesTitle} />
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.values.map((v) => (
            <div key={v.title} className="rounded-xl border border-line bg-white p-5">
              <h3 className="font-bold text-navy">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="light">
        <SectionHeading title={d.twoMarketsTitle} center />
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {d.twoMarkets.map((m, i) => (
            <div key={m.title} className="rounded-xl border border-line bg-white p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-route-blue/10 text-route-blue">
                {i === 0 ? <TruckGlyph /> : <KeyGlyph />}
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <CTAButton href={p("/book")}>{dict.cta.bookShipment}</CTAButton>
          <CTAButton href={p("/owner-operators/apply")} variant="outline">
            {dict.cta.joinOperator}
          </CTAButton>
        </div>
      </Section>

      <BreadcrumbJsonLd
        items={[
          { name: dict.meta.siteName, url: `${siteConfig.url}/${locale}` },
          { name: d.title, url: `${siteConfig.url}/${locale}/about` },
        ]}
      />
    </>
  );
}

function TruckGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M2 7h11v9H2zM13 10h5l3 3v3h-8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="6" cy="18" r="1.6" fill="currentColor" />
      <circle cx="17" cy="18" r="1.6" fill="currentColor" />
    </svg>
  );
}

function KeyGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 11L20 20M16 16L20 20M13 19L16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
