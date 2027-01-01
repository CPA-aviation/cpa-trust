import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EditorialHeroReveal } from "@/components/interior/EditorialHeroReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { CopyUpiButton } from "@/components/donate/CopyUpiButton";
import { SANTOSH_ARORA_TRUST } from "@/data/trust";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/donate",
  title: "Donate — Support Santosh Arora Trust",
  description:
    "Support Santosh Arora Trust directly via official ICICI Bank UPI QR code for charitable welfare, education, women and child empowerment, flood relief, and Gau Seva.",
  keywords: [
    "Donate Santosh Arora Trust",
    "UPI Donation Delhi Charitable Trust",
    "Support Charity India",
  ],
  ogImage: {
    url: "/images/donate-qr.png",
    width: 770,
    height: 1232,
    alt: "Official ICICI Bank UPI QR code for Santosh Arora Trust",
  },
});

const OFFICIAL_UPI_ID = "MSSANTOSHARORATRUST.eazypay@icici";

export default function DonatePage() {
  const { registration, regulatoryStatus } = SANTOSH_ARORA_TRUST;

  return (
    <div className="ambient-field relative overflow-x-clip bg-gradient-to-b from-[#081529] via-[#0e2447] to-[#16386e] py-16 text-white sm:py-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Donate", path: "/donate" },
        ])}
      />

      {/* Ambient Cerulean & Warm Gold Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-8 h-96 w-96 rounded-full bg-[#77a2e2]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#e8ca7e]/20 blur-[120px]"
      />

      <Container size="wide" className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Single-Line Impact Quote + UPI Details */}
          <div className="lg:col-span-7">
            <EditorialHeroReveal variant="eyebrow">
              <p className="text-xs font-semibold uppercase leading-5 tracking-[0.2em] text-[#e8ca7e]">
                Support Santosh Arora Trust
              </p>
            </EditorialHeroReveal>

            <EditorialHeroReveal variant="bottomMask" delay={0.06}>
              <h1 className="mt-4 font-[family-name:var(--font-hero-display)] text-4xl font-medium italic leading-[1.12] tracking-[-0.015em] text-white sm:text-5xl lg:text-6xl">
                &ldquo;A single act of kindness can change a life forever.&rdquo;
              </h1>
            </EditorialHeroReveal>

            <EditorialHeroReveal variant="fromLeft" delay={0.12}>
              <p className="mt-6 max-w-xl text-base leading-[1.75] text-white/82">
                Scan the official ICICI Bank UPI QR code to contribute directly
                to{" "}
                <strong className="font-semibold text-white">
                  {registration.legalName}
                </strong>{" "}
                towards flood relief, women &amp; child empowerment,
                education, and Gau Seva.
              </p>
            </EditorialHeroReveal>

            {/* Layered Frosted-Glass UPI Bar */}
            <EditorialHeroReveal variant="rise" delay={0.18}>
              <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_20px_48px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#e8ca7e]">
                      Official UPI ID · M/S. Santosh Arora Trust
                    </p>
                    <p className="mt-2 break-all font-mono text-sm font-medium text-white sm:text-base">
                      {OFFICIAL_UPI_ID}
                    </p>
                  </div>
                  <CopyUpiButton upiId={OFFICIAL_UPI_ID} />
                </div>
              </div>

              {/* Transparent Regulatory Disclosure */}
              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-white/15 bg-white/6 p-4 text-xs leading-[1.6] text-white/75 backdrop-blur-md">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#e8ca7e]"
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <p>
                    <strong className="font-semibold text-white">
                      Reg. No. {registration.registrationNumber}
                    </strong>{" "}
                    &nbsp;·&nbsp; NGO DARPAN ID: {registration.darpanId} (
                    {registration.darpanStatus})
                  </p>
                  <p>{regulatoryStatus.disclosureNote}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-semibold uppercase tracking-[0.14em]">
                <Link
                  href="/governance"
                  className="inline-flex items-center gap-2 border-b border-white/35 pb-1 text-white/90 transition-colors hover:border-[#e8ca7e] hover:text-[#e8ca7e]"
                >
                  <span>Governance &amp; Audit Rules</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border-b border-white/35 pb-1 text-white/90 transition-colors hover:border-[#e8ca7e] hover:text-[#e8ca7e]"
                >
                  <span>Need a Receipt? Contact Us</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </EditorialHeroReveal>
          </div>

          {/* Right: Layered Glass Official ICICI Bank QR Card */}
          <EditorialHeroReveal
            variant="fromRight"
            delay={0.1}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-sm rounded-3xl border border-white/30 bg-white/14 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_32px_72px_-20px_rgba(3,10,24,0.65)] backdrop-blur-xl">
              <div className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_-12px_rgba(13,33,64,0.3)]">
                <Image
                  src="/images/donate-qr.png"
                  alt="Official ICICI Bank Scan and Pay UPI QR Code for M/S. Santosh Arora Trust — UPI ID MSSANTOSHARORATRUST.eazypay@icici"
                  width={770}
                  height={1232}
                  priority
                  quality={100}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </EditorialHeroReveal>
        </div>
      </Container>
    </div>
  );
}
