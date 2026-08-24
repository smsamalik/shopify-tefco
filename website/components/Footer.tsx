import Link from "next/link";
import { Lockup } from "./Logo";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary-type";
import { siteConfig } from "@/lib/site-config";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const p = (path: string) => `/${locale}${path}`;
  const address = siteConfig.address[locale];

  const serviceLinks = [
    { href: p("/services/ftl"), label: dict.nav.ftl },
    { href: p("/services/ltl"), label: dict.nav.ltl },
    { href: p("/vehicles"), label: dict.nav.vehicles },
    { href: p("/solutions"), label: dict.nav.solutions },
    { href: p("/owner-operators"), label: dict.nav.ownerOperators },
  ];
  const companyLinks = [
    { href: p("/about"), label: dict.nav.about },
    { href: p("/contact"), label: dict.nav.contact },
    { href: p("/faq"), label: dict.nav.faq },
    { href: p("/track"), label: dict.nav.track },
  ];
  const legalLinks = [
    { href: p("/terms"), label: dict.legal.termsTitle },
    { href: p("/privacy"), label: dict.legal.privacyTitle },
  ];

  return (
    <footer className="border-t border-line bg-navy text-white">
      <div className="container-page grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Lockup locale={locale} color="white" iconSize={34} wordmarkSize="sm" />
          <p className="mt-4 max-w-xs text-sm text-white/70">{dict.footer.tagline}</p>
        </div>

        <FooterCol title={dict.footer.services} links={serviceLinks} />
        <FooterCol title={dict.footer.company} links={companyLinks} />

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white/60">
            {dict.footer.addressTitle}
          </h3>
          <address className="mt-4 not-italic text-sm leading-relaxed text-white/80">
            {address.line1}
            <br />
            {address.line2}
            <br />
            {address.city}, {address.country}
            <br />
            <a href={`mailto:${siteConfig.email}`} className="mt-2 inline-block text-white hover:underline">
              {siteConfig.email}
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <span>
              {dict.footer.crLabel}: {siteConfig.crNumber || dict.footer.pendingLabel}
            </span>
            <span>
              {dict.footer.vatLabel}: {siteConfig.vatNumber || dict.footer.pendingLabel}
            </span>
            <span>
              {dict.footer.licenseLabel}: {siteConfig.transportLicense || dict.footer.pendingLabel}
            </span>
          </div>
          <span>
            © {new Date().getFullYear()} {dict.meta.siteName} — {dict.footer.rightsReserved}
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-white/60">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-white/80 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
