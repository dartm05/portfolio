import Link from "next/link";
import { getDictionary, locales } from "./dictionaries";

export default async function Home() {
  const dict = await getDictionary();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-semibold">{dict.home.title}</h1>
      <p className="text-lg opacity-70">{dict.home.subtitle}</p>
      <nav aria-label={dict.language.label} className="flex gap-3 text-sm">
        {locales.map((l) => (
          <Link key={l} href={`/${l}`} className="uppercase underline">
            {l}
          </Link>
        ))}
      </nav>
    </main>
  );
}
