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
  /** Scroll speed, 0..2.5. Raised by <ScrollEffects>, decayed by the ambient canvas. */
  scrollBoost: number;
  /** Raise the scroll boost to at least `v` (clamped to 2.5). */
  kick: (v: number) => void;
  /** Per-frame decay of the scroll boost and the pulse energy (`dt` = frames @60fps). */
  decay: (dt: number) => void;
};

type Ripple = { id: number; x: number; y: number; tone: "primary" | "secondary" };

type DuneContextValue = {
  sim: MutableRefObject<SimState>;
  shakeRef: RefObject<HTMLDivElement | null>;
  params: DuneParams;
  setParams: (next: Partial<DuneParams>) => void;
  resetParams: () => void;
  pulseMode: boolean;
  togglePulseMode: (origin?: { x: number; y: number }) => void;
  triggerPulse: (x: number, y: number) => void;
  /** Manual "calm mode": same effect as prefers-reduced-motion, chosen by the visitor and remembered. */
  motionOff: boolean;
  toggleMotion: () => void;
};

const DuneContext = createContext<DuneContextValue | null>(null);

export function useDune() {
  const ctx = useContext(DuneContext);
  if (!ctx) throw new Error("useDune must be used inside <DuneProvider>");
  return ctx;
}

function createSim(): SimState {
  const state: SimState = {
    params: DEFAULT_PARAMS,
    pulse: { x: 0, y: 0, energy: 0 },
    reduced: false,
    scrollBoost: 0,
    kick: (v) => {
      state.scrollBoost = Math.min(2.5, Math.max(state.scrollBoost, v));
    },
    decay: (dt) => {
      state.scrollBoost = state.scrollBoost > 0.01 ? state.scrollBoost * Math.pow(0.94, dt) : 0;
      state.pulse.energy = state.pulse.energy > 0.005 ? state.pulse.energy * Math.pow(0.985, dt) : 0;
    },
  };
  return state;
}

export function DuneProvider({ children }: { children: ReactNode }) {
  const sim = useRef<SimState>(createSim());
  const rootRef = useRef<HTMLDivElement>(null);
  const rippleId = useRef(0);
  const pulseTotal = useRef(0);

  const [params, setParamsState] = useState<DuneParams>(DEFAULT_PARAMS);
  const [pulseMode, setPulseMode] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [motionOff, setMotionOff] = useState(false);
  const motionOffRef = useRef(false);

  // Applies the visitor's motion choice everywhere: the canvases read `sim.reduced`,
  // the CSS reads `html[data-motion="off"]`.
  const applyMotion = useCallback((off: boolean) => {
    motionOffRef.current = off;
    const prefers = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sim.current.reduced = prefers || off;
    if (off) document.documentElement.dataset.motion = "off";
    else delete document.documentElement.dataset.motion;
    setMotionOff(off);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      sim.current.reduced = query.matches || motionOffRef.current;
    };
    update();
    query.addEventListener("change", update);
    let saved = false;
    try {
      saved = window.localStorage.getItem("motion") === "off";
    } catch {}
    // Next frame, so the saved choice is applied from a callback rather than inside the effect body.
    const restore = saved ? requestAnimationFrame(() => applyMotion(true)) : 0;
    return () => {
      cancelAnimationFrame(restore);
      query.removeEventListener("change", update);
    };
  }, [applyMotion]);

  const toggleMotion = useCallback(() => {
    const next = !motionOffRef.current;
    applyMotion(next);
    try {
      window.localStorage.setItem("motion", next ? "off" : "on");
    } catch {}
  }, [applyMotion]);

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
      pulseMode,
      togglePulseMode,
      triggerPulse,
      motionOff,
      toggleMotion,
    }),
    [params, setParams, resetParams, pulseMode, togglePulseMode, triggerPulse, motionOff, toggleMotion],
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
 * It has an explicit z-index so it is always one stacking context (a transform
 * would otherwise create one mid-animation and push the content below the canvas).
 */
export function ShakeRoot({ children }: { children: ReactNode }) {
  const { shakeRef } = useDune();
  return (
    <div
      ref={shakeRef}
      className="relative z-20 flex min-h-screen flex-col"
      onAnimationEnd={(e) => e.currentTarget.classList.remove("animate-seismic")}
    >
      {children}
    </div>
  );
}
