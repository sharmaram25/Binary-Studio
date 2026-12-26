"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { LogoMark } from "@/components/brand/logo";
import { isActive } from "@/components/nav/active";
import { ArrowRight } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { clientProjects, projectName, projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { navLinks, primaryCta, site } from "@/lib/site";

const panels: Partial<Record<string, ComponentType>> = {
  "/work": WorkPanel,
  "/capabilities": ServicesPanel,
};

/** Desktop navigation. Stays in view, so asking for a quote is always one click away. */
export function DesktopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const closeTimer = useRef<number | undefined>(undefined);
  const navRef = useRef<HTMLElement>(null);

  // Close after navigating.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(null);
    const onDown = (event: PointerEvent) =>
      !navRef.current?.contains(event.target as Node) && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const show = (key: string | null) => {
    window.clearTimeout(closeTimer.current);
    setOpen(key);
  };
  // A short grace period, so the pointer can cross the gap into the panel.
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  };

  return (
    <header
      className={`sticky top-0 z-50 hidden border-b bg-paper transition-colors duration-200 md:block ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <div className="container-page grid h-[var(--header)] grid-cols-[1fr_auto_1fr] items-center">
        <Link href="/" aria-label="Binary Studio, home" className="inline-flex items-center gap-2.5 justify-self-start">
          <LogoMark className="h-7 w-7" />
          <span className="title text-[1.0625rem] leading-none">Binary Studio</span>
        </Link>

        <nav
          ref={navRef}
          aria-label="Main"
          className="relative"
          onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
        >
          <ul className="flex items-center gap-1">
            {navLinks.map((item) => {
              const active = isActive(pathname, item.href);
              const Panel = panels[item.href];
              const expanded = open === item.href;
              return (
                <li
                  key={item.href}
                  className={`flex items-center rounded-full transition-colors duration-200 ${
                    expanded ? "bg-ink/[0.06]" : "hover:bg-ink/[0.06]"
                  }`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && show(Panel ? item.href : null)}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => show(null)}
                    className={`relative flex h-11 items-center text-[0.9375rem] font-medium ${Panel ? "pl-5 pr-1" : "px-5"}`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden
                        className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal-bright"
                      />
                    )}
                  </Link>
                  {Panel && (
                    <button
                      type="button"
                      aria-label={`${item.label} menu`}
                      aria-expanded={expanded}
                      onClick={() => show(expanded ? null : item.href)}
                      className="grid h-11 w-9 place-items-center rounded-full"
                    >
                      <svg
                        aria-hidden
                        viewBox="0 0 10 10"
                        className={`h-2.5 w-2.5 text-faint transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="m2 3.5 3 3 3-3" />
                      </svg>
                    </button>
                  )}
                  {/* Mounted only while open, so its images cost nothing until then. */}
                  {Panel && expanded && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                      <div className="animate-fade-up rounded-[1.25rem] border border-line bg-card shadow-[0_30px_60px_-30px_rgb(18_18_17/0.35)]">
                        <Panel />
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <Link href={primaryCta.href} className="btn btn-primary btn-sm justify-self-end">
          <Roll>{primaryCta.label}</Roll>
        </Link>
      </div>
    </header>
  );
}

function WorkPanel() {
  return (
    <div className="w-[44rem] p-3">
      <ul className="grid grid-cols-3 gap-2">
        {clientProjects.slice(0, 3).map((project) => (
          <li key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              className="block h-full rounded-xl p-2 transition-colors duration-200 hover:bg-paper"
            >
              <span
                className="relative block aspect-[16/10] overflow-hidden rounded-lg"
                style={{ background: project.tone }}
              >
                {project.image && (
                  <Image src={project.image} alt="" fill sizes="215px" className="object-cover object-top" />
                )}
              </span>
              <span className="title mt-3 block text-[0.9375rem]">{projectName(project)}</span>
              <span className="mt-0.5 block text-[0.8125rem] text-muted">{project.category}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/work"
        className="mt-2 flex items-center justify-between rounded-xl bg-paper px-4 py-3 text-[0.875rem] font-medium"
      >
        See all {projects.length} projects <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}

function ServicesPanel() {
  return (
    <div className="grid w-[42rem] grid-cols-[1fr_14rem] gap-3 p-3">
      <ul className="grid gap-1">
        {services.map((service) => (
          <li key={service.slug}>
            <Link
              href={`/capabilities#${service.slug}`}
              className="block rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-paper"
            >
              <span className="title block text-[0.9375rem]">{service.title}</span>
              <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">{service.short}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href={primaryCta.href} className="flex flex-col justify-between rounded-xl bg-night p-5 text-paper">
        <span className="text-[0.875rem] text-night-muted">Not sure what you need?</span>
        <span>
          <span className="title block text-lg !leading-snug">Describe the problem and we’ll recommend the approach.</span>
          <span className="mt-4 inline-flex items-center gap-2 text-[0.875rem] text-night-muted">
            Reply within {site.responseTime} <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </span>
      </Link>
    </div>
  );
}
