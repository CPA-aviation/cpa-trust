"use client";

import { useEffect, useState } from "react";

/**
 * SSR- and hydration-safe reduced-motion hook.
 * Always returns false during SSR and initial client hydration so server/client
 * markup and inline styles match identically, then syncs after mount.
 */
type MotionSyncPhase = "hydrating" | "reduced" | "full";

export function useSafeReducedMotion(): boolean {
  const [phase, setPhase] = useState<MotionSyncPhase>("hydrating");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPhase(mq.matches ? "reduced" : "full");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return phase === "reduced";
}
