import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localize } from "../../../i18n/config";
import { getDictionary } from "../../../i18n/dictionaries";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: getDictionary(lang).uses.title,
    alternates: { canonical: localize(lang, "/uses"), languages: { en: "/uses", th: "/th/uses" } },
  };
}

export default async function UsesPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <main className="mx-auto max-w-page px-5 pb-28 pt-28 sm:px-8 sm:pt-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h1 className="rise font-display text-[clamp(2.1rem,4.8vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em]">
            {t.uses.title}
          </h1>
          <p className="rise mt-4 max-w-[28rem] text-[1.075rem] text-muted" style={{ ["--i" as string]: 1 }}>
            {t.uses.intro}
          </p>
        </div>

        <div className="space-y-14 lg:col-span-8">
          {t.uses.categories.map((c) => (
            <section key={c.title}>
              <h2 className="font-display text-xl font-semibold">{c.title}</h2>
              <dl className="mt-4 border-t border-line">
                {c.items.map((it) => (
                  <div key={it.label} className="grid grid-cols-[8rem_1fr] gap-6 border-b border-line py-3.5">
                    <dt className="text-muted">{it.label}</dt>
                    <dd>{it.name}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
