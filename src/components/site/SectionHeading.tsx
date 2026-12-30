import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={
        center
          ? "mb-gutter-xl flex flex-col items-center gap-gutter-xs text-center"
          : "mb-gutter-xl flex flex-col justify-between gap-gutter-md md:flex-row md:items-end"
      }
    >
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-secondary">{eyebrow}</span>
        <h2 className="font-display text-display-md-mobile font-bold leading-tight text-primary md:text-display-md">
          {title}
        </h2>
      </div>
      {intro ? (
        <p className="max-w-md text-pretty font-body text-body-md text-on-surface-variant">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
