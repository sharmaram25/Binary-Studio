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

  return (
    <motion.div
      initial={staticMode ? { opacity: 0 } : { opacity: 0, y: 10 }}
      whileInView={staticMode ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: staticMode ? 0.18 : 0.34, delay: staticMode ? 0 : delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}