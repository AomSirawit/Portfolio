import Link from "next/link";
import { localize, type Locale } from "../../i18n/config";
import type { Dictionary } from "../../i18n/dictionaries";

export default function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} Sirawit Makdee · {t.common.location}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href={localize(lang, "/project")} className="transition-colors hover:text-ink">
              {t.footer.side}
            </Link>
          </li>
          <li>
            <Link href={localize(lang, "/uses")} className="transition-colors hover:text-ink">
              {t.footer.uses}
            </Link>
          </li>
          <li>
            <Link href={localize(lang, "/tech-stack")} className="transition-colors hover:text-ink">
              {t.footer.stack}
            </Link>
          </li>
          <li>
            <a href="/assets/resume.pdf" target="_blank" rel="noopener" className="transition-colors hover:text-ink">
              {t.common.resumePdf}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
