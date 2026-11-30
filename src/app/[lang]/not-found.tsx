"use client";

import { usePathname } from "next/navigation";
import { defaultLocale, isLocale, localize } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

// not-found.tsx receives no params, so take the language from the URL
export default function NotFound() {
  const first = (usePathname() ?? "").split("/")[1] ?? "";
  const lang = isLocale(first) ? first : defaultLocale;
  const t = getDictionary(lang);

  return (
    <main className="mx-auto max-w-page px-5 pb-40 pt-40 sm:px-8">
      <p className="font-mono text-sm text-accent-text">404</p>
      <h1 className="mt-3 font-display text-[clamp(2.1rem,4.8vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em]">
        {t.notFound.title}
      </h1>
      <p className="mt-4 text-muted">{t.notFound.body}</p>
      <a
        href={localize(lang, "/")}
        className="mt-8 inline-flex rounded-full bg-accent px-5 py-2.5 font-medium text-accent-ink"
      >
        {t.notFound.home}
      </a>
    </main>
  );
}
