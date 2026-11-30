import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import WorkImage from "../../../components/WorkImage";
import { works } from "../../../data/work";
import { isLocale, localize } from "../../../../i18n/config";
import { getDictionary } from "../../../../i18n/dictionaries";

type Params = Promise<{ lang: string; slug: string }>;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work || !isLocale(lang)) return {};
  return {
    title: work.title[lang],
    description: work.summary[lang],
    alternates: {
      canonical: localize(lang, `/work/${slug}`),
      languages: { en: `/work/${slug}`, th: `/th/work/${slug}` },
    },
    openGraph: { images: [`${work.image}.webp`] },
  };
}

export default async function WorkPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const index = works.findIndex((w) => w.slug === slug);
  if (index === -1) notFound();

  const t = getDictionary(lang);
  const work = works[index];
  const prev = works[(index - 1 + works.length) % works.length];
  const next = works[(index + 1) % works.length];

  return (
    <main className="relative overflow-hidden pt-28 sm:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[30%] -z-10 h-[40rem] w-[64rem] -translate-x-1/2 rounded-full bg-glow/20 blur-[140px] dark:bg-glow/30"
      />

      <article className="mx-auto max-w-page px-5 sm:px-8">
        <Link
          href={localize(lang, "/#work")}
          className="rise inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <MdArrowBack /> {t.detail.back}
        </Link>

        <header className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1
            className="rise font-display text-[clamp(2.1rem,4.8vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] lg:col-span-8"
            style={{ ["--i" as string]: 1 }}
          >
            {work.title[lang]}
          </h1>
          <dl
            className="rise grid grid-cols-2 gap-x-6 gap-y-4 text-sm lg:col-span-4 lg:pb-2"
            style={{ ["--i" as string]: 2 }}
          >
            <div>
              <dt className="text-muted">{t.detail.type}</dt>
              <dd className="mt-0.5">{work.kind[lang]}</dd>
            </div>
            <div>
              <dt className="text-muted">{t.detail.role}</dt>
              <dd className="mt-0.5">{work.role[lang]}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted">{t.detail.stack}</dt>
              <dd className="mt-0.5 font-mono text-[0.82rem]">{work.stack.join(" · ")}</dd>
            </div>
          </dl>
        </header>

        <figure className="frame-in mt-12 sm:mt-14">
          <div className="overflow-hidden rounded-[20px] shadow-[0_40px_120px_-40px_oklch(var(--glow)/0.55)] ring-1 ring-line">
            <WorkImage src={work.image} alt={work.alt[lang]} sizes="(min-width: 1200px) 1200px, 100vw" priority />
          </div>
          <figcaption className="mt-3 text-sm text-muted">{t.detail.caption}</figcaption>
        </figure>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <section className="lg:col-span-6">
            <h2 className="font-display text-xl font-semibold">{t.detail.does}</h2>
            <p className="mt-4 max-w-[60ch] text-[1.075rem] text-muted">{work.summary[lang]}</p>
          </section>
          <section className="lg:col-span-6">
            <h2 className="font-display text-xl font-semibold">{t.detail.built}</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {work.built[lang].map((b) => (
                <li key={b} className="flex gap-3 py-3">
                  <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <nav aria-label={t.detail.more} className="mt-24 grid gap-10 border-t border-line pt-8 sm:grid-cols-2">
          <Link
            href={localize(lang, `/work/${prev.slug}`)}
            className="group -m-4 block rounded-xl p-4 transition-colors hover:bg-surface"
          >
            <span className="flex items-center gap-2 text-sm text-muted">
              <MdArrowBack className="transition-transform duration-300 group-hover:-translate-x-0.5" /> {t.detail.prev}
            </span>
            <span className="mt-1 block font-display text-lg font-semibold leading-snug">{prev.title[lang]}</span>
          </Link>
          <Link
            href={localize(lang, `/work/${next.slug}`)}
            className="group -m-4 block rounded-xl p-4 transition-colors hover:bg-surface sm:text-right"
          >
            <span className="flex items-center gap-2 text-sm text-muted sm:justify-end">
              {t.detail.next} <MdArrowForward className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
            <span className="mt-1 block font-display text-lg font-semibold leading-snug">{next.title[lang]}</span>
          </Link>
        </nav>
      </article>

      <div className="h-24" />
    </main>
  );
}
