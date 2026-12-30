"use client";

import { useEffect, useRef } from "react";
import { useDune } from "./DuneProvider";

const SPICE_COLORS = [
  "rgba(234, 134, 43, 0.55)",
  "rgba(212, 168, 83, 0.45)",
  "rgba(56, 189, 248, 0.35)",
];

type Worm = {
  x: number;
  baseY: number;
  speed: number;
  amp: number;
  freq: number;
  segs: number;
  maxR: number;
  dir: 1 | -1;
};

/** Fixed full-screen layer: drifting spice dust + two gliding sandworms. */
export function AmbientCanvas() {
  const { sim } = useDune();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    const worms: Worm[] = [
      { x: 0, baseY: 0, speed: 0.95, amp: 18, freq: 0.015, segs: 20, maxR: 15, dir: 1 },
      { x: 0, baseY: 0, speed: -0.75, amp: 14, freq: 0.018, segs: 16, maxR: 11, dir: -1 },
    ];
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2,
      vx: 0.3 + Math.random() * 0.6,
      vy: -0.15 + Math.random() * 0.3,
      color: SPICE_COLORS[Math.floor(Math.random() * SPICE_COLORS.length)],
    }));

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      worms[0].x = width * 0.2;
      worms[0].baseY = height * 0.72;
      worms[1].x = width * 0.8;
      worms[1].baseY = height * 0.3;
    };
    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    let frame = 0;

    const draw = () => {
      const { params, pulse, reduced } = sim.current;
      tick += 0.03 * params.wind;
      ctx.clearRect(0, 0, width, height);
      pulse.energy = pulse.energy > 0.005 ? pulse.energy * 0.985 : 0;

      for (const w of worms) {
        if (!reduced) {
          w.x += w.speed * params.wind * (1 + pulse.energy * 2);
          if (pulse.energy > 0.05) w.baseY += (pulse.y - w.baseY) * 0.025 * pulse.energy;
          if (w.dir > 0 && w.x > width + 220) w.x = -220;
          if (w.dir < 0 && w.x < -220) w.x = width + 220;
        }
        for (let i = w.segs - 1; i >= 0; i--) {
          const t = i / w.segs;
          const segX = w.x - w.dir * i * (w.maxR * 0.85);
          const segY = w.baseY + Math.sin(segX * w.freq * params.freq + tick) * w.amp;
          const r = w.maxR * (1 - t * 0.72);
          ctx.beginPath();
          ctx.arc(segX, segY, r, 0, Math.PI * 2);
          ctx.fillStyle = i === 0 ? "rgba(43, 32, 23, 0.58)" : "rgba(31, 23, 17, 0.44)";
          ctx.fill();
          ctx.strokeStyle = i % 3 === 0 ? "rgba(234, 134, 43, 0.35)" : "rgba(82, 63, 45, 0.35)";
          ctx.stroke();
          if (i === 0) {
            ctx.beginPath();
            ctx.arc(segX, segY, r * (0.45 + pulse.energy * 0.35), 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.45 + pulse.energy * 0.5})`;
            ctx.stroke();
          }
        }
      }

      const count = Math.min(params.density, particles.length);
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        let px = p.x * width;
        let py = p.y * height;
        if (!reduced) {
          px += p.vx * params.wind;
          py += p.vy + Math.sin(px * 0.01 * params.freq) * 0.2;
          if (px > width + 10) px = -10;
          if (py > height + 10) py = -10;
          if (py < -10) py = height + 10;
          p.x = px / width;
          p.y = py / height;
        }
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      if (!sim.current.reduced) frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [sim]);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-10"
      aria-hidden="true"
    />
  );
}
