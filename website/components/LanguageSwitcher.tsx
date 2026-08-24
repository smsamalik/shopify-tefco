"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale, otherLocale } from "@/lib/i18n/config";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const target = otherLocale(locale);
  const rest = pathname.split("/").slice(2).join("/");
  const href = `/${target}${rest ? `/${rest}` : ""}`;

  function handleClick() {
    document.cookie = `locale=${target};path=/;max-age=31536000`;
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="inline-flex items-center gap-1 rounded-md border border-line px-3 py-1.5 text-sm font-semibold text-navy hover:bg-black/5"
      aria-label={target === "ar" ? "التبديل إلى العربية" : "Switch to English"}
    >
      {locales.map((l) => (
        <span key={l} className={l === locale ? "text-navy" : "text-muted"}>
          {l.toUpperCase()}
          {l !== locales[locales.length - 1] ? "/" : ""}
        </span>
      ))}
    </Link>
  );
}
