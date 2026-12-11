"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Magnetic } from "@/components/motion/magnetic";
import { TransitionLink } from "@/components/motion/transition-link";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type PanelKey = "work" | "services";

const items: { href: string; label: string; panel?: PanelKey }[] = [
  { href: "/work", label: "Work", panel: "work" },
  { href: "/capabilities", label: "Services", panel: "services" },
  { href: "/contact", label: "Contact" },
];

const panelOrder: PanelKey[] = ["work", "services"];

function isActive(pathname: string, href: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  return path === href || path.startsWith(`${href}/`);
}

/**
 * Desktop navigation. A floating bar that tucks away on scroll-down, a hover
 * highlight that glides between links, and one dropdown surface that morphs
 * its size and slides its content between menus.
 */
export function DesktopNav() {
  const pathname = usePathname();
  const [panel, setPanel] = useState<PanelKey | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [highlight, setHighlight] = useState<{ x: number; w: number } | null>(null);
  const [hidden, setHidden] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [anchorX, setAnchorX] = useState<number | null>(null);

  const listRef = useRef<HTMLUListElement>(null);
  const panelRefs = useRef<Record<PanelKey, HTMLDivElement | null>>({ work: null, services: null });
  const closeTimer = useRef<number | undefined>(undefined);
  const [lastPath, setLastPath] = useState(pathname);

  // Close everything after navigating.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setPanel(null);
    setHighlight(null);
  }

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setCondensed(y > 24);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 320);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!panel) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setPanel(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panel]);

  const open = useCallback(
    (key: PanelKey | undefined) => {
      window.clearTimeout(closeTimer.current);
      if (!key) {
        setPanel(null);
        return;
      }
      if (panel && key !== panel) {
        setDirection(panelOrder.indexOf(key) > panelOrder.indexOf(panel) ? 1 : -1);
      }
      // Measure the incoming panel so the surface can morph to fit it,
      // and centre it under the menu links.
      const el = panelRefs.current[key];
      if (el) setSize({ w: el.offsetWidth, h: el.offsetHeight });
      const list = listRef.current?.getBoundingClientRect();
      if (list) setAnchorX(list.left + list.width / 2);
      setPanel(key);
    },
    [panel],
  );

  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setPanel(null);
      setHighlight(null);
    }, 160);
  };

  const moveHighlight = (el: HTMLElement) => {
    const list = listRef.current;
    if (!list) return;
    const a = el.getBoundingClientRect();
    const b = list.getBoundingClientRect();
    setHighlight({ x: a.left - b.left, w: a.width });
  };

  const tucked = hidden && !panel;

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 hidden transition-transform duration-700 ease-[var(--ease-soft)] md:block ${
        tucked ? "-translate-y-[120%]" : "translate-y-0"
      }`}
      onPointerLeave={scheduleClose}
      onPointerEnter={() => window.clearTimeout(closeTimer.current)}
    >
      {/* The bar. It carries the view-transition name, so it holds still during page
          changes; the dropdown lives outside it so nothing can paint over the menu. */}
      <div
        className={`relative mx-auto flex items-center justify-between rounded-full border transition-[max-width,height,margin,padding,background-color,border-color,box-shadow] duration-700 ease-[var(--ease-soft)] [view-transition-name:site-header] ${
          condensed
            ? "mt-3 h-16 max-w-[64rem] border-line bg-paper/80 px-3 shadow-[0_20px_50px_-30px_rgb(18_18_17/0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "mt-0 h-24 max-w-[88rem] border-transparent bg-paper/0 px-[var(--gutter)]"
        }`}
      >

        <TransitionLink
          href="/"
          aria-label="Binary Studio, home"
          className={`group relative inline-flex items-center gap-2.5 rounded-full transition-[padding] duration-700 ${condensed ? "pl-3" : ""}`}
        >
          <LogoMark className="h-7 w-7 transition-transform duration-700 ease-[var(--ease-soft)] group-hover:rotate-90" />
          <span className="title text-[1.0625rem] leading-none">Binary Studio</span>
        </TransitionLink>

        <nav aria-label="Main" className="relative">
          <ul ref={listRef} className="relative flex items-center" onPointerLeave={() => !panel && setHighlight(null)}>
            <span
              aria-hidden
              className={`absolute inset-y-0 left-0 rounded-full bg-ink/[0.06] transition-[transform,width,opacity] duration-500 ease-[var(--ease-soft)] ${
                highlight ? "opacity-100" : "opacity-0"
              }`}
              style={{
                width: highlight?.w ?? 0,
                transform: `translateX(${highlight?.x ?? 0}px)`,
              }}
            />
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="relative">
                  <TransitionLink
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-haspopup={item.panel ? "true" : undefined}
                    aria-expanded={item.panel ? panel === item.panel : undefined}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "mouse") return;
                      moveHighlight(e.currentTarget);
                      open(item.panel);
                    }}
                    onFocus={(e) => {
                      moveHighlight(e.currentTarget);
                      open(item.panel);
                    }}
                    className="relative flex h-11 items-center gap-1.5 rounded-full px-5 text-[0.9375rem] font-medium"
                  >
                    <Roll>{item.label}</Roll>
                    {item.panel && (
                      <svg
                        aria-hidden
                        viewBox="0 0 10 10"
                        className={`h-2.5 w-2.5 text-faint transition-transform duration-500 ease-[var(--ease-soft)] ${
                          panel === item.panel ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="m2 3.5 3 3 3-3" />
                      </svg>
                    )}
                    <span
                      aria-hidden
                      className={`absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal-bright transition-[opacity,scale] duration-500 ease-[var(--ease-soft)] ${
                        active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                      }`}
                    />
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={`relative transition-[padding] duration-700 ${condensed ? "pr-1" : ""}`}>
          <Magnetic>
            <TransitionLink href="/contact" className="btn btn-primary btn-sm">
              <Roll>Start a project</Roll>
            </TransitionLink>
          </Magnetic>
        </div>
      </div>

      {/* Morphing dropdown surface, centred under the menu links */}
      <div
        className={`absolute top-full z-10 pt-3 transition-[opacity,transform,visibility] duration-500 ease-[var(--ease-soft)] ${
          panel ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
        style={{
          left: anchorX ?? "50%",
          transform: `translateX(-50%) translateY(${panel ? 0 : -8}px)`,
        }}
      >
        <div
          className="relative overflow-hidden rounded-[1.25rem] border border-line bg-card shadow-[0_40px_80px_-30px_rgb(18_18_17/0.35)] transition-[width,height] duration-500 ease-[var(--ease-soft)]"
          style={size ? { width: size.w, height: size.h } : undefined}
        >
          {panelOrder.map((key) => {
            const active = panel === key;
            const offset = active ? 0 : panelOrder.indexOf(key) < panelOrder.indexOf(panel ?? key) ? -1 : 1;
            return (
              <div
                key={key}
                ref={(el) => {
                  panelRefs.current[key] = el;
                }}
                inert={!active}
                aria-hidden={!active}
                className={`absolute left-0 top-0 transition-[opacity,transform] duration-500 ease-[var(--ease-soft)] ${
                  active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                style={{ transform: `translateX(${active ? 0 : offset * 40 * direction}px)` }}
              >
                {key === "work" ? <WorkPanel /> : <ServicesPanel />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function WorkPanel() {
  return (
    <div className="w-[46rem] p-3">
      <div className="grid grid-cols-3 gap-3">
        {projects.slice(0, 3).map((project) => (
          <TransitionLink
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group rounded-xl p-2 transition-colors duration-300 hover:bg-paper"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg" style={{ background: project.tone }}>
              <Image
                src={project.image}
                alt=""
                fill
                sizes="240px"
                loading="lazy"
                fetchPriority="low"
                className="object-cover object-top transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-105"
              />
            </div>
            <p className="title mt-3 text-[0.9375rem]">{project.client}</p>
            <p className="mt-0.5 text-[0.8125rem] text-muted">{project.category}</p>
          </TransitionLink>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between rounded-xl bg-paper px-4 py-3">
        <p className="text-[0.875rem] text-muted">{projects.length} case studies, each linked to the live site.</p>
        <TransitionLink href="/work" className="group inline-flex items-center gap-2 text-[0.875rem] font-medium">
          All work <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
        </TransitionLink>
      </div>
    </div>
  );
}

function ServicesPanel() {
  return (
    <div className="grid w-[42rem] grid-cols-[1fr_14rem] gap-3 p-3">
      <ul className="grid gap-1">
        {services.map((service) => (
          <li key={service.slug}>
            <TransitionLink
              href={`/capabilities#${service.slug}`}
              className="group flex items-start justify-between gap-4 rounded-xl px-4 py-3 transition-colors duration-300 hover:bg-paper"
            >
              <span>
                <span className="title block text-[0.9375rem]">{service.title}</span>
                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">
                  {service.short}
                </span>
              </span>
              <ArrowUpRight className="mt-1 h-3.5 w-3.5 flex-none text-faint transition-[color,translate] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </TransitionLink>
          </li>
        ))}
      </ul>
      <TransitionLink
        href="/contact"
        className="group flex flex-col justify-between rounded-xl bg-night p-5 text-paper"
      >
        <span className="meta !text-night-muted">Not sure yet?</span>
        <span>
          <span className="title block text-lg !leading-snug">Describe the problem. We’ll recommend the approach.</span>
          <span className="mt-4 inline-flex items-center gap-2 text-[0.875rem] text-night-muted transition-colors group-hover:text-paper">
            Reply within {site.responseTime}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </span>
      </TransitionLink>
    </div>
  );
}
