import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  size?: "large" | "default";
  /** Set on the first image of a page so it loads straight away. */
  eager?: boolean;
  as?: "h2" | "h3";
};

export function ProjectCard({ project, size = "default", eager = false, as: Heading = "h3" }: ProjectCardProps) {
  const large = size === "large";

  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div
        className={`shot ${large ? "p-3 sm:p-6 md:p-[4.5%]" : "grid aspect-[4/3] items-center p-4 sm:p-6"}`}
        style={{ "--shot-tone": project.tone, "--shot-ratio": project.imageRatio } as CSSProperties}
      >
        <div className="shot-frame">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            sizes={large ? "(min-width: 1408px) 1200px, 92vw" : "(min-width: 768px) 44vw, 88vw"}
            className="object-cover object-top"
          />
        </div>
      </div>

      <p className="meta mt-5">{project.category}</p>
      <Heading className={`title mt-1.5 ${large ? "text-2xl md:text-[2rem]" : "text-xl md:text-2xl"}`}>
        <span className="hover-link">{project.title}</span>
      </Heading>
      <p className="mt-2 max-w-xl text-muted">{project.summary}</p>
    </Link>
  );
}
