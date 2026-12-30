"use client";

import { useRef } from "react";
import { useDune } from "./DuneProvider";
import { useCanvasLoop, type DrawFn } from "./useCanvasLoop";

const LAYERS = [
  { y: 0.5, amp: 0.05, freq: 0.012, phase: 0, fill: "#17110C", stroke: "#D4A853" },
  { y: 0.63, amp: 0.06, freq: 0.014, phase: 1.4, fill: "#1F1711", stroke: "#EA862B" },
  { y: 0.77, amp: 0.05, freq: 0.017, phase: 2.8, fill: "#2B2017", stroke: "#38BDF8" },
];

const draw: DrawFn = (ctx, w, h, tick, state) => {
    const { freq } = state.params;

    ctx.lineWidth = 1.2;
    ctx.strokeStyle = "rgba(212, 168, 83, 0.55)";
    ctx.beginPath();
    ctx.arc(w * 0.66, h * 0.2, Math.min(w, h) * 0.085, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
    ctx.beginPath();
    ctx.arc(w * 0.3, h * 0.32, Math.min(w, h) * 0.045, 0, Math.PI * 2);
    ctx.stroke();

    for (const l of LAYERS) {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 6) {
        ctx.lineTo(x, h * l.y + Math.sin(x * l.freq * freq + tick + l.phase) * h * l.amp);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = l.fill;
      ctx.fill();
      ctx.strokeStyle = l.stroke;
      ctx.stroke();
    }
};

/** Live procedural dune horizon under two moons (hero figure). */
export function HeroCanvas({ label }: { label: string }) {
  const { sim } = useDune();
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, sim, draw);

  return <canvas ref={ref} className="block h-full w-full" aria-label={label} role="img" />;
}
