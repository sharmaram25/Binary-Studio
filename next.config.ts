import type { NextConfig } from "next";

// Netlify sets URL to the site's primary address (the custom domain once one is added),
// so canonical links, the sitemap and structured data always point at the live domain.
const siteUrl = (process.env.URL ?? "https://binary-studio.netlify.app").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
};

export default nextConfig;
