"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TransitionLink } from "@/components/motion/transition-link";
import { ArrowRight } from "@/components/ui/icons";
import type { Project } from "@/lib/projects";

type ProjectIndexProps = {
  projects: Pick<Project, "slug" | "title" | "client" | "category" | "timeline" | "image" | "imageAlt">[];
};

/**
 * Desktop project list. Hovering a row floats a preview that trails the
 * cursor with a soft spring; the rest of the list dims back.
 */
export function ProjectIndex({ projects }: ProjectIndexProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function animate() {
    const preview = previewRef.current;
    if (!preview) return;
    const dx = target.current.x - pos.current.x;
    const dy = target.current.y - pos.current.y;
    pos.current.x += dx * 0.12;
    pos.current.y += dy * 0.12;
    const tilt = Math.max(-6, Math.min(6, dx * 0.04));
    preview.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      frame.current = requestAnimationFrame(animate);
    } else {
      frame.current = 0;
    }
  }

  function handleMove(event: React.PointerEvent<HTMLUListElement>) {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    target.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (hovered === null) pos.current = { ...target.current };
    if (!frame.current) frame.current = requestAnimationFrame(animate);
  }

  return (
    <div className="relative">
      <ul
        ref={listRef}
        onPointerMove={handleMove}
        onPointerLeave={() => setHovered(null)}
        className="relative border-b border-line"
      >
        {projects.map((project, i) => (
          <li key={project.slug}>
            <TransitionLink
              href={`/work/${project.slug}`}
              onPointerEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              onClick={() => {
                const img = previewRef.current?.querySelector<HTMLElement>(`[data-slug="${project.slug}"]`);
                if (img && hovered === i) img.style.viewTransitionName = `project-${project.slug}`;
              }}
              className={`group relative grid grid-cols-[4rem_1fr_auto] items-center gap-6 border-t border-line py-8 transition-opacity duration-500 ease-[var(--ease-soft)] xl:grid-cols-[5rem_1fr_16rem_6rem] ${
                hovered !== null && hovered !== i ? "opacity-30" : "opacity-100"
              }`}
            >
              <span className="meta">{String(i + 1).padStart(2, "0")}</span>
              <span className="heading block text-[clamp(2rem,3.6vw,3.5rem)] transition-transform duration-700 ease-[var(--ease-soft)] group-hover:translate-x-3">
                {project.client}
              </span>
              <span className="hidden text-muted xl:block">{project.category}</span>
              <span className="flex items-center justify-end gap-4">
                <span className="meta hidden xl:inline">{project.timeline}</span>
                <span
                  aria-hidden
                  className="grid h-11 w-11 place-items-center rounded-full border border-line-strong transition-[color,background-color,border-color] duration-500 ease-[var(--ease-soft)] group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                >
                  <ArrowRight />
                </span>
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>

      <div
        ref={previewRef}
        aria-hidden
        className={`pointer-events-none absolute left-0 top-0 z-10 aspect-[16/10] w-[26rem] overflow-hidden rounded-lg shadow-[0_40px_80px_-30px_rgb(0_0_0/0.45)] transition-[opacity,scale] duration-500 ease-[var(--ease-soft)] ${
          hovered === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {projects.map((project, i) => (
          <Image
            key={project.slug}
            data-slug={project.slug}
            src={project.image}
            alt=""
            fill
            sizes="416px"
            loading="lazy"
            fetchPriority="low"
            className={`object-cover object-top transition-[opacity,scale] duration-700 ease-[var(--ease-soft)] ${
              hovered === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
