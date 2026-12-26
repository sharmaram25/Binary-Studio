import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/work/", priority: 0.9 },
    { path: "/capabilities/", priority: 0.8 },
    { path: "/contact/", priority: 0.8 },
    { path: "/privacy/", priority: 0.2 },
  ];

  return [
    ...pages.map(({ path, priority }) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...projects.map((project) => ({
      url: absoluteUrl(`/work/${project.slug}/`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
