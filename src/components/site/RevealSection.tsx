"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A page section whose `data-reveal-item` children each arrive the first time
 * *they* scroll into view. Items entering together are staggered; items further
 * down wait for their own turn. Content is always in the HTML; this only
 * changes how it appears (the CSS lives in globals.css).
 */
export function RevealSection({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal-item]"));
    const show = (el: HTMLElement, delay = 0) => {
      el.style.setProperty("--d", `${delay}ms`);
      el.setAttribute("data-revealed", "");
    };

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => show(el));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target as HTMLElement, n++ * 90);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
