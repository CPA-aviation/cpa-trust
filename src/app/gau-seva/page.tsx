import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal, ParallaxMedia } from "@/components/ui/MotionReveal";
import { EditorialHeroReveal } from "@/components/interior/EditorialHeroReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnimatedStatCounter } from "@/components/gau-seva/AnimatedStatCounter";
import { AerialCampusViewer } from "@/components/gau-seva/AerialCampusViewer";
import { GauSevaGallery } from "@/components/gau-seva/GauSevaGallery";
import { ContributionLedger } from "@/components/gau-seva/ContributionLedger";
import {
  GAU_SEVA_CONTRIBUTION_RECORDS,
  GAUSHALA_SERVICES,
  GAUSHALA_STATS,
  SHRI_MATAJI_GAUSHALA,
} from "@/data/gau-seva";
import { SANTOSH_ARORA_TRUST } from "@/data/trust";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/gau-seva",
  title: "Gau Seva – Supporting Shri Mataji Gaushala",
  description:
    "Santosh Arora Trust provides financial support to Shri Mataji Gaushala in Barsana, Mathura, Uttar Pradesh, standing alongside its mission of compassionate care, shelter, nourishment, and medical relief for cows and calves.",
  keywords: [
    "Gau Seva",
    "Shri Mataji Gaushala Barsana",
    "Animal Welfare India",
    "Cow Shelter Mathura",
    "Santosh Arora Trust Initiatives",
  ],
  ogImage: {
    url: "/images/gau-seva/hero-cow-calf.jpg",
    width: 1280,
    height: 720,
    alt: "Indian cow and calf lovingly cared for in golden morning light — Gau Seva supported by Santosh Arora Trust",
  },
});

/**
 * 8-Point Grid & Disciplined Type Scale Tokens:
 * Spacing: 8px (2), 16px (4), 24px (6), 32px (8), 40px (10), 48px (12), 64px (16), 80px (20), 96px (24)
 * Type Scale: 12px (xs) · 14px (sm) · 16px (base) · 20px (xl) · 24px (2xl) · 30/36px (3xl/4xl) · 48/60px (5xl/6xl)
 */
const GLASS_PANEL =
  "rounded-2xl border border-white/80 bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_20px_48px_-18px_rgba(13,33,64,0.16)] backdrop-blur-xl";

const TYPE_EYEBROW =
  "text-xs font-semibold uppercase leading-5 tracking-[0.18em] text-[#9e7b32]";
const TYPE_H2 =
  "font-serif text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-[#0d2140] sm:text-4xl";
const TYPE_H3 =
  "font-serif text-xl font-medium leading-[1.3] tracking-[-0.01em] text-[#0d2140]";
const TYPE_BODY = "text-base leading-[1.75] text-[#243b5e]";
const TYPE_SMALL = "text-sm leading-[1.6] text-[#425875]";
const TYPE_CAPTION = "text-xs leading-[1.5] text-[#5e718c]";

export default function GauSevaPage() {
  const { registration } = SANTOSH_ARORA_TRUST;

  return (
    <div className="relative overflow-x-clip bg-[#f7f9fc] text-[#0d2140]">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Initiatives", path: "/initiatives" },
          { name: "Gau Seva", path: "/gau-seva" },
        ])}
      />

      {/* SECTION 01 — CINEMATIC HERO */}
      <section
        aria-labelledby="gau-seva-hero-heading"
        className="relative flex min-h-[72vh] items-end overflow-hidden bg-[#081529] text-white sm:items-center"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/gau-seva/hero-cow-calf.jpg"
            alt="An Indian cow and her young calf being lovingly cared for in soft golden morning light"
            fill
            priority
            fetchPriority="high"
            quality={92}
            sizes="100vw"
            className="object-cover object-[66%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071427]/92 via-[#09182e]/74 to-[#09182e]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#071427]/82 via-transparent to-transparent"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#77a2e2]/22 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#e4c475]/18 blur-[110px]"
        />

        <Container size="wide" className="relative z-10 py-16 sm:py-24">
          <div className="max-w-xl">
            <EditorialHeroReveal variant="eyebrow">
              <p className="text-xs font-medium uppercase leading-5 tracking-[0.2em] text-[#e8ca7e]">
                Our Initiatives &nbsp;·&nbsp; Animal Welfare
              </p>
            </EditorialHeroReveal>

            <EditorialHeroReveal variant="bottomMask" delay={0.08}>
              <h1
                id="gau-seva-hero-heading"
                className="mt-4 font-serif text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-white sm:text-6xl"
              >
                Gau{" "}
                <em className="font-[family-name:var(--font-hero-display)] font-medium italic text-[#e8ca7e]">
                  Seva
                </em>
              </h1>
            </EditorialHeroReveal>

            <EditorialHeroReveal variant="fromLeft" delay={0.14}>
              <p className="mt-4 font-serif text-xl font-normal leading-[1.3] text-white/95 sm:text-2xl">
                Compassion Beyond Humanity.
              </p>
              <p className="mt-4 max-w-lg text-base leading-[1.75] text-white/82">
                Santosh Arora Trust extends its commitment to compassion and
                welfare by providing financial support to Shri Mataji Gaushala,
                Barsana, helping care for cows and calves in need.
              </p>
            </EditorialHeroReveal>

            <EditorialHeroReveal variant="rise" delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#our-contribution"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1c34] shadow-[0_14px_32px_-10px_rgba(0,0,0,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#faf5e8]"
                >
                  <span>Our Contribution</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#gallery"
                  className="inline-flex h-12 items-center rounded-full border border-white/25 bg-white/10 px-6 text-xs font-medium uppercase tracking-[0.14em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/18"
                >
                  Explore Gallery
                </a>
              </div>

              <div className="mt-8 inline-flex h-8 items-center gap-2 rounded-full border border-white/18 bg-white/8 px-4 text-xs text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-md">
                <MapPin className="h-4 w-4 text-[#e8ca7e]" aria-hidden="true" />
                <span>{SHRI_MATAJI_GAUSHALA.locationShort}</span>
              </div>
            </EditorialHeroReveal>
          </div>
        </Container>
      </section>

      {/* SECTION 02 — OUR CONTRIBUTION */}
      <section
        id="our-contribution"
        aria-labelledby="contribution-heading"
        className="ambient-field scroll-mt-24 border-b border-[#0d2140]/8 bg-gradient-to-b from-[#f3f7fd] via-[#faf8f4] to-[#ffffff] py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#77a2e2]/22 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-8 h-72 w-72 rounded-full bg-[#e4c475]/20 blur-[100px]"
        />

        <Container size="wide" className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <MotionReveal variant="fromLeft" className="lg:col-span-6">
              <div className="relative pb-10 sm:pb-12 sm:pr-10">
                <div className={`${GLASS_PANEL} p-2`}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0b1c34]">
                    <Image
                      src="/images/gau-seva/cows-barsana-hill.jpg"
                      alt="Indigenous cows resting peacefully at Shri Mataji Gaushala with the hills of Barsana in the background"
                      fill
                      quality={90}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="relative -mt-12 ml-auto w-[56%] max-w-[240px] rounded-2xl border border-white/90 bg-white/75 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_22px_48px_-14px_rgba(13,33,64,0.28)] backdrop-blur-xl sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[44%]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#0b1c34]">
                    <Image
                      src="/images/gau-seva/calves-sleeping.jpg"
                      alt="Young rescued calves sleeping peacefully together in warm morning sunlight at Shri Mataji Gaushala"
                      fill
                      quality={90}
                      sizes="240px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <p className={`${TYPE_CAPTION} mt-2`}>
                Photographs courtesy of Shri Mataji Gaushala (matajigaushala.org).
              </p>
            </MotionReveal>

            <MotionReveal variant="fromRight" delay={0.05} className="lg:col-span-6">
              <p className={TYPE_EYEBROW}>Our Contribution</p>
              <h2 id="contribution-heading" className={`${TYPE_H2} mt-4`}>
                Supporting Shri Mataji Gaushala
              </h2>

              <div className={`${TYPE_BODY} mt-6 space-y-4`}>
                <p>
                  At Santosh Arora Trust, we believe that compassion extends to
                  every living being. Our commitment to selfless service inspires
                  us to support Shri Mataji Gaushala through{" "}
                  <span className="font-[family-name:var(--font-hero-display)] text-xl font-semibold italic text-[#8a6720]">
                    Financial Support
                  </span>{" "}
                  towards the welfare of cows and calves.
                </p>
                <p>
                  Through this contribution, we stand alongside the Gaushala in
                  its mission to provide shelter, nourishment, protection and
                  compassionate care to animals in need.
                </p>
              </div>

              <div className={`${GLASS_PANEL} ${TYPE_CAPTION} mt-6 p-4 text-[#334b6e]`}>
                Shri Mataji Gaushala is an independent charitable institution
                operated by {SHRI_MATAJI_GAUSHALA.parentTrust}. Santosh Arora
                Trust provides financial support and does not own, operate, or
                manage the Gaushala.
              </div>

              <div className="mt-8">
                <a
                  href={SHRI_MATAJI_GAUSHALA.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border-b border-[#0d2140] pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0d2140] transition-colors hover:border-[#9e7b32] hover:text-[#9e7b32]"
                >
                  <span>Visit Official Gaushala Website</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* SECTION 03 — ABOUT SHRI MATAJI GAUSHALA */}
      <section
        aria-labelledby="about-gaushala-heading"
        className="ambient-field border-b border-[#0d2140]/8 bg-gradient-to-b from-[#ffffff] to-[#f4f8fe] py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-16 h-96 w-96 rounded-full bg-[#77a2e2]/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-10 h-64 w-64 rounded-full bg-[#e4c475]/16 blur-[100px]"
        />

        <Container size="wide" className="relative z-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <MotionReveal variant="fromLeft" className="lg:col-span-5">
              <p className={TYPE_EYEBROW}>About Shri Mataji Gaushala</p>
              <h2 id="about-gaushala-heading" className={`${TYPE_H2} mt-4`}>
                A Sanctuary of Compassion
              </h2>

              <div className={`${TYPE_BODY} mt-6 space-y-4`}>
                <p>
                  Founded in {SHRI_MATAJI_GAUSHALA.foundedYear} in Barsana,
                  Mathura, under the inspiration of{" "}
                  <strong className="font-semibold text-[#0d2140]">
                    {SHRI_MATAJI_GAUSHALA.founder}
                  </strong>{" "}
                  ({SHRI_MATAJI_GAUSHALA.parentTrust}), Shri Mataji Gaushala is a
                  170-acre non-commercial refuge caring for rescued, abandoned,
                  and injured indigenous cows.
                </p>
                <p>
                  Its daily operations span fresh green fodder cultivation, a
                  free veterinary hospital, round-the-clock rescue ambulances,
                  orphaned calf care, and renewable biogas facilities.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal variant="fromRight" delay={0.05} className="lg:col-span-7">
              <AerialCampusViewer />
            </MotionReveal>
          </div>

          <div className={`${GLASS_PANEL} mt-12 p-6 sm:p-8`}>
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#0d2140]/10 pb-4">
              <span className={TYPE_EYEBROW}>
                Scale Reported by Shri Mataji Gaushala
              </span>
              <span className={TYPE_CAPTION}>
                Source: matajigaushala.org · Attributed solely to Shri Mataji Gaushala
              </span>
            </div>

            <div className="mt-6 grid divide-y divide-[#0d2140]/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {GAUSHALA_STATS.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`py-4 lg:py-2 ${idx === 0 ? "lg:pr-6" : "lg:px-6"}`}
                >
                  <p className="font-serif text-3xl font-medium leading-[1.1] tracking-[-0.015em] text-[#0d2140] sm:text-4xl">
                    <AnimatedStatCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-xs font-medium uppercase leading-5 tracking-[0.14em] text-[#4a5e7a]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 04 — THE GAUSHALA'S SERVICES */}
      <section
        aria-labelledby="services-heading"
        className="ambient-field border-b border-[#0d2140]/8 bg-gradient-to-b from-[#f4f8fe] via-[#faf8f4] to-[#ffffff] py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-[#e4c475]/18 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-16 h-80 w-80 rounded-full bg-[#77a2e2]/20 blur-[110px]"
        />

        <Container size="wide" className="relative z-10">
          <div className="grid items-end gap-6 border-b border-[#0d2140]/10 pb-8 lg:grid-cols-12">
            <MotionReveal variant="fromLeft" className="lg:col-span-7">
              <p className={TYPE_EYEBROW}>
                Services Performed by Shri Mataji Gaushala
              </p>
              <h2 id="services-heading" className={`${TYPE_H2} mt-4`}>
                Every Life Deserves Care.
              </h2>
            </MotionReveal>

            <MotionReveal variant="fromRight" delay={0.05} className="lg:col-span-5">
              <p className={TYPE_SMALL}>
                All rescue, shelter, nourishment, and veterinary services below
                are carried out directly by Shri Mataji Gaushala in Barsana.
              </p>
            </MotionReveal>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {GAUSHALA_SERVICES.map((item, idx) => (
              <MotionReveal
                key={item.id}
                variant="rise"
                delay={(idx % 3) * 0.04}
              >
                <article className="group flex h-full flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0b1c34] shadow-[0_18px_40px_-20px_rgba(13,33,64,0.3)]">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      quality={88}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="relative z-10 mx-4 -mt-8 flex-1 rounded-2xl border border-white/85 bg-white/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_16px_36px_-16px_rgba(13,33,64,0.16)] backdrop-blur-xl transition-transform duration-300 group-hover:-translate-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs font-medium text-[#9e7b32]">
                        {item.number}
                      </span>
                      <h3 className={TYPE_H3}>{item.title}</h3>
                    </div>
                    <p className={`${TYPE_SMALL} mt-2`}>{item.description}</p>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 05 — EMOTIONAL FEATURE */}
      <section
        aria-label="Reflection on compassion towards all living beings"
        className="relative overflow-hidden bg-[#081529] py-20 text-white sm:py-24"
      >
        <div className="absolute -inset-y-10 inset-x-0">
          <ParallaxMedia offset={18} className="h-full w-full">
            <div className="relative h-full min-h-[24rem] w-full">
              <Image
                src="/images/gau-seva/sunlight-cow-calf.jpg"
                alt="A peaceful Indian cow and her calf resting closely together in warm natural sunlight"
                fill
                quality={90}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </ParallaxMedia>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#071427]/58"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8ca7e]/14 blur-[110px]"
        />

        <Container size="reading" className="relative z-10 text-center">
          <MotionReveal variant="rise">
            <div className="rounded-3xl border border-white/18 bg-[#081529]/45 px-6 py-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_28px_64px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-12 sm:py-12">
              <span
                aria-hidden="true"
                className="mx-auto block h-px w-12 bg-[#e8ca7e]"
              />
              <blockquote className="mt-6 font-[family-name:var(--font-hero-display)] text-2xl font-medium italic leading-[1.25] text-white sm:text-4xl">
                &ldquo;Compassion is a responsibility we share towards every
                living being.&rdquo;
              </blockquote>
              <p className="mx-auto mt-4 max-w-xl text-base leading-[1.75] text-white/84">
                Our commitment to kindness extends beyond human welfare,
                embracing the protection and care of voiceless animals.
              </p>
            </div>
          </MotionReveal>
        </Container>
      </section>

      {/* SECTION 06 — PHOTO GALLERY */}
      <section
        id="gallery"
        aria-labelledby="gau-seva-gallery-heading"
        className="ambient-field scroll-mt-24 border-b border-[#0d2140]/8 bg-gradient-to-b from-[#ffffff] to-[#f4f8fe] py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#77a2e2]/18 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-8 h-72 w-72 rounded-full bg-[#e4c475]/16 blur-[100px]"
        />

        <Container size="wide" className="relative z-10">
          <div className="flex flex-col justify-between gap-4 pb-6 lg:flex-row lg:items-end">
            <MotionReveal variant="fromLeft">
              <p className={TYPE_EYEBROW}>Photography Archive</p>
              <h2 id="gau-seva-gallery-heading" className={`${TYPE_H2} mt-4`}>
                Glimpses of Gau Seva
              </h2>
            </MotionReveal>

            <MotionReveal variant="fromRight" delay={0.05}>
              <p className={`${TYPE_SMALL} max-w-sm`}>
                Photographs courtesy of Shri Mataji Gaushala. Select any image
                to open fullscreen.
              </p>
            </MotionReveal>
          </div>

          <GauSevaGallery />
        </Container>
      </section>

      {/* SECTION 07 — CONTRIBUTION & TRANSPARENCY */}
      <section
        id="transparency"
        aria-labelledby="transparency-heading"
        className="ambient-field scroll-mt-24 border-b border-[#0d2140]/8 bg-[#faf8f4] py-16 sm:py-20"
      >
        <Container size="wide" className="relative z-10">
          <div className={`${GLASS_PANEL} p-6 sm:p-10`}>
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <MotionReveal variant="fromLeft" className="lg:col-span-5">
                <p className={TYPE_EYEBROW}>Accountability</p>
                <h2 id="transparency-heading" className={`${TYPE_H2} mt-4`}>
                  Our Commitment to Transparency
                </h2>
                <p className={`${TYPE_CAPTION} mt-4`}>
                  Reg. No. {registration.registrationNumber} &nbsp;·&nbsp; DARPAN{" "}
                  {registration.darpanId} ({registration.darpanStatus})
                </p>
              </MotionReveal>

              <MotionReveal variant="fromRight" delay={0.05} className="lg:col-span-7">
                <p className={TYPE_BODY}>
                  Santosh Arora Trust provides financial support to Shri Mataji
                  Gaushala strictly under our registered Trust Deed, recorded in
                  audited annual accounts (Clauses 10, 11 &amp; 13). Verified
                  contribution dates, amounts, and receipts will be published
                  here only once audited records are finalised.
                </p>
                <div className="mt-6">
                  <Link
                    href="/governance"
                    className="group inline-flex items-center gap-2 border-b border-[#0d2140]/40 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0d2140] transition-colors hover:border-[#9e7b32] hover:text-[#9e7b32]"
                  >
                    <span>View Trust Governance</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </MotionReveal>
            </div>
          </div>

          <ContributionLedger records={GAU_SEVA_CONTRIBUTION_RECORDS} />
        </Container>
      </section>

      {/* SECTION 08 — VISIT THE GAUSHALA */}
      <section
        aria-labelledby="visit-gaushala-heading"
        className="ambient-field border-b border-[#0d2140]/8 bg-gradient-to-b from-[#ffffff] to-[#f3f7fd] py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/3 top-12 h-72 w-72 rounded-full bg-[#77a2e2]/16 blur-[110px]"
        />

        <Container size="wide" className="relative z-10">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <MotionReveal
              variant="fromLeft"
              className={`${GLASS_PANEL} flex flex-col justify-between p-6 sm:p-8 lg:col-span-5`}
            >
              <div>
                <p className={TYPE_EYEBROW}>Location &amp; Contact</p>
                <h2 id="visit-gaushala-heading" className={`${TYPE_H2} mt-4`}>
                  Visit the Gaushala
                </h2>

                <dl className="mt-6 space-y-4 border-t border-[#0d2140]/10 pt-6 text-sm leading-[1.6] text-[#243b5e]">
                  <div className="flex items-start gap-4">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#9e7b32]" aria-hidden="true" />
                    <dd>{SHRI_MATAJI_GAUSHALA.addressLines.join(", ")}</dd>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="mt-1 h-4 w-4 shrink-0 text-[#9e7b32]" aria-hidden="true" />
                    <dd className="flex flex-wrap gap-x-4 gap-y-2">
                      {SHRI_MATAJI_GAUSHALA.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="text-[#0d2140] transition-colors hover:text-[#184385]"
                        >
                          {phone}
                        </a>
                      ))}
                    </dd>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="mt-1 h-4 w-4 shrink-0 text-[#9e7b32]" aria-hidden="true" />
                    <dd>
                      <a
                        href={`mailto:${SHRI_MATAJI_GAUSHALA.email}`}
                        className="text-[#0d2140] underline decoration-[#0d2140]/30 underline-offset-4 transition-colors hover:text-[#184385]"
                      >
                        {SHRI_MATAJI_GAUSHALA.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href={SHRI_MATAJI_GAUSHALA.googleMapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0d2140] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#184385]"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-4 w-4 text-[#e8ca7e]" aria-hidden="true" />
                </a>
                <a
                  href={SHRI_MATAJI_GAUSHALA.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-[#0d2140]/35 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0d2140] transition-colors hover:border-[#9e7b32] hover:text-[#9e7b32]"
                >
                  matajigaushala.org
                </a>
              </div>
            </MotionReveal>

            <MotionReveal variant="fromRight" delay={0.05} className="lg:col-span-7">
              <div className={`${GLASS_PANEL} h-full p-2`}>
                <div className="h-full min-h-[288px] overflow-hidden rounded-lg bg-[#eef4fc] lg:min-h-[336px]">
                  <iframe
                    title="Google Maps location of Shri Mataji Gaushala, Barsana, Mathura, Uttar Pradesh"
                    src={SHRI_MATAJI_GAUSHALA.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[288px] w-full border-0 lg:min-h-[336px]"
                    allowFullScreen
                  />
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* SECTION 09 — CLOSING CTA */}
      <section
        aria-labelledby="gau-seva-cta-heading"
        className="ambient-field relative overflow-hidden bg-gradient-to-br from-[#0b1c36] via-[#133262] to-[#1d4685] py-16 text-white sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#77a2e2]/25 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#e8ca7e]/18 blur-[110px]"
        />

        <Container size="reading" className="relative z-10 text-center">
          <MotionReveal variant="rise">
            <div className="rounded-3xl border border-white/18 bg-white/8 px-6 py-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_28px_64px_-24px_rgba(5,14,30,0.6)] backdrop-blur-xl sm:px-12 sm:py-12">
              <h2
                id="gau-seva-cta-heading"
                className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-white sm:text-4xl"
              >
                Together, We Can Make a Difference.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-[1.75] text-white/82">
                Every act of kindness contributes to a more compassionate world.
                Discover how Santosh Arora Trust supports initiatives dedicated
                to care, dignity and welfare.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/initiatives"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1c34] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#faf5e8]"
                >
                  <span>Explore Our Initiatives</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center rounded-full border border-white/25 bg-white/10 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/18"
                >
                  Contact Our Trust
                </Link>
              </div>
            </div>
          </MotionReveal>
        </Container>
      </section>
    </div>
  );
}
