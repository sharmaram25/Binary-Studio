import type { Metadata } from "next";
import { CtaSection } from "@/components/cta-section";
import { Reveal } from "@/components/reveal";
import { PageIntro } from "@/components/page-intro";
import { Check, Plus } from "@/components/ui/icons";
import { services, stack } from "@/lib/services";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Website & Web App Development Services",
  description:
    "Website design and development, custom web apps, online stores, mobile apps and AI features. Planned, designed and built end to end by one founder-led studio.",
  path: "/capabilities/",
});

const principles = [
  {
    title: "Speed is a feature",
    body: "Slow sites lose customers. Every build has a performance budget and is tested on mid-range phones, not just fast laptops.",
  },
  {
    title: "Built to be maintained",
    body: "Clean, documented code on mainstream tools, so you’re never locked in and any good developer can pick it up later.",
  },
  {
    title: "Plain English, always",
    body: "You’ll understand every decision and the reason behind it. If something doesn’t fit the budget, you’ll hear it early, with alternatives.",
  },
];

const faqs = [
  {
    q: "How much does a project cost?",
    a: "Every project is quoted individually after a first conversation. You receive a written estimate before any work begins, and you’re never billed beyond what was agreed.",
  },
  {
    q: "How long will it take?",
    a: "Most websites launch in one to three weeks. Online stores and larger platforms take four to six. Your timeline is set out in the estimate, and you’re kept updated against it at every stage.",
  },
  {
    q: "Who will I be working with?",
    a: `${site.founder.name}, the founder, from the first call to launch and beyond. Every project is scoped, designed and built under direct founder ownership, with one point of contact throughout.`,
  },
  {
    q: "Do you work with clients remotely?",
    a: "Yes. Most of our clients are remote. We work across time zones, with regular updates by email and video calls scheduled around you.",
  },
  {
    q: "Will I own the website and the code?",
    a: "Yes. Once the project is paid for, the code, design files and accounts are yours outright. Everything is built on standard tools, so you’re never locked in.",
  },
  {
    q: "What happens after launch?",
    a: "We monitor the launch, resolve anything that comes up and remain available for updates and new features. Ongoing support is tailored to what your business needs.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Web design and development",
      provider: { "@id": `${site.url}/#organization` },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title, description: service.summary },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([jsonLd, breadcrumbJsonLd([{ name: "Services", path: "/capabilities/" }])])}
      />

      <PageIntro eyebrow="Services" title="What we build, and how.">
        From a company website to the software your team relies on every day. Planned, designed
        and built by one studio that answers for all of it.
      </PageIntro>

      <section aria-label="Services" className="container-page">
        {services.map((service, i) => (
          <Reveal
            key={service.slug}
            as="article"
            id={service.slug}
            className="grid scroll-mt-28 gap-8 border-t border-line py-14 md:grid-cols-12 md:py-20"
          >
            <div className="md:col-span-5">
              <p className="meta">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="heading text-h3 mt-5 md:text-[2.75rem]">{service.title}</h2>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <p className="text-lg leading-relaxed">{service.detail}</p>
              <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3 border-t border-line py-3.5 text-muted">
                    <Check className="mt-1 h-4 w-4 flex-none text-signal" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>

      <section aria-labelledby="principles-heading" className="section mt-[calc(var(--section)*0.5)] bg-night text-paper">
        <div className="container-page">
          <Reveal className="max-w-4xl">
            <p className="eyebrow !text-night-muted">How we work</p>
            <h2 id="principles-heading" className="heading text-h2 mt-5">
              Standards we hold on every project.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-8">
            {principles.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="border-t border-night-line pt-8">
                <span className="meta !text-signal-bright">0{i + 1}</span>
                <h3 className="title mt-6 text-xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-night-muted">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="stack-heading" className="container-page section">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow">Tools</p>
            <h2 id="stack-heading" className="heading text-h2 mt-5">
              Proven, mainstream technology.
            </h2>
            <p className="lede mt-6 max-w-md">
              Chosen for stability and a deep talent pool, so your product is easy to maintain and grow. Never for novelty.
            </p>
          </Reveal>
          <dl className="border-b border-line md:col-span-6 md:col-start-7">
            {stack.map((row) => (
              <Reveal key={row.group} className="grid gap-3 border-t border-line py-7 sm:grid-cols-[9rem_1fr]">
                <dt className="meta pt-1">{row.group}</dt>
                <dd className="text-lg leading-relaxed">{row.items.join(", ")}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="container-page">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-heading" className="heading text-h2 mt-5">
              Common questions.
            </h2>
          </Reveal>
          <div className="border-b border-line md:col-span-6 md:col-start-7">
            {faqs.map((faq) => (
              <Reveal key={faq.q}>
                <details className="faq group border-t border-line">
                  <summary className="flex items-center justify-between gap-6 py-6 text-lg font-medium transition-colors duration-300 hover:text-muted">
                    {faq.q}
                    <span className="grid h-9 w-9 flex-none place-items-center rounded-full border border-line-strong transition-colors duration-300 group-open:border-ink group-open:bg-ink group-open:text-paper">
                      <Plus className="faq-icon h-4 w-4" />
                    </span>
                  </summary>
                  <p className="max-w-xl pb-8 pr-12 leading-relaxed text-muted">{faq.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
