"use client";

import { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

type CounterPhase = "idle" | "animating" | "done";

interface AnimatedStatCounterProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedStatCounter({
  value,
  suffix = "",
  durationMs = 1500,
}: AnimatedStatCounterProps) {
  const prefersReduced = useSafeReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<CounterPhase>("idle");
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const el = ref.current;
    if (!el || phase !== "idle") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPhase("animating");
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced, phase]);

  useEffect(() => {
    if (prefersReduced || phase !== "animating") return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(eased * value));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setPhase("done");
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced, phase, value, durationMs]);

  const shown = prefersReduced || phase === "done" ? value : displayValue;

  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
