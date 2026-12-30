import type { Metadata } from "next";
import { Shippori_Mincho, Sora, Spline_Sans_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { getContent, getSite } from "@/content";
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
  return {
    title: `${name} — ${dict.meta.title}`,
    description: content.hero.intro,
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
