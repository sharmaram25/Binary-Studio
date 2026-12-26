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
    "Case studies of websites, online stores and web platforms designed and built by Binary Studio, with the brief, the approach and the result.",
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

      <PageIntro title="Work we’re proud of.">
        Recent projects, with the brief, the thinking behind each one and what we delivered.
      </PageIntro>

      <section aria-label="Projects" className="container-page">
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {projects.map((project, i) =>
            i === 0 ? (
              <div key={project.slug} className="md:col-span-2">
                <ProjectCard project={project} size="large" eager as="h2" />
              </div>
            ) : (
              <Reveal key={project.slug}>
                <ProjectCard project={project} as="h2" />
              </Reveal>
            ),
          )}
        </div>

        <Reveal className="mt-20 grid gap-5 rounded-xl bg-paper-deep p-7 md:mt-28 md:grid-cols-12 md:p-12">
          <h2 className="title text-xl md:col-span-4">Work we can’t show here</h2>
          <p className="text-lg leading-relaxed md:col-span-8">
            Some of our projects are confidential, including internal tools, fintech systems and
            enterprise platforms. If yours is similar, ask us on a call and we’ll share what each
            client allows.
          </p>
        </Reveal>
      </section>

      <CtaSection />
    </>
  );
}
