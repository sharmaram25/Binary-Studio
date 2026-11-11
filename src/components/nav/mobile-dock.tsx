"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { LogoMark } from "@/components/brand/logo";
import { TransitionLink } from "@/components/motion/transition-link";
import { EmailText } from "@/components/ui/email-text";
import { ArrowRight } from "@/components/ui/icons";
import { navLinks, site } from "@/lib/site";

const links = [{ href: "/", label: "Home" }, ...navLinks];

function currentLabel(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  if (path === "/") return "Home";
  if (path.startsWith("/work/")) return "Case study";
  return navLinks.find((link) => path === link.href)?.label ?? "Menu";
}

function isActive(pathname: string, href: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

/**
 * Mobile navigation: a floating island at the bottom of the screen, within
 * thumb reach. Tapping it morphs the island into a full menu card.
 */
export function MobileDock() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [typing, setTyping] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Step aside while the on-screen keyboard is up.
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("input, textarea, select, [contenteditable]");
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    // Warm every destination while the menu is up, so a tap navigates instantly.
    links.forEach((link) => router.prefetch(link.href));
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const focusTimer = window.setTimeout(
      () => panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true }),
      350,
    );
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOn(null);
        requestAnimationFrame(() => buttonRef.current?.focus());
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, router]);

  const close = () => setOpenOn(null);

  /*
   * Menu links: navigate immediately, without a view transition. The page
   * swaps underneath the blurred backdrop while the dock collapses and the
   * blur fades out, so the change is already masked. A view transition here
   * would freeze the open menu in its snapshot and add a second fade on top.
   */
  function navigateFromMenu(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    close();
    const path = pathname.replace(/\/$/, "") || "/";
    if (path !== href) router.push(href);
  }

  return (
    <div className="md:hidden">
      {/* Backdrop */}
      <div
        aria-hidden
        onClick={close}
        className={`fixed inset-0 z-40 bg-ink/25 backdrop-blur-[6px] transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        className={`fixed left-1/2 z-50 -translate-x-1/2 overflow-hidden bg-ink text-paper shadow-[0_24px_60px_-20px_rgb(0_0_0/0.55)] transition-[width,height,border-radius,transform,opacity] ${open ? "duration-[650ms]" : "duration-[380ms]"} ease-[var(--ease-soft)] [view-transition-name:site-dock] ${
          open
            ? "h-[min(35rem,calc(100dvh-2rem))] w-[calc(100vw-1.25rem)] rounded-[1.75rem]"
            : "h-14 w-[13.5rem] rounded-[1.75rem]"
        } ${typing && !open ? "translate-y-[calc(100%+2rem)] opacity-0" : ""}`}
        style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        {/* Closed: the island */}
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={`Open menu. Current page: ${currentLabel(pathname)}`}
          inert={open}
          onClick={() => setOpenOn(pathname)}
          className={`absolute inset-x-0 bottom-0 flex h-14 items-center justify-between pl-4 pr-2 transition-opacity duration-300 ${
            open ? "opacity-0" : "opacity-100 delay-200"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <LogoMark className="h-6 w-6" />
            <span className="relative flex h-5 items-center overflow-hidden">
              <span key={pathname} className="text-[0.9375rem] font-medium motion-safe:animate-fade-up">
                {currentLabel(pathname)}
              </span>
            </span>
          </span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-paper/10">
            <span aria-hidden className="flex w-4 flex-col gap-[5px]">
              <span className="h-[1.5px] w-full rounded bg-current" />
              <span className="h-[1.5px] w-2/3 self-end rounded bg-current" />
            </span>
          </span>
        </button>

        {/* Open: the menu card */}
        <div
          id="mobile-menu"
          ref={panelRef}
          inert={!open}
          aria-hidden={!open}
          className={`absolute bottom-0 left-0 flex h-[min(35rem,calc(100dvh-2rem))] w-[calc(100vw-1.25rem)] flex-col p-5 transition-opacity duration-300 ${
            open ? "opacity-100 delay-150" : "opacity-0"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="meta !text-night-muted">Navigate</span>
            <button
              type="button"
              onClick={() => {
                close();
                requestAnimationFrame(() => buttonRef.current?.focus());
              }}
              className="grid h-10 w-10 place-items-center rounded-full bg-paper/10"
              aria-label="Close menu"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="m4 4 8 8M12 4l-8 8" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-4 flex-1">
            <ul>
              {links.map((link, i) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href} className="overflow-hidden border-b border-night-line">
                    <TransitionLink
                      href={link.href}
                      onClick={(e) => navigateFromMenu(e, link.href)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between py-4 transition-[transform,opacity] duration-700 ease-[var(--ease-soft)] ${
                        open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                      }`}
                      style={{ transitionDelay: open ? `${180 + i * 55}ms` : "0ms" }}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="meta !text-night-muted">0{i + 1}</span>
                        <span className="heading text-[2.25rem]">{link.label}</span>
                      </span>
                      {active ? (
                        <span aria-hidden className="h-2 w-2 rounded-full bg-signal-bright" />
                      ) : (
                        <ArrowRight className="h-4 w-4 text-night-muted" />
                      )}
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div
            className={`transition-[transform,opacity] duration-700 ease-[var(--ease-soft)] ${
              open ? "translate-y-0 opacity-100 delay-500" : "translate-y-4 opacity-0"
            }`}
          >
            <a href={`mailto:${site.email}`} className="block text-[0.9375rem] text-night-muted">
              <EmailText email={site.email} />
            </a>
            <TransitionLink href="/contact" onClick={(e) => navigateFromMenu(e, "/contact")} className="btn btn-light mt-4 w-full">
              Start a project <ArrowRight />
            </TransitionLink>
          </div>
        </div>
      </div>
    </div>
  );
}
