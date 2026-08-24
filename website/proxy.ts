import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale } from "@/lib/i18n/config";

export const config = {
  matcher: [
    // Skip static files, images, API routes and admin (admin is EN-only, ungated by locale)
    "/((?!api|admin|_next|favicon.ico|brand|fonts|images|robots.txt|sitemap.xml).*)",
  ],
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  if (first && isLocale(first)) {
    return NextResponse.next();
  }

  // Determine preferred locale: cookie first, then Accept-Language, then default.
  const cookieLocale = request.cookies.get("locale")?.value;
  let locale = defaultLocale;
  if (cookieLocale && isLocale(cookieLocale)) {
    locale = cookieLocale;
  } else {
    const acceptLanguage = request.headers.get("accept-language") ?? "";
    if (acceptLanguage.toLowerCase().includes("ar")) {
      locale = "ar";
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}
