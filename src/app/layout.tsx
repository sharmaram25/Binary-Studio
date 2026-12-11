import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { RouteChangeSignal } from "@/components/motion/transition-link";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  // Only sets small labels, and its fallback is metric-matched, so it needn't
  // compete with the display face and body text for early bandwidth.
  preload: false,
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Binary Studio | Web Design & Development Studio",
    template: "%s | Binary Studio",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder.name, url: site.founder.portfolio }],
  creator: site.founder.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: site.name,
    title: "Binary Studio | Web Design & Development Studio",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Binary Studio | Web Design & Development Studio",
    description: site.description,
  },
  formatDetection: { telephone: false },
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f1ec",
  colorScheme: "light",
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/logo-icon.svg`,
      image: `${site.url}/opengraph-image.png`,
      email: site.email,
      description: site.description,
      areaServed: "Worldwide",
      slogan: site.tagline,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        availableLanguage: ["English"],
      },
      knowsAbout: [
        "Web design",
        "Web development",
        "Website development",
        "Web application development",
        "E-commerce development",
        "Next.js",
        "React",
        "Mobile app development",
        "AI integration",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Web design and development services",
        itemListElement: [
          "Website design and development",
          "Web app and custom software development",
          "Online store development",
          "Mobile app and AI feature development",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
      founder: {
        "@type": "Person",
        name: site.founder.name,
        jobTitle: site.founder.role,
        sameAs: [site.founder.linkedin, site.founder.portfolio],
      },
      sameAs: [site.founder.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before paint so scroll reveals never flash. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1 md:pt-24">
          {children}
        </main>
        <SiteFooter />
        <RevealObserver />
        <RouteChangeSignal />
        <SmoothScroll />
      </body>
    </html>
  );
}
