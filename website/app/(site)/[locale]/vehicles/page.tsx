import type { Metadata } from "next";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getVehicleTypes } from "@/lib/content";
import { Section, SectionHeading } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";
import { VehicleGraphic, type VehicleKind } from "@/components/VehicleGraphic";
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
    title: dict.vehiclesPage.title,
    description: dict.vehiclesPage.intro,
    alternates: { canonical: `/${locale}/vehicles` },
  };
}

export default async function VehiclesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => `/${locale}${path}`;
  const vehicleTypes = await getVehicleTypes(locale);

  return (
    <>
      <Section tone="navy" className="!py-14">
        <SectionHeading eyebrow={dict.nav.vehicles} title={dict.vehiclesPage.title} dark />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80">{dict.vehiclesPage.intro}</p>
      </Section>

      <Section tone="light">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {vehicleTypes.map((v) => (
            <div key={v.slug} className="flex flex-col rounded-xl border border-line bg-white p-6">
              <VehicleGraphic kind={v.slug as VehicleKind} className="h-20 w-full" />
              <h3 className="mt-4 text-lg font-bold text-navy">
                {v.name}
                {v.availabilityNote && (
                  <span className="ms-2 rounded-full bg-sunrise-gold/15 px-2 py-0.5 text-[11px] font-semibold text-[#8a5a00]">
                    {dict.common.subjectToAvailability}
                  </span>
                )}
              </h3>
              <dl className="mt-3 flex flex-1 flex-col gap-2 text-sm">
                <div>
                  <dt className="font-semibold text-muted">{dict.vehiclesPage.bestUse}</dt>
                  <dd className="text-ink">{v.bestUse}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted">{dict.vehiclesPage.typicalCargo}</dt>
                  <dd className="text-ink">{v.cargo}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted">{dict.vehiclesPage.suitability}</dt>
                  <dd className="font-semibold text-route-blue">{v.suitability}</dd>
                </div>
              </dl>
              <CTAButton href={p(`/book?vehicleType=${v.slug}`)} variant="outline" className="mt-5">
                {dict.cta.requestVehicle}
              </CTAButton>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted">{dict.vehiclesPage.disclaimer}</p>
      </Section>

      <BreadcrumbJsonLd
        items={[
          { name: dict.meta.siteName, url: `${siteConfig.url}/${locale}` },
          { name: dict.vehiclesPage.title, url: `${siteConfig.url}/${locale}/vehicles` },
        ]}
      />
    </>
  );
}
