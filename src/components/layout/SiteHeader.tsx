"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, HeartHandshake, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { HEADER_NAV_ITEMS } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { ScrollProgressBar } from "@/components/ui/MotionReveal";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

type MobileMenuState = "closed" | "open";

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReduced = useSafeReducedMotion();
  const [menuState, setMenuState] = useState<MobileMenuState>("closed");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = menuState === "open";
  const headerMode: "rest" | "elevated" = scrolled || mobileOpen ? "elevated" : "rest";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuState !== "open" && !openDropdown) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuState("closed");
        setOpenDropdown(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuState, openDropdown]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuState("closed");
      }
    };

    mediaQuery.addEventListener("change", handleBreakpointChange);
    return () => mediaQuery.removeEventListener("change", handleBreakpointChange);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ease-out ${
        headerMode === "elevated"
          ? "border-b border-[#d9e7fb] bg-white"
          : "border-b border-white/80 bg-white/95"
      }`}
    >
      <Container size="wide">
        <div className="flex h-[4.5rem] items-center justify-between gap-4 sm:h-20 lg:h-[5.25rem] xl:h-[5.75rem]">
          <Link
            href="/"
            onClick={() => setMenuState("closed")}
            className="group inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184385]"
          >
            <Image
              src="/brand/logo.png"
              alt="Santosh Arora Trust"
              width={519}
              height={262}
              priority
              className="h-14 w-auto shrink-0 transition-transform duration-300 group-hover:scale-[1.03] sm:h-16 lg:h-[4.25rem] xl:h-[4.75rem]"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-0.5 xl:gap-1.5"
          >
            {HEADER_NAV_ITEMS.map((item) => {
              const matchesHref = (href: string) =>
                href === "/"
                  ? pathname === "/"
                  : pathname === href || pathname.startsWith(`${href}/`);

              const isActive =
                !item.external &&
                (matchesHref(item.href) ||
                  Boolean(item.children?.some((child) => matchesHref(child.href))));

              const linkClass = `group relative whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors duration-200 xl:px-3.5 xl:text-sm ${
                isActive
                  ? "text-[#0d2140]"
                  : "text-text-primary/80 hover:bg-[#edf4fd]/70 hover:text-[#0d2140]"
              }`;

              if (item.children && item.children.length > 0) {
                const isDropdownOpen = openDropdown === item.href;
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="inline-flex items-center">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`${linkClass} inline-flex items-center gap-1`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="nav-active-pill"
                            aria-hidden="true"
                            transition={
                              prefersReduced
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 420, damping: 34 }
                            }
                            className="absolute inset-0 -z-10 rounded-full bg-[#edf4fd] ring-1 ring-[#77a2e2]/55"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-3 bottom-1 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#184385]/70 transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:hidden"
                          />
                        )}
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isDropdownOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>

                    {isDropdownOpen ? (
                      <div className="absolute left-0 top-full z-50 w-64 pt-2">
                        <div
                          role="menu"
                          aria-label={`${item.label} submenu`}
                          className="overflow-hidden rounded-2xl border border-[#d9e7fb] bg-white p-2 shadow-[var(--shadow-elevated)]"
                        >
                          {item.children.map((child) => {
                            const childActive = matchesHref(child.href);
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                                  childActive
                                    ? "bg-[#edf4fd] text-[#0d2140]"
                                    : "text-[#0d2140] hover:bg-[#f4f8fe]"
                                }`}
                              >
                                <span className="block text-sm font-semibold">
                                  {child.label}
                                </span>
                                <span className="mt-0.5 block text-xs leading-snug text-[#1a3560]/80">
                                  {child.description}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }

              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-3 bottom-1 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#184385]/70 transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:hidden"
                    />
                    {item.label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={linkClass}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 -z-10 rounded-full bg-[#edf4fd] ring-1 ring-[#77a2e2]/55"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-3 bottom-1 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#184385]/70 transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:hidden"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/donate"
              aria-current={pathname === "/donate" ? "page" : undefined}
              className="ml-2 inline-flex h-10 items-center gap-2 rounded-full bg-[#0d2140] px-4 text-[13px] font-semibold text-white shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#184385] xl:px-5 xl:text-sm"
            >
              <HeartHandshake className="h-4 w-4 text-[#e8ca7e]" aria-hidden="true" />
              <span>Donate</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/donate"
              aria-current={pathname === "/donate" ? "page" : undefined}
              onClick={() => setMenuState("closed")}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0d2140] px-4 text-xs font-semibold text-white shadow-[var(--shadow-soft)] transition-colors hover:bg-[#184385]"
            >
              <HeartHandshake className="h-3.5 w-3.5 text-[#e8ca7e]" aria-hidden="true" />
              <span>Donate</span>
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-bg-white text-text-primary transition-colors hover:border-brand-forest/40 hover:bg-bg-sage-wash"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() =>
                setMenuState((prev) => (prev === "open" ? "closed" : "open"))
              }
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border-warm bg-bg-white lg:hidden"
          >
            <Container className="py-4">
              <ul className="flex flex-col gap-1.5">
                {HEADER_NAV_ITEMS.map((item) => {
                  const isActive = !item.external && (
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`)
                  );
                  const mobileClass = `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-bg-lavender-wash text-brand-forest ring-1 ring-brand-lavender/45"
                      : "text-text-primary hover:bg-bg-cream-soft hover:text-brand-forest"
                  }`;

                  return (
                    <li key={item.href}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMenuState("closed")}
                          className={mobileClass}
                        >
                          <span>{item.label}</span>
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => setMenuState("closed")}
                          className={mobileClass}
                        >
                          <span>{item.label}</span>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-brand-orange"
                            />
                          ) : null}
                        </Link>
                      )}
                      {item.children && item.children.length > 0 ? (
                        <ul className="mt-1 ml-4 space-y-1 border-l border-[#d9e7fb] pl-3">
                          {item.children
                            .filter((child) => child.href !== item.href)
                            .map((child) => {
                              const childActive =
                                pathname === child.href ||
                                pathname.startsWith(`${child.href}/`);
                              return (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    aria-current={childActive ? "page" : undefined}
                                    onClick={() => setMenuState("closed")}
                                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                                      childActive
                                        ? "bg-[#edf4fd] text-[#0d2140]"
                                        : "text-text-secondary hover:bg-[#f4f8fe] hover:text-[#0d2140]"
                                    }`}
                                  >
                                    <span>{child.label}</span>
                                  </Link>
                                </li>
                              );
                            })}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      <ScrollProgressBar />
    </header>
  );
}
