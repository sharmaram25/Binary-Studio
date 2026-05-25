"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { usePerformanceMode } from "@/components/use-performance-mode";

export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const liteMode = usePerformanceMode();

  if (reduceMotion || liteMode) {
    return null;
  }

  return <ScrollProgressIndicator />;
}

function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.2,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-accent/70"
    />
  );
}