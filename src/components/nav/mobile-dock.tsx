"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { isActive } from "@/components/nav/active";
import { EmailText } from "@/components/ui/email-text";
import { ArrowRight } from "@/components/ui/icons";
import { navLinks, primaryCta, site } from "@/lib/site";

const links = [{ href: "/", label: "Home" }, ...navLinks];

/**
 * Mobile navigation: a floating bar at the bottom of the screen, within thumb
 * reach, with the menu on one side and the main action on the other.
 */
export function MobileDock() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [typing, setTyping] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // The form is already on screen here, so the dock shrinks to just the menu.
  const showCta = !isActive(pathname, primaryCta.href);

  // Step aside while the on-screen keyboard is up.
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("input:not([type=checkbox], [type=radio]), textarea");
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const close = () => setOpenOn(null);
  const closeAndRefocus = () => {
    close();
    requestAnimationFrame(() => buttonRef.current?.focus());
  };

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      requestAnimationFrame(() => buttonRef.current?.focus());
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav aria-label="Main" className="md:hidden">
      <div
        aria-hidden
        onClick={close}
        className={`fixed inset-0 z-40 bg-ink/40 transition-opacity duration-200 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Closed: the bar */}
      <div
        inert={open}
        className={`fixed left-1/2 z-50 flex h-15 -translate-x-1/2 items-center gap-1 rounded-full bg-ink p-1.5 text-paper shadow-[0_16px_40px_-16px_rgb(0_0_0/0.55)] transition-[translate,opacity] duration-200 ease-[var(--ease-soft)] ${
          open || typing ? "pointer-events-none translate-y-6 opacity-0" : ""
        }`}
        style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenOn(pathname)}
          className="flex h-12 items-center gap-3 rounded-full px-5 text-[0.9375rem] font-medium active:bg-paper/10"
        >
          <span aria-hidden className="flex w-4 flex-col gap-[5px]">
            <span className="h-[1.5px] w-full rounded bg-current" />
            <span className="h-[1.5px] w-full rounded bg-current" />
          </span>
          Menu
        </button>
        {showCta && (
          <Link
            href={primaryCta.href}
            className="flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-paper px-5 text-[0.9375rem] font-medium text-ink active:bg-paper/80"
          >
            {primaryCta.label} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {/* Open: the menu card */}
      <div
        id="mobile-menu"
        ref={panelRef}
        inert={!open}
        className={`fixed inset-x-2.5 z-50 max-h-[calc(100dvh-1.5rem)] origin-bottom overflow-y-auto rounded-[1.75rem] bg-ink p-5 text-paper transition-[translate,scale,opacity] duration-200 ease-[var(--ease-soft)] ${
          open ? "opacity-100" : "pointer-events-none translate-y-4 scale-[0.98] opacity-0"
        }`}
        style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={closeAndRefocus}
            className="grid h-11 w-11 place-items-center rounded-full bg-paper/10"
            aria-label="Close menu"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="m4 4 8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        <ul className="mt-2">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href} className="border-b border-night-line">
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  className="flex items-center justify-between py-4"
                >
                  <span className="heading text-[2rem]">{link.label}</span>
                  {active ? (
                    <span aria-hidden className="mr-1 h-2 w-2 rounded-full bg-signal-bright" />
                  ) : (
                    <ArrowRight className="h-4 w-4 text-night-muted" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <a href={`mailto:${site.email}`} className="mt-6 block py-2 text-[0.9375rem] text-night-muted">
          <EmailText email={site.email} />
        </a>
        <Link href={primaryCta.href} onClick={close} className="btn btn-light mt-2 w-full">
          {primaryCta.label} <ArrowRight />
        </Link>
      </div>
    </nav>
  );
}
