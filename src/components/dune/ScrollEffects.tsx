"use client";

import { useEffect, useRef } from "react";
import { useDune } from "./DuneProvider";

// A handful of fixed "stars" for the night layer (percent positions).
const STARS = Array.from({ length: 28 }, (_, i) => {
  const x = (i * 37 + 11) % 100;
  const y = (i * 53 + 7) % 62;
  const a = 0.35 + ((i * 17) % 5) / 10;
  return `radial-gradient(1.2px 1.2px at ${x}% ${y}%, rgba(244,233,216,${a}), transparent 100%)`;
}).join(",");

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Scroll-linked atmosphere. One passive listener drives:
 * - a dusk → night → dawn cycle (three gradient layers, only `opacity` changes),
 * - a progress bar along the top,
 * - the sandstorm: scroll speed feeds `sim.scrollBoost`, which the ambient canvas reads.
 */
export function ScrollEffects() {
  const { sim } = useDune();
  const dusk = useRef<HTMLDivElement>(null);
  const night = useRef<HTMLDivElement>(null);
  const dawn = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp(window.scrollY / max) : 0;

      if (dusk.current) dusk.current.style.opacity = String(clamp(1 - p * 2.2));
      if (night.current) night.current.style.opacity = String(clamp(1 - Math.abs(p - 0.5) * 2.4));
      if (dawn.current) dawn.current.style.opacity = String(clamp((p - 0.55) * 2.2));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;

      const now = performance.now();
      const speed = (Math.abs(window.scrollY - lastY) / Math.max(now - lastT, 1)) * 1000;
      lastY = window.scrollY;
      lastT = now;
      if (!sim.current.reduced) sim.current.kick(speed / 1500);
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
  }, [sim]);

  return (
    <>
      <div
        ref={bar}
        className="fixed left-0 top-0 z-50 h-0.5 w-full origin-left bg-gradient-to-r from-primary via-tertiary to-secondary"
        style={{ transform: "scaleX(0)", willChange: "transform" }}
        aria-hidden="true"
      />
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div
          ref={dusk}
          className="absolute inset-0"
          style={{
            willChange: "opacity",
            background:
              "radial-gradient(120% 70% at 50% 100%, rgba(234,134,43,0.2), transparent 60%), radial-gradient(60% 40% at 12% 0%, rgba(234,134,43,0.12), transparent 70%)",
          }}
        />
        <div
          ref={night}
          className="absolute inset-0 opacity-0"
          style={{
            willChange: "opacity",
            backgroundImage: `${STARS}, linear-gradient(to bottom, rgba(12,45,66,0.5), rgba(15,11,8,0) 75%)`,
          }}
        />
        <div
          ref={dawn}
          className="absolute inset-0 opacity-0"
          style={{
            willChange: "opacity",
            background:
              "radial-gradient(110% 60% at 50% 100%, rgba(212,168,83,0.22), transparent 65%), linear-gradient(to bottom, rgba(150,70,110,0.14), transparent 55%)",
          }}
        />
      </div>
    </>
  );
}
