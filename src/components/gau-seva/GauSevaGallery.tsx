"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  GAU_SEVA_GALLERY_PHOTOS,
  type GalleryCategory,
} from "@/data/gau-seva";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const CATEGORIES: readonly GalleryCategory[] = [
  "All",
  "Cows & Calves",
  "Care & Feeding",
  "Medical & Rescue",
  "Aerial & Campus",
];

type LightboxState = { open: false } | { open: true; index: number };

export function GauSevaGallery() {
  const prefersReduced = useSafeReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = useState<LightboxState>({ open: false });
  const touchStartXRef = useRef<number | null>(null);

  const visiblePhotos =
    selectedCategory === "All"
      ? GAU_SEVA_GALLERY_PHOTOS
      : GAU_SEVA_GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  const total = visiblePhotos.length;

  const openPhoto = (index: number) => setLightbox({ open: true, index });
  const closeLightbox = () => setLightbox({ open: false });
  const showPrev = () =>
    setLightbox((prev) =>
      prev.open ? { open: true, index: (prev.index - 1 + total) % total } : prev
    );
  const showNext = () =>
    setLightbox((prev) =>
      prev.open ? { open: true, index: (prev.index + 1) % total } : prev
    );

  useEffect(() => {
    if (!lightbox.open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightbox({ open: false });
      } else if (event.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev.open
            ? { open: true, index: (prev.index - 1 + total) % total }
            : prev
        );
      } else if (event.key === "ArrowRight") {
        setLightbox((prev) =>
          prev.open ? { open: true, index: (prev.index + 1) % total } : prev
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox.open, total]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta > 0) showPrev();
    else showNext();
  };

  const activePhoto = lightbox.open ? visiblePhotos[lightbox.index] : null;

  return (
    <div>
      {/* 8pt Frosted Glass Filter Rail */}
      <div
        role="tablist"
        aria-label="Filter gallery photographs by category"
        className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/80 bg-white/65 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_28px_-14px_rgba(13,33,64,0.14)] backdrop-blur-xl"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setLightbox({ open: false });
              }}
              className={`h-8 cursor-pointer rounded-full px-4 text-xs font-medium tracking-wide transition-all duration-200 ${
                isActive
                  ? "bg-[#0d2140] text-white shadow-[0_6px_16px_-6px_rgba(13,33,64,0.45)]"
                  : "text-[#3a506e] hover:bg-white/70 hover:text-[#0d2140]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 8pt Layered Glass Masonry Grid */}
      <div className="mt-8 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {visiblePhotos.map((photo, index) => (
          <figure key={photo.id} className="group break-inside-avoid">
            <button
              type="button"
              onClick={() => openPhoto(index)}
              aria-label={`Open photograph: ${photo.title}`}
              className="block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/80 bg-white/60 p-2 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_42px_-18px_rgba(13,33,64,0.18)] backdrop-blur-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_26px_54px_-18px_rgba(13,33,64,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d2140]"
            >
              <div
                className={`relative w-full overflow-hidden rounded-lg bg-[#0b1c34] ${photo.aspectClass}`}
              >
                <Image
                  src={photo.imageSrc}
                  alt={photo.imageAlt}
                  fill
                  loading="lazy"
                  quality={88}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081529]/75 via-transparent to-transparent"
                />

                <figcaption className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-lg border border-white/18 bg-[#09182e]/52 px-4 py-2 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md transition-colors duration-300 group-hover:bg-[#09182e]/70">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">
                      {photo.title}
                    </p>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#e4c475]">
                      {photo.category}
                    </p>
                  </div>
                  <Expand
                    className="h-4 w-4 shrink-0 text-white/75 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#e4c475]"
                    aria-hidden="true"
                  />
                </figcaption>
              </div>
            </button>
          </figure>
        ))}
      </div>

      {/* Fullscreen Frosted-Glass Lightbox */}
      <AnimatePresence>
        {lightbox.open && activePhoto ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101f]/88 p-4 backdrop-blur-xl sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/18 bg-[#0b182c]/85 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_32px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/12 px-6 py-4">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#e4c475]">
                    {activePhoto.category} · {lightbox.index + 1} / {total}
                  </p>
                  <p className="truncate font-serif text-xl font-medium">
                    {activePhoto.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/8 text-white/85 transition-colors hover:bg-white hover:text-[#0b182c]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/10] max-h-[68vh] w-full bg-black/75">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activePhoto.id}
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activePhoto.imageSrc}
                      alt={activePhoto.imageAlt}
                      fill
                      quality={90}
                      sizes="95vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                {total > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photograph"
                      className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#0b182c]/65 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0b182c]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#0b182c]/65 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0b182c]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                ) : null}
              </div>

              <div className="flex flex-col justify-between gap-2 border-t border-white/12 px-6 py-4 text-xs text-white/80 sm:flex-row sm:items-center">
                <p>{activePhoto.caption}</p>
                <p className="shrink-0 text-white/55">
                  Credit: {activePhoto.credit}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
