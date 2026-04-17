import Link from "next/link";
import { LogoMark } from "@/components/brand/logo";
import { Reveal } from "@/components/reveal";
import {
  PerformanceIcon,
  ScaleIcon,
  ShieldIcon,
  WorkflowIcon,
} from "@/components/system-icons";

const proofSignals = [
  {
    value: "<120ms",
    label: "P95 Response Latency",
    icon: PerformanceIcon,
  },
  {
    value: "99.95%",
    label: "Uptime Reliability",
    icon: ShieldIcon,
  },
  {
    value: "10x",
    label: "Scale Headroom",
    icon: ScaleIcon,
  },
];

const trustPillars = [
  {
    title: "Clear Senior Direction",
    detail: "Each engagement is led with practical technical judgment and decisive execution.",
    icon: WorkflowIcon,
  },
  {
    title: "Built for Growth",
    detail: "Systems are designed for performance now and structured to scale as demand increases.",
    icon: ScaleIcon,
  },
  {
    title: "Reliable Delivery",
    detail: "Strong quality standards, clean handoff, and dependable outcomes clients can trust.",
    icon: ShieldIcon,
  },
];

const heroTrustSignals = [
  {
    value: "20+",
    label: "Projects Delivered",
  },
  {
    value: "15+",
    label: "Client Engagements",
  },
  {
    value: "<24h",
    label: "First Technical Response",
  },
];

const heroCapabilities = ["Web Apps", "Mobile Apps", "AI Systems", "Custom Software"];

export default function Home() {
  return (
    <>
      <section className="home-hero relative flex min-h-[68vh] flex-col justify-center">
        <div className="home-hero__mark pointer-events-none absolute right-4 top-8 opacity-[0.14] sm:right-6 sm:top-10 sm:opacity-[0.12] lg:right-6 lg:top-1/2 lg:-translate-y-1/2 lg:opacity-[0.11]">
          <LogoMark className="h-24 w-24 sm:h-32 sm:w-32 lg:h-64 lg:w-64" title="Binary Studio watermark" />
        </div>

        <div className="relative z-10">
          <Reveal>
            <p className="home-hero__eyebrow mb-4 font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">
              Founder-Led Engineering Studio
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="home-hero__title max-w-4xl font-heading text-[clamp(2.2rem,6vw,4.8rem)] leading-[1.05] tracking-tight text-primaryText">
              Engineered Systems.
              <br />
              Built to Scale.
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="home-hero__trustline mt-8 max-w-2xl font-heading text-sm uppercase tracking-[0.12em] text-secondaryText sm:text-base">
              Trusted by founders building scalable products
            </p>
          </Reveal>

          <Reveal delay={0.16} className="mt-5 max-w-3xl">
            <ul className="hidden flex-wrap gap-2.5 sm:flex">
              {heroCapabilities.map((item) => (
                <li key={item} className="data-chip rounded-full px-4 py-2 text-sm font-medium text-primaryText">
                  {item}
                </li>
              ))}
            </ul>

            <div className="home-hero__capabilities-mobile sm:hidden">
              {heroCapabilities.map((item) => (
                <span key={item} className="home-hero__capability-badge">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="home-hero__actions mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/work"
              className="button-glow inline-flex min-h-11 items-center justify-center rounded-full border border-accent/20 bg-accent px-6 text-sm font-medium text-white transition hover:bg-accent/95"
            >
              View Work
            </Link>
            <Link
              href="/contact"
              className="home-hero__secondary-cta button-glow inline-flex min-h-11 items-center justify-center rounded-full border border-black/10 bg-white/75 px-6 text-sm font-medium text-primaryText transition hover:border-accent/40"
            >
              Start Your Project
            </Link>
          </Reveal>

          <Reveal delay={0.26} className="home-hero__metrics-wrap mt-8 max-w-4xl">
            <div className="hero-metric-strip home-hero__metrics">
              {heroTrustSignals.map((item) => (
                <div key={item.label} className="hero-metric-strip__item">
                  <p className="hero-metric-strip__value">{item.value}</p>
                  <p className="hero-metric-strip__label">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="my-10 border-t border-black/10 md:my-14" />

      <section className="py-12 md:py-16">
        <Reveal>
          <p className="font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">
            <span className="section-title-dot mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
            Why Clients Choose Binary Studio
          </p>
          <h2 className="mt-3 max-w-4xl font-heading text-[clamp(1.6rem,4.2vw,2.8rem)] leading-[1.12] tracking-tight text-primaryText">
            Premium execution, clear communication, and outcomes that hold in production.
          </h2>
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {trustPillars.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="soft-card surface rounded-3xl p-5 sm:p-6">
                <item.icon className="mb-4" />
                <p className="font-heading text-xl tracking-tight text-primaryText">{item.title}</p>
                <p className="mt-2 text-sm text-secondaryText">{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-6">
          <article className="rounded-3xl border border-accent/14 bg-[linear-gradient(145deg,rgba(79,70,229,0.08),rgba(255,255,255,0.94))] p-6 sm:p-8">
            <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Confidential Projects</p>
            <p className="mt-3 max-w-4xl text-sm text-secondaryText sm:text-base">
              Much of our work is private. We&apos;ve shipped systems across fintech, internal tools, and enterprise platforms that cannot be publicly disclosed.
              The same standards are applied to every engagement.
            </p>
          </article>
        </Reveal>
      </section>

      <section className="border-t border-black/6 py-12 md:py-16">
        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="surface rounded-3xl p-6 sm:p-8">
              <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Performance Snapshot</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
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

          <Reveal delay={0.08} className="lg:col-span-5">
            <article className="surface rounded-3xl p-6 sm:p-8">
              <p className="font-heading text-xs uppercase tracking-[0.18em] text-secondaryText">Start With Confidence</p>
              <h3 className="mt-3 font-heading text-2xl leading-tight tracking-tight text-primaryText">
                See selected case studies or discuss your build directly.
              </h3>
              <p className="mt-3 text-sm text-secondaryText sm:text-base">
                Get a practical recommendation, technical direction, and a clear execution path for your product.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/work"
                  className="button-glow inline-flex min-h-11 items-center justify-center rounded-full border border-accent/20 bg-accent px-6 text-sm font-medium text-white transition hover:bg-accent/95"
                >
                  View Case Studies
                </Link>
                <Link
                  href="/contact"
                  className="button-glow inline-flex min-h-11 items-center justify-center rounded-full border border-black/10 bg-white/75 px-6 text-sm font-medium text-primaryText transition hover:border-accent/40"
                >
                  Start a Conversation
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
