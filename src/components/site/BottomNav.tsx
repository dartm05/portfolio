"use client";

import { useEffect, useState } from "react";
import { FolderCode, House, Mail, Waves, Cpu } from "lucide-react";

const ICONS = [House, FolderCode, Waves, Cpu, Mail];

export function BottomNav({
  label,
  links,
}: {
  label: string;
  links: { id: string; label: string }[];
}) {
  const [active, setActive] = useState(links[0]?.id);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-outline bg-surface-low/95 px-2 py-2 backdrop-blur-md md:hidden"
    >
      {links.map((link, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={active === link.id ? "location" : undefined}
            className={`flex flex-col items-center gap-0.5 font-label text-[10px] ${
              active === link.id ? "text-primary" : "text-on-surface-variant"
            }`}
          >
            <Icon size={20} aria-hidden="true" />
            <span>{link.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
