"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePerformanceMode } from "@/components/use-performance-mode";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const liteMode = usePerformanceMode();
  const staticMode = reduceMotion || liteMode;

  if (staticMode) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.34, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}