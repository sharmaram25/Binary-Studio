"use client";

import { useEffect, useState } from "react";

export function usePerformanceMode() {
  const [liteMode, setLiteMode] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & {
      connection?: {
        saveData?: boolean;
        effectiveType?: string;
        addEventListener?: (type: string, listener: () => void) => void;
        removeEventListener?: (type: string, listener: () => void) => void;
      };
      deviceMemory?: number;
      hardwareConcurrency?: number;
    };
    const connection = nav.connection;

    const evaluate = () => {
      const reducedMotion = mediaQuery.matches;
      const saveData = Boolean(connection?.saveData);
      const slowNetwork = connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g";
      const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
      const lowCpu = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4;

      setLiteMode(reducedMotion || saveData || slowNetwork || lowMemory || lowCpu);
    };

    evaluate();
    mediaQuery.addEventListener("change", evaluate);
    connection?.addEventListener?.("change", evaluate);

    return () => {
      mediaQuery.removeEventListener("change", evaluate);
      connection?.removeEventListener?.("change", evaluate);
    };
  }, []);

  return liteMode;
}