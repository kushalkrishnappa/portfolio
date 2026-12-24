"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type Motion = {
  paused: boolean;
  reduce: boolean;
  toggle: () => void;
  pausedRef: React.MutableRefObject<boolean>; // for per-frame readers
};

const MotionContext = createContext<Motion | null>(null);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reduce, setReduce] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  const set = useCallback((value: boolean) => {
    pausedRef.current = value;
    setPaused(value);
  }, []);
  const toggle = useCallback(() => set(!pausedRef.current), [set]);

  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(r);
    set(r);
  }, [set]);

  return <MotionContext.Provider value={{ paused, reduce, toggle, pausedRef }}>{children}</MotionContext.Provider>;
}

export function useMotion(): Motion {
  const motion = useContext(MotionContext);
  if (!motion) throw new Error("useMotion needs <MotionProvider>");
  return motion;
}
