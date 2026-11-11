"use client";

import { useEffect, useState } from "react";

type Reading = { seconds: string; kilobytes: number | null };

let cached: Reading | null = null;

function measure(): Reading | null {
  const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  // Only worth showing when it's genuinely quick (slow networks, dev mode).
  if (!nav || !nav.loadEventEnd || nav.loadEventEnd > 2500) return null;

  const resources = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
  const bytes =
    nav.encodedBodySize + resources.reduce((sum, entry) => sum + (entry.encodedBodySize || 0), 0);

  return {
    seconds: (nav.loadEventEnd / 1000).toFixed(2),
    kilobytes: bytes > 0 ? Math.round(bytes / 1024) : null,
  };
}

/**
 * Reports how quickly this page actually loaded, measured with the
 * Performance API in the visitor's own browser.
 */
export function LoadReadout() {
  const [reading, setReading] = useState<Reading | null>(cached);

  useEffect(() => {
    if (cached) return;
    const take = () => {
      // Let loadEventEnd populate before reading it.
      window.setTimeout(() => {
        cached = measure();
        setReading(cached);
      }, 0);
    };
    if (document.readyState === "complete") take();
    else window.addEventListener("load", take, { once: true });
    return () => window.removeEventListener("load", take);
  }, []);

  if (!reading) return <p className="meta invisible" aria-hidden>&nbsp;</p>;

  return (
    <p className="meta inline-flex items-center gap-2.5 motion-safe:animate-fade-in">
      <span aria-hidden className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60 [animation-duration:2.4s]" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      <span>
        This page loaded in {reading.seconds}s
        {reading.kilobytes ? ` · ${reading.kilobytes} KB` : ""}
        <span className="hidden sm:inline"> · measured in your browser</span>
      </span>
    </p>
  );
}
