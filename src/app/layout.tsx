import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { PageTransition } from "@/components/page-transition";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { InitialCurtain } from "@/components/initial-curtain";
import { CustomCursor } from "@/components/custom-cursor";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
});

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
});

const siteUrl = "https://binary-studio.netlify.app";
const ogImage = "/brand/logo-full.svg";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Binary Studio",
      url: siteUrl,
      logo: `${siteUrl}/brand/logo-icon.svg`,
      email: "studiobinary.dev@gmail.com",
      sameAs: [
        "https://www.linkedin.com/in/ram-sharma-20rs02/",
        "https://portfolio-ram-sharma.netlify.app/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Binary Studio",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en",
    },
  ],
};
const jsonLdScript = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [{ url: "/brand/logo-icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/brand/logo-icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/logo-icon.svg", type: "image/svg+xml" }],
  },
  title: {
    default: "Binary Studio – Creative Web Solutions",
    template: "%s | Binary Studio",
  },
  description:
    "Founder-led engineering studio delivering scalable, production-grade web systems.",
  applicationName: "Binary Studio",
  creator: "Ram Sharma",
  publisher: "Binary Studio",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Binary Studio",
    "Ram Sharma",
    "web engineering studio",
    "scalable web systems",
    "full stack engineering",
  ],
  openGraph: {
    title: "Binary Studio – Creative Web Solutions",
    description:
      "Engineered Systems. Built to Scale. Founder-led premium web engineering studio.",
    url: siteUrl,
    siteName: "Binary Studio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: ogImage,
        alt: "Binary Studio logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Binary Studio – Creative Web Solutions",
    description:
      "Founder-led engineering studio delivering scalable, production-grade web systems.",
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-primaryText selection:bg-accent/20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript }}
        />
        <InitialCurtain />
        <CustomCursor />
        <ScrollProgress />
        <div className="site-atmosphere fixed inset-0 -z-10 opacity-[0.035] pointer-events-none bg-[radial-gradient(circle_at_20%_20%,#4F46E5_0,transparent_40%),radial-gradient(circle_at_85%_15%,#94A3B8_0,transparent_35%),radial-gradient(circle_at_50%_90%,#4F46E5_0,transparent_30%)]" />
        <div className="site-grain fixed inset-0 -z-10 pointer-events-none bg-grain" />
        <Navigation />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
