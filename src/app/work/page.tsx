import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { CheckIcon, ClockIcon, DeployIcon, PerformanceIcon, ShieldIcon } from "@/components/system-icons";

export const metadata: Metadata = {
  title: "Work",
};

const projects = [
  {
    title: "Luxury Jewelry E-commerce",
    image: "/jewelry-site.webp",
    imageAlt: "Luxury jewelry e-commerce project preview",
    context: "A jewelry brand needed a premium digital storefront that blends high-end storytelling, WebGL, and conversion-focused shopping.",
    problem: "The brand required a custom luxury experience with seamless product discovery, interactive 3D elements, and a polished commerce journey across devices.",
    solution:
      "Delivered a bespoke luxury interface system with custom-built components, editorial-style product presentation, 3D storytelling, and integrated e-commerce foundations.",
    stack: ["Next.js", "TypeScript", "Framer Motion", "WebGL", "3D Storytelling", "Custom Components"],
    demoUrl: "https://gentle-hjyvdko6.staging.peachworlds.com/",
    outcome: "A high-trust commerce experience that balances premium brand identity with conversion-ready UX.",
    impact: ["Luxury-first digital identity", "Interactive 3D storytelling", "Mobile-first purchase journey"],
  },
  {
    title: "Private University Platform",
    image: "/example-university.webp",
    imageAlt: "Private university platform project preview",
    context: "A private university needed a full-scale digital presence that could present the institution and its core user portals in one cohesive system.",
    problem: "The original experience needed to feel polished and fast while supporting multiple audiences across the main site, student portal, faculty portal, and admin portal.",
    solution:
      "Delivered a multi-page university platform with smooth navigation, tailored portal experiences, and a performance-focused interface that stays fluid across sections.",
    stack: ["React", "TypeScript", "Framer Motion", "Multi-Portal Architecture"],
    demoUrl: "https://exampleuni.netlify.app/",
    outcome: "A complete university experience that feels modern, stable, and responsive despite the scale of the platform.",
    impact: ["Multi-portal system", "Smooth cross-page experience", "Privacy-safe public showcase"],
  },
  {
    title: "Creative Professional Portfolio",
    image: "/neha-portfolio.webp",
    imageAlt: "Neha Jindal creative portfolio project preview",
    context: "A creative professional needed a personal portfolio that reflects her craft and feels memorable from first interaction.",
    problem: "Standard portfolio templates felt generic and could not communicate her video editing identity or creative depth.",
    solution:
      "Built custom interface components inspired by video editing tools, paired with smooth transitions and performance-first implementation for a cinematic browsing flow.",
    stack: ["React", "TypeScript", "Framer Motion", "Custom UI System"],
    demoUrl: "https://neha-jindal-portfolio.netlify.app/",
    outcome: "An impressive and highly tailored portfolio experience that feels fast, seamless, and distinct to her profession.",
    impact: ["Custom tool-inspired interface", "Smooth lag-free interactions", "Stronger personal brand presence"],
  },
  {
    title: "Timeless Moments Digital Love Letter",
    image: "/timeless-moments.webp",
    imageAlt: "Timeless Moments digital love letter project preview",
    context: "A client wanted to surprise their partner in a long-distance relationship with a deeply personal digital experience.",
    problem: "They needed more than a standard website: a lasting, emotional space to hold memories, thoughts, and hidden interactive moments.",
    solution:
      "Crafted a narrative-first experience that presents memories as an intimate journey, including playful easter eggs and fluid motion choreography.",
    stack: ["React", "Framer Motion", "TypeScript", "Custom Interactive UI"],
    demoUrl: "https://timeless-moments.netlify.app/",
    outcome: "A memorable digital love letter that communicates forever-love through thoughtful storytelling, smooth performance, and immersive interaction.",
    impact: ["Emotion-first storytelling", "Easter egg interactions", "Lifetime memory keepsake"],
  },
];

const deliverySignals = [
  { title: "Latency Budgets", detail: "Defined and validated at each release milestone.", icon: PerformanceIcon },
  { title: "Iteration Windows", detail: "Tight feedback loops with rapid implementation cycles.", icon: ClockIcon },
  { title: "Production Readiness", detail: "Observability, fallback paths, and deploy confidence.", icon: DeployIcon },
];

const endToEndPillars = [
  "Logo direction and visual identity",
  "Color themes and interface systems",
  "Frontend engineering and UX build quality",
  "Backend architecture and APIs",
  "Deployment, observability, and support",
  "Single ownership from idea to production",
];

export default function WorkPage() {
  return (
    <section className="py-4 md:py-8">
      <Reveal>
        <p className="font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">
          Selected Systems
        </p>
        <h1 className="mt-4 font-heading text-[clamp(2rem,5vw,3.8rem)] leading-[1.08] tracking-tight text-primaryText">
          Work
        </h1>
        <p className="mt-5 max-w-3xl text-base text-secondaryText sm:text-lg">
          A curated look at how Binary Studio designs and ships polished digital systems across frontend,
          full stack applications, and large-scale platforms.
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mt-8 lg:mt-10">
        <article className="rounded-3xl border border-accent/10 bg-[linear-gradient(135deg,rgba(79,70,229,0.05),rgba(255,255,255,0.92))] p-6 shadow-[0_16px_36px_-28px_rgba(79,70,229,0.25)] sm:p-8">
          <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Client Work</p>
          <p className="mt-3 text-sm text-secondaryText sm:text-base">
            The projects showcased here are client-approved case studies we are proud to share publicly.
            Many of our engagements remain private by design, while these selected builds reflect the same
            quality, system thinking, and execution standards we bring to every project.
          </p>
        </article>
      </Reveal>

      <div className="mt-10 space-y-5 lg:mt-14 lg:space-y-6">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.06}>
            <article className="surface content-auto rounded-3xl p-6 sm:p-8">
              <div className="relative mb-6 overflow-hidden rounded-2xl border border-black/8 bg-white/80 p-4">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(79,70,229,0.12),transparent_45%)]" />
                <div className="relative flex items-center justify-center">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1588}
                    height={768}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1200px"
                    className="h-auto w-full rounded-xl border border-black/8 object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <h2 className="font-heading text-xl tracking-tight text-primaryText sm:text-2xl">
                {project.title}
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="data-chip rounded-full px-3 py-1 text-xs text-primaryText">
                    {tech}
                  </span>
                ))}
              </div>

              <dl className="mt-6 grid gap-4 text-sm leading-relaxed text-secondaryText sm:grid-cols-2 lg:grid-cols-5">
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">Context</dt>
                  <dd className="mt-2">{project.context}</dd>
                </div>
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">Problem</dt>
                  <dd className="mt-2">{project.problem}</dd>
                </div>
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">Solution</dt>
                  <dd className="mt-2">{project.solution}</dd>
                </div>
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">Stack</dt>
                  <dd className="mt-2">{project.stack.join(", ")}</dd>
                </div>
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">Outcome</dt>
                  <dd className="mt-2 text-primaryText">{project.outcome}</dd>
                </div>
              </dl>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.impact.map((point) => (
                  <li key={point} className="data-chip rounded-full px-3 py-1 text-xs text-primaryText">
                    {point}
                  </li>
                ))}
              </ul>

              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-glow mt-6 inline-flex min-h-10 items-center justify-center rounded-full border border-accent/22 bg-accent px-5 text-sm font-medium text-white transition hover:bg-accent/95"
              >
                View Live Demo
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.24} className="mt-8 lg:mt-10">
        <article className="system-panel rounded-3xl p-6 sm:p-8">
          <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Delivery System</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {deliverySignals.map((item) => (
              <div key={item.title} className="rounded-2xl border border-black/8 bg-white/75 p-4">
                <item.icon className="mb-3" />
                <p className="font-heading text-lg tracking-tight text-primaryText">{item.title}</p>
                <p className="mt-2 text-sm text-secondaryText">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-3 text-sm text-secondaryText">
            <CheckIcon className="h-8 w-8" />
            Every system shipped is measured against speed, stability, and maintainability.
          </p>
        </article>
      </Reveal>

      <div className="mt-8 space-y-4 lg:mt-10">
        <Reveal>
          <article className="relative overflow-hidden rounded-3xl border border-accent/28 bg-[linear-gradient(145deg,rgba(79,70,229,0.12),rgba(148,163,184,0.08),rgba(255,255,255,0.95))] p-6 shadow-[0_18px_36px_-24px_rgba(79,70,229,0.45)] sm:p-8">
            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/15 blur-2xl" />
            <p className="relative font-heading text-xs uppercase tracking-[0.18em] text-accent">What We Deliver End to End</p>
            <h2 className="relative mt-3 max-w-3xl font-heading text-2xl leading-tight tracking-tight text-primaryText sm:text-3xl">
              One studio. Complete delivery from brand identity to production systems.
            </h2>
            <p className="relative mt-3 max-w-3xl text-sm text-secondaryText sm:text-base">
              This is a core differentiator of Binary Studio. Customers get cohesive outcomes across design,
              engineering, and deployment rather than fragmented handoffs.
            </p>

            <ul className="relative mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {endToEndPillars.map((item) => (
                <li key={item} className="rounded-2xl border border-black/8 bg-white/80 px-4 py-3 text-sm text-primaryText">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <article className="surface rounded-3xl p-6 sm:p-8">
              <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Built For Every Scale</p>
              <p className="mt-3 text-sm text-secondaryText sm:text-base">
                Whether it is a focused frontend website, a complex full stack product, or a large-scale platform,
                the same quality and system discipline is applied end to end.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4">
            <article className="surface rounded-3xl p-6 sm:p-8">
            <p className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">
              <ShieldIcon className="h-6 w-6" />
              In-Depth Walkthrough
            </p>
            <p className="mt-3 text-sm text-secondaryText sm:text-base">
              Reach out for a full walkthrough of how projects are planned, built, and refined across simple sites, full stack products, or large-scale systems.
            </p>
            <Link
              href="/contact"
              className="button-glow mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-accent/20 bg-accent px-5 text-sm font-medium text-white transition hover:bg-accent/95"
            >
              Start a Conversation
            </Link>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}