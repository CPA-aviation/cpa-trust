import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EditorialHeroReveal } from "@/components/interior/EditorialHeroReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { ShaheediGallery } from "@/components/gallery/ShaheediGallery";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/gallery",
  title: "Gallery — Shaheedi Diwas Langar",
  description:
    "Photos from the Shaheedi Diwas community milk langar organised by Santosh Arora Trust in New Delhi.",
  keywords: [
    "Santosh Arora Trust Gallery",
    "Shaheedi Diwas Langar",
    "Community Seva Delhi",
  ],
  ogImage: {
    url: "/images/gallery/shaheedi-diwas-poster.jpg",
    width: 1600,
    height: 616,
    alt: "Shaheedi Diwas Milk Langar banner by Santosh Arora Trust",
  },
});

export default function GalleryPage() {
  return (
    <div className="ambient-field relative overflow-x-clip bg-gradient-to-b from-[#f3f7fd] via-[#faf8f4] to-[#ffffff] text-[#0d2140]">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />

      {/* Ambient Light Pools */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-96 w-96 rounded-full bg-[#77a2e2]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#e4c475]/18 blur-[120px]"
      />

      <Container size="wide" className="relative z-10 py-16 sm:py-20">
        {/* Clean Editorial Header */}
        <div className="max-w-2xl pb-10">
          <EditorialHeroReveal variant="eyebrow">
            <p className="text-xs font-semibold uppercase leading-5 tracking-[0.18em] text-[#9e7b32]">
              Gallery &nbsp;·&nbsp; Community Seva
            </p>
          </EditorialHeroReveal>

          <EditorialHeroReveal variant="bottomMask" delay={0.06}>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#0d2140] sm:text-5xl">
              Shaheedi Diwas Milk Langar
            </h1>
          </EditorialHeroReveal>

          <EditorialHeroReveal variant="fromLeft" delay={0.12}>
            <p className="mt-4 text-base leading-[1.75] text-[#243b5e]">
              In humble remembrance of the Chaar Sahibzaade and Mata Gujri Ji on
              Shaheedi Diwas, our volunteers came together on a winter morning
              to serve warm kesar badam milk and prasad to neighbours,
              commuters, and families passing by.
            </p>
          </EditorialHeroReveal>
        </div>

        {/* Poster First + Retouched & Matching Langar Photographs */}
        <ShaheediGallery />

        {/* Quiet Closing Strip */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/85 bg-white/70 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_18px_44px_-18px_rgba(13,33,64,0.14)] backdrop-blur-xl sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-serif text-2xl font-medium text-[#0d2140]">
              Want to join our next seva?
            </p>
            <p className="mt-2 text-sm leading-[1.6] text-[#425875]">
              Reach out to volunteer with us or support upcoming community
              langars.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0d2140] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#184385]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/donate"
              className="inline-flex h-12 items-center rounded-full border border-[#0d2140]/20 bg-white/80 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0d2140] transition-colors hover:border-[#0d2140] hover:bg-[#0d2140] hover:text-white"
            >
              Support Us
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
