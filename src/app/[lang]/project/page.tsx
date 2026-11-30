import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdArrowBack, MdArrowOutward } from "react-icons/md";
import { sideProjects } from "../../data/sideProjects";
import { isLocale, localize } from "../../../i18n/config";
import { getDictionary } from "../../../i18n/dictionaries";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.side.title,
    description: t.side.description,
    alternates: { canonical: localize(lang, "/project"), languages: { en: "/project", th: "/th/project" } },
  };
}

export default async function Page({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <main className="mx-auto max-w-page px-5 pb-28 pt-28 sm:px-8 sm:pt-36">
      <Link
        href={localize(lang, "/#work")}
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
      >
        <MdArrowBack /> {t.side.back}
      </Link>
      <h1 className="rise mt-8 font-display text-[clamp(2.1rem,4.8vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em]">
        {t.side.title}
      </h1>
      <p className="rise mt-4 max-w-[52ch] text-[1.075rem] text-muted" style={{ ["--i" as string]: 1 }}>
        {t.side.intro}
      </p>

      <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {sideProjects.map((p) => (
          <li key={p.id} className="reveal">
            <Link href={localize(lang, `/project/${p.id}`)} className="group block">
              <div className="overflow-hidden rounded-xl bg-surface ring-1 ring-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.img}
                  alt={`${t.side.screenshot} ${p.title[lang]}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <h2 className="font-display text-lg font-semibold leading-snug transition-colors group-hover:text-accent-text">
                  {p.title[lang]}
                </h2>
                <MdArrowOutward aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
              </div>
              <p className="mt-1.5 text-[0.95rem] text-muted">{p.description[lang]}</p>
            </Link>
            <p className="mt-3 font-mono text-[0.78rem] text-muted">{p.tech.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
