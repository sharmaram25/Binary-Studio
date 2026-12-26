import type { Metadata } from "next";
import { CtaSection } from "@/components/cta-section";
import { PageIntro } from "@/components/page-intro";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { clientProjects, projects, showcaseProjects } from "@/lib/projects";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Web Design Portfolio & Case Studies",
  description:
    "Case studies of websites, web platforms, an online store and Android apps designed and built by Binary Studio, with the thinking behind each one.",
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
        Client projects first, then a showcase of what we could build for you.
      </PageIntro>

      <section aria-label="Client projects" className="container-page">
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {clientProjects.map((project, i) =>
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
      </section>

      <section
        id="showcase"
        aria-labelledby="showcase-heading"
        className="container-page mt-[var(--section)] scroll-mt-24"
      >
        <Reveal className="grid gap-6 border-t border-line pt-12 md:grid-cols-12 md:items-end md:pt-16">
          <h2 id="showcase-heading" className="heading text-h2 md:col-span-6">
            What you could get.
          </h2>
          <p className="lede md:col-span-5 md:col-start-8">
            A platform demo, an online store and five apps of our own, to show the range and quality
            you can expect from yours. The apps are free to download and try.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 md:grid-cols-2 md:gap-y-20">
          {showcaseProjects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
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
