"use client";

import { useEffect, useState } from "react";

let cached: string | null = null;

function measure() {
  const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  // Only worth showing when it's genuinely quick (slow networks, dev mode).
  if (!nav?.loadEventEnd || nav.loadEventEnd > 2500) return null;
  return (nav.loadEventEnd / 1000).toFixed(1);
}

/** Reports how quickly the visit's first page loaded, measured in the visitor's own browser. */
export function LoadReadout() {
  const [seconds, setSeconds] = useState(cached);

  useEffect(() => {
    if (cached) return;
    // Let loadEventEnd populate before reading it.
    const take = () =>
      window.setTimeout(() => {
        cached = measure();
        setSeconds(cached);
      }, 0);
    if (document.readyState === "complete") take();
    else window.addEventListener("load", take, { once: true });
    return () => window.removeEventListener("load", take);
  }, []);

  if (!seconds) return null;

  return (
    <p className="mt-3 flex items-center gap-2.5 text-sm font-medium">
      <span aria-hidden className="h-2 w-2 flex-none rounded-full bg-emerald-600" />
      This site loaded in {seconds} seconds for you.
    </p>
  );
}
