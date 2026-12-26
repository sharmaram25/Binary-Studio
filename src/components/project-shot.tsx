import Image from "next/image";
import type { CSSProperties } from "react";
import { projectName, type Project } from "@/lib/projects";

type ProjectShotProps = {
  project: Project;
  /** "card" for grids, "large" for full-width cards, "page" for the top of a case study. */
  size: "card" | "large" | "page";
  /** Set on the first image of a page so it loads straight away. */
  eager?: boolean;
};

/** A project's screenshot, or its phone screens, on a background in the project's colour. */
export function ProjectShot({ project, size, eager = false }: ProjectShotProps) {
  const loading = eager ? "eager" : "lazy";

  if (project.screens) {
    const screens = size === "card" ? project.screens.slice(0, 3) : project.screens;
    const onPage = size === "page";
    return (
      <div
        className={`shot phones phones-${size}`}
        style={{ "--shot-tone": project.tone } as CSSProperties}
        // On a phone the case study's screens scroll sideways, so the row must be reachable by keyboard.
        {...(onPage
          ? { role: "region", "aria-label": `${projectName(project)} screens`, tabIndex: 0 }
          : { role: "img", "aria-label": project.imageAlt })}
      >
        {screens.map((screen) => (
          <div key={screen.name} className="phone">
            <Image
              src={`/apps/${project.slug}/${screen.name}`}
              alt={onPage ? screen.alt : ""}
              fill
              loading={loading}
              sizes={
                size === "card"
                  ? "(min-width: 768px) 13vw, 27vw"
                  : onPage
                    ? "(min-width: 1408px) 220px, (min-width: 768px) 17vw, 60vw"
                    : "(min-width: 1408px) 220px, (min-width: 768px) 17vw, 27vw"
              }
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`shot ${size === "card" ? "grid aspect-[4/3] items-center p-4 sm:p-6" : "p-3 sm:p-6 md:p-[4.5%]"}`}
      style={{ "--shot-tone": project.tone, "--shot-ratio": project.imageRatio } as CSSProperties}
    >
      <div className="shot-frame">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          loading={loading}
          fetchPriority={eager ? "high" : "auto"}
          sizes={size === "card" ? "(min-width: 768px) 44vw, 88vw" : "(min-width: 1408px) 1200px, 92vw"}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
