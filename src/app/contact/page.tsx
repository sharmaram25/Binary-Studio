import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { EmailText } from "@/components/ui/email-text";
import { ArrowUpRight, LinkedIn } from "@/components/ui/icons";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Project Enquiries",
  description: `Start your website or web app project with Binary Studio. Every enquiry gets a personal reply from the founder within ${site.responseTime}.`,
  path: "/contact/",
});

const nextSteps = [
  {
    when: `Within ${site.responseTime}`,
    title: "A personal reply",
    body: `${site.founder.name} reads every enquiry and replies with questions or a first view on the approach.`,
  },
  {
    when: "Next",
    title: "A short call",
    body: "We get to know the business, the goals and the constraints before proposing anything.",
  },
  {
    when: "After the call",
    title: "A written proposal",
    body: "Scope, timeline and cost in plain English. You decide in your own time, with no pressure.",
  },
];

const iconLink =
  "grid h-10 w-10 place-items-center rounded-full border border-line-strong transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper";

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Binary Studio",
            url: `${site.url}/contact/`,
            mainEntity: { "@id": `${site.url}/#organization` },
          },
          breadcrumbJsonLd([{ name: "Contact", path: "/contact/" }]),
        ])}
      />
      <section className="container-page pb-14 pt-12 md:pb-20 md:pt-20">
        <p className="eyebrow motion-safe:animate-fade-in">Contact</p>
        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
          <h1 className="display text-h1 md:col-span-8">
            <span className="mask-line">
              <span>Tell us what</span>
            </span>
            <span className="mask-line" style={{ "--line": 1 } as CSSProperties}>
              <span>you’re building.</span>
            </span>
          </h1>
          <p className="lede md:col-span-4 motion-safe:animate-fade-up" style={{ animationDelay: "300ms" }}>
            A few details are all it takes. Every enquiry is answered by the founder, never a sales team.
          </p>
        </div>
      </section>

      <section
        aria-label="Enquiry"
        className="container-page pb-[var(--section)] motion-safe:animate-fade-up"
        style={{ animationDelay: "400ms" }}
      >
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-[1.5rem] border border-line bg-card p-6 shadow-[0_30px_80px_-50px_rgb(18_18_17/0.35)] sm:p-10 lg:col-span-7 lg:p-12">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5">
            <div className="flex flex-col gap-4 lg:sticky lg:top-28">
              <div className="rounded-[1.5rem] bg-night p-6 text-paper sm:p-10">
                <p className="meta !text-night-muted">Prefer email?</p>
                <a
                  href={`mailto:${site.email}`}
                  className="heading mt-4 block text-[clamp(1.5rem,2.4vw,2rem)] !leading-[1.15]"
                >
                  <span className="hover-link">
                    <EmailText email={site.email} />
                  </span>
                </a>
                <div className="mt-6">
                  <CopyEmail email={site.email} tone="dark" />
                </div>

                <div className="mt-10 border-t border-night-line pt-8">
                  <p className="meta !text-night-muted">What happens next</p>
                  <ol className="relative mt-6">
                    <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-night-line" />
                    {nextSteps.map((step, i) => (
                      <li key={step.title} className="relative pb-7 pl-8 last:pb-0">
                        <span
                          aria-hidden
                          className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 ${
                            i === 0 ? "border-signal-bright bg-signal-bright" : "border-night-muted bg-night"
                          }`}
                        />
                        <p className="meta !text-night-muted">{step.when}</p>
                        <p className="title mt-1 text-lg">{step.title}</p>
                        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-night-muted">{step.body}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-[1.5rem] border border-line bg-card p-6">
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="grid h-12 w-12 flex-none place-items-center rounded-full bg-ink font-medium text-paper"
                  >
                    RS
                  </span>
                  <div>
                    <p className="font-medium">{site.founder.name}</p>
                    <p className="text-sm text-muted">{site.founder.role}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a
                    href={site.founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.founder.name} on LinkedIn`}
                    className={iconLink}
                  >
                    <LinkedIn className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={site.founder.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.founder.name}’s portfolio`}
                    className={iconLink}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
