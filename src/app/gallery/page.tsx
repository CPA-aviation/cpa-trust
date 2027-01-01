import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/gallery",
  title: "Gallery",
  description: "Photo gallery of Santosh Arora Trust.",
});

export default function GalleryPage() {
  return null;
}
