"use client";

import { useEffect, type RefObject } from "react";
import type { MutableRefObject } from "react";
import { useDune, type SimState } from "./DuneProvider";

/**
 * Sizes a canvas to its box (retina aware) and calls `draw` every frame
 * (or once, when the visitor prefers reduced motion).
 */
export type DrawFn = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  tick: number,
  state: SimState,
) => void;

export function useCanvasLoop(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  sim: MutableRefObject<SimState>,
  draw: DrawFn,
) {
  const { motionOff } = useDune();
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let tick = 0;
    let frame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (sim.current.reduced) draw(ctx, w, h, tick, sim.current);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const loop = () => {
      tick += 0.025 * sim.current.params.wind;
      ctx.clearRect(0, 0, w, h);
      draw(ctx, w, h, tick, sim.current);
      if (!sim.current.reduced) frame = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [canvasRef, sim, draw, motionOff]);
}
