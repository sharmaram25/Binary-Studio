"use client";

/** Maps next/image requests to the files written by scripts/images.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `${src}-${width}.webp`;
}
