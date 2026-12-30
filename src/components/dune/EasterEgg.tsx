"use client";

import { useEffect, useRef, useState } from "react";
import { useDune } from "./DuneProvider";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

/** Hidden: the Konami code (or tapping the logo five times) wakes Shai-Hulud with a sandstorm. */
export function EasterEgg({ message }: { message: string }) {
  const { sim, triggerPulse } = useDune();
  const [shown, setShown] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    let progress = 0;
    const storm: number[] = timers.current;

    const unleash = () => {
      setShown(true);
      storm.push(window.setTimeout(() => setShown(false), 4500));
      if (sim.current.reduced) return;
      triggerPulse(window.innerWidth / 2, window.innerHeight / 2);
      const started = performance.now();
      const id = window.setInterval(() => {
        if (performance.now() - started > 4000) window.clearInterval(id);
        sim.current.kick(2.4);
        sim.current.pulse.energy = Math.max(sim.current.pulse.energy, 0.85);
      }, 90);
      storm.push(id);
    };

    const onKey = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      progress = key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;
      if (progress === KONAMI.length) {
        progress = 0;
        unleash();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("dune:awaken", unleash);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("dune:awaken", unleash);
      storm.forEach((id) => {
        window.clearTimeout(id);
        window.clearInterval(id);
      });
    };
  }, [sim, triggerPulse]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed left-1/2 top-24 z-[60] -translate-x-1/2 rounded-sm border border-primary bg-surface-card px-gutter-md py-gutter-sm font-label text-label-md text-primary shadow-dune transition-opacity duration-500 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      {shown ? message : ""}
    </div>
  );
}
