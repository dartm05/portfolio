import { ProjectGallery } from "./ProjectGallery";
import type { Content } from "@/content";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export function Projects({
  projects,
  ui,
}: {
  projects: Content["projects"];
  ui: Dictionary["projects"];
}) {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-gutter-md py-section md:px-gutter-lg">
      <ProjectGallery projects={projects} ui={ui} />
    </section>
  );
}
