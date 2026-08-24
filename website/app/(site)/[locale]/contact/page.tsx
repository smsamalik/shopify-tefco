import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/Section";
import { ContactForm } from "@/components/forms/ContactForm";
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
    title: dict.contactPage.title,
    description: dict.contactPage.intro,
    alternates: { canonical: `/${locale}/contact` },
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const address = siteConfig.address[locale];
  const { lat, lng } = siteConfig.address;
  const bbox = `${lng - 0.01}%2C${lat - 0.008}%2C${lng + 0.01}%2C${lat + 0.008}`;

  return (
    <>
      <Section tone="navy" className="!py-14">
        <SectionHeading eyebrow={dict.nav.contact} title={dict.contactPage.title} dark />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">{dict.contactPage.intro}</p>
      </Section>

      <Section tone="light">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-line bg-white p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-muted">{dict.contactPage.addressTitle}</h2>
              <address className="mt-3 not-italic text-sm leading-relaxed text-ink">
                {dict.meta.siteName}
                <br />
                {address.line1}
                <br />
                {address.line2}
                <br />
                {address.city}, {address.country}
              </address>

              <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-muted">{dict.contactPage.emailTitle}</h2>
              <a href={`mailto:${siteConfig.email}`} className="mt-2 block text-sm font-semibold text-route-blue">
                {siteConfig.email}
              </a>

              <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-muted">{dict.contactPage.phoneTitle}</h2>
              <p className="mt-2 text-sm text-muted">{siteConfig.phone || dict.contactPage.phonePlaceholder}</p>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-line">
              <iframe
                title="Pentacore Logistics — office location"
                width="100%"
                height="260"
                loading="lazy"
                className="block"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`}
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-xl border border-line bg-white p-6 md:p-8">
              <h2 className="text-lg font-bold text-navy">{dict.contactPage.formTitle}</h2>
              <div className="mt-5">
                <ContactForm locale={locale} dict={dict} />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <BreadcrumbJsonLd
        items={[
          { name: dict.meta.siteName, url: `${siteConfig.url}/${locale}` },
          { name: dict.contactPage.title, url: `${siteConfig.url}/${locale}/contact` },
        ]}
      />
    </>
  );
}
