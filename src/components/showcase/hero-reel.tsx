"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { TransitionLink } from "@/components/motion/transition-link";
import { ArrowUpRight } from "@/components/ui/icons";
import type { Project } from "@/lib/projects";

const INTERVAL_MS = 5200;

type HeroReelProps = {
  projects: Pick<Project, "slug" | "title" | "client" | "category" | "image" | "imageAlt" | "tone">[];
};

/**
 * Auto-advancing showcase of recent work. The active segment's CSS animation
 * is the timer: when it ends we advance, and pausing it pauses the reel.
 */
export function HeroReel({ projects }: HeroReelProps) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  // Only the first frame loads with the page. The rest are fetched once the page
  // has finished loading, so they never compete with the hero image for bandwidth.
  const [primed, setPrimed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let idle = 0;
    const prime = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle = ric(() => setPrimed(true));
    };
    if (document.readyState === "complete") prime();
    else window.addEventListener("load", prime, { once: true });
    return () => {
      window.removeEventListener("load", prime);
      window.cancelIdleCallback?.(idle);
    };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAutoplay(!reduce.matches);
    sync();
    reduce.addEventListener("change", sync);

    const el = rootRef.current;
    const io = el
      ? new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting), { threshold: 0.15 })
      : null;
    if (el && io) io.observe(el);

    return () => {
      reduce.removeEventListener("change", sync);
      io?.disconnect();
    };
  }, []);

  // Hold the reel on frame one until the other frames are on their way.
  const paused = !autoplay || !primed || hovering || offscreen;
  const current = projects[active];
  const next = () => setActive((i) => (i + 1) % projects.length);

  return (
    <div
      ref={rootRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <TransitionLink
        href={`/work/${current.slug}`}
        className="group block"
        aria-label={`View case study: ${current.title}`}
      >
        <div
          className="shot scroll-expand aspect-[4/3.2] transition-[background-color] duration-1000 sm:aspect-[16/10] md:aspect-[16/8.4]"
          style={{ "--shot-tone": current.tone } as CSSProperties}
        >
          <div className="absolute inset-3 sm:inset-6 md:inset-x-[7%] md:inset-y-[8%]">
            <div className="shot-frame">
              {projects.map((project, i) =>
                i === 0 || primed || i === active ? (
                  <Image
                    key={project.slug}
                    src={project.image}
                    alt={i === active ? project.imageAlt : ""}
                    aria-hidden={i !== active}
                    fill
                    preload={i === 0}
                    fetchPriority={i === 0 ? "high" : "low"}
                    sizes="(min-width: 1408px) 1100px, 92vw"
                    className={`object-cover object-top transition-[opacity,scale] duration-[1200ms] ease-[var(--ease-soft)] ${
                      i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                    }`}
                  />
                ) : null,
              )}
            </div>
          </div>

          <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-paper/90 px-3.5 py-2 text-[0.8125rem] font-medium opacity-0 backdrop-blur transition-[opacity,translate] duration-500 ease-[var(--ease-soft)] group-hover:opacity-100 group-focus-visible:opacity-100 sm:right-6 sm:top-6 md:translate-y-1 md:group-hover:translate-y-0">
            View case study <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </TransitionLink>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite" className="min-h-[2.75rem]">
          <p className="meta">
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} ·{" "}
            {current.category}
          </p>
          <p key={current.slug} className="title mt-1 text-lg motion-safe:animate-fade-up md:text-xl">
            {current.client}
          </p>
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Choose project">
          {projects.map((project, i) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${project.client}`}
              aria-current={i === active ? "true" : undefined}
              className="group/seg relative h-11 w-10 sm:h-8 sm:w-12"
            >
              <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-line-strong transition-colors group-hover/seg:bg-faint">
                {i === active && (
                  <span
                    key={`${active}-${project.slug}`}
                    onAnimationEnd={next}
                    className="absolute inset-0 origin-left rounded-full bg-ink"
                    style={{
                      animation: autoplay ? `rail ${INTERVAL_MS}ms linear both` : undefined,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}
                {i < active && <span className="absolute inset-0 rounded-full bg-ink/40" />}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
