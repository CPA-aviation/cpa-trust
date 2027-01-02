export interface NavItem {
  label: string;
  href: string;
  description: string;
  external?: boolean;
  children?: readonly NavItem[];
}

/**
 * Canonical app routes indexed in sitemap.xml and footer navigation.
 */
export const SITE_ROUTES: readonly NavItem[] = [
  {
    label: "Home",
    href: "/",
    description: "An introduction to Santosh Arora Trust.",
  },
  {
    label: "About",
    href: "/about",
    description: "Why the trust was set up and who runs it.",
  },
  {
    label: "Focus Areas",
    href: "/focus-areas",
    description: "The causes the trust was set up to support.",
  },
  {
    label: "Initiatives",
    href: "/initiatives",
    description: "Active support and planned charitable programmes.",
    children: [
      {
        label: "Gau Seva",
        href: "/gau-seva",
        description: "Care, nourishment, shelter, and protection for cows and calves.",
      },
      {
        label: "Flood Relief",
        href: "/flood-relief",
        description: "Emergency flood relief and community support.",
      },
      {
        label: "Planned Initiatives",
        href: "/initiatives",
        description: "Upcoming programmes planned under our Trust Deed.",
      },
    ],
  },
  {
    label: "Governance",
    href: "/governance",
    description: "Registration details and how the trust is run.",
  },
  {
    label: "Vision",
    href: "/impact",
    description: "The future we hope to help build.",
  },
  {
    label: "Gallery",
    href: "/gallery",
    description: "Photos across our relief and focus areas.",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "How to get in touch with us.",
  },
] as const;

/**
 * Top navigation items matching canonical site routes.
 */
export const HEADER_NAV_ITEMS: readonly NavItem[] = SITE_ROUTES;
