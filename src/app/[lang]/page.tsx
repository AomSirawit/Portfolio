import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { MdArrowOutward, MdArrowForward, MdOutlineFileDownload } from "react-icons/md";
import HeroVideo from "../components/HeroVideo";
import WorkImage from "../components/WorkImage";
import { featuredWorks, moreWorks } from "../data/work";
import { isLocale, localize } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

const skillItems = [
  ["PHP", "Laravel", "Node.js", "TypeScript"],
  ["JavaScript", "jQuery", "React", "Tailwind CSS", "Bootstrap"],
  ["MySQL", "Git", "Docker", "GitHub Actions", "Nginx", "Linux"],
];

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.78rem] text-muted">
      {items.map((s, i) => (
        <li key={s} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-line" />}
          {s}
        </li>
      ))}
    </ul>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const href = (p: string) => localize(lang, p);

  return (
    <main>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden pt-28 sm:pt-32">
        {/* key light, same purple as the showcase renders */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[46rem] w-[70rem] -translate-x-1/2 rounded-full bg-glow/25 blur-[140px] dark:bg-glow/35"
        />

        <div className="mx-auto max-w-page px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="rise mb-5 flex items-center gap-2.5 text-sm text-muted" style={{ ["--i" as string]: 0 }}>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {t.hero.tagline}
              </p>
              <h1
                className="rise font-display text-[clamp(2.3rem,4.7vw,4rem)] font-semibold leading-[1.05] tracking-[-0.025em]"
                style={{ ["--i" as string]: 1 }}
              >
                {t.hero.titleBefore}
                <span className="text-accent-text">{t.hero.titleHighlight}</span>
                {t.hero.titleAfter}
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="rise max-w-[34rem] text-[1.075rem] text-muted" style={{ ["--i" as string]: 2 }}>
                {t.hero.intro}
              </p>
              <div className="rise mt-7 flex flex-wrap items-center gap-3" style={{ ["--i" as string]: 3 }}>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-accent-ink transition-transform duration-300 ease-out-quart hover:-translate-y-0.5"
                >
                  {t.hero.cta}
                  <MdArrowForward className="transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5" />
                </a>
                <a
                  href="/assets/resume.pdf"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-medium transition-colors hover:border-ink/50"
                >
                  <MdOutlineFileDownload className="text-lg" />
                  {t.common.resumePdf}
                </a>
              </div>
            </div>
          </div>

          <div className="frame-in mt-10 overflow-hidden rounded-[20px] shadow-[0_40px_120px_-40px_oklch(var(--glow)/0.55)] ring-1 ring-line sm:mt-12">
            <HeroVideo t={t.video} />
          </div>

          <dl className="mt-6 grid gap-x-10 gap-y-3 text-sm text-muted sm:mt-8 sm:grid-cols-3">
            {t.hero.facts.map((f) => (
              <div key={f.k} className="flex gap-2">
                <dt className="shrink-0 text-ink">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- Selected work ---------------- */}
      <section className="mx-auto max-w-page px-5 pt-28 sm:px-8 sm:pt-40">
        <div id="work" className="mb-14 flex flex-col gap-4 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
            {t.work.title}
          </h2>
          <p className="max-w-[30rem] text-sm text-muted">{t.work.note}</p>
        </div>

        <ol className="space-y-24 sm:space-y-32">
          {featuredWorks.map((w, i) => (
            <li key={w.slug} className="reveal grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
              <Link
                href={href(`/work/${w.slug}`)}
                aria-label={`${w.title[lang]}: ${t.work.readMore}`}
                className={`group block overflow-hidden rounded-2xl ring-1 ring-line lg:col-span-7 ${
                  i % 2 ? "lg:order-2" : ""
                }`}
              >
                <WorkImage
                  src={w.image}
                  alt={w.alt[lang]}
                  sizes="(min-width: 1024px) 680px, 100vw"
                  className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.025]"
                />
              </Link>

              <div className="lg:col-span-5">
                <p className="mb-3 text-sm text-accent-text">
                  {w.kind[lang]} · {w.role[lang]}
                </p>
                <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.015em]">
                  <Link href={href(`/work/${w.slug}`)} className="transition-colors hover:text-accent-text">
                    {w.title[lang]}
                  </Link>
                </h3>
                <p className="mt-4 text-muted">{w.summary[lang]}</p>
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {w.built[lang].map((b) => (
                    <li key={b} className="flex gap-3 py-2.5 text-[0.95rem]">
                      <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Stack items={w.stack} />
                </div>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="mb-10 mt-32 font-display text-2xl font-semibold tracking-[-0.01em] sm:mt-40">
          {t.work.more}
        </h3>
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {moreWorks.map((w) => (
            <li key={w.slug} className="reveal">
              <Link href={href(`/work/${w.slug}`)} className="group block">
                <div className="overflow-hidden rounded-xl ring-1 ring-line">
                  <WorkImage
                    src={w.image}
                    alt={w.alt[lang]}
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <h4 className="font-display text-xl font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-accent-text">
                    {w.title[lang]}
                  </h4>
                  <MdArrowOutward
                    aria-hidden
                    className="mt-1 shrink-0 text-lg text-muted transition-transform duration-300 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text"
                  />
                </div>
                <p className="mt-2 max-w-[60ch] text-[0.95rem] text-muted">{w.summary[lang]}</p>
              </Link>
              <div className="mt-4">
                <Stack items={w.stack} />
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-16 text-sm text-muted">
          {t.work.archiveBefore}
          <Link
            href={href("/project")}
            className="text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
          >
            {t.work.archiveLink}
          </Link>
          {t.work.archiveAfter}
        </p>
      </section>

      {/* ---------------- Experience ---------------- */}
      <section className="mx-auto max-w-page px-5 pt-28 sm:px-8 sm:pt-40">
        <div id="experience" className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
                {t.experience.title}
              </h2>
              <p className="mt-4 max-w-[22rem] text-muted">{t.experience.intro}</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="border-t border-line">
              {t.experience.jobs.map((job) => (
                <li
                  key={job.role}
                  className="grid gap-2 border-b border-line py-8 sm:grid-cols-[11rem_1fr] sm:gap-8"
                >
                  <p className="font-mono text-[0.8rem] text-muted sm:pt-1.5">{job.period}</p>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.01em]">{job.role}</h3>
                    <p className="text-muted">{job.company}</p>
                    <ul className="mt-4 space-y-2">
                      {job.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-line" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
              <li className="grid gap-2 border-b border-line py-8 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <p className="font-mono text-[0.8rem] text-muted sm:pt-1.5">{t.experience.education.period}</p>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.01em]">
                    {t.experience.education.degree}
                  </h3>
                  <p className="text-muted">{t.experience.education.school}</p>
                </div>
              </li>
            </ol>

            <h3 className="mb-6 mt-16 font-display text-xl font-semibold tracking-[-0.01em]">
              {t.experience.skillsTitle}
            </h3>
            <dl className="space-y-5">
              {t.experience.skillGroups.map((group, i) => (
                <div key={group} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <dt className="text-muted">{group}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {skillItems[i].map((it) => (
                      <span key={it} className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm">
                        {it}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section id="contact" className="px-3 pb-3 pt-28 sm:px-4 sm:pb-4 sm:pt-40">
        <div className="mx-auto max-w-[82rem] rounded-[28px] bg-accent px-6 py-16 text-accent-ink sm:px-12 sm:py-24">
          <div className="mx-auto max-w-[68rem]">
            <h2 className="max-w-[18ch] font-display text-[clamp(2.1rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
              {t.contact.title}
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg opacity-80">{t.contact.body}</p>

            <a
              href="mailto:makdeesirawit@gmail.com"
              className="group mt-10 inline-flex items-center gap-3 break-all font-display text-[clamp(1.35rem,3.4vw,2.4rem)] font-semibold underline decoration-2 underline-offset-[0.2em] hover:decoration-4"
            >
              makdeesirawit@gmail.com
              <MdArrowOutward className="shrink-0 transition-transform duration-300 ease-out-quart group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>

            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-accent-ink/20 pt-6 text-[0.95rem]">
              <li>
                <a href="tel:+66969806645" className="hover:underline">
                  096-980-6645
                </a>
              </li>
              <li>
                <a href="https://github.com/AomSirawit" target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:underline">
                  <FaGithub /> github.com/AomSirawit
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/sirawit-makdee-415714277/"
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 hover:underline"
                >
                  <FaLinkedin /> LinkedIn
                </a>
              </li>
              <li>
                <a href="/assets/resume.pdf" target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:underline">
                  <MdOutlineFileDownload /> {t.common.resumePdf}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
