import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import {
  ApiIcon,
  ArchitectureIcon,
  CheckIcon,
  DeployIcon,
  DeveloperIcon,
  PerformanceIcon,
  ScaleIcon,
  ShieldIcon,
  WorkflowIcon,
} from "@/components/system-icons";

export const metadata: Metadata = {
  title: "Capabilities",
};

const philosophy = [
  {
    title: "Structure over shortcuts",
    detail: "Systems are designed for maintainability, not temporary convenience.",
    icon: ArchitectureIcon,
  },
  {
    title: "Performance over decoration",
    detail: "Every build prioritizes responsiveness, stability, and runtime efficiency.",
    icon: PerformanceIcon,
  },
  {
    title: "Scalability over quick fixes",
    detail: "Architecture is built to grow with product and business complexity.",
    icon: ScaleIcon,
  },
];

const stackMatrix = [
  {
    title: "Full Stack Web",
    icon: DeveloperIcon,
    tools: ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "Express", "PostgreSQL", "MongoDB", "Redis", "GraphQL"],
  },
  {
    title: "Data Systems",
    icon: WorkflowIcon,
    tools: ["ETL / ELT", "Real-Time Pipelines", "Kafka", "ClickHouse", "BigQuery", "Snowflake", "Analytics Layers"],
  },
  {
    title: "AI / ML",
    icon: ApiIcon,
    tools: ["LLM Integrations", "RAG Systems", "Embeddings", "Vector Databases", "Model Serving", "Evaluation Workflows"],
  },
  {
    title: "Android & Mobile",
    icon: DeployIcon,
    tools: ["Kotlin", "Jetpack Compose", "React Native", "Offline-First Data", "Push Infrastructure"],
  },
  {
    title: "Cloud & DevOps",
    icon: ShieldIcon,
    tools: ["Vercel", "Docker", "CI/CD", "Infrastructure as Code", "Monitoring", "Alerting", "Zero-Downtime Deployments"],
  },
  {
    title: "Engineering Quality",
    icon: CheckIcon,
    tools: ["System Design", "Performance Budgets", "Security Reviews", "Load Testing", "Architecture Audits", "Release Controls"],
  },
];

const executionModel = [
  "Requirements and system context mapping",
  "Architecture blueprint and implementation strategy",
  "Production-grade development with review gates",
  "Performance and reliability hardening",
  "Deployment, observability, and iteration support",
];

export default function CapabilitiesPage() {
  return (
    <section className="py-4 md:py-8">
      <Reveal>
        <p className="font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">Capabilities</p>
        <h1 className="mt-4 max-w-5xl font-heading text-[clamp(2rem,5vw,3.8rem)] leading-[1.08] tracking-tight text-primaryText">
          Multi-domain engineering.
          <br />
          One production-grade system mindset.
        </h1>
        <p className="mt-5 max-w-3xl text-base text-secondaryText sm:text-lg">
          From full stack web to AI/ML, data, and Android systems, Binary Studio delivers architecture-led builds designed for speed, scale, and reliability.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3">
        {philosophy.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.06}>
            <article className="soft-card surface rounded-3xl p-6">
              <item.icon className="mb-4" />
              <h2 className="font-heading text-xl tracking-tight text-primaryText">{item.title}</h2>
              <p className="mt-2 text-sm text-secondaryText">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.14} className="mt-8 lg:mt-10">
        <article className="system-panel rounded-3xl p-6 sm:p-8">
          <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Technology Stack Matrix</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {stackMatrix.map((group, index) => (
              <Reveal key={group.title} delay={0.04 * index}>
                <section className="rounded-2xl border border-black/8 bg-white/75 p-4">
                  <group.icon className="mb-3" />
                  <h3 className="font-heading text-sm uppercase tracking-[0.14em] text-primaryText">{group.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.tools.map((item) => (
                      <span key={item} className="data-chip rounded-full px-3 py-1.5 text-xs text-primaryText">
                        {item}
                      </span>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </article>
      </Reveal>

      <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <article className="surface rounded-3xl p-6 sm:p-8">
            <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Execution Model</p>
            <ul className="mt-4 space-y-3">
              {executionModel.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-primaryText sm:text-base">
                  <span className="section-title-dot mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-4">
          <article className="surface rounded-3xl p-6 sm:p-8">
            <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Next Step</p>
            <h2 className="mt-3 font-heading text-2xl tracking-tight text-primaryText">Discuss your system goals.</h2>
            <p className="mt-3 text-sm text-secondaryText sm:text-base">
              Share your current architecture and target outcomes. Get a concise technical direction in the first response.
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
    </section>
  );
}