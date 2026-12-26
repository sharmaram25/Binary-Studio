import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DownloadButton, InstallGuide } from "@/components/app-download";
import { CtaSection } from "@/components/cta-section";
import { ProjectShot } from "@/components/project-shot";
import { Reveal } from "@/components/reveal";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { getNextProject, getProject, projectName, projects } from "@/lib/projects";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { primaryCta, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

/** How a showcase project is described, so nobody mistakes it for client work. */
const projectKinds = {
  "own app": "Our own app, built in-house",
  "own demo": "Our own demo, built in-house",
  demo: "Demo with placeholder content",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const path = `/work/${project.slug}/`;
  const categories = project.category.split(" · ");
  const kind = (project.showcase ? categories[0] : categories.at(-1)!)
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${projectName(project)}: ${kind} Case Study`,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: project.title,
      description: project.summary,
      images: [{ url: `/og/${project.slug}.jpg`, width: 1200, height: 630, alt: project.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [`/og/${project.slug}.jpg`],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    abstract: project.summary,
    genre: project.category,
    keywords: project.stack.join(", "),
    inLanguage: "en",
    image: `${site.url}/og/${project.slug}.jpg`,
    url: `${site.url}/work/${project.slug}/`,
    creator: { "@id": `${site.url}/#organization` },
    ...(project.download && {
      "@type": "SoftwareApplication",
      name: projectName(project),
      operatingSystem: project.showcase.platform,
    }),
  };

  const kind = project.showcase?.kind;
  const ownProject = kind === "own app" || kind === "own demo";
  const facts = project.showcase
    ? [
        { label: "Name", value: project.showcase.name },
        { label: "Runs on", value: project.showcase.platform },
        { label: "Project", value: projectKinds[project.showcase.kind] },
      ]
    : [
        { label: "Client", value: project.client },
        { label: "Timeline", value: project.timeline },
      ];

  const sections = [
    { label: ownProject ? "The idea" : "The brief", body: project.brief },
    { label: "The challenge", body: project.challenge },
    { label: "Our approach", body: project.approach },
  ];

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          jsonLd,
          breadcrumbJsonLd([
            { name: "Work", path: "/work/" },
            { name: projectName(project), path: `/work/${project.slug}/` },
          ]),
        ])}
      />

      <header className="container-page pb-10 pt-8 md:pb-16 md:pt-12">
        <Link href="/work" className="group -my-2 inline-flex items-center gap-2 py-2 text-muted transition-colors duration-200 hover:text-ink">
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" /> All work
        </Link>

        <p className="mt-8 text-muted md:mt-12">{project.category}</p>
        <h1 className="display text-h1 mt-3 max-w-[18ch]">{project.title}</h1>
        <p className="lede mt-6 max-w-2xl">{project.summary}</p>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-8 border-t border-line pt-6 md:mt-14">
          <dl className="flex flex-wrap gap-x-14 gap-y-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="meta">{fact.label}</dt>
                <dd className="mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {project.link && (
            <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              <Roll>{project.link.label}</Roll> <ArrowUpRight />
            </a>
          )}
          {project.download && <DownloadButton download={project.download} small />}
        </div>
      </header>

      <div className="container-page">
        <ProjectShot project={project} size="page" eager />
        {project.note && <p className="mt-5 max-w-2xl text-muted">{project.note}</p>}
      </div>

      <section className="container-page section">
        <div className="space-y-12 md:space-y-16">
          {sections.map((section) => (
            <Reveal key={section.label} className="grid gap-3 md:grid-cols-12">
              <h2 className="title text-xl md:col-span-4 md:pt-1.5">{section.label}</h2>
              <p className="text-xl leading-relaxed md:col-span-8 md:text-[1.625rem] md:leading-[1.5]">{section.body}</p>
            </Reveal>
          ))}

          <Reveal className="grid gap-3 md:grid-cols-12">
            <h2 className="title text-xl md:col-span-4 md:pt-3.5">{ownProject ? "What it does" : "What we delivered"}</h2>
            <ul className="border-b border-line md:col-span-8">
              {project.delivered.map((item) => (
                <li key={item} className="flex gap-4 border-t border-line py-4 text-lg">
                  <Check className="mt-1.5 h-4 w-4 flex-none text-signal" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="grid gap-3 md:grid-cols-12">
            <h2 className="title text-xl md:col-span-4 md:pt-1">Built with</h2>
            <ul className="flex flex-wrap gap-2 md:col-span-8">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm">
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>

          {project.download && <InstallGuide download={project.download} />}
        </div>

        <Reveal className="mt-16 rounded-xl bg-night p-7 text-paper md:mt-24 md:p-14">
          <h2 className="text-night-muted">{ownProject ? "What this means for you" : "The result"}</h2>
          <p className="heading mt-5 max-w-4xl text-[clamp(1.625rem,3.2vw,3rem)] !leading-[1.15]">{project.result}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={primaryCta.href} className="btn btn-light">
              <Roll>{primaryCta.label}</Roll> <ArrowRight />
            </Link>
            {project.link && (
              <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
                <Roll>{project.link.label}</Roll> <ArrowUpRight />
              </a>
            )}
          </div>
        </Reveal>
      </section>

      <nav aria-label="Next project" className="container-page">
        <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6 border-t border-line py-10 md:py-14">
          <span>
            <span className="block text-muted">Next project</span>
            <span className="heading text-h2 mt-3 block">{projectName(next)}</span>
          </span>
          <span
            aria-hidden
            className="grid h-12 w-12 flex-none place-items-center rounded-full border border-line-strong transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-paper md:h-14 md:w-14"
          >
            <ArrowRight />
          </span>
        </Link>
      </nav>

      <CtaSection title="Need something similar?" />
    </article>
  );
}
