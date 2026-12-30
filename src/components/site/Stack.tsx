import { Database, FileText, Box, Cpu, BrainCircuit, Terminal } from "lucide-react";
import { RevealSection } from "./RevealSection";
import { revealItem } from "./reveal";
import { SectionHeading } from "./SectionHeading";
import type { Content } from "@/content";

const ICONS = [Terminal, BrainCircuit, Box, Cpu, Database, FileText];
const TONES = [
  { text: "text-primary", hover: "hover:border-primary" },
  { text: "text-secondary", hover: "hover:border-secondary" },
  { text: "text-tertiary", hover: "hover:border-tertiary" },
];

export function Stack({ stack }: { stack: Content["stack"] }) {
  return (
    <RevealSection id="stack" className="mx-auto max-w-6xl px-gutter-md py-section md:px-gutter-lg">
      <SectionHeading eyebrow={stack.eyebrow} title={stack.title} intro={stack.intro} />
      <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
        {stack.items.map((item, i) => {
          const Icon = ICONS[i % ICONS.length];
          const tone = TONES[i % TONES.length];
          return (
            <article
              key={item.name}
              {...revealItem()}
              className={`flex flex-col justify-between gap-gutter-md rounded-sm border border-outline bg-surface-card p-gutter-lg shadow-dune-sm transition-colors md:shadow-dune ${tone.hover}`}
            >
              <div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className={`font-label text-label-sm ${tone.text}`}>{item.category}</span>
                  <Icon size={20} className={tone.text} aria-hidden="true" />
                </div>
                <h3 className="mt-gutter-xs font-headline text-headline-sm font-semibold text-on-surface">
                  {item.name}
                </h3>
                {item.description ? (
                  <p className="mt-gutter-xs text-pretty font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                ) : null}
              </div>
              {item.highlight ? (
                <div className="border-t border-outline pt-gutter-sm font-label text-label-sm text-tertiary">
                  {item.highlight}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </RevealSection>
  );
}
