"use client";

import { useEffect, useRef } from "react";
import { useDune } from "./DuneProvider";

const COLORS = ["234,134,43", "212,168,83", "56,189,248"];

type Grain = { x: number; y: number; vx: number; vy: number; r: number; life: number; color: string };

/**
 * Spice dust that follows the mouse. Only for devices with a real pointer, and the
 * animation loop sleeps whenever there are no grains left (so it costs nothing at rest).
 */
export function CursorTrail() {
  const { sim, motionOff } = useDune();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (sim.current.reduced) return;

    const grains: Grain[] = [];
    let frame = 0;
    let lastX = -1;
    let lastY = -1;
    let width = 0;
    let height = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener("resize", resize);

    const step = () => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      for (let i = grains.length - 1; i >= 0; i--) {
        const g = grains[i];
        g.life -= 0.035;
        if (g.life <= 0) {
          grains.splice(i, 1);
          continue;
        }
        g.x += g.vx;
        g.y += g.vy;
        g.vy += 0.03;
        ctx.fillStyle = `rgba(${g.color},${g.life * 0.7})`;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r * g.life + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (grains.length > 0) frame = requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || sim.current.reduced) return;
      const dist = lastX < 0 ? 0 : Math.hypot(event.clientX - lastX, event.clientY - lastY);
      lastX = event.clientX;
      lastY = event.clientY;
      const count = Math.min(3, Math.ceil(dist / 14));
      for (let i = 0; i < count && grains.length < 70; i++) {
        grains.push({
          x: event.clientX + (Math.random() - 0.5) * 6,
          y: event.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.3 + Math.random() * 0.5,
          r: 1.2 + Math.random() * 2.2,
          life: 1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
      if (!frame && grains.length > 0) frame = requestAnimationFrame(step);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, [sim, motionOff]);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-[35]"
      aria-hidden="true"
    />
  );
}
