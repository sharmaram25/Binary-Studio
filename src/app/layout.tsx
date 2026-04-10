import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { PageTransition } from "@/components/page-transition";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { InitialCurtain } from "@/components/initial-curtain";
import { CustomCursor } from "@/components/custom-cursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://binary-studio.vercel.app"),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  title: {
    default: "Binary Studio",
    template: "%s | Binary Studio",
  },
  description:
    "Founder-led engineering studio delivering scalable, production-grade web systems.",
  keywords: [
    "Binary Studio",
    "Ram Sharma",
    "web engineering studio",
    "scalable web systems",
    "full stack engineering",
  ],
  openGraph: {
    title: "Binary Studio",
    description:
      "Engineered Systems. Built to Scale. Founder-led premium web engineering studio.",
    siteName: "Binary Studio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-primaryText selection:bg-accent/20">
        <InitialCurtain />
        <CustomCursor />
        <ScrollProgress />
        <div className="fixed inset-0 -z-10 opacity-[0.035] pointer-events-none bg-[radial-gradient(circle_at_20%_20%,#4F46E5_0,transparent_40%),radial-gradient(circle_at_85%_15%,#94A3B8_0,transparent_35%),radial-gradient(circle_at_50%_90%,#4F46E5_0,transparent_30%)]" />
        <div className="fixed inset-0 -z-10 pointer-events-none bg-grain" />
        <Navigation />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
