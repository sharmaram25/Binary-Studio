import Link from "next/link";
import { LogoMark } from "@/components/brand/logo";
import { Reveal } from "@/components/reveal";
import {
  ApiIcon,
  DeveloperIcon,
  PerformanceIcon,
  ScaleIcon,
  ShieldIcon,
  WorkflowIcon,
} from "@/components/system-icons";

const proofSignals = [
  {
    value: "<120ms",
    label: "P95 Service Latency",
    icon: PerformanceIcon,
  },
  {
    value: "99.95%",
    label: "Reliability Benchmarks",
    icon: ShieldIcon,
  },
  {
    value: "10x",
    label: "Scale Headroom",
    icon: ScaleIcon,
  },
];

const processFlow = ["Understand", "Architect", "Build", "Harden", "Deploy"];

const founderSignals = [
  {
    value: "24h",
    label: "First Technical Response",
  },
  {
    value: "100%",
    label: "Founder Oversight",
  },
  {
    value: "0 handoff",
    label: "Core Delivery Path",
  },
];

const founderFocusCards = [
  {
    title: "Architecture Depth",
    detail: "Clear, scalable technical decisions from day one.",
    icon: WorkflowIcon,
  },
  {
    title: "Performance Discipline",
    detail: "Budgets, profiling, and measurable speed outcomes.",
    icon: PerformanceIcon,
  },
  {
    title: "Reliability Mindset",
    detail: "Production hardening with operational confidence.",
    icon: ShieldIcon,
  },
  {
    title: "Scale Readiness",
    detail: "Systems shaped for growth, not short-lived patches.",
    icon: ScaleIcon,
  },
];

const storyPillars = [
  {
    title: "Shared Engineering Craft",
    detail: "A focused group of passionate developers working in harmony around system quality.",
    icon: WorkflowIcon,
  },
  {
    title: "Diverse Skill Sets",
    detail: "Full stack, AI/ML, data systems, and mobile expertise aligned under one execution model.",
    icon: ApiIcon,
  },
  {
    title: "Impact-Driven Builds",
    detail: "Every release is aimed at real product impact, measurable outcomes, and long-term value.",
    icon: ShieldIcon,
  },
];

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[68vh] flex-col justify-center">
        <div className="pointer-events-none absolute right-4 top-8 opacity-[0.14] sm:right-6 sm:top-10 sm:opacity-[0.12] lg:right-6 lg:top-1/2 lg:-translate-y-1/2 lg:opacity-[0.11]">
          <LogoMark className="h-24 w-24 sm:h-32 sm:w-32 lg:h-64 lg:w-64" title="Binary Studio watermark" />
        </div>

        <div className="relative z-10">
          <Reveal>
            <p className="mb-4 font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">
              Founder-Led Engineering Studio
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="max-w-4xl font-heading text-[clamp(2.2rem,6vw,4.8rem)] leading-[1.05] tracking-tight text-primaryText">
              Engineered Systems.
              <br />
              Built to Scale.
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-8 max-w-2xl text-base text-secondaryText sm:text-lg">
              Founder-led engineering studio building high-performance digital systems across web,
              AI/ML, data, and Android.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/work"
              className="button-glow inline-flex min-h-11 items-center justify-center rounded-full border border-accent/20 bg-accent px-6 text-sm font-medium text-white transition hover:bg-accent/95"
            >
              View Work
            </Link>
            <Link
              href="/contact"
              className="button-glow inline-flex min-h-11 items-center justify-center rounded-full border border-black/10 bg-white/75 px-6 text-sm font-medium text-primaryText transition hover:border-accent/40"
            >
              Start a Conversation
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="grid items-start gap-6 border-t border-black/6 py-12 md:grid-cols-12 md:gap-8 md:py-20">
        <Reveal className="md:col-span-5">
          <article className="founder-profile-card rounded-3xl p-6 sm:p-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/18 bg-accent/7 px-3 py-1 text-xs text-accent">
              <DeveloperIcon className="h-6 w-6" />
              <span>Founder-Led Delivery</span>
            </div>

            <p className="font-heading text-2xl tracking-tight text-primaryText">Ram Sharma</p>
            <p className="mt-1 text-sm text-secondaryText">Founder · Full Stack Engineer · Systems Builder</p>

            <p className="mt-5 text-sm text-secondaryText sm:text-base">
              Direct ownership from architecture to production. Every engagement is designed
              to balance speed, engineering quality, and long-term maintainability.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {founderSignals.map((item) => (
                <div key={item.label} className="founder-signal rounded-2xl p-3">
                  <p className="font-heading text-lg leading-none tracking-tight text-primaryText">{item.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-secondaryText">{item.label}</p>
                </div>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-7">
          <article className="founder-system-card rounded-3xl p-6 sm:p-8">
            <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">How founder-led execution stands out</p>
            <p className="mt-4 text-base text-primaryText sm:text-lg">
              Binary Studio combines focused technical leadership with structured execution.
              The result is a delivery model that stays fast, precise, and resilient as complexity grows.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {founderFocusCards.map((item) => (
                <article key={item.title} className="founder-focus-tile rounded-2xl p-4">
                  <item.icon className="mb-3" />
                  <p className="font-heading text-lg tracking-tight text-primaryText">{item.title}</p>
                  <p className="mt-1.5 text-sm text-secondaryText">{item.detail}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {processFlow.map((item) => (
                <span key={item} className="data-chip rounded-full px-3 py-1 text-xs text-primaryText">
                  {item}
                </span>
              ))}
            </div>
          </article>
        </Reveal>
      </section>

      <section className="space-y-6 border-t border-black/6 py-12 md:py-16">
        <Reveal>
          <p className="font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">
            <span className="section-title-dot mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
            Our Story
          </p>
          <h2 className="mt-3 max-w-4xl font-heading text-[clamp(1.6rem,4.2vw,2.8rem)] leading-[1.12] tracking-tight text-primaryText">
            Founder-led at the core, powered by a collaborative group of builders.
          </h2>
          <p className="mt-4 max-w-3xl text-base text-secondaryText sm:text-lg">
            Binary Studio began with a simple belief: engineered systems can create meaningful
            digital impact when creativity and technical rigor move together. Ram leads every
            engagement directly, supported by a flexible group of developers with diverse skill sets.
          </p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-3">
          {storyPillars.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="soft-card surface rounded-3xl p-5 sm:p-6">
                <item.icon className="mb-4" />
                <p className="font-heading text-xl tracking-tight text-primaryText">{item.title}</p>
                <p className="mt-2 text-sm text-secondaryText">{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">
            <span className="section-title-dot mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
            Expertise Snapshot
          </p>
          <h2 className="mt-3 max-w-3xl font-heading text-[clamp(1.6rem,4.2vw,2.8rem)] leading-[1.12] tracking-tight text-primaryText">
            Built for performance, reliability, and long-term scale.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="surface rounded-3xl p-6 sm:p-8">
            <p className="max-w-3xl text-base text-secondaryText sm:text-lg">
              Explore the dedicated capabilities page for complete philosophy,
              full technology stack coverage, and execution model across web,
              AI/ML, data systems, and Android.
            </p>
            <Link
              href="/capabilities"
              className="button-glow mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-accent/20 bg-accent px-6 text-sm font-medium text-white transition hover:bg-accent/95"
            >
              View Capabilities
            </Link>
          </article>
        </Reveal>

        <Reveal delay={0.18}>
          <article className="system-panel rounded-3xl p-6 sm:p-8">
            <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Performance Snapshot</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {proofSignals.map((signal) => {
                const Icon = signal.icon;
                return (
                  <div key={signal.label} className="rounded-2xl border border-black/8 bg-white/75 p-4">
                    <Icon className="mb-3" />
                    <p className="font-heading text-2xl tracking-tight text-primaryText">{signal.value}</p>
                    <p className="mt-2 text-sm text-secondaryText">{signal.label}</p>
                  </div>
                );
              })}
            </div>
          </article>
        </Reveal>
      </section>
    </>
  );
}
