import { Box, Cpu, Network } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import type { Content } from "@/content";

const TONES = [
  { icon: Cpu, ring: "border-primary bg-primary-container text-on-primary-container", hover: "hover:border-primary" },
  { icon: Network, ring: "border-secondary bg-secondary-container text-on-secondary-container", hover: "hover:border-secondary" },
  { icon: Box, ring: "border-tertiary bg-tertiary-container text-on-tertiary-container", hover: "hover:border-tertiary" },
];

export function Experience({ experience }: { experience: Content["experience"] }) {
  return (
    <section id="experiencia" className="mx-auto max-w-6xl px-gutter-md py-section md:px-gutter-lg">
      <SectionHeading eyebrow={experience.eyebrow} title={experience.title} center />

      <div className="relative mx-auto max-w-4xl">
        <svg
          className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden h-full w-24 -translate-x-1/2 md:block"
          viewBox="0 0 100 600"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path d="M50 0 C25 120, 75 220, 50 320 C25 420, 75 510, 50 600" stroke="#EA862B" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 6" />
        </svg>

        <ol className="relative z-10 flex flex-col gap-gutter-xl border-l-2 border-primary pl-gutter-md md:border-l-0 md:pl-0">
          {experience.items.map((item, i) => {
            const tone = TONES[i % TONES.length];
            const Icon = tone.icon;
            const left = i % 2 === 0;
            return (
              <li key={`${item.company}-${item.period}`} className="grid grid-cols-1 items-center gap-gutter-md md:grid-cols-12">
                {!left ? <div className="hidden md:col-span-5 md:block" /> : null}
                {!left ? (
                  <div className="hidden justify-center md:col-span-2 md:flex">
                    <NodeDot tone={tone.ring}><Icon size={20} aria-hidden="true" /></NodeDot>
                  </div>
                ) : null}
                <article className={`rounded-sm border border-outline bg-surface-card p-gutter-md shadow-dune-sm transition-transform duration-200 hover:-translate-y-1 md:col-span-5 md:p-gutter-lg md:shadow-dune ${tone.hover}`}>
                  <span className="font-label text-label-sm text-tertiary">{item.period}</span>
                  <h3 className="mt-gutter-xs font-headline text-headline-sm font-semibold text-on-surface">
                    {item.company}
                  </h3>
                  <p className="mt-gutter-xs font-label text-label-sm text-secondary">{item.role}</p>
                  <p className="mt-gutter-sm text-pretty font-body text-body-md text-on-surface-variant">
                    {item.summary}
                  </p>
                </article>
                {left ? (
                  <div className="hidden justify-center md:col-span-2 md:flex">
                    <NodeDot tone={tone.ring}><Icon size={20} aria-hidden="true" /></NodeDot>
                  </div>
                ) : null}
                {left ? <div className="hidden md:col-span-5 md:block" /> : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function NodeDot({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <div className={`flex h-10 w-10 items-center justify-center rounded-full border ${tone}`}>
      {children}
    </div>
  );
}
