import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { FaPhp, FaLaravel, FaPython, FaJs, FaReact, FaDocker } from "react-icons/fa6";
import { SiMysql, SiNextdotjs, SiTailwindcss, SiTypescript, SiPostgresql, SiRedis } from "react-icons/si";
import { isLocale, localize } from "../../../i18n/config";
import { getDictionary } from "../../../i18n/dictionaries";

type Params = Promise<{ lang: string }>;

// Group titles come from the dictionary, in this order
const groups: { name: string; icon: ReactNode }[][] = [
  [
    { name: "PHP", icon: <FaPhp /> },
    { name: "Laravel", icon: <FaLaravel /> },
    { name: "Python", icon: <FaPython /> },
  ],
  [
    { name: "JavaScript", icon: <FaJs /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "React", icon: <FaReact /> },
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  ],
  [
    { name: "MySQL", icon: <SiMysql /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "Redis", icon: <SiRedis /> },
    { name: "Docker", icon: <FaDocker /> },
  ],
];

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: getDictionary(lang).stack.title,
    alternates: { canonical: localize(lang, "/tech-stack"), languages: { en: "/tech-stack", th: "/th/tech-stack" } },
  };
}

export default async function TechStackPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <main className="mx-auto max-w-page px-5 pb-28 pt-28 sm:px-8 sm:pt-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h1 className="rise font-display text-[clamp(2.1rem,4.8vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em]">
            {t.stack.title}
          </h1>
          <p className="rise mt-4 max-w-[28rem] text-[1.075rem] text-muted" style={{ ["--i" as string]: 1 }}>
            {t.stack.intro}
          </p>
        </div>

        <div className="space-y-14 lg:col-span-8">
          {groups.map((items, i) => (
            <section key={t.stack.groups[i]}>
              <h2 className="font-display text-xl font-semibold">{t.stack.groups[i]}</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {items.map((it) => (
                  <li
                    key={it.name}
                    className="flex items-center gap-2.5 rounded-lg border border-line bg-surface px-4 py-2.5"
                  >
                    <span aria-hidden className="text-lg text-accent-text">
                      {it.icon}
                    </span>
                    {it.name}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
