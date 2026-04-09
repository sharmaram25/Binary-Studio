"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

type PageTransitionProps = {
  children: React.ReactNode;
};

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={pathname}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(10px)" }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(10px)" }}
        transition={{ duration: reduceMotion ? 0.2 : 0.34, ease: "easeInOut" }}
        className="mx-auto w-full max-w-7xl flex-1 px-4 pb-14 pt-24 sm:px-6 md:px-10 md:pt-28 lg:px-16 lg:pt-32"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}