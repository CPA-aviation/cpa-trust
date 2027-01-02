import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal, ParallaxMedia } from "@/components/ui/MotionReveal";
import { EditorialHeroReveal } from "@/components/interior/EditorialHeroReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContributionLedger } from "@/components/gau-seva/ContributionLedger";
import {
  GAU_SEVA_CONTRIBUTION_RECORDS,
  GAU_SEVA_PILLARS,
} from "@/data/gau-seva";
import { SANTOSH_ARORA_TRUST } from "@/data/trust";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/gau-seva",
  title: "Gau Seva — Animal Welfare",
  description:
    "Santosh Arora Trust's Gau Seva initiative dedicated to the shelter, nourishment, protection, and compassionate care of cows and calves.",
  keywords: [
    "Gau Seva",
    "Animal Welfare India",
    "Cow Care and Protection",
    "Santosh Arora Trust Initiatives",
  ],
  ogImage: {
    url: "/images/gau-seva/hero-cow-calf.jpg",
    width: 1280,
    height: 720,
    alt: "Indian cow and calf lovingly cared for in golden morning light — Gau Seva by Santosh Arora Trust",
  },
});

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
        className="relative flex min-h-[70vh] items-end overflow-hidden bg-[#081529] text-white sm:items-center"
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
                Initiatives &nbsp;·&nbsp; Animal Welfare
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
                Santosh Arora Trust extends kindness and care to cows and calves
                in need — supporting nourishment, shelter, medical attention,
                and protection with dignity.
              </p>
            </EditorialHeroReveal>

            <EditorialHeroReveal variant="rise" delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#care-pillars"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1c34] shadow-[0_14px_32px_-10px_rgba(0,0,0,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#faf5e8]"
                >
                  <span>How We Care</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/donate"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-xs font-medium uppercase tracking-[0.14em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/18"
                >
                  <HeartHandshake className="h-4 w-4 text-[#e8ca7e]" aria-hidden="true" />
                  <span>Support Gau Seva</span>
                </Link>
              </div>
            </EditorialHeroReveal>
          </div>
        </Container>
      </section>

      {/* SECTION 02 — MISSION & PURPOSE */}
      <section
        aria-labelledby="gau-seva-purpose-heading"
        className="ambient-field border-b border-[#0d2140]/8 bg-gradient-to-b from-[#f3f7fd] via-[#faf8f4] to-[#ffffff] py-16 sm:py-20"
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
              <div className={`${GLASS_PANEL} p-2`}>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0b1c34]">
                  <Image
                    src="/images/gau-seva/gau-care-feeding.jpg"
                    alt="Gentle Indian cows eating fresh green fodder in a sunlit shelter"
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </MotionReveal>

            <MotionReveal variant="fromRight" delay={0.05} className="lg:col-span-6">
              <p className={TYPE_EYEBROW}>Gau Seva</p>
              <h2 id="gau-seva-purpose-heading" className={`${TYPE_H2} mt-4`}>
                Caring for Cows &amp; Calves with Dignity
              </h2>

              <div className={`${TYPE_BODY} mt-6 space-y-4`}>
                <p>
                  At Santosh Arora Trust, we believe compassion belongs to every
                  living being. Through Gau Seva, we dedicate support towards
                  daily green fodder, clean drinking water, safe shelter, and
                  gentle care for cows and calves.
                </p>
                <p>
                  Whether helping an injured animal receive timely medical
                  attention or ensuring abandoned cattle have nourishment and
                  peace, every act of seva is guided by quiet respect and
                  responsibility.
                </p>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      {/* SECTION 03 — CORE CARE PILLARS */}
      <section
        id="care-pillars"
        aria-labelledby="services-heading"
        className="ambient-field scroll-mt-24 border-b border-[#0d2140]/8 bg-gradient-to-b from-[#f4f8fe] via-[#faf8f4] to-[#ffffff] py-16 sm:py-20"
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
              <p className={TYPE_EYEBROW}>Areas of Care</p>
              <h2 id="services-heading" className={`${TYPE_H2} mt-4`}>
                Every Life Deserves Care.
              </h2>
            </MotionReveal>

            <MotionReveal variant="fromRight" delay={0.05} className="lg:col-span-5">
              <p className={TYPE_SMALL}>
                Six essential pillars guiding daily rescue, nourishment,
                shelter, and veterinary care for cows and calves.
              </p>
            </MotionReveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {GAU_SEVA_PILLARS.map((item, idx) => (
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
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

      {/* SECTION 04 — EMOTIONAL SUNLIGHT FEATURE */}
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
                Kindness extends beyond human welfare, embracing the protection
                and care of voiceless animals.
              </p>
            </div>
          </MotionReveal>
        </Container>
      </section>

      {/* SECTION 05 — TRANSPARENCY & GOVERNANCE */}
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
                  All Gau Seva activities and charitable support are governed by
                  the registered Trust Deed of Santosh Arora Trust and recorded
                  in annual audited accounts (Clauses 10, 11 &amp; 13). Verified
                  contribution records will be published here strictly as
                  audited accounts are finalised.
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

      {/* SECTION 06 — CLOSING CTA */}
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
                Every act of kindness helps build a gentler world. Explore how
                Santosh Arora Trust supports care, dignity, and welfare across
                our communities.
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
