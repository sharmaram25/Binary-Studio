import type { NextConfig } from "next";
import { imageWidths } from "./src/lib/image-widths.mjs";

// Netlify sets URL to the site's primary address (the custom domain once one is added),
// so canonical links, the sitemap and structured data always point at the live domain.
const siteUrl = (process.env.URL ?? "https://binary-studio.netlify.app").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    imageSizes: imageWidths.slice(0, 1),
    deviceSizes: imageWidths.slice(1),
  },
  experimental: {
    // Styles arrive with the HTML, which saves first-time visitors a blocking request.
    inlineCss: true,
  },
  env: {
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
};

export default nextConfig;
