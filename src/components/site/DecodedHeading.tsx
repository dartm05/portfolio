"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789#%&*+<>/";

/**
 * Section title that resolves letter by letter, like a signal being decoded, when it scrolls into view.
 * The real text always stays in the layout (just hidden while decoding) and the scramble is drawn on top
 * of it, so the title never changes size and nothing below it jumps.
 */
export function DecodedHeading({ text, className }: { text: string; className?: string }) {
  const real = useRef<HTMLSpanElement>(null);
  const overlay = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const realEl = real.current;
    const overlayEl = overlay.current;
    if (!realEl || !overlayEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let timer = 0;
    const finish = () => {
      realEl.style.visibility = "";
      overlayEl.style.display = "none";
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (document.documentElement.dataset.motion === "off") return;
        timer = window.setTimeout(() => {
          const start = performance.now();
          const duration = Math.min(1100, 380 + text.length * 45);
          realEl.style.visibility = "hidden";
          overlayEl.style.display = "block";
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const fixed = Math.floor(p * text.length);
            let out = "";
            for (let i = 0; i < text.length; i++) {
              const ch = text[i];
              out += i < fixed || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            }
            overlayEl.textContent = out;
            if (p < 1) frame = requestAnimationFrame(step);
            else finish();
          };
          frame = requestAnimationFrame(step);
        }, 250);
      },
      { threshold: 0.6 },
    );
    observer.observe(realEl);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      finish();
    };
  }, [text]);

  return (
    <h2 className={`relative ${className ?? ""}`}>
      <span ref={real}>{text}</span>
      <span
        ref={overlay}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden"
      />
    </h2>
  );
}
