import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ArchitectureIcon, CheckIcon, ClockIcon, DeveloperIcon, ShieldIcon } from "@/components/system-icons";
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon, PortfolioIcon } from "@/components/social-icons";

export const metadata: Metadata = {
  title: "Start a Conversation",
};

const channels = [
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ram-sharma-20rs02",
    href: "https://www.linkedin.com/in/ram-sharma-20rs02/",
    icon: LinkedInIcon,
    iconClass: "text-[#0A66C2]",
    hint: "For quick collaboration context",
  },
  {
    label: "GitHub",
    value: "github.com/sharmaram25",
    href: "https://github.com/sharmaram25",
    icon: GitHubIcon,
    iconClass: "text-[#171515]",
    hint: "For engineering depth and code quality",
  },
  {
    label: "Instagram",
    value: "instagram.com/ramsharma.25",
    href: "https://www.instagram.com/ramsharma.25",
    icon: InstagramIcon,
    iconClass: "text-[#E1306C]",
    hint: "General studio updates",
  },
  {
    label: "Portfolio",
    value: "portfolio-ram-sharma.netlify.app",
    href: "https://portfolio-ram-sharma.netlify.app/",
    icon: PortfolioIcon,
    iconClass: "text-accent",
    hint: "Browse detailed projects and product work",
  },
];

const engagementSignals = [
  "Technical response within 24 hours",
  "Focused discovery around business and system goals",
  "Clear technical roadmap before implementation",
];

const processSignals = [
  {
    title: "1. Context",
    detail: "Share product stage, current stack, and target outcomes.",
    icon: ArchitectureIcon,
  },
  {
    title: "2. Direction",
    detail: "Get a practical system path with priorities and technical trade-offs.",
    icon: CheckIcon,
  },
  {
    title: "3. Execution",
    detail: "Start implementation with founder-led engineering oversight.",
    icon: DeveloperIcon,
  },
];

const trustSignals = [
  {
    title: "Founder-led communication",
    icon: DeveloperIcon,
  },
  {
    title: "Confidential by default",
    icon: ShieldIcon,
  },
  {
    title: "Measured delivery",
    icon: CheckIcon,
  },
];

export default function ContactPage() {
  return (
    <section className="py-4 md:py-8">
      <Reveal>
        <p className="font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">
          Start a Conversation
        </p>
        <h1 className="mt-4 max-w-4xl font-heading text-[clamp(2rem,5vw,3.6rem)] leading-[1.08] tracking-tight text-primaryText">
          Let&apos;s shape your next system.
        </h1>
        <p className="mt-5 max-w-2xl text-base text-secondaryText sm:text-lg">
          Share what you are building. Get a direct technical response with clear next steps.
        </p>
      </Reveal>

      <div className="mt-10 grid items-stretch gap-5 lg:mt-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <a
            href="mailto:sharmaram2504@gmail.com"
            className="interactive-card group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white/84 p-6 sm:p-8"
          >
            <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-accent/12 blur-2xl transition duration-300 group-hover:bg-accent/20" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/8 px-3 py-1 text-xs text-accent">
                <MailIcon className="h-4 w-4" />
                Primary Channel
              </div>

              <h2 className="mt-6 font-heading text-2xl tracking-tight text-primaryText sm:text-3xl">
                sharmaram2504@gmail.com
              </h2>

              <p className="mt-3 max-w-xl text-sm text-secondaryText sm:text-base">
                Email is the fastest and best way to start. Share product context, technical goals,
                and current challenges.
              </p>

              <span className="button-glow mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-accent/24 bg-accent px-5 text-sm font-medium text-white transition group-hover:bg-accent/95">
                Open Mail App
              </span>
            </div>
          </a>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <aside className="surface h-full rounded-3xl p-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Open for selected projects
            </div>

            <p className="mt-5 flex items-center gap-2 text-sm text-primaryText">
              <ClockIcon className="h-8 w-8" />
              Typical first response in 24 hours.
            </p>

            <ul className="mt-5 space-y-3">
              {engagementSignals.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-secondaryText">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {trustSignals.map((item) => (
                <span key={item.title} className="data-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] text-primaryText">
                  <item.icon className="h-5 w-5" />
                  {item.title}
                </span>
              ))}
            </div>
          </aside>
        </Reveal>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4">
        {channels.map((channel, index) => (
          <Reveal key={channel.label} delay={0.12 + index * 0.05}>
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-card group relative flex min-h-40 flex-col justify-between rounded-3xl border border-black/8 bg-white/84 p-5"
            >
              <div>
                <channel.icon className={`h-7 w-7 ${channel.iconClass}`} />
                <p className="mt-4 font-heading text-lg tracking-tight text-primaryText">{channel.label}</p>
                <p className="mt-1 text-sm text-secondaryText">{channel.value}</p>
                <p className="mt-2 text-xs text-secondaryText">{channel.hint}</p>
              </div>
              <span className="mt-4 inline-flex items-center text-xs text-accent transition group-hover:translate-x-0.5">
                Open profile
                <span className="ml-1">→</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3 lg:mt-10">
        {processSignals.map((item, index) => (
          <Reveal key={item.title} delay={0.18 + index * 0.05}>
            <article className="soft-card surface rounded-3xl p-5 sm:p-6">
              <item.icon className="mb-4" />
              <p className="font-heading text-lg tracking-tight text-primaryText">{item.title}</p>
              <p className="mt-2 text-sm text-secondaryText">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}