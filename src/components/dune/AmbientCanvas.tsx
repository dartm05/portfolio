"use client";

import { useEffect, useRef } from "react";
import { useDune } from "./DuneProvider";
import { Sandworm, type WormEnv } from "./sandworm";

const SPICE_COLORS = [
  "rgba(234, 134, 43, 0.55)",
  "rgba(212, 168, 83, 0.45)",
  "rgba(56, 189, 248, 0.35)",
];

/** Fixed full-screen layer: drifting spice dust (a sandstorm when you scroll fast) + two Shai-Hulud. */
export function AmbientCanvas() {
  const { sim, motionOff } = useDune();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const worms = [
      new Sandworm({ ground: 0.5, scale: 0.42, dir: -1, speed: 1.1, alpha: 0.42, segments: 26, seed: 0.7 }),
      new Sandworm({ ground: 0.84, scale: 1, dir: 1, speed: 1.8, alpha: 0.95, segments: 34, seed: 0.2 }),
    ];
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2,
      vx: 0.3 + Math.random() * 0.6,
      vy: -0.15 + Math.random() * 0.3,
      color: SPICE_COLORS[Math.floor(Math.random() * SPICE_COLORS.length)],
    }));

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      worms.forEach((worm) => worm.resize(width));
    };
    resize();
    window.addEventListener("resize", resize);

    const envFor = (): WormEnv => {
      const { params, pulse, scrollBoost } = sim.current;
      return {
        w: width,
        h: height,
        wind: params.wind,
        freq: params.freq,
        energy: pulse.energy,
        boost: scrollBoost,
      };
    };

    let tick = 0;
    let last = performance.now();
    let frame = 0;

    const draw = (dt: number) => {
      const state = sim.current;
      const { params, reduced } = state;
      state.decay(dt);
      const wind = params.wind * (1 + state.scrollBoost);
      tick += 0.03 * wind * dt;

      ctx.clearRect(0, 0, width, height);

      const storm = state.scrollBoost > 0.3;
      const count = Math.min(params.density, particles.length);
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        let px = p.x * width;
        let py = p.y * height;
        if (!reduced) {
          px += p.vx * wind * dt;
          py += (p.vy + Math.sin(px * 0.01 * params.freq) * 0.2) * dt;
          if (px > width + 10) px = -10;
          if (py > height + 10) py = -10;
          if (py < -10) py = height + 10;
          p.x = px / width;
          p.y = py / height;
        }
        if (storm) {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.r * 0.6;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px - p.vx * state.scrollBoost * 18, py);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
      }

      const env = envFor();
      for (const worm of worms) {
        if (!reduced) worm.update(dt, env);
        worm.draw(ctx, tick);
      }
    };

    if (sim.current.reduced) {
      // A single, still frame: let the worms travel a while first, then freeze.
      const env = envFor();
      for (let i = 0; i < 420; i++) worms.forEach((worm) => worm.update(1, env));
      draw(0);
    } else {
      const loop = (now: number) => {
        const dt = Math.min((now - last) / 16.67, 3);
        last = now;
        draw(dt);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [sim, motionOff]);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-10"
      aria-hidden="true"
    />
  );
}
