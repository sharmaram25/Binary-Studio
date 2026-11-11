import type { Metadata } from "next";
import { CtaSection } from "@/components/cta-section";
import { PageIntro } from "@/components/page-intro";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/projects";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Web Design Portfolio & Case Studies",
  description:
    "Case studies of websites, online stores and web platforms designed and developed by Binary Studio, each with a link to the live site.",
  path: "/work/",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Work · Binary Studio",
  url: `${site.url}/work/`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: `${site.url}/work/${project.slug}/`,
    })),
  },
};

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([jsonLd, breadcrumbJsonLd([{ name: "Work", path: "/work/" }])])}
      />

      <PageIntro eyebrow="Work" title="Selected work.">
        Case studies from recent projects. Each one explains the brief and the thinking, and
        links to the live site.
      </PageIntro>

      <section aria-label="Projects" className="container-page">
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {projects.map((project, i) => (
            <Reveal
              key={project.slug}
              delay={i % 2 === 1 ? 120 : 0}
              className={i === 0 ? "md:col-span-2" : i % 2 === 0 ? "md:mt-24" : undefined}
            >
              <ProjectCard
                project={project}
                index={i}
                size={i === 0 ? "large" : "default"}
                preload={i === 0}
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24 grid gap-6 rounded-xl bg-paper-deep p-8 md:mt-36 md:grid-cols-12 md:p-12">
          <p className="eyebrow md:col-span-4">Under NDA</p>
          <p className="title text-xl !leading-snug md:col-span-8 md:text-2xl">
            Much of our work is private: internal tools, fintech systems and enterprise platforms
            that can’t be shown publicly. On a call, we’re happy to walk you through comparable
            projects in detail.
          </p>
        </Reveal>
      </section>

      <CtaSection />
    </>
  );
}
