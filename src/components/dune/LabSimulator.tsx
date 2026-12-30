"use client";

import { useRef, type ReactNode } from "react";
import { Radar, RotateCcw } from "lucide-react";
import { useDune } from "./DuneProvider";
import { useCanvasLoop, type DrawFn } from "./useCanvasLoop";

type Labels = {
  wind: string;
  freq: string;
  density: string;
  reset: string;
  attract: string;
  telemetry: string;
  canvasLabel: string;
};

const WAVES = [
  { y: 0.42, amp: 0.1, freq: 0.014, phase: 0, color: "#EA862B" },
  { y: 0.6, amp: 0.08, freq: 0.02, phase: 1.5, color: "#38BDF8" },
  { y: 0.76, amp: 0.06, freq: 0.026, phase: 3, color: "#D4A853" },
];

const draw: DrawFn = (ctx, w, h, tick, state) => {
    const { freq, density } = state.params;
    const energy = state.pulse.energy;

    ctx.lineWidth = 2;
    for (const wave of WAVES) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = h * wave.y + Math.sin(x * wave.freq * freq + tick + wave.phase) * h * wave.amp * (1 + energy);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = wave.color;
      ctx.stroke();
    }

    // Particles ride the first wave; count follows the density slider.
    ctx.fillStyle = "rgba(244, 233, 216, 0.75)";
    for (let i = 0; i < density; i++) {
      const x = (((i * 97 + tick * 40 * (1 + (i % 3) * 0.4)) % (w + 20)) + w + 20) % (w + 20) - 10;
      const y =
        h * (0.2 + ((i * 53) % 70) / 100) +
        Math.sin(x * 0.02 * freq + tick + i) * 6;
      ctx.beginPath();
      ctx.arc(x, y, 1.4 + (i % 3) * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
};

export function LabSimulator({ labels }: { labels: Labels }) {
  const { sim, params, setParams, resetParams, triggerPulse } = useDune();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(canvasRef, sim, draw);

  const telemetry = labels.telemetry
    .replace("{wind}", params.wind.toFixed(1))
    .replace("{freq}", params.freq.toFixed(1))
    .replace("{density}", String(params.density));

  const attract = () => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) triggerPulse(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  return (
    <div className="grid grid-cols-1 items-stretch gap-gutter-xl rounded-sm border border-outline bg-surface-low p-gutter-lg shadow-dune-lg md:p-gutter-xl lg:grid-cols-12">
      <div className="flex flex-col gap-gutter-sm lg:col-span-7">
        <div className="relative h-72 w-full overflow-hidden rounded-sm border border-outline bg-surface md:h-80">
          <canvas
            ref={canvasRef}
            className="block h-full w-full"
            role="img"
            aria-label={labels.canvasLabel}
          />
          <div className="absolute left-3 top-3 flex items-center gap-2 rounded-sm border border-outline bg-surface/85 px-gutter-sm py-1 font-label text-label-sm text-secondary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            <span>{telemetry}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-gutter-lg rounded-sm border border-outline bg-surface-card p-gutter-lg lg:col-span-5">
        <div className="flex flex-col gap-gutter-lg">
          <Slider
            id="slider-wind"
            label={labels.wind}
            value={params.wind}
            display={`${params.wind.toFixed(1)}x`}
            min={0.2}
            max={3}
            step={0.1}
            accent="#EA862B"
            valueClass="text-primary"
            onChange={(wind) => setParams({ wind })}
          />
          <Slider
            id="slider-freq"
            label={labels.freq}
            value={params.freq}
            display={`${params.freq.toFixed(1)}x`}
            min={0.4}
            max={2.6}
            step={0.1}
            accent="#38BDF8"
            valueClass="text-secondary"
            onChange={(freq) => setParams({ freq })}
          />
          <Slider
            id="slider-density"
            label={labels.density}
            value={params.density}
            display={String(params.density)}
            min={12}
            max={90}
            step={6}
            accent="#D4A853"
            valueClass="text-tertiary"
            onChange={(density) => setParams({ density })}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-md">
          <Button onClick={resetParams} icon={<RotateCcw size={16} aria-hidden="true" />}>
            {labels.reset}
          </Button>
          <button
            type="button"
            onClick={attract}
            className="inline-flex items-center gap-gutter-xs rounded-sm border border-secondary bg-secondary-container px-gutter-md py-gutter-sm font-label text-label-md text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary"
          >
            <Radar size={16} aria-hidden="true" />
            <span>{labels.attract}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Button({
  children,
  icon,
  onClick,
}: {
  children: ReactNode;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-gutter-xs rounded-sm border border-outline bg-surface px-gutter-md py-gutter-sm font-label text-label-md text-on-surface transition-colors hover:border-primary"
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}

function Slider({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  accent,
  valueClass,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  accent: string;
  valueClass: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="font-label text-label-md text-on-surface">
          {label}
        </label>
        <span className={`font-label text-label-sm ${valueClass}`}>{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer"
        style={{ accentColor: accent }}
      />
    </div>
  );
}
