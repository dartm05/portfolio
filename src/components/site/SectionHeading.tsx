import type { ReactNode } from "react";
import { Contour } from "./Contour";
import { DecodedHeading } from "./DecodedHeading";
import { revealItem } from "./reveal";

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
      {...revealItem()}
      className={
        center
          ? "mb-gutter-xl flex flex-col items-center gap-gutter-xs text-center"
          : "mb-gutter-xl flex flex-col justify-between gap-gutter-md md:flex-row md:items-end"
      }
    >
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-secondary">{eyebrow}</span>
        <DecodedHeading
          text={title}
          className="font-display text-display-md-mobile font-bold leading-tight text-primary md:text-display-md"
        />
        <Contour />
      </div>
      {intro ? (
        <p className="max-w-md text-pretty font-body text-body-md text-on-surface-variant">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
