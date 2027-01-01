import type { MetadataRoute } from "next";
import { SITE_ROUTES } from "@/data/navigation";
import { absoluteUrl } from "@/lib/seo";

const ROUTE_PRIORITY: Record<string, number> = {
  "/": 1.0,
  "/gau-seva": 0.95,
  "/flood-relief": 0.95,
  "/about": 0.9,
  "/focus-areas": 0.9,
  "/initiatives": 0.85,
  "/governance": 0.85,
  "/impact": 0.85,
  "/gallery": 0.85,
  "/donate": 0.9,
  "/contact": 0.8,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = [
    ...SITE_ROUTES.map((route) => route.href),
    "/gau-seva",
    "/flood-relief",
    "/donate",
  ];

  return routes.map((href) => ({
    url: absoluteUrl(href),
    lastModified,
    changeFrequency:
      href === "/" || href === "/flood-relief" || href === "/gau-seva"
        ? "weekly"
        : "monthly",
    priority: ROUTE_PRIORITY[href] ?? 0.7,
  }));
}
