import Image from "next/image";
import type { CSSProperties } from "react";
import { TransitionLink } from "@/components/motion/transition-link";
import { ArrowRight } from "@/components/ui/icons";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
  size?: "large" | "default";
  preload?: boolean;
};

export function ProjectCard({ project, index, size = "default", preload = false }: ProjectCardProps) {
  const large = size === "large";

  return (
    <TransitionLink href={`/work/${project.slug}`} className="group block">
      <div
        className={`shot ${large ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3] sm:aspect-[16/11]"}`}
        style={{ "--shot-tone": project.tone } as CSSProperties}
      >
        <div className="absolute inset-3 sm:inset-5 md:inset-[6%]">
          <div className="shot-frame" style={{ viewTransitionName: `project-${project.slug}` }}>
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              preload={preload}
              sizes={large ? "(min-width: 1408px) 1310px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
              className="object-cover object-top"
            />
          </div>
        </div>
        <span className="absolute bottom-4 right-4 hidden translate-y-2 items-center gap-2 rounded-full bg-paper px-4 py-2 text-[0.8125rem] font-medium opacity-0 transition-[opacity,translate] duration-500 ease-[var(--ease-soft)] group-hover:translate-y-0 group-hover:opacity-100 md:inline-flex">
          View project <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="meta">
            {String(index + 1).padStart(2, "0")} · {project.category}
          </p>
          <h3 className={`title mt-2 ${large ? "text-2xl md:text-[2rem]" : "text-xl md:text-2xl"}`}>
            {project.client}
          </h3>
          <p className="mt-1.5 max-w-xl text-muted">{project.summary}</p>
        </div>
      </div>
    </TransitionLink>
  );
}
