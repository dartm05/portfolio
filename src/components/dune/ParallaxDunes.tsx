"use client";

import { useEffect, useRef } from "react";
import { useDune } from "./DuneProvider";

/** Decorative fixed background: sun, twin moons and layered horizon that drift on scroll. */
export function ParallaxDunes() {
  const root = useRef<HTMLDivElement>(null);

  const { motionOff } = useDune();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(el.querySelectorAll<SVGElement>("[data-parallax-speed]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const off = document.documentElement.dataset.motion === "off";
      for (const item of items) {
        const speed = Number(item.dataset.parallaxSpeed);
        item.style.transform = `translate3d(0, ${off ? 0 : window.scrollY * speed}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [motionOff]);

  return (
    <div
      ref={root}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        style={{ willChange: "transform" }}
        data-parallax-speed="0.14"
        className="absolute -top-12 -left-16 h-80 w-80 text-primary opacity-20"
        viewBox="0 0 260 260"
        fill="none"
      >
        <circle cx="130" cy="130" r="110" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 6" />
        <circle cx="130" cy="130" r="82" stroke="#D4A853" strokeWidth="1" />
        <circle cx="130" cy="130" r="54" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 4" />
        <circle cx="130" cy="130" r="18" fill="#EA862B" fillOpacity="0.25" />
      </svg>
      <svg
        style={{ willChange: "transform" }}
        data-parallax-speed="-0.12"
        className="absolute top-16 -right-10 h-72 w-72 text-tertiary opacity-25"
        viewBox="0 0 240 240"
        fill="none"
      >
        <circle cx="145" cy="90" r="56" stroke="currentColor" strokeWidth="1.5" />
        <path d="M120 45 C140 70, 140 110, 120 135" stroke="currentColor" strokeWidth="1" />
        <circle cx="80" cy="155" r="24" stroke="#38BDF8" strokeWidth="1.4" />
      </svg>
      <svg
        style={{ willChange: "transform" }}
        data-parallax-speed="0.08"
        className="absolute bottom-0 left-0 h-56 w-full text-surface-high opacity-60"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M0 160 Q320 60 680 150 T1440 120 L1440 240 L0 240 Z" fill="currentColor" />
        <path d="M0 190 Q420 110 860 180 T1440 155 L1440 240 L0 240 Z" fill="#17110C" />
        <path d="M0 160 Q320 60 680 150 T1440 120" stroke="#EA862B" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
