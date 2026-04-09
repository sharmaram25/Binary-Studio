"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/brand/logo";
import { usePerformanceMode } from "@/components/use-performance-mode";

const VISIT_KEY = "binary-studio-first-visit-seen";

export function InitialCurtain() {
  const [showCurtain, setShowCurtain] = useState(false);
  const liteMode = usePerformanceMode();

  useEffect(() => {
    const hasSeenCurtain = window.sessionStorage.getItem(VISIT_KEY) === "1";

    if (hasSeenCurtain || liteMode) {
      window.sessionStorage.setItem(VISIT_KEY, "1");
      return;
    }

    const showTimeout = window.setTimeout(() => {
      setShowCurtain(true);
    }, 0);

    const hideTimeout = window.setTimeout(() => {
      setShowCurtain(false);
      window.sessionStorage.setItem(VISIT_KEY, "1");
    }, 360);

    return () => {
      window.clearTimeout(showTimeout);
      window.clearTimeout(hideTimeout);
    };
  }, [liteMode]);

  return (
    <AnimatePresence>
      {showCurtain && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: "easeInOut" }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background"
        >
          <div className="logo-pulse">
            <Logo variant="full" markClassName="h-7 w-7" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
