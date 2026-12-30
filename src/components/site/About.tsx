import { Contour } from "./Contour";
import { DecodedHeading } from "./DecodedHeading";
import { RevealSection } from "./RevealSection";
import { revealItem } from "./reveal";
import { SkillTabs } from "./SkillTabs";
import type { Content } from "@/content";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function About({
  about,
  initials,
  location,
  ui,
}: {
  about: Content["about"];
  initials: string;
  location: string;
  ui: Dictionary["about"];
}) {
  return (
    <RevealSection id="acerca" className="mx-auto max-w-6xl px-gutter-md py-section md:px-gutter-lg">
      <div {...revealItem()} className="relative rounded-sm border border-outline bg-surface-low p-gutter-lg shadow-dune-lg md:p-12">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="relative flex justify-center lg:col-span-5">
            <div {...revealItem()} className="w-full max-w-sm rounded-sm border border-outline bg-surface-card p-gutter-md shadow-dune transition-transform duration-300 hover:-translate-y-1">
              <div className="relative flex h-72 w-full items-center justify-center overflow-hidden rounded-sm border border-outline bg-surface md:h-96">
                <svg className="h-full w-full" viewBox="0 0 320 380" fill="none" role="img" aria-label={ui.diagramLabel}>
                  <path d="M0 95 H320 M0 190 H320 M0 285 H320 M80 0 V380 M160 0 V380 M240 0 V380" stroke="#2B2017" strokeWidth="1" />
                  <circle cx="160" cy="180" r="118" stroke="#523F2D" strokeWidth="1" strokeDasharray="4 6" />
                  <circle cx="160" cy="180" r="84" stroke="#EA862B" strokeOpacity="0.55" strokeWidth="1.2" />
                  <circle cx="160" cy="180" r="48" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="3 4" />
                  <path d="M0 290 Q80 250 160 282 T320 265" stroke="#EA862B" strokeWidth="1.6" />
                  <path d="M0 320 Q100 280 200 315 T320 298" stroke="#D4A853" strokeOpacity="0.6" strokeWidth="1.2" />
                  <polygon points="160,96 244,180 160,264 76,180" stroke="#D4A853" strokeWidth="1.2" />
                  <text x="160" y="192" textAnchor="middle" fill="#F4E9D8" fontFamily="var(--font-shippori), serif" fontSize="44" fontWeight="700">
                    {initials}
                  </text>
                  <circle cx="160" cy="96" r="4" fill="#EA862B" />
                  <circle cx="244" cy="180" r="4" fill="#38BDF8" />
                  <circle cx="160" cy="264" r="4" fill="#D4A853" />
                  <circle cx="76" cy="180" r="4" fill="#38BDF8" />
                </svg>
              </div>
              <div className="flex items-center justify-between gap-gutter-sm pb-gutter-xs pt-gutter-md">
                <span className="font-display text-headline-sm font-semibold leading-none text-on-surface">
                  {ui.coreLabel}
                </span>
                {location ? (
                  <span className="font-label text-label-sm uppercase leading-none text-secondary">
                    {location}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-lg lg:col-span-7 lg:pl-gutter-lg">
            <div className="flex flex-col gap-gutter-xs" {...revealItem()}>
              <span className="font-label text-label-sm text-secondary">{about.eyebrow}</span>
              <DecodedHeading
                text={about.title}
                className="font-display text-display-md-mobile font-bold leading-tight text-primary md:text-display-md"
              />
              <Contour />
            </div>
            {about.intro ? (
              <p {...revealItem()} className="text-pretty font-body text-body-lg text-on-surface">
                {about.intro}
              </p>
            ) : null}
            {about.summary ? (
              <p {...revealItem()} className="text-pretty font-body text-body-md text-on-surface-variant">
                {about.summary}
              </p>
            ) : null}
            <div {...revealItem()}>
              <SkillTabs skills={about.skills} pickLabel={ui.pickModule} groupLabel={ui.skillsAria} />
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
