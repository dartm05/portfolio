import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/app/[lang]/dictionaries";
import en from "./en.json";
import es from "./es.json";
import site from "./site.json";

// `en.json` defines the shape. If `es.json` (or any future locale) drifts from
// it, TypeScript fails — run `npm run typecheck` after editing content.
export type Content = typeof en;

const content: Record<Locale, Content> = { en, es };

export const getSite = () => site;

export const getContent = async () => {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return content[locale];
};
