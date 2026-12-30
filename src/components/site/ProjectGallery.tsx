"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { Contour } from "./Contour";
import { DecodedHeading } from "./DecodedHeading";
import { ProjectArt } from "./ProjectArt";
import { revealItem } from "./reveal";
import type { Content } from "@/content";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type Project = Content["projects"]["items"][number];

const pad = (n: number) => String(n + 1).padStart(2, "0");

export function ProjectGallery({
  projects,
  ui,
}: {
  projects: Content["projects"];
  ui: Dictionary["projects"];
}) {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const filters = [{ id: "all", label: ui.all }, ...projects.filters];
  const open = (index: number) => {
    setSelected(index);
    dialog.current?.showModal();
  };
  const project: Project | undefined =
    selected === null ? undefined : projects.items[selected];

  return (
    <>
      <div
        {...revealItem()}
        className="mb-gutter-xl flex flex-col justify-between gap-gutter-lg md:flex-row md:items-center"
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-secondary">{projects.eyebrow}</span>
          <DecodedHeading
            text={projects.title}
            className="font-display text-display-md-mobile font-bold leading-tight text-primary md:text-display-md"
          />
          <Contour />
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label={ui.filterAria}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`inline-flex items-center rounded-sm border px-gutter-md py-gutter-sm font-label text-label-md transition-colors ${
                filter === f.id
                  ? "border-primary bg-primary text-on-primary"
                  : "border-outline bg-surface-card text-on-surface hover:border-secondary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="no-scrollbar -mx-gutter-md flex snap-x snap-mandatory gap-gutter-lg overflow-x-auto px-gutter-md pb-3 md:mx-0 md:grid md:grid-cols-2 md:items-start md:gap-gutter-xl md:overflow-visible md:px-0 md:pb-0">
        {projects.items.map((item, i) => (
          <article
            key={item.id}
            {...revealItem()}
            hidden={filter !== "all" && item.category !== filter}
            className={`relative flex w-[84vw] max-w-[360px] shrink-0 snap-center flex-col justify-between gap-gutter-md rounded-sm border border-outline bg-surface-card p-gutter-md shadow-dune-sm transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-primary md:w-auto md:max-w-none md:p-gutter-lg md:shadow-dune ${
              i % 2 === 1 ? "md:mt-10" : ""
            }`}
          >
            <div className="flex flex-col gap-gutter-md">
              <div className="relative h-36 w-full overflow-hidden rounded-sm border border-outline bg-surface md:h-60">
                {item.image ? (
                  <Image src={item.image} alt="" fill sizes="(min-width: 768px) 50vw, 84vw" className="object-cover" />
                ) : (
                  <ProjectArt variant={i} />
                )}
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <p className="font-label text-label-sm text-secondary">
                  {ui.dossier} {pad(i)}
                  {item.label ? ` · ${item.label}` : ""}
                </p>
                <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                  {item.title}
                </h3>
              </header>
              <p className="text-pretty font-body text-body-md text-on-surface-variant">
                {item.summary}
              </p>
            </div>
            <footer className="flex items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-sm">
              <span className="font-label text-label-sm text-tertiary">{item.stack.join(" · ")}</span>
              <button
                type="button"
                onClick={() => open(i)}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline"
              >
                <span>{ui.viewDetails}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </footer>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="modal-project-title"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto w-[92vw] max-w-2xl rounded-sm border border-primary bg-surface-card p-gutter-lg text-on-surface shadow-2xl backdrop:bg-scrim/70 md:p-gutter-xl"
      >
        {project && selected !== null ? (
          <>
            <header className="flex items-start justify-between gap-gutter-md border-b border-outline pb-gutter-md">
              <div>
                <p className="font-label text-label-sm text-secondary">
                  {ui.dossier} {pad(selected)}
                  {project.label ? ` · ${project.label}` : ""}
                </p>
                <h2
                  id="modal-project-title"
                  className="mt-gutter-xs font-display text-headline-lg-mobile font-bold md:text-headline-lg"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label={ui.closeDialog}
                onClick={() => dialog.current?.close()}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-outline bg-surface-low text-on-surface hover:border-primary"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </header>
            <p className="py-gutter-lg text-pretty font-body text-body-md text-on-surface-variant">
              {project.details || project.summary}
            </p>
            <p className="pb-gutter-md font-label text-label-sm text-tertiary">
              {ui.stackLabel}: {project.stack.join(" · ")}
              {project.year ? ` · ${project.year}` : ""}
            </p>
            <footer className="flex flex-wrap items-center justify-end gap-gutter-md border-t border-outline pt-gutter-md">
              {project.repo ? (
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="font-label text-label-md text-secondary hover:underline">
                  {ui.viewRepo}
                </a>
              ) : null}
              {project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="font-label text-label-md text-secondary hover:underline">
                  {ui.visitSite}
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="rounded-sm border border-primary bg-primary px-gutter-lg py-gutter-sm font-label text-label-lg font-medium text-on-primary"
              >
                {ui.close}
              </button>
            </footer>
          </>
        ) : null}
      </dialog>
    </>
  );
}
