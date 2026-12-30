import { LabSimulator } from "@/components/dune/LabSimulator";
import { RevealSection } from "./RevealSection";
import { revealItem } from "./reveal";
import { SectionHeading } from "./SectionHeading";
import type { Content } from "@/content";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function Lab({ lab, ui }: { lab: Content["lab"]; ui: Dictionary["lab"] }) {
  return (
    <RevealSection id="laboratorio" className="mx-auto max-w-6xl px-gutter-md py-section md:px-gutter-lg">
      <SectionHeading eyebrow={lab.eyebrow} title={lab.title} intro={lab.intro} />
      <div {...revealItem()}>
        <LabSimulator labels={ui} />
      </div>
    </RevealSection>
  );
}
