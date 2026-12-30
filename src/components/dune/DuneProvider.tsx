"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
  type ReactNode,
} from "react";

export type DuneParams = { wind: number; freq: number; density: number };

export const DEFAULT_PARAMS: DuneParams = { wind: 1, freq: 1, density: 36 };

/** Mutable state read every frame by the canvases (never triggers re-renders). */
export type SimState = {
  params: DuneParams;
  pulse: { x: number; y: number; energy: number };
  reduced: boolean;
};

type Ripple = { id: number; x: number; y: number; tone: "primary" | "secondary" };

type DuneContextValue = {
  sim: MutableRefObject<SimState>;
  shakeRef: RefObject<HTMLDivElement | null>;
  params: DuneParams;
  setParams: (next: Partial<DuneParams>) => void;
  resetParams: () => void;
  pulseCount: number;
  pulseMode: boolean;
  togglePulseMode: (origin?: { x: number; y: number }) => void;
  triggerPulse: (x: number, y: number) => void;
};

const DuneContext = createContext<DuneContextValue | null>(null);

export function useDune() {
  const ctx = useContext(DuneContext);
  if (!ctx) throw new Error("useDune must be used inside <DuneProvider>");
  return ctx;
}

export function DuneProvider({ children }: { children: ReactNode }) {
  const sim = useRef<SimState>({
    params: DEFAULT_PARAMS,
    pulse: { x: 0, y: 0, energy: 0 },
    reduced: false,
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const rippleId = useRef(0);
  const pulseTotal = useRef(0);

  const [params, setParamsState] = useState<DuneParams>(DEFAULT_PARAMS);
  const [pulseCount, setPulseCount] = useState(0);
  const [pulseMode, setPulseMode] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      sim.current.reduced = query.matches;
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const setParams = useCallback((next: Partial<DuneParams>) => {
    setParamsState((prev) => {
      const merged = { ...prev, ...next };
      sim.current.params = merged;
      return merged;
    });
  }, []);

  const resetParams = useCallback(() => setParams(DEFAULT_PARAMS), [setParams]);

  const triggerPulse = useCallback((x: number, y: number) => {
    sim.current.pulse = { x, y, energy: 1 };
    const id = ++rippleId.current;
    pulseTotal.current += 1;
    const tone = pulseTotal.current % 2 === 0 ? "secondary" : "primary";
    setPulseCount(pulseTotal.current);
    setRipples((list) => [...list, { id, x, y, tone }]);
    window.setTimeout(
      () => setRipples((list) => list.filter((r) => r.id !== id)),
      850,
    );

    const root = rootRef.current;
    if (root && !sim.current.reduced) {
      root.classList.remove("animate-seismic");
      void root.offsetWidth; // restart the animation
      root.classList.add("animate-seismic");
    }
  }, []);

  const togglePulseMode = useCallback(
    (origin?: { x: number; y: number }) => {
      if (!pulseMode && origin) triggerPulse(origin.x, origin.y);
      setPulseMode(!pulseMode);
    },
    [pulseMode, triggerPulse],
  );

  // While pulse mode is on, clicking empty space sends a shockwave.
  useEffect(() => {
    if (!pulseMode) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (target?.closest("button, a, input, textarea, select, dialog, label")) return;
      triggerPulse(event.clientX, event.clientY);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pulseMode, triggerPulse]);

  const value = useMemo<DuneContextValue>(
    () => ({
      sim,
      shakeRef: rootRef,
      params,
      setParams,
      resetParams,
      pulseCount,
      pulseMode,
      togglePulseMode,
      triggerPulse,
    }),
    [params, setParams, resetParams, pulseCount, pulseMode, togglePulseMode, triggerPulse],
  );

  return (
    <DuneContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        aria-hidden="true"
      >
        {ripples.map((r) => (
          <div
            key={r.id}
            className={`absolute h-[72px] w-[72px] animate-ripple rounded-full border-2 ${
              r.tone === "primary" ? "border-primary" : "border-secondary"
            }`}
            style={{ left: r.x, top: r.y }}
          />
        ))}
      </div>
    </DuneContext.Provider>
  );
}

/**
 * Wrapper that shakes on every seismic pulse. Keep `position: fixed` layers
 * outside of it: a transformed ancestor would make them jump while it shakes.
 */
export function ShakeRoot({ children }: { children: ReactNode }) {
  const { shakeRef } = useDune();
  return (
    <div
      ref={shakeRef}
      className="relative flex min-h-screen flex-col"
      onAnimationEnd={(e) => e.currentTarget.classList.remove("animate-seismic")}
    >
      {children}
    </div>
  );
}
