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
    title: dict.solutionsPage.title,
    description: dict.solutionsPage.intro,
    alternates: { canonical: `/${locale}/solutions` },
  };
}

export default async function SolutionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => `/${locale}${path}`;

  return (
    <>
      <Section tone="navy" className="!py-14">
        <SectionHeading eyebrow={dict.nav.solutions} title={dict.solutionsPage.title} dark />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">{dict.solutionsPage.intro}</p>
      </Section>

      <Section tone="light">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {dict.solutionsPage.sections.map((s) => (
            <div key={s.title} className="rounded-xl border border-line bg-white p-6">
              <h3 className="font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl bg-paper p-8 text-center">
          <h2 className="text-xl font-bold text-navy">{dict.home.finalCta.title}</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted">{dict.home.finalCta.body}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CTAButton href={p("/book")}>{dict.cta.bookShipment}</CTAButton>
            <CTAButton href={p("/contact")} variant="outline">
              {dict.nav.contact}
            </CTAButton>
          </div>
        </div>
      </Section>

      <BreadcrumbJsonLd
        items={[
          { name: dict.meta.siteName, url: `${siteConfig.url}/${locale}` },
          { name: dict.solutionsPage.title, url: `${siteConfig.url}/${locale}/solutions` },
        ]}
      />
    </>
  );
}
