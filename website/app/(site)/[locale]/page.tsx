import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getFaqs, getVehicleTypes } from "@/lib/content";
import { Section, SectionHeading } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";
import { BookingPanel } from "@/components/BookingPanel";
import { HeroTruck } from "@/components/HeroTruck";
import { VehicleGraphic, type VehicleKind } from "@/components/VehicleGraphic";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FaqJsonLd } from "@/components/StructuredData";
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
    title: dict.home.hero.headline,
    description: dict.home.hero.subhead,
    alternates: { canonical: `/${locale}` },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const p = (path: string) => `/${locale}${path}`;
  const [faqs, vehicleTypes] = await Promise.all([getFaqs(locale), getVehicleTypes(locale)]);

  const freightOptions = [
    { title: dict.bookingForm.fields.ftl, body: dict.ftlPage.intro, href: p("/services/ftl") },
    { title: dict.bookingForm.fields.ltl, body: dict.ltlPage.intro, href: p("/services/ltl") },
    {
      title: dict.bookingForm.fields.dedicated,
      body: dict.ownerOperatorPage.hero.subhead,
      href: p("/solutions"),
    },
  ];

  return (
    <>
      {/* HERO */}
      <div className="relative overflow-hidden bg-navy">
        <div className="route-pattern absolute inset-0 opacity-[0.06]" aria-hidden />
        <div className="container-page relative grid grid-cols-1 items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div className="fade-up">
            <div className="mb-3 text-xs font-bold uppercase tracking-widest text-[#7fb8f5]">
              {dict.home.hero.eyebrow}
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
              {dict.home.hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              {dict.home.hero.subhead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href={p("/book")} size="lg">
                {dict.cta.bookShipment}
              </CTAButton>
              <CTAButton href={p("/quote")} variant="outline" size="lg" className="!border-white !text-white hover:!bg-white hover:!text-navy">
                {dict.cta.getQuote}
              </CTAButton>
              <CTAButton href={p("/owner-operators")} variant="ghost" size="lg" className="!text-white hover:!bg-white/10">
                {dict.cta.joinFleetNetwork}
              </CTAButton>
            </div>
          </div>
          <div className="hidden justify-center lg:flex">
            <HeroTruck />
          </div>
        </div>
      </div>

      {/* BOOKING PANEL — overlapping hero */}
      <div className="container-page relative z-10 -mt-10 md:-mt-14">
        <BookingPanel locale={locale} dict={dict} />
      </div>

      {/* FREIGHT OPTIONS */}
      <Section tone="light" className="pt-20">
        <SectionHeading
          eyebrow={dict.nav.services}
          title={dict.home.freightOptions.title}
          subtitle={dict.home.freightOptions.subtitle}
        />
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {freightOptions.map((o) => (
            <Link
              key={o.title}
              href={o.href}
              className="group rounded-xl border border-line bg-white p-6 transition hover:border-route-blue hover:shadow-lg"
            >
              <h3 className="text-lg font-bold text-navy">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{o.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-route-blue">
                {dict.cta.learnMore}
                <ArrowIcon locale={locale} />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* VEHICLE CATEGORIES */}
      <Section tone="paper">
        <SectionHeading title={dict.home.vehicleCategories.title} subtitle={dict.home.vehicleCategories.subtitle} />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {vehicleTypes.slice(0, 10).map((v) => (
            <Link
              key={v.slug}
              href={p("/vehicles")}
              className="rounded-xl border border-line bg-white p-4 text-center transition hover:border-route-blue hover:shadow-md"
            >
              <VehicleGraphic kind={v.slug as VehicleKind} className="mx-auto h-14 w-full" />
              <div className="mt-2 text-xs font-semibold text-navy">{v.name}</div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <CTAButton href={p("/vehicles")} variant="outline" size="md">
            {dict.cta.viewAll}
          </CTAButton>
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section tone="light">
        <SectionHeading title={dict.home.howItWorks.title} subtitle={dict.home.howItWorks.subtitle} center />
        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dict.home.howItWorks.steps.map((step, i) => (
            <li key={step} className="rounded-xl border border-line bg-white p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                {i + 1}
              </div>
              <p className="mt-3 text-sm font-medium leading-relaxed text-ink">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* COVERAGE */}
      <Section tone="navy">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow={dict.home.coverage.subtitle} title={dict.home.coverage.title} dark />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80">{dict.home.coverage.body}</p>
            <p className="mt-3 text-xs text-white/50">{dict.home.coverage.note}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {dict.home.coverage.cities.map((city) => (
              <span
                key={city}
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* BUSINESS SOLUTIONS */}
      <Section tone="light">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title={dict.home.solutions.title} />
            <p className="mt-4 text-sm leading-relaxed text-muted">{dict.home.solutions.body}</p>
            <div className="mt-6">
              <CTAButton href={p("/solutions")} variant="outline">
                {dict.cta.learnMore}
              </CTAButton>
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {dict.home.solutions.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2 rounded-lg border border-line bg-paper p-4 text-sm text-ink">
                <CheckIcon />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* WHY CHOOSE */}
      <Section tone="paper">
        <SectionHeading title={dict.home.whyChoose.title} subtitle={dict.home.whyChoose.subtitle} center />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dict.home.whyChoose.items.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-white p-6">
              <h3 className="font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* OWNER OPERATOR RECRUIT */}
      <Section tone="navy">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-widest text-[#7fb8f5]">
              {dict.home.operatorRecruit.eyebrow}
            </div>
            <h2 className="text-2xl font-extrabold text-white md:text-3xl">{dict.home.operatorRecruit.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80">{dict.home.operatorRecruit.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CTAButton href={p("/owner-operators/apply")} size="lg">
                {dict.cta.joinOperator}
              </CTAButton>
              <CTAButton
                href={p("/owner-operators")}
                variant="ghost"
                size="lg"
                className="!text-white hover:!bg-white/10"
              >
                {dict.home.operatorRecruit.cta}
              </CTAButton>
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {dict.home.operatorRecruit.points.map((pt) => (
              <li key={pt} className="rounded-lg border border-white/15 bg-white/5 p-4 text-sm text-white/90">
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="light">
        <SectionHeading title={dict.home.faq.title} subtitle={dict.home.faq.subtitle} center />
        <div className="mx-auto mt-10 max-w-3xl">
          <FAQAccordion items={faqs.slice(0, 6)} />
        </div>
        <div className="mt-6 text-center">
          <CTAButton href={p("/faq")} variant="ghost">
            {dict.cta.viewAll}
          </CTAButton>
        </div>
        <FaqJsonLd items={faqs} />
      </Section>

      {/* FINAL CTA */}
      <Section tone="paper">
        <div className="rounded-2xl bg-route-blue px-6 py-12 text-center md:px-16">
          <h2 className="text-2xl font-extrabold text-white md:text-3xl">{dict.home.finalCta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85">{dict.home.finalCta.body}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <CTAButton href={p("/book")} variant="secondary" size="lg" className="!bg-white !text-route-blue hover:!bg-white/90">
              {dict.cta.bookShipment}
            </CTAButton>
            <CTAButton href={p("/quote")} variant="ghost" size="lg" className="!text-white hover:!bg-white/10">
              {dict.cta.requestQuote}
            </CTAButton>
          </div>
        </div>
      </Section>
    </>
  );
}

function ArrowIcon({ locale }: { locale: Locale }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={locale === "ar" ? "rotate-180" : ""} aria-hidden>
      <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="mt-0.5 shrink-0" aria-hidden>
      <circle cx="9" cy="9" r="9" fill="#05a359" opacity="0.15" />
      <path d="M5 9L8 12L13 6" stroke="#05a359" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
