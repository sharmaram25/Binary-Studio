import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { ArrowRight, Check } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { faqs } from "@/lib/faqs";
import { costFactors } from "@/lib/how-we-work";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { services, stack } from "@/lib/services";
import { pageMetadata, primaryCta, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Website & Web App Development Services",
  description:
    "Website design and development, web apps, online stores, mobile and Windows apps, and AI. One accountable studio, and a fixed quote in writing before any work starts.",
  path: "/capabilities/",
});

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

      <PageIntro title="What we can build for you.">
        From a company website to the software your team relies on every day, planned, designed and
        built by one accountable studio.
      </PageIntro>

      <section aria-label="Services" className="container-page">
        {services.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:gap-8 md:py-16"
          >
            <h2 className="heading text-h3 md:col-span-5 md:text-[2.5rem]">{service.title}</h2>
            <div className="md:col-span-6 md:col-start-7">
              <p className="text-lg leading-relaxed">{service.detail}</p>
              <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3 border-t border-line py-3.5 text-muted">
                    <Check className="mt-1 h-4 w-4 flex-none text-signal" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`${primaryCta.href}?${new URLSearchParams(service.projectTypes.map((type) => ["type", type]))}`}
                  className="btn btn-primary"
                >
                  <Roll>Get a quote for this</Roll> <ArrowRight />
                </Link>
                {service.example && (
                  <Link href={service.example.href} className="btn btn-secondary">
                    <Roll>{service.example.label}</Roll>
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="cost-heading" className="section mt-[calc(var(--section)*0.5)] bg-night text-paper">
        <div className="container-page">
          <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="cost-heading" className="heading text-h2 md:col-span-6">
              What affects the price.
            </h2>
            <p className="lede !text-night-muted md:col-span-5 md:col-start-8">
              Every project is quoted individually, and these four things make the biggest
              difference. Once you have your quote, the price is fixed in writing.
            </p>
          </Reveal>
          <dl className="mt-12 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8">
            {costFactors.map((item) => (
              <Reveal key={item.title} className="border-t border-night-line pt-6">
                <dt className="title text-xl">{item.title}</dt>
                <dd className="mt-3 leading-relaxed text-night-muted">{item.body}</dd>
              </Reveal>
            ))}
          </dl>
          <Link href={primaryCta.href} className="btn btn-light mt-12 md:mt-16">
            <Roll>{primaryCta.label}</Roll> <ArrowRight />
          </Link>
        </div>
      </section>

      <section aria-labelledby="stack-heading" className="container-page section">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 id="stack-heading" className="heading text-h2">
              Built with proven tools.
            </h2>
            <p className="lede mt-6 max-w-md">
              We choose widely used technology, so your project is easy to maintain and any good
              developer can pick it up later.
            </p>
          </Reveal>
          <dl className="border-b border-line md:col-span-6 md:col-start-7">
            {stack.map((row) => (
              <div key={row.group} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[9rem_1fr]">
                <dt className="text-muted">{row.group}</dt>
                <dd className="leading-relaxed">{row.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="container-page">
        <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-12 md:pt-16">
          <Reveal className="md:col-span-5">
            <h2 id="faq-heading" className="heading text-h2">
              Common questions.
            </h2>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7">
            <FaqList faqs={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
