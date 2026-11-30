import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, defaultLocale, locales } from "./i18n/config";

/**
 * English is served at the root ("/work/x"), other languages under a prefix ("/th/work/x").
 * Internally every page lives under /[lang], so unprefixed paths are rewritten to /en.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // /en/... is not a public URL: send it to the clean root path
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url);
  }

  // Already prefixed with another locale
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) {
    return NextResponse.next();
  }

  // Remember a visitor who switched language with the toggle
  const saved = req.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && saved !== defaultLocale && (locales as readonly string[]).includes(saved)) {
    const url = req.nextUrl.clone();
    url.pathname = `/${saved}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  const url = req.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and any file with an extension (images, video, PDF, favicon)
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
