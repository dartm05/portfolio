import { ArrowDown, Braces, Sunset, Waves } from "lucide-react";
import { HeroCanvas } from "@/components/dune/HeroCanvas";
import { RevealSection } from "./RevealSection";
import { revealItem } from "./reveal";
import { SeismicButton } from "./SeismicButton";
import type { Content } from "@/content";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function Hero({
  name,
  hero,
  projectCount,
  ui,
}: {
  name: string;
  hero: Content["hero"];
  projectCount: number;
  ui: Dictionary["hero"];
}) {
  const parts = name.trim().split(/\s+/);
  const last = parts.length > 1 ? parts.pop() : null;
  const first = parts.join(" ");

  return (
    <RevealSection
      id="inicio"
      className="relative mx-auto max-w-6xl px-gutter-md pb-section pt-gutter-xl md:px-gutter-lg"
    >
      <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
        <div className="relative flex flex-col items-start gap-gutter-md lg:col-span-6">
          <div className="flex flex-wrap items-center gap-gutter-md" {...revealItem()}>
            {hero.badge ? (
              <div className="inline-flex items-center gap-gutter-sm rounded-sm border border-primary bg-primary-container px-gutter-md py-gutter-xs text-on-primary-container">
                <Sunset size={16} aria-hidden="true" />
                <span className="font-label text-label-sm">{hero.badge}</span>
              </div>
            ) : null}
            <span
              className="border border-primary bg-surface-card px-2 py-1 font-display text-label-sm font-bold tracking-widest text-primary"
              aria-hidden="true"
            >
              砂丘 · 創
            </span>
          </div>

          <div className="relative w-full" {...revealItem()}>
            <h1 className="text-balance font-display text-display-lg-mobile font-bold leading-none text-on-surface md:text-display-lg">
              {first}
              {last ? (
                <>
                  {" "}
                  <span className="text-primary">{last}</span>
                </>
              ) : null}
            </h1>
            <svg
              className="mt-1 h-10 w-full max-w-md text-primary"
              viewBox="0 0 360 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="draw-dune-line animate-draw-dune"
                d="M2 26 Q90 6 180 22 T354 14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                className="draw-dune-line animate-draw-dune"
                d="M40 30 Q140 16 250 28"
                stroke="#38BDF8"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <circle cx="354" cy="14" r="3.5" fill="#38BDF8" />
            </svg>
          </div>

          {hero.role ? (
            <p
              {...revealItem()}
              className="text-balance font-headline text-headline-md font-semibold text-tertiary"
            >
              {hero.role}
            </p>
          ) : null}

          {hero.intro ? (
            <p
              {...revealItem()}
              className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant"
            >
              {hero.intro}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm" {...revealItem()}>
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-sm border border-primary bg-primary px-gutter-lg py-gutter-md font-label text-label-lg font-medium text-on-primary transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{ui.explore}</span>
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <SeismicButton icon={<Waves size={18} aria-hidden="true" />}>
              {ui.seismic}
            </SeismicButton>
          </div>
        </div>

        <div
          {...revealItem()}
          className="relative flex items-center justify-center py-gutter-lg lg:col-span-6"
        >
          <svg
            className="pointer-events-none absolute h-[340px] w-[340px] animate-astrolabe text-outline md:h-[460px] md:w-[460px]"
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="200" cy="200" r="188" stroke="currentColor" strokeWidth="1.2" strokeDasharray="8 6" />
            <circle cx="200" cy="12" r="5" fill="#EA862B" />
            <circle cx="388" cy="200" r="4" fill="#38BDF8" />
            <circle cx="200" cy="388" r="5" fill="#D4A853" />
            <circle cx="12" cy="200" r="4" fill="#EA862B" />
          </svg>
          <svg
            className="pointer-events-none absolute h-[280px] w-[280px] animate-astrolabe-rev text-primary/40 md:h-[390px] md:w-[390px]"
            viewBox="0 0 360 360"
            fill="none"
            aria-hidden="true"
          >
            <polygon points="180,14 346,180 180,346 14,180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          </svg>

          <div className="relative z-10 w-full max-w-sm">
            <figure className="animate-spice-pulse rounded-b-sm rounded-t-full border border-outline bg-surface-card p-gutter-md transition-transform duration-300 hover:scale-[1.02]">
              <div className="relative h-72 w-full overflow-hidden rounded-b-sm rounded-t-full border border-outline bg-surface md:h-[420px]">
                <HeroCanvas label={ui.canvasLabel} />
              </div>
              <figcaption className="flex items-center justify-between gap-gutter-sm px-gutter-sm pb-gutter-xs pt-gutter-md">
                <span className="font-display text-headline-sm font-semibold leading-none text-on-surface">
                  {ui.figureTitle}
                </span>
                <span className="font-label text-label-sm leading-none text-secondary">
                  {ui.figureTag}
                </span>
              </figcaption>
            </figure>

            <div
              className="hanko-seal absolute -right-10 top-12 hidden flex-col items-center justify-center border border-primary bg-surface-low px-2 py-3 font-display text-label-sm font-bold text-primary shadow-dune-sm sm:flex"
              aria-hidden="true"
            >
              砂の惑星・知性
            </div>

            {projectCount > 0 ? (
              <a
                href="#proyectos"
                className="absolute -bottom-4 -left-6 hidden animate-float-dune items-center gap-gutter-xs rounded-sm border border-secondary bg-surface-low px-gutter-md py-gutter-sm shadow-dune-sm transition-colors hover:bg-secondary-container sm:flex"
              >
                <Braces size={16} className="text-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm text-on-surface">
                  {ui.projectsTag.replace("{count}", String(projectCount))}
                </span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
