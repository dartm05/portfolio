"use client";

import type { ReactNode } from "react";
import { useDune } from "@/components/dune/DuneProvider";

/** Sends a shockwave from the middle of the viewport. */
export function SeismicButton({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  const { triggerPulse } = useDune();
  return (
    <button
      type="button"
      onClick={() => triggerPulse(window.innerWidth / 2, window.innerHeight * 0.45)}
      className="inline-flex items-center justify-center gap-gutter-sm rounded-sm border border-secondary bg-surface-card px-gutter-lg py-gutter-md font-label text-label-lg text-secondary transition-transform duration-200 hover:-translate-y-1 hover:bg-secondary-container hover:text-on-secondary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}
