import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdArrowBack, MdArrowOutward } from "react-icons/md";
import { sideProjects } from "../../../data/sideProjects";
import { isLocale, localize } from "../../../../i18n/config";
import { getDictionary } from "../../../../i18n/dictionaries";

type Params = Promise<{ lang: string; id: string }>;

export function generateStaticParams() {
  return sideProjects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, id } = await params;
  const p = sideProjects.find((x) => x.id === id);
  if (!p || !isLocale(lang)) return {};
  return {
    title: p.title[lang],
    description: p.description[lang],
    alternates: { canonical: localize(lang, `/project/${id}`), languages: { en: `/project/${id}`, th: `/th/project/${id}` } },
  };
}

export default async function Page({ params }: { params: Params }) {
  const { lang, id } = await params;
  if (!isLocale(lang)) notFound();
  const project = sideProjects.find((p) => p.id === id);
  if (!project) notFound();
  const t = getDictionary(lang);

  return (
    <main className="mx-auto max-w-page px-5 pb-28 pt-28 sm:px-8 sm:pt-36">
      <Link
        href={localize(lang, "/project")}
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
      >
        <MdArrowBack /> {t.side.title}
      </Link>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h1 className="rise font-display text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-[1.1] tracking-[-0.02em] lg:col-span-8">
          {project.title[lang]}
        </h1>
        <div className="rise lg:col-span-4 lg:pb-1" style={{ ["--i" as string]: 1 }}>
          <p className="font-mono text-[0.82rem] text-muted">{project.tech.join(" · ")}</p>
          <a
            href={project.link}
            target="_blank"
            rel="noopener"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-accent-ink transition-transform duration-300 ease-out-quart hover:-translate-y-0.5"
          >
            {t.side.open} <MdArrowOutward />
          </a>
        </div>
      </div>

      <div className="frame-in mt-12 overflow-hidden rounded-[20px] bg-surface ring-1 ring-line">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.img} alt={`${t.side.screenshot} ${project.title[lang]}`} className="block w-full" />
      </div>

      <p className="mt-10 max-w-[65ch] text-[1.075rem] text-muted">{project.description[lang]}</p>
    </main>
  );
}
