import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { FounderCard } from "@/components/founder-card";
import { PageIntro } from "@/components/page-intro";
import { EmailText } from "@/components/ui/email-text";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Get a Quote",
  description: `Tell Binary Studio about your website, online store or web app. You get a personal reply from the founder within ${site.responseTime}, then a fixed quote in writing.`,
  path: "/contact/",
});

const nextSteps = [
  {
    title: `A personal reply within ${site.responseTime}`,
    body: `${site.founder.name} reads every enquiry and replies with questions or a first view on the approach.`,
  },
  {
    title: "A short call",
    body: "We get to know your business, your goals and your constraints before proposing anything.",
  },
  {
    title: "A fixed quote in writing",
    body: "Scope, timeline and price in plain English. You decide in your own time.",
  },
];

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

      <PageIntro title="Tell us what you need.">
        A few lines are enough to start. The founder reads and answers every enquiry.
      </PageIntro>

      <section aria-label="Enquiry" className="container-page pb-[var(--section)]">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-[1.5rem] border border-line bg-card p-5 sm:p-10 lg:col-span-7 lg:p-12">
            <ContactForm />
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <div className="rounded-[1.5rem] bg-night p-6 text-paper sm:p-10">
              <h2 className="title text-xl">What happens next</h2>
              <ol className="mt-6 grid gap-6">
                {nextSteps.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[1.75rem_1fr]">
                    <span aria-hidden className="title text-lg text-signal-bright">
                      {i + 1}
                    </span>
                    <div>
                      <p className="title text-lg">{step.title}</p>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-night-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 border-t border-night-line pt-8">
                <p className="text-night-muted">Prefer email?</p>
                <a
                  href={`mailto:${site.email}`}
                  className="heading mt-3 block text-[clamp(1.25rem,1.9vw,1.625rem)] !leading-[1.2]"
                >
                  <span className="hover-link">
                    <EmailText email={site.email} />
                  </span>
                </a>
                <div className="mt-5">
                  <CopyEmail email={site.email} tone="dark" />
                </div>
              </div>
            </div>

            <FounderCard className="rounded-[1.5rem] border border-line bg-card p-6" />
          </aside>
        </div>
      </section>
    </>
  );
}
