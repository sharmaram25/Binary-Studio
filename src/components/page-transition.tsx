"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { usePerformanceMode } from "@/components/use-performance-mode";

type PageTransitionProps = {
  children: React.ReactNode;
};

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const liteMode = usePerformanceMode();
  const staticMode = reduceMotion || liteMode;

  if (staticMode) {
    return (
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-14 pt-24 sm:px-6 md:px-10 md:pt-28 lg:px-16 lg:pt-32">
        {children}
      </main>
    );
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.26, ease: "easeOut" }}
        className="mx-auto w-full max-w-7xl flex-1 px-4 pb-14 pt-24 sm:px-6 md:px-10 md:pt-28 lg:px-16 lg:pt-32"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}