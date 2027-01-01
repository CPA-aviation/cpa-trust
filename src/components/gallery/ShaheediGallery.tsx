"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

export interface LangarPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectClass: string;
  isPoster?: boolean;
}

const POSTER_ITEM: LangarPhoto = {
  id: "shaheedi-diwas-poster",
  src: "/images/gallery/shaheedi-diwas-poster.jpg",
  alt: "Shaheedi Diwas Milk Langar banner by Santosh Arora Trust",
  caption: "Shaheedi Diwas — Community Milk Langar by Santosh Arora Trust.",
  aspectClass: "aspect-[2.6/1]",
  isPoster: true,
};

const LANGAR_PHOTOS: readonly LangarPhoto[] = [
  {
    id: "langar-pour",
    src: "/images/gallery/langar-seva-04.jpg",
    alt: "Volunteer pouring freshly prepared saffron and almond milk into the large serving vessel",
    caption: "Freshly prepared kesar badam milk poured into the serving vessel.",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "langar-setup",
    src: "/images/gallery/langar-seva-01.jpg",
    alt: "Santosh Arora Trust volunteers arranging cups and serving warm milk at the Shaheedi Diwas langar table",
    caption: "Volunteers setting up cups and prasad along the seva counter.",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "langar-serving-cups",
    src: "/images/gallery/langar-seva-03.jpg",
    alt: "Volunteers filling paper cups with warm saffron-almond milk for visitors at the langar",
    caption: "Filling cups of warm saffron-almond milk for everyone stopping by.",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "langar-queue",
    src: "/images/gallery/langar-queue.jpg",
    alt: "Community members, elders, and families waiting in a calm line to receive warm milk at the Shaheedi Diwas langar",
    caption: "Neighbours, elders, and families lining up peacefully for the langar.",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "langar-pouring-close",
    src: "/images/gallery/langar-seva-02.jpg",
    alt: "Volunteers carefully ladling hot kesar badam milk into paper cups",
    caption: "Serving hot milk with care behind the langar table.",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "langar-drinking-milk",
    src: "/images/gallery/langar-drinking-milk.jpg",
    alt: "Elders, women, and a child smiling as they drink warm saffron-almond milk outside the langar tent",
    caption: "Sharing warm cups of milk together on a chilly winter morning.",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "langar-team",
    src: "/images/gallery/langar-seva-05.jpg",
    alt: "Volunteers standing together behind the red-and-yellow langar counter serving the community",
    caption: "Our volunteers working side by side through the morning seva.",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "langar-distribution",
    src: "/images/gallery/langar-seva-06.jpg",
    alt: "Volunteers handing out trays of warm milk and prasad to visitors",
    caption: "Handing out warm milk and prasad as the morning crowd gathered.",
    aspectClass: "aspect-[16/10]",
  },
] as const;

const ALL_LIGHTBOX_ITEMS: readonly LangarPhoto[] = [
  POSTER_ITEM,
  ...LANGAR_PHOTOS,
];

type LightboxState = { open: false } | { open: true; index: number };

export function ShaheediGallery() {
  const prefersReduced = useSafeReducedMotion();
  const [lightbox, setLightbox] = useState<LightboxState>({ open: false });
  const touchStartXRef = useRef<number | null>(null);

  const total = ALL_LIGHTBOX_ITEMS.length;

  const openIndex = (index: number) => setLightbox({ open: true, index });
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

    const onKeyDown = (event: KeyboardEvent) => {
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

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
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

  const active = lightbox.open ? ALL_LIGHTBOX_ITEMS[lightbox.index] : null;

  return (
    <div>
      {/* Featured Official Poster — First Image */}
      <figure className="group">
        <button
          type="button"
          onClick={() => openIndex(0)}
          aria-label="Open Shaheedi Diwas poster fullscreen"
          className="block w-full cursor-pointer overflow-hidden rounded-3xl border border-white/85 bg-white/70 p-2 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_24px_60px_-20px_rgba(13,33,64,0.2)] backdrop-blur-xl transition-all duration-300 hover:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_30px_68px_-18px_rgba(13,33,64,0.26)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d2140] sm:p-4"
        >
          <div className="relative w-full overflow-hidden rounded-2xl bg-[#fbf8f1]">
            <Image
              src={POSTER_ITEM.src}
              alt={POSTER_ITEM.alt}
              width={1600}
              height={616}
              priority
              quality={95}
              sizes="(max-width: 1024px) 100vw, 1280px"
              className="h-auto w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.01]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-4 right-4 inline-flex h-8 items-center gap-2 rounded-full border border-white/25 bg-[#0b1c34]/65 px-4 text-xs font-medium uppercase tracking-[0.14em] text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
            >
              <Expand className="h-4 w-4 text-[#e8ca7e]" />
              <span>View Poster</span>
            </span>
          </div>
        </button>
      </figure>

      {/* Masonry Photography Grid */}
      <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {LANGAR_PHOTOS.map((photo, idx) => (
          <figure key={photo.id} className="group break-inside-avoid">
            <button
              type="button"
              onClick={() => openIndex(idx + 1)}
              aria-label={`Open photo: ${photo.caption}`}
              className="block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/85 bg-white/65 p-2 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_18px_44px_-18px_rgba(13,33,64,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_26px_54px_-18px_rgba(13,33,64,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d2140]"
            >
              <div
                className={`relative w-full overflow-hidden rounded-lg bg-[#0b1c34] ${photo.aspectClass}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  quality={90}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-white/25 bg-[#0b1c34]/55 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4 text-[#e8ca7e]" />
                </span>
              </div>

              <figcaption className="px-2 pb-2 pt-4">
                <p className="text-sm leading-[1.6] text-[#243b5e]">
                  {photo.caption}
                </p>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {/* Fullscreen Frosted-Glass Lightbox */}
      <AnimatePresence>
        {lightbox.open && active ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101f]/90 p-4 backdrop-blur-xl sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/18 bg-[#0b182c]/88 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_32px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/12 px-6 py-4">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#e8ca7e]">
                  Shaheedi Diwas Langar &nbsp;·&nbsp; {lightbox.index + 1} /{" "}
                  {total}
                </p>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close fullscreen view"
                  className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/8 text-white/85 transition-colors hover:bg-white hover:text-[#0b182c]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/10] max-h-[70vh] w-full bg-black/80">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={active.src}
                      alt={active.alt}
                      fill
                      quality={95}
                      sizes="95vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#0b182c]/65 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0b182c]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#0b182c]/65 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0b182c]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="border-t border-white/12 px-6 py-4 text-sm text-white/85">
                {active.caption}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
