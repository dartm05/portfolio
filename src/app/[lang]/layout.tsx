import type { Metadata } from "next";
import { Shippori_Mincho, Sora, Spline_Sans_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { lang as currentLang } from "next/root-params";
import { getContent, getSite } from "@/content";
import { siteUrl } from "../site-url";
import { getDictionary, hasLocale, locales } from "./dictionaries";
import "../globals.css";

const shippori = Shippori_Mincho({
  variable: "--font-shippori",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const splineMono = Spline_Sans_Mono({
  variable: "--font-spline-mono",
  subsets: ["latin"],
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [dict, content] = await Promise.all([getDictionary(), getContent()]);
  const { name } = getSite();
  const locale = await currentLang();
  const title = `${name} — ${dict.meta.title}`;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description: content.hero.intro,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries([...locales.map((l) => [l, `/${l}`]), ["x-default", "/en"]]),
    },
    openGraph: {
      type: "website",
      title,
      description: content.hero.intro,
      siteName: name,
      locale: locale === "es" ? "es_ES" : "en_US",
      url: `/${locale}`,
    },
    twitter: { card: "summary_large_image", title, description: content.hero.intro },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${shippori.variable} ${sora.variable} ${splineMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col overflow-x-hidden bg-surface font-body text-on-surface">
        {children}
      </body>
    </html>
  );
}
