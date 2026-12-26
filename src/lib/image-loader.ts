"use client";

import { phoneScreenMax } from "./image-widths.mjs";

/** Maps next/image requests to the files written by scripts/images.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const largest = src.startsWith("/apps/") ? phoneScreenMax : width;
  return `${src}-${Math.min(width, largest)}.webp`;
}
