"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { AERIAL_CAMPUS_VIEWS } from "@/data/gau-seva";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

type ViewerModalState = "closed" | "open";

export function AerialCampusViewer() {
  const prefersReduced = useSafeReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalState, setModalState] = useState<ViewerModalState>("closed");

  const active = AERIAL_CAMPUS_VIEWS[activeIndex];
  const count = AERIAL_CAMPUS_VIEWS.length;

  const showPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const showNext = () => setActiveIndex((prev) => (prev + 1) % count);

  useEffect(() => {
    if (modalState !== "open") return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalState("closed");
      if (e.key === "ArrowLeft") setActiveIndex((p) => (p - 1 + count) % count);
      if (e.key === "ArrowRight") setActiveIndex((p) => (p + 1) % count);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalState, count]);

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/65 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_24px_56px_-20px_rgba(13,33,64,0.22)] backdrop-blur-xl">
        <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0b1c34]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={prefersReduced ? false : { opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0.2 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src={active.imageSrc}
                alt={active.imageAlt}
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setModalState("open")}
            aria-label={`Inspect ${active.title} fullscreen`}
            className="absolute right-4 top-4 inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#0b1c34]/55 px-4 text-xs font-medium uppercase tracking-[0.14em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-colors hover:bg-[#0b1c34]/80"
          >
            <Expand className="h-4 w-4 text-[#e4c475]" aria-hidden="true" />
            <span>Fullscreen</span>
          </button>
        </div>

        <div className="mt-2 rounded-lg border border-white/75 bg-white/75 p-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-4"
              role="tablist"
              aria-label="Select aerial view"
            >
              {AERIAL_CAMPUS_VIEWS.map((view, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer border-b pb-1 text-xs font-medium transition-colors ${
                      isSelected
                        ? "border-[#9e7b32] text-[#0d2140]"
                        : "border-transparent text-[#5a6c84] hover:text-[#0d2140]"
                    }`}
                  >
                    <span className="mr-2 font-mono text-xs text-[#9e7b32]">
                      0{idx + 1}
                    </span>
                    {view.title.split(" ").slice(0, 3).join(" ")}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous aerial view"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[#0d2140]/15 bg-white/70 text-[#0d2140] transition-colors hover:bg-[#0d2140] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next aerial view"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[#0d2140]/15 bg-white/70 text-[#0d2140] transition-colors hover:bg-[#0d2140] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-2 text-xs leading-relaxed text-[#4b5e78] sm:flex-row sm:items-baseline">
            <p>{active.caption}</p>
            <p className="shrink-0 text-[#6d7d94]">{active.credit}</p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalState === "open" ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModalState("closed")}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101f]/88 p-4 backdrop-blur-xl sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/18 bg-[#0b182c]/85 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_32px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/12 px-6 py-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#e4c475]">
                    Aerial View {activeIndex + 1} / {count}
                  </p>
                  <p className="font-serif text-xl font-medium">{active.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalState("closed")}
                  aria-label="Close fullscreen view"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/8 text-white/85 transition-colors hover:bg-white hover:text-[#0b182c]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-black/75">
                <Image
                  src={active.imageSrc}
                  alt={active.imageAlt}
                  fill
                  quality={100}
                  sizes="95vw"
                  className="object-contain"
                />
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous aerial photo"
                  className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#0b182c]/65 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0b182c]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next aerial photo"
                  className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#0b182c]/65 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0b182c]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col justify-between gap-2 px-6 py-4 text-xs text-white/80 sm:flex-row sm:items-center">
                <p>{active.caption}</p>
                <p className="shrink-0 text-white/55">{active.credit}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
