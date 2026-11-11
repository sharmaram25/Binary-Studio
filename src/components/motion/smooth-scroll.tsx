"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Inertial scrolling for mouse and trackpad users only. Touch devices keep
 * native scrolling, and it is skipped entirely for reduced-motion users.
 */
export function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      anchors: { offset: -96 },
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
