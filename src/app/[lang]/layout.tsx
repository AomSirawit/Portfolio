import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anuphan, JetBrains_Mono, Kanit } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { isLocale, localize, locales } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import "../globals.css";

const display = Kanit({
  subsets: ["thai", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Anuphan({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL("https://sirawit-portfolio-iota.vercel.app"),
    title: { default: t.meta.title, template: "%s · Sirawit Makdee" },
    description: t.meta.description,
    alternates: {
      canonical: localize(lang, "/"),
      languages: { en: "/", th: "/th", "x-default": "/" },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.ogDescription,
      locale: lang === "th" ? "th_TH" : "en_US",
      images: ["/video/intro-poster.webp"],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Params }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`dark ${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        {/* ตั้งค่า theme ก่อน paint เพื่อกันหน้าจอกระพริบ (no-flash) — default เป็น dark */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t!=='light');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-overlay focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          {t.common.skip}
        </a>
        <Navbar lang={lang} t={t} />
        <div id="main">{children}</div>
        <Footer lang={lang} t={t} />
      </body>
    </html>
  );
}
