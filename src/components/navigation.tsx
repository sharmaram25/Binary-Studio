"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { usePerformanceMode } from "@/components/use-performance-mode";

const links = [
  { href: "/", label: "The Studio" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isDetached, setIsDetached] = useState(false);
  const liteMode = usePerformanceMode();
  const { scrollY } = useScroll();
  const normalizedPath = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsDetached(latest > 4);
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <motion.div
        initial={false}
        animate={{
          y: isDetached ? 18 : 0,
          scale: isDetached ? 0.988 : 1,
        }}
        transition={{ duration: liteMode ? 0.16 : 0.3, ease: "easeInOut" }}
        className={`pointer-events-auto mx-auto overflow-hidden transition-all duration-300 ${
          isDetached
            ? `w-[calc(100%-1rem)] max-w-7xl rounded-2xl border border-black/8 bg-background/80 shadow-[0_16px_40px_-24px_rgba(15,23,42,0.35)] ${liteMode ? "" : "backdrop-blur-2xl"}`
            : `w-full border-b border-black/6 bg-background/90 ${liteMode ? "" : "backdrop-blur-xl"}`
        }`}
      >
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:px-10 lg:px-16">
          <Logo
            asLink
            markClassName="h-6 w-6"
            textClassName="text-[0.94rem]"
            className="transition hover:opacity-90"
          />

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-black/10 text-primaryText transition hover:border-accent/40 hover:bg-accent/5 md:hidden"
            onClick={() => setIsOpen((state) => !state)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation"
          >
            <span className="sr-only">Menu</span>
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition ${
                  isOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-[1.5px] w-full bg-current transition ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-[1.5px] w-full bg-current transition ${
                  isOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>

          <ul className="hidden items-center gap-2 md:flex">
            {links.map((link) => {
              const active = link.href === "/" ? normalizedPath === "/" : normalizedPath === link.href;

              return (
                <li key={link.href} className="relative">
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      className="absolute inset-0 rounded-full bg-accent/12"
                      transition={{ type: "spring", stiffness: 260, damping: 30 }}
                    />
                  )}
                  <Link
                    href={link.href}
                    className={`relative z-10 inline-flex min-h-10 items-center rounded-full px-3.5 text-sm leading-none transition ${
                      active ? "text-primaryText" : "text-secondaryText hover:text-primaryText"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

          </ul>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: liteMode ? 0.12 : 0.24, ease: "easeInOut" }}
              className={`border-t border-black/5 bg-background/95 px-4 py-3 md:hidden ${liteMode ? "" : "backdrop-blur-xl"}`}
            >
              <ul className="flex flex-col gap-1.5">
                {links.map((link, index) => {
                  const active = link.href === "/" ? normalizedPath === "/" : normalizedPath === link.href;

                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * index, duration: 0.2, ease: "easeOut" }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex min-h-11 items-center rounded-xl px-3 text-sm transition ${
                          active
                            ? "bg-accent/13 text-primaryText"
                            : "text-secondaryText hover:bg-black/[0.03] hover:text-primaryText"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}