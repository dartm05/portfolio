"use client";

import { useEffect, useRef } from "react";
import { useDune } from "@/components/dune/DuneProvider";

/** The dashed spice conduit of the timeline; a bright vein fills in as you scroll through the section. */
export function ExperienceConduit() {
  const { motionOff } = useDune();
  const svg = useRef<SVGSVGElement>(null);
  const vein = useRef<SVGPathElement>(null);
  const glow = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = svg.current;
    const path = vein.current;
    const halo = glow.current;
    const host = el?.parentElement;
    if (!el || !path || !halo || !host) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      path.style.strokeDashoffset = "0";
      halo.style.strokeDashoffset = "0";
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = host.getBoundingClientRect();
      const off = document.documentElement.dataset.motion === "off";
      const p = off ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / rect.height));
      path.style.strokeDashoffset = String(1 - p);
      halo.style.strokeDashoffset = String(1 - p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [motionOff]);

  const d = "M50 0 C25 120, 75 220, 50 320 C25 420, 75 510, 50 600";
  return (
    <svg
      ref={svg}
      className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden h-full w-24 -translate-x-1/2 md:block"
      viewBox="0 0 100 600"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path d={d} stroke="#523F2D" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
      <path
        ref={glow}
        d={d}
        pathLength="1"
        stroke="#EA862B"
        strokeOpacity="0.25"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="1"
        strokeDashoffset="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        ref={vein}
        d={d}
        pathLength="1"
        stroke="#EA862B"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="1"
        strokeDashoffset="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
