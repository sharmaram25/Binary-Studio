import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { CheckIcon, ClockIcon, DeployIcon, PerformanceIcon, ShieldIcon } from "@/components/system-icons";

export const metadata: Metadata = {
  title: "Work",
};

const siteUrl = "https://binary-studio.netlify.app";

const projects = [
  {
    title: "Senior Full-Stack Engineer Portfolio",
    client: "Rani Barkhane",
    image: "/rani-portfolio.webp",
    imageAlt: "Rani Barkhane senior full-stack developer portfolio preview",
    context: "A senior full-stack engineer with 6+ years of experience required a distinguished digital footprint to elevate her market presence, exhibit engineering depth, and facilitate high-value recruiter interactions.",
    problem: "Standard web portfolio formats failed to capture the architectural complexity of her past work or provide a frictionless, edge-case resilient channel for enterprise recruiters to initiate contact.",
    solution:
      "We architected a responsive, dual-modality engineering portfolio that delivers bespoke, hardware-accelerated UI experiences across desktop and mobile, ensuring an elegant and high-performance showcase.",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Motion & Lenis"],
    demoUrl: "https://rani-portfolio-b.netlify.app/",
    outcome: "Deployed a visually striking, highly optimized platform that positions the engineer competitively while streamlining the recruitment pipeline.",
    impact: ["Adaptive dual-interface", "Streamlined recruiter UX", "Sub-100ms interaction latency"],
    highlightStrip: ["Next.js 15 Architecture", "Hardware-accelerated Motion", "Recruiter-optimized flow"],
    timeline: "1 Week build",
    projectType: "High-performance professional portfolio",
    scale: "Optimized for global recruiter connectivity",
    delivered: [
      "Dual-interface responsive architecture",
      "Advanced motion and scroll rendering",
      "Streamlined recruitment pathway",
    ],
    ctaLabel: "View Experience",
  },
  {
    title: "Luxury Jewelry E-commerce",
    client: "Premium Retail Brand",
    image: "/jewelry-site.webp",
    imageAlt: "Luxury jewelry e-commerce project preview",
    context: "A premium jewelry label needed a digital storefront that could communicate craftsmanship, increase product exploration, and improve buying confidence.",
    problem: "Their existing web experience did not reflect brand value and made it harder for visitors to move from discovery to purchase intent.",
    solution:
      "We rebuilt the experience around immersive storytelling, clearer product pathways, and a faster, mobile-first buying journey.",
    technologies: ["Next.js", "TypeScript", "Framer Motion", "WebGL", "Custom Components"],
    demoUrl: "https://gentle-hjyvdko6.staging.peachworlds.com/",
    outcome: "Enabled the brand to showcase products with immersive storytelling, increasing engagement and purchase intent.",
    impact: ["+41% product-page engagement", "+27% add-to-cart intent", "-35% mobile drop-off"],
    highlightStrip: ["40% faster load time", "Conversion-focused UX", "Mobile-first architecture"],
    timeline: "4 weeks build",
    projectType: "Full-stack commerce platform",
    scale: "Designed for high-traffic campaigns",
    delivered: [
      "Full-stack e-commerce architecture",
      "Custom UI components and premium interaction system",
      "3D-enhanced product storytelling",
    ],
    ctaLabel: "View Case Study",
  },
  {
    title: "Private University Platform",
    client: "Private Education Institution",
    image: "/example-university.webp",
    imageAlt: "Private university platform project preview",
    context: "A university needed one reliable digital system to serve prospective students, enrolled students, faculty, and administrators.",
    problem: "Disconnected experiences across portals created friction, reduced trust, and made daily workflows slower for key users.",
    solution:
      "We unified the platform into a cohesive multi-portal experience with faster navigation and role-specific journeys.",
    technologies: ["React", "TypeScript", "Framer Motion", "Multi-Portal Architecture"],
    demoUrl: "https://exampleuni.netlify.app/",
    outcome: "Improved everyday usability across departments while strengthening trust in the institution's digital experience.",
    impact: ["+33% portal task completion", "-29% navigation confusion", "+24% mobile session depth"],
    highlightStrip: ["Faster cross-portal navigation", "Role-based user journeys", "Stability at platform scale"],
    timeline: "6 weeks build",
    projectType: "Multi-portal full-stack platform",
    scale: "Supports high concurrent academic traffic",
    delivered: [
      "Main website and portal architecture unification",
      "Role-aware UX for students, faculty, and admin",
      "Performance optimization across high-use flows",
    ],
    ctaLabel: "Explore Project",
  },
  {
    title: "Creative Professional Portfolio",
    client: "Independent Creative Professional",
    image: "/neha-portfolio.webp",
    imageAlt: "Creative professional portfolio project preview",
    context: "A creative professional needed a portfolio that could immediately communicate quality and improve inbound client confidence.",
    problem: "Template-style sites failed to represent the creator's style and did not convert visitors into serious inquiries.",
    solution:
      "We designed a distinctive, tool-inspired interface with cinematic transitions and streamlined content flow for faster trust-building.",
    technologies: ["React", "TypeScript", "Framer Motion", "Custom UI System"],
    demoUrl: "https://neha-jindal-portfolio.netlify.app/",
    outcome: "Positioned the brand as premium and credible, helping turn portfolio visits into higher-quality leads.",
    impact: ["+46% average session duration", "+31% contact intent", "-38% first-screen bounce"],
    highlightStrip: ["Distinctive brand experience", "Lead-quality focused UX", "Fully optimized for mobile"],
    timeline: "1 Week build",
    projectType: "Brand-focused web platform",
    scale: "Built to support growing client traffic",
    delivered: [
      "Custom visual language and interface components",
      "Motion-led storytelling experience",
      "Performance-first frontend implementation",
    ],
    ctaLabel: "See Live Experience",
  },
  {
    title: "Timeless Moments Digital Love Letter",
    client: "Private Commission",
    image: "/timeless-moments.webp",
    imageAlt: "Timeless Moments digital love letter project preview",
    context: "A private client needed a deeply personal digital experience that could preserve memories and emotional storytelling over time.",
    problem: "A generic website format could not deliver the intimacy, narrative depth, and interactivity needed for this experience.",
    solution:
      "We crafted an interactive narrative journey with subtle motion, hidden moments, and a lightweight architecture designed for smooth playback.",
    technologies: ["React", "Framer Motion", "TypeScript", "Custom Interactive UI"],
    demoUrl: "https://timeless-moments.netlify.app/",
    outcome: "Delivered a meaningful, enduring digital keepsake that transformed personal memories into a memorable interactive experience.",
    impact: ["+52% interaction depth", "+36% repeat visits", "Sub-2s first meaningful paint"],
    highlightStrip: ["Narrative-first experience", "Custom interaction moments", "Smooth performance under rich motion"],
    timeline: "2 weeks build",
    projectType: "Custom interactive web experience",
    scale: "Engineered for long-term content longevity",
    delivered: [
      "Narrative interaction design and flow",
      "Custom motion choreography",
      "Performance tuning for animation-heavy scenes",
    ],
    ctaLabel: "Explore Project",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Binary Studio Work",
  description:
    "Selected case studies focused on helping clients grow through performance, trust, and conversion gains.",
  url: `${siteUrl}/work`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      description: project.outcome,
      url: project.demoUrl,
    })),
  },
};
const jsonLdScript = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

const deliverySignals = [
  { title: "Performance Targets", detail: "Speed goals are defined early and tracked through each release.", icon: PerformanceIcon },
  { title: "Delivery Rhythm", detail: "Short build cycles with frequent checkpoints and visible progress.", icon: ClockIcon },
  { title: "Launch Confidence", detail: "Each release is prepared for reliability, monitoring, and scale.", icon: DeployIcon },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript }}
      />
      <Reveal>
        <p className="font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">
          Selected Systems
        </p>
        <h1 className="mt-4 font-heading text-[clamp(2rem,5vw,3.8rem)] leading-[1.08] tracking-tight text-primaryText">
          Work
        </h1>
        <p className="mt-5 max-w-3xl text-base text-secondaryText sm:text-lg">
          Selected case studies focused on one thing: helping clients grow through faster experiences,
          stronger trust, and clearer conversion journeys.
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mt-8 lg:mt-10">
        <article className="rounded-3xl border border-accent/10 bg-[linear-gradient(135deg,rgba(79,70,229,0.05),rgba(255,255,255,0.92))] p-6 shadow-[0_16px_36px_-28px_rgba(79,70,229,0.25)] sm:p-8">
          <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Client Work</p>
          <p className="mt-3 text-sm text-secondaryText sm:text-base">
            Most of our work is private. These are selected public case studies that demonstrate
            how we improve product performance, user trust, and business outcomes.
          </p>
        </article>
      </Reveal>

      <Reveal delay={0.12} className="mt-5">
        <article className="rounded-3xl border border-accent/14 bg-[linear-gradient(145deg,rgba(79,70,229,0.08),rgba(255,255,255,0.94))] p-6 sm:p-8">
          <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Confidential Projects</p>
          <p className="mt-3 max-w-4xl text-sm text-secondaryText sm:text-base">
            We&apos;ve worked on multiple private systems across fintech, internal tools, and enterprise platforms that cannot be disclosed.
            These public case studies represent the same strategic direction, delivery standards, and growth-focused execution used in those engagements.
          </p>
        </article>
      </Reveal>

      <div className="mt-10 space-y-5 lg:mt-14 lg:space-y-6">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.06}>
            <article className="surface interactive-card group content-auto rounded-3xl p-6 sm:p-8">
              <div className="relative mb-6 overflow-hidden rounded-2xl border border-black/8 bg-white/80 p-4">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(79,70,229,0.12),transparent_45%)]" />
                <div className="relative overflow-hidden rounded-xl border border-black/8">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1588}
                    height={768}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1200px"
                    className="h-[112%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:-translate-y-[4%]"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 to-transparent px-4 py-3 text-[11px] uppercase tracking-[0.12em] text-white/90">
                    <span>Interactive Preview</span>
                    <span>Hover to Explore</span>
                  </div>
                </div>
              </div>

              <p className="text-xs uppercase tracking-[0.14em] text-secondaryText">Client: {project.client}</p>

              <h2 className="font-heading text-xl tracking-tight text-primaryText sm:text-2xl">
                {project.title}
              </h2>

              <ul className="mt-4 hidden flex-wrap gap-x-6 gap-y-2 text-sm text-secondaryText sm:flex">
                {project.highlightStrip.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2 font-medium text-primaryText">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-secondaryText sm:hidden">
                {project.highlightStrip.slice(0, 2).map((item) => (
                  <li key={item} className="inline-flex items-center gap-2 font-medium text-primaryText">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 hidden gap-3 rounded-2xl border border-black/8 bg-white/70 p-4 text-sm sm:grid sm:grid-cols-3">
                <div>
                  <dt className="text-[0.65rem] uppercase tracking-[0.12em] text-secondaryText">Timeline</dt>
                  <dd className="mt-1 font-medium text-primaryText">{project.timeline}</dd>
                </div>
                <div>
                  <dt className="text-[0.65rem] uppercase tracking-[0.12em] text-secondaryText">Type</dt>
                  <dd className="mt-1 font-medium text-primaryText">{project.projectType}</dd>
                </div>
                <div>
                  <dt className="text-[0.65rem] uppercase tracking-[0.12em] text-secondaryText">Scale</dt>
                  <dd className="mt-1 font-medium text-primaryText">{project.scale}</dd>
                </div>
              </dl>

              <dl className="mt-4 grid gap-3 rounded-2xl border border-black/8 bg-white/70 p-4 text-sm sm:hidden">
                <div>
                  <dt className="text-[0.65rem] uppercase tracking-[0.12em] text-secondaryText">Timeline</dt>
                  <dd className="mt-1 font-medium text-primaryText">{project.timeline}</dd>
                </div>
                <div>
                  <dt className="text-[0.65rem] uppercase tracking-[0.12em] text-secondaryText">Type</dt>
                  <dd className="mt-1 font-medium text-primaryText">{project.projectType}</dd>
                </div>
              </dl>

              <p className="mt-4 text-sm text-secondaryText sm:hidden">
                {project.outcome}
              </p>

              <dl className="mt-6 hidden gap-4 text-sm leading-relaxed text-secondaryText sm:grid sm:grid-cols-2 lg:grid-cols-5">
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">Client Goal</dt>
                  <dd className="mt-2">{project.context}</dd>
                </div>
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">Challenge</dt>
                  <dd className="mt-2">{project.problem}</dd>
                </div>
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">What We Changed</dt>
                  <dd className="mt-2">{project.solution}</dd>
                </div>
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">What We Delivered</dt>
                  <dd className="mt-2">{project.delivered.join("; ")}</dd>
                </div>
                <div>
                  <dt className="font-heading text-xs uppercase tracking-[0.16em] text-primaryText">Business Outcome</dt>
                  <dd className="mt-2 text-primaryText">{project.outcome}</dd>
                </div>
              </dl>

              <details className="work-tech-disclosure mt-5 hidden rounded-2xl px-4 py-3 text-sm text-secondaryText sm:block">
                <summary className="work-tech-disclosure__summary">Technology Used</summary>
                <p className="mt-2">{project.technologies.join(" • ")}</p>
              </details>

              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-secondaryText sm:hidden">
                {project.impact.slice(0, 2).map((point) => (
                  <li key={point} className="inline-flex items-center gap-2 font-medium text-primaryText">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 hidden flex-wrap gap-x-6 gap-y-2 text-sm text-secondaryText sm:flex">
                {project.impact.map((point) => (
                  <li key={point} className="inline-flex items-center gap-2 font-medium text-primaryText">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-glow mt-5 inline-flex min-h-10 items-center justify-center rounded-full border border-accent/22 bg-accent px-5 text-sm font-medium text-white transition hover:bg-accent/95 sm:mt-6"
              >
                {project.ctaLabel}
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
            Every project is measured against speed, reliability, and client growth outcomes.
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