"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Pause, Play, Radio } from "lucide-react";
import { useDune } from "@/components/dune/DuneProvider";

type Props = {
  name: string;
  lang: string;
  locales: string[];
  labels: {
    nav: string;
    languageLabel: string;
    pulseActivate: string;
    pulseActive: string;
    motionPause: string;
    motionResume: string;
    links: { href: string; label: string }[];
  };
};

/** Remembers the chosen language so `proxy.ts` can honour it on the next visit. */
function rememberLanguage(next: string) {
  document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
}

export function Header({ name, lang, locales, labels }: Props) {
  const { pulseMode, togglePulseMode, motionOff, toggleMotion, sim } = useDune();
  const router = useRouter();
  const arrived = useRef<(() => void) | null>(null);
  const taps = useRef<number[]>([]);

  // The new language has rendered: let the view transition finish.
  useEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [lang]);

  const switchLanguage = (event: React.MouseEvent<HTMLAnchorElement>, next: string) => {
    if (next === lang || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    rememberLanguage(next);
    const go = () => router.push(`/${next}${window.location.hash}`, { scroll: false });
    if (!document.startViewTransition || sim.current.reduced) {
      go();
      return;
    }
    document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          arrived.current = resolve;
          go();
          window.setTimeout(resolve, 1500);
        }),
    );
  };

  // Five quick taps on the logo wake the sandworm (the keyboard-less way to find the egg).
  const onLogoTap = () => {
    const now = performance.now();
    taps.current = [...taps.current.filter((t) => now - t < 2000), now];
    if (taps.current.length >= 5) {
      taps.current = [];
      window.dispatchEvent(new Event("dune:awaken"));
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-surface/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-gutter-md px-gutter-md py-3 md:px-gutter-lg md:py-gutter-md">
        <a
          href="#inicio"
          onClick={onLogoTap}
          className="group inline-flex items-center gap-gutter-sm rounded-sm focus-visible:outline-2 focus-visible:outline-primary"
        >
          <svg
            className="h-7 w-7 text-primary transition-transform duration-300 group-hover:rotate-45 md:h-9 md:w-9"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <polygon points="18,3 33,18 18,33 3,18" stroke="currentColor" strokeWidth="1.5" />
            <polygon points="18,9 27,18 18,27 9,18" stroke="#38BDF8" strokeWidth="1.2" />
            <circle cx="18" cy="18" r="3" fill="#EA862B" />
          </svg>
          <span className="font-display text-headline-lg-mobile font-bold leading-none text-on-surface md:text-headline-lg">
            {name}
          </span>
        </a>

        <nav
          className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-lg"
          aria-label={labels.nav}
        >
          <div className="hidden items-center gap-gutter-md md:flex">
            {labels.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-label-md text-on-surface-variant transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div
            className="flex items-center gap-1 font-label text-label-sm"
            role="group"
            aria-label={labels.languageLabel}
          >
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                hrefLang={l}
                onClick={(e) => switchLanguage(e, l)}
                aria-current={l === lang ? "true" : undefined}
                className={`rounded-sm border px-2 py-1 uppercase transition-colors ${
                  l === lang
                    ? "border-primary bg-primary-container text-on-primary-container"
                    : "border-outline text-on-surface-variant hover:border-secondary"
                }`}
              >
                {l}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionOff}
            aria-label={motionOff ? labels.motionResume : labels.motionPause}
            title={motionOff ? labels.motionResume : labels.motionPause}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-outline text-on-surface-variant transition-colors hover:border-primary hover:text-primary md:h-9 md:w-9"
          >
            {motionOff ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>

          <button
            type="button"
            aria-pressed={pulseMode}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              togglePulseMode({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
            }}
            className={`inline-flex items-center justify-center gap-gutter-sm rounded-sm border border-secondary px-3 py-1.5 font-label text-label-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary md:px-gutter-md md:py-gutter-sm md:text-label-md ${
              pulseMode
                ? "bg-secondary text-on-secondary"
                : "bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary"
            }`}
          >
            <Radio size={16} aria-hidden="true" />
            <span>{pulseMode ? labels.pulseActive : labels.pulseActivate}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
