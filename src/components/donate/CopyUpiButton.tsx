"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyState = "idle" | "copied";

export function CopyUpiButton({ upiId }: { upiId: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(upiId);
      if (timerRef.current) clearTimeout(timerRef.current);
      setState("copied");
      timerRef.current = setTimeout(() => {
        setState("idle");
        timerRef.current = null;
      }, 2500);
    } catch {
      setState("idle");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#0d2140] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#184385]"
    >
      {state === "copied" ? (
        <>
          <Check className="h-4 w-4 text-[#e8ca7e]" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[#e8ca7e]" aria-hidden="true" />
          <span>Copy UPI</span>
        </>
      )}
    </button>
  );
}
