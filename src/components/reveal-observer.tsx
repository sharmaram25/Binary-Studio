"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** One shared IntersectionObserver for every [data-reveal] on the page. */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const pending = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"),
    );

    if (pending.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      pending.forEach((el) => el.setAttribute("data-revealed", ""));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            observer.unobserve(entry.target);
          }
        }
      },
      // Starts just before the element arrives, so nobody scrolls into blank space.
      { rootMargin: "0px 0px 10% 0px" },
    );

    pending.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
