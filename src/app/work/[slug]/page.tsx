import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { CtaSection } from "@/components/cta-section";
import { TransitionLink } from "@/components/motion/transition-link";
import { Reveal } from "@/components/reveal";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { getNextProject, getProject, projects } from "@/lib/projects";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const path = `/work/${project.slug}/`;
  const kind = project.category
    .split(" · ")
    .pop()!
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${project.client}: ${kind} Case Study`,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: project.title,
      description: project.summary,
      images: [{ url: project.image, width: 1914, height: 925, alt: project.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);
  const index = projects.indexOf(project);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    abstract: project.summary,
    genre: project.category,
    keywords: project.stack.join(", "),
    inLanguage: "en",
    image: `${site.url}${project.image}`,
    url: `${site.url}/work/${project.slug}/`,
    creator: { "@id": `${site.url}/#organization` },
  };

  const sections = [
    { label: "The brief", body: project.brief },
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
            { name: project.client, path: `/work/${project.slug}/` },
          ]),
        ])}
      />

      <header className="container-page pb-12 pt-8 md:pb-16 md:pt-12">
        <TransitionLink
          href="/work"
          className="group meta inline-flex items-center gap-2 transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-1" /> All work
        </TransitionLink>

        <p className="eyebrow mt-12 motion-safe:animate-fade-in md:mt-16">
          {String(index + 1).padStart(2, "0")} · {project.category}
        </p>
        <h1 className="display text-h1 mt-8 max-w-[16ch]">
          <span className="mask-line">
            <span>{project.title}</span>
          </span>
        </h1>
        <p
          className="lede mt-8 max-w-2xl motion-safe:animate-fade-up"
          style={{ animationDelay: "160ms" }}
        >
          {project.summary}
        </p>

        <dl
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 md:mt-16 md:grid-cols-4 motion-safe:animate-fade-up"
          style={{ animationDelay: "240ms" }}
        >
          <div>
            <dt className="meta">Client</dt>
            <dd className="mt-1.5">{project.client}</dd>
          </div>
          <div>
            <dt className="meta">Timeline</dt>
            <dd className="mt-1.5">{project.timeline}</dd>
          </div>
          <div className="col-span-2 md:col-span-1">
            <dt className="meta">Built with</dt>
            <dd className="mt-1.5">{project.stack.slice(0, 3).join(", ")}</dd>
          </div>
          <div className="col-span-2 md:col-span-1 md:justify-self-end">
            <dt className="sr-only">Live site</dt>
            <dd>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <Roll>Visit live site</Roll> <ArrowUpRight />
              </a>
            </dd>
          </div>
        </dl>
      </header>

      <div className="container-page">
        <div
          className="shot aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9]"
          style={{ "--shot-tone": project.tone } as CSSProperties}
        >
          <div className="absolute inset-3 sm:inset-6 md:inset-[6%]">
          <div className="shot-frame" style={{ viewTransitionName: `project-${project.slug}` }}>
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              preload
              sizes="(min-width: 1312px) 1232px, 100vw"
              className="object-cover object-top"
            />
          </div>
          </div>
        </div>
      </div>

      <section className="container-page section">
        <div className="space-y-14 md:space-y-20">
          {sections.map((section) => (
            <Reveal key={section.label} className="grid gap-4 md:grid-cols-12">
              <h2 className="eyebrow eyebrow--plain md:col-span-4 md:pt-2">{section.label}</h2>
              <p className="title text-[1.375rem] !leading-[1.4] !font-normal md:col-span-8 md:text-[1.875rem]">
                {section.body}
              </p>
            </Reveal>
          ))}

          <Reveal className="grid gap-4 md:grid-cols-12">
            <h2 className="eyebrow eyebrow--plain md:col-span-4 md:pt-2">What we delivered</h2>
            <ul className="md:col-span-8">
              {project.delivered.map((item, i) => (
                <li
                  key={item}
                  className="flex gap-5 border-t border-line py-4 text-[1.0625rem] last:border-b md:text-lg"
                >
                  <span className="meta pt-1">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="grid gap-4 md:grid-cols-12">
            <h2 className="eyebrow eyebrow--plain md:col-span-4 md:pt-2">Full stack</h2>
            <ul className="flex flex-wrap gap-2 md:col-span-8">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-24 rounded-xl bg-night p-8 text-paper md:mt-36 md:p-16">
          <p className="eyebrow !text-night-muted">The result</p>
          <p className="heading mt-6 max-w-4xl text-[clamp(1.75rem,3.4vw,3.25rem)] !leading-[1.1]">
            {project.result}
          </p>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light mt-10"
          >
            <Roll>See it live</Roll> <ArrowUpRight />
          </a>
        </Reveal>
      </section>

      <nav aria-label="Next project" className="container-page">
        <TransitionLink href={`/work/${next.slug}`} className="group block border-t border-line py-12 md:py-20">
          <p className="meta">Next project</p>
          <div className="mt-4 flex items-end justify-between gap-6">
            <p className="display text-h2 max-w-4xl transition-[color,transform] duration-700 ease-[var(--ease-soft)] group-hover:translate-x-3 group-hover:text-muted">
              {next.client}
            </p>
            <span
              aria-hidden
              className="mb-2 grid h-12 w-12 flex-none place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper md:h-14 md:w-14"
            >
              <ArrowRight />
            </span>
          </div>
        </TransitionLink>
      </nav>

      <CtaSection
        title="Want something like this?"
      />
    </article>
  );
}
