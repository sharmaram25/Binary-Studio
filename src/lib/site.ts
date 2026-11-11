export const site = {
  name: "Binary Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://binary-studio.netlify.app",
  tagline: "Websites and software, built properly.",
  description:
    "Founder-led web design and development studio. Fast, custom websites, web apps and online stores, designed and built to a high standard. Reply within 24 hours.",
  email: "studiobinary.dev@gmail.com",
  responseTime: "24 hours",
  founder: {
    name: "Ram Sharma",
    role: "Founder & lead engineer",
    linkedin: "https://www.linkedin.com/in/ram-sharma-20rs02/",
    portfolio: "https://portfolio-ram-sharma.netlify.app/",
  },
} as const;

export const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/capabilities", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export const stats = [
  { value: "20+", label: "Projects shipped" },
  { value: "15+", label: "Clients served" },
  { value: "1–6", unit: "wks", label: "Typical build time" },
  { value: "24", unit: "hrs", label: "Reply to every enquiry" },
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
