export const site = {
  name: "Binary Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://binary-studio.netlify.app",
  tagline: "Websites and software you can rely on.",
  description:
    "Binary Studio designs and builds websites, online stores, and web, mobile and Windows apps. Work directly with the engineer, with a fixed quote in writing before any work starts.",
  email: "studiobinary.dev@gmail.com",
  responseTime: "24 hours",
  founder: {
    name: "Ram Sharma",
    role: "Founder & lead engineer",
    // Written to public/founder/ by scripts/images.mjs, which adds the width and extension.
    portrait: "/founder/portrait",
    portraitAlt: "Ram Sharma, smiling, in glasses and an open checked shirt",
    avatar: "/founder/avatar",
    linkedin: "https://www.linkedin.com/in/ram-sharma-20rs02/",
    portfolio: "https://portfolio-ram-sharma.netlify.app/",
  },
} as const;

/** The one action every page leads to. */
export const primaryCta = { href: "/contact", label: "Get a quote" } as const;

export const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/capabilities", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export const stats = [
  { value: "20+", label: "Projects shipped" },
  { value: "15+", label: "Clients served" },
  { value: "1–6", unit: "weeks", label: "Typical build time" },
  { value: "24", unit: "hours", label: "Longest wait for a reply" },
] as const;

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

/** Full per-page metadata. Next replaces nested objects rather than merging them. */
export function pageMetadata({ title, description, path }: PageMetaInput) {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.tagline }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: fullTitle,
      description,
      images: ["/twitter-image.png"],
    },
  };
}
