import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { CtaSection } from "@/components/cta-section";
import { Magnetic } from "@/components/motion/magnetic";
import { TransitionLink } from "@/components/motion/transition-link";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/showcase/count-up";
import { HeroReel } from "@/components/showcase/hero-reel";
import { LoadReadout } from "@/components/showcase/load-readout";
import { ProjectIndex } from "@/components/showcase/project-index";
import { WordReveal } from "@/components/showcase/word-reveal";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { site, stats } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const process = [
  {
    title: "A proper first conversation",
    body: "We start with the business, not the website: who it serves, what it must do and how we’ll measure success.",
  },
  {
    title: "A clear, written plan",
    body: "What we’ll build, how long it will take and what it will cost, agreed before any work starts.",
  },
  {
    title: "Built in the open",
    body: "Regular check-ins and a working preview you can click through as it takes shape. No surprises at the end.",
  },
  {
    title: "Launch, then look after it",
    body: "We handle the launch, verify everything in production and stay available for fixes and improvements.",
  },
];

const heroLines = ["Websites and", "software, built", "properly."];

const founderNote =
  "When you hire Binary Studio, you work with me directly. I scope the project, I write the code and I answer your emails. There are no account managers in the middle, and nothing ships until I’d put my name on it.";

export default function HomePage() {
  const reel = projects.map(({ slug, title, client, category, image, imageAlt, tone }) => ({
    slug,
    title,
    client,
    category,
    image,
    imageAlt,
    tone,
  }));

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="container-page pb-14 pt-10 md:pb-20 md:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 motion-safe:animate-fade-in">
          <p className="eyebrow">Web design &amp; development studio</p>
          <LoadReadout />
        </div>

        <h1 className="display text-hero mt-10 md:mt-14" aria-label="Websites and software, built properly.">
          {heroLines.map((line, i) => (
            <span key={line} className="mask-line" style={{ "--line": i } as CSSProperties} aria-hidden>
              <span>{i === 2 ? <span className="text-faint">{line}</span> : line}</span>
            </span>
          ))}
        </h1>

        <div
          className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end motion-safe:animate-fade-up"
          style={{ animationDelay: "450ms" }}
        >
          <p className="lede max-w-lg md:col-span-6">
            We design and engineer websites, web apps and online stores that load fast, read
            clearly and hold up in real use. One studio, accountable from first call to launch.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <Magnetic>
              <TransitionLink href="/contact" className="btn btn-primary">
                <Roll>Start a project</Roll> <ArrowRight />
              </TransitionLink>
            </Magnetic>
            <TransitionLink href="/work" className="btn btn-secondary">
              <Roll>See the work</Roll>
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* ---------- Showcase reel ---------- */}
      <section aria-label="Featured work" className="container-page motion-safe:animate-fade-up" style={{ animationDelay: "600ms" }}>
        <HeroReel projects={reel} />
      </section>

      {/* ---------- Selected work ---------- */}
      <section aria-labelledby="work-heading" className="container-page section">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 id="work-heading" className="heading text-h2">
              Recent work.
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:text-right">
            <p className="text-muted">
              Read how each project came together, then open the live site and judge the
              work for yourself.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-14 hidden md:mt-20 lg:block">
          <ProjectIndex projects={projects} />
        </Reveal>

        <div className="mt-12 grid gap-14 lg:hidden">
          {projects.slice(1, 4).map((project, i) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} index={i + 1} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 lg:mt-14">
          <TransitionLink href="/work" className="btn btn-secondary">
            <Roll>All case studies</Roll> <ArrowRight />
          </TransitionLink>
        </Reveal>
      </section>

      {/* ---------- Numbers ---------- */}
      <section aria-label="Studio at a glance" className="container-page">
        <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 90}
              className={`flex flex-col justify-between gap-10 py-8 md:py-12 ${
                i % 2 === 1 ? "border-l border-line pl-5 md:pl-8" : "pr-5"
              } ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l lg:pl-8" : ""
              }`}
            >
              <dt className="meta">{stat.label}</dt>
              <dd className="display text-[clamp(3rem,6.5vw,6rem)]">
                <CountUp value={stat.value} />
                {"unit" in stat && (
                  <span className="ml-2 font-sans text-base font-normal tracking-normal text-muted">
                    {stat.unit}
                  </span>
                )}
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* ---------- Services ---------- */}
      <section aria-labelledby="services-heading" className="container-page section">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:sticky md:top-32 md:self-start">
            <h2 id="services-heading" className="heading text-h2">
              One studio, start to finish.
            </h2>
            <p className="lede mt-6 max-w-md">
              Strategy, design, engineering and launch under one roof. One team, fully
              responsible for the result.
            </p>
            <TransitionLink href="/capabilities" className="btn btn-secondary mt-10">
              <Roll>Services in detail</Roll> <ArrowRight />
            </TransitionLink>
          </Reveal>

          <ol className="border-b border-line md:col-span-6 md:col-start-7">
            {services.map((service, i) => (
              <Reveal as="li" key={service.slug} delay={i * 70} className="border-t border-line">
                <TransitionLink
                  href={`/capabilities#${service.slug}`}
                  className="group grid grid-cols-[1fr_auto] gap-6 py-8 md:py-10"
                >
                  <span>
                    <span className="title block text-2xl transition-transform duration-700 ease-[var(--ease-soft)] group-hover:translate-x-2 md:text-[1.75rem]">
                      {service.title}
                    </span>
                    <span className="mt-3 block max-w-md text-muted">{service.summary}</span>
                  </span>
                  <ArrowUpRight className="mt-2 h-5 w-5 text-faint transition-[color,translate] duration-500 ease-[var(--ease-soft)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink" />
                </TransitionLink>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section aria-labelledby="process-heading" className="section bg-night text-paper">
        <div className="container-page">
          <Reveal className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 id="process-heading" className="heading text-h2">
                A clear process, from first call to launch.
              </h2>
            </div>
            <p className="lede !text-night-muted md:col-span-4 md:col-start-9">
              Most projects take one to six weeks. At every stage you know what’s done, what’s
              next and who is responsible.
            </p>
          </Reveal>

          {/* The rail draws across as the section scrolls up, and each step comes up
              to full strength as the rail reaches it (see .process in globals.css). */}
          <div className="process relative mt-16 md:mt-24">
            <div aria-hidden className="process-track absolute inset-x-0 top-0 hidden h-px bg-night-line md:block">
              <div className="scroll-rail h-full bg-signal-bright" />
            </div>
            <ol className="grid gap-12 md:grid-cols-4 md:gap-8">
              {process.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 100} className="border-t border-night-line pt-6 md:border-t-0 md:pt-10">
                  <div className="process-step" style={{ "--i": i } as CSSProperties}>
                    <span className="meta !text-signal-bright">0{i + 1}</span>
                    <h3 className="title mt-6 text-xl md:mt-10">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-night-muted">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Founder ---------- */}
      <section aria-labelledby="founder-heading" className="container-page section">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p id="founder-heading" className="eyebrow">
              Who you’ll work with
            </p>
          </Reveal>
          <div className="md:col-span-9">
            <blockquote>
              <WordReveal
                text={`“${founderNote}”`}
                className="heading text-[clamp(1.75rem,3.6vw,3.25rem)] !leading-[1.12]"
              />
              <Reveal as="footer" className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="grid h-12 w-12 place-items-center rounded-full bg-ink font-medium text-paper"
                  >
                    RS
                  </span>
                  <div>
                    <p className="font-medium">{site.founder.name}</p>
                    <p className="text-muted">{site.founder.role}</p>
                  </div>
                </div>
                <a
                  href={site.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Roll>Connect on LinkedIn</Roll> <ArrowUpRight />
                </a>
              </Reveal>
            </blockquote>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
