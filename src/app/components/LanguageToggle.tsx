"use client";

import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localize, locales, stripLocale, type Locale } from "../../i18n/config";

const names: Record<Locale, { short: string; full: string }> = {
  en: { short: "EN", full: "English" },
  th: { short: "TH", full: "ภาษาไทย" },
};

/**
 * EN / TH switch. Uses plain links (full page load) so <html lang>, fonts and
 * metadata all switch cleanly, and saves the choice in a cookie for next visit.
 */
export default function LanguageToggle({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() ?? "/";
  const base = stripLocale(pathname);

  const remember = (l: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center rounded-full border border-line p-0.5 text-xs font-medium"
    >
      {locales.map((l) => {
        const active = l === lang;
        return (
          <a
            key={l}
            href={localize(l, base)}
            hrefLang={l}
            lang={l}
            aria-label={names[l].full}
            aria-current={active ? "true" : undefined}
            onClick={(e) => {
              remember(l);
              if (active) e.preventDefault();
              else if (typeof window !== "undefined" && window.location.hash) {
                // keep the section the visitor was reading
                e.preventDefault();
                window.location.href = localize(l, base) + window.location.hash;
              }
            }}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              active ? "bg-ink text-bg" : "text-muted hover:text-ink"
            }`}
          >
            {names[l].short}
          </a>
        );
      })}
    </div>
  );
}
