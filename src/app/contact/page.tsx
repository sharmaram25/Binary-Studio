import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ArchitectureIcon, CheckIcon, DeveloperIcon } from "@/components/system-icons";
import { LinkedInIcon, MailIcon, PortfolioIcon } from "@/components/social-icons";

export const metadata: Metadata = {
  title: "Start a Conversation",
};

const businessEmail = "studiobinary.dev@gmail.com";

const founderLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ram-sharma-20rs02/",
    icon: LinkedInIcon,
    iconClass: "text-[#0A66C2]",
    description: "Professional background, roles, and collaboration context.",
  },
  {
    label: "Portfolio",
    href: "https://portfolio-ram-sharma.netlify.app/",
    icon: PortfolioIcon,
    iconClass: "text-accent",
    description: "Selected case studies and shipped product work.",
  },
];

const founderHighlights = [
  "Founder-led product engineering",
  "Architecture-first technical decisions",
  "Hands-on execution from planning to launch",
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

export default function ContactPage() {
  return (
    <section className="py-4 md:py-8">
      <Reveal>
        <p className="font-heading text-xs uppercase tracking-[0.22em] text-secondaryText">
          Get in Touch
        </p>
        <h1 className="mt-4 max-w-4xl font-heading text-[clamp(2rem,5vw,3.6rem)] leading-[1.08] tracking-tight text-primaryText">
          Let&apos;s shape your next system.
        </h1>
        <p className="mt-5 max-w-2xl text-base text-secondaryText sm:text-lg">
          Share what you are building. Get a direct technical response with clear next steps.
        </p>
      </Reveal>

      {/* Company Contact Section */}
      <div className="mt-12 md:mt-16">
        <Reveal>
          <h2 className="font-heading text-2xl tracking-tight text-primaryText sm:text-3xl">
            Company Inquiries
          </h2>
          <p className="mt-2 text-secondaryText">
            For business and partnership inquiries.
          </p>
        </Reveal>

        <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <a
              href={`mailto:${businessEmail}`}
              className="interactive-card group relative flex h-full min-h-[12.5rem] flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white/84 p-5 sm:min-h-[16rem] sm:p-8"
            >
              <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-accent/12 blur-2xl transition duration-300 group-hover:bg-accent/20" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/8 px-3 py-1 text-xs text-accent">
                  <MailIcon className="h-4 w-4" />
                  General Inquiries
                </div>

                <h3 className="mt-6 break-words font-heading text-2xl tracking-tight text-primaryText sm:text-3xl">
                  {businessEmail}
                </h3>

                <p className="mt-3 text-sm text-secondaryText sm:max-w-xl sm:text-base">
                  Partnerships, collaborations, and general business inquiries.
                </p>

                <span className="button-glow mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-accent/24 bg-accent px-5 text-sm font-medium text-white transition group-hover:bg-accent/95">
                  Send Inquiry
                </span>
              </div>
            </a>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
            <aside className="surface h-full rounded-3xl p-5 sm:p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Response within 48 hours
              </div>

              <ul className="mt-5 space-y-3">
                <li className="flex items-start gap-2 text-sm text-secondaryText">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>Professional service inquiries</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-secondaryText">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>Partnership opportunities</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-secondaryText">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>Media and press inquiries</span>
                </li>
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>

      {/* Founder Section */}
      <div className="mt-16 border-t border-black/8 pt-16 md:mt-20 md:pt-20">
        <Reveal>
          <h2 className="font-heading text-2xl tracking-tight text-primaryText sm:text-3xl">
            Direct with Founder
          </h2>
          <p className="mt-2 text-secondaryText">
            Learn more about the founder and connect through professional channels.
          </p>
        </Reveal>

        <Reveal className="mt-8">
          <section className="surface relative overflow-hidden rounded-3xl border border-black/8 bg-white/84 p-6 sm:p-8">
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/10 blur-2xl" />

            <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center">
              <article className="lg:col-span-7">
                <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1 text-xs uppercase tracking-[0.14em] text-secondaryText">
                  Founder Profile
                </span>

                <h3 className="mt-5 font-heading text-3xl tracking-tight text-primaryText sm:text-4xl">
                  Ram Sharma
                </h3>

                <p className="mt-3 max-w-2xl text-sm text-secondaryText sm:text-base">
                  Building high-performance digital products with a strong focus on systems,
                  scalability, and business outcomes.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {founderHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-primaryText">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {founderLinks.map((link, index) => (
                  <Reveal key={link.label} delay={0.06 + index * 0.06}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-card group relative flex min-h-[10.5rem] flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-white p-5"
                    >
                      <div className="absolute -right-7 -top-7 h-24 w-24 rounded-full bg-accent/10 blur-2xl transition duration-300 group-hover:bg-accent/20" />
                      <div className="relative">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white">
                          <link.icon className={`h-6 w-6 ${link.iconClass}`} />
                        </div>

                        <h4 className="mt-4 font-heading text-xl tracking-tight text-primaryText">
                          {link.label}
                        </h4>
                        <p className="mt-2 text-sm text-secondaryText">{link.description}</p>
                      </div>

                      <span className="relative mt-5 inline-flex items-center text-sm text-accent transition group-hover:translate-x-0.5">
                        Visit Profile
                        <span className="ml-1">→</span>
                      </span>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

      </div>

      {/* Process Section */}
      <div className="mt-16 border-t border-black/8 pt-16 md:mt-20 md:pt-20">
        <Reveal>
          <h2 className="font-heading text-2xl tracking-tight text-primaryText sm:text-3xl">
            Our Process
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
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
      </div>
    </section>
  );
}