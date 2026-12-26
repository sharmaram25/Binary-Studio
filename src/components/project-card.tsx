import Link from "next/link";
import { ProjectShot } from "@/components/project-shot";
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
      <ProjectShot project={project} size={large ? "large" : "card"} eager={eager} />

      <p className="meta mt-5">{project.category}</p>
      <Heading className={`title mt-1.5 ${large ? "text-2xl md:text-[2rem]" : "text-xl md:text-2xl"}`}>
        <span className="hover-link">{project.title}</span>
      </Heading>
      <p className="mt-2 max-w-xl text-muted">{project.summary}</p>
    </Link>
  );
}
