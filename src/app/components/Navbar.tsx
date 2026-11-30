import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { localize, type Locale } from "../../i18n/config";
import type { Dictionary } from "../../i18n/dictionaries";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ lang, t }: { lang: Locale; t: Dictionary }) {
  const links = [
    { href: "/#work", label: t.nav.work, wide: false },
    { href: "/#experience", label: t.nav.experience, wide: true },
    { href: "/#contact", label: t.nav.contact, wide: false },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-sticky border-b border-line/60 bg-bg/90 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link
          href={localize(lang, "/")}
          className="flex shrink-0 items-center gap-2.5 font-display text-[1.05rem] font-semibold tracking-tight"
        >
          <span
            aria-hidden
            className="grid h-7 w-7 place-items-center rounded-md bg-accent font-mono text-[0.7rem] font-medium text-accent-ink"
          >
            SM
          </span>
          <span className="hidden lg:inline">Sirawit Makdee</span>
          <span className="sr-only lg:hidden">Sirawit Makdee</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="flex items-center text-sm">
            {links.map((l) => (
              <li key={l.href} className={l.wide ? "hidden md:block" : ""}>
                <Link
                  href={localize(lang, l.href)}
                  className="rounded-md px-2 py-2 text-muted transition-colors hover:text-ink sm:px-3"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="/assets/resume.pdf"
            target="_blank"
            rel="noopener"
            className="ml-1 hidden rounded-full border border-line px-3.5 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent-text sm:inline-block"
          >
            {t.common.resume}
          </a>
          <span aria-hidden className="mx-1 hidden h-5 w-px bg-line sm:block" />
          <a
            href="https://github.com/AomSirawit"
            target="_blank"
            rel="noopener"
            aria-label={t.common.github}
            className="hidden rounded-md p-2 text-muted transition-colors hover:text-ink md:block"
          >
            <FaGithub className="text-[1.1rem]" />
          </a>
          <a
            href="https://www.linkedin.com/in/sirawit-makdee-415714277/"
            target="_blank"
            rel="noopener"
            aria-label={t.common.linkedin}
            className="hidden rounded-md p-2 text-muted transition-colors hover:text-ink md:block"
          >
            <FaLinkedin className="text-[1.1rem]" />
          </a>
          <LanguageToggle lang={lang} label={t.common.langLabel} />
          <ThemeToggle toLight={t.common.toLight} toDark={t.common.toDark} />
        </div>
      </nav>
    </header>
  );
}
