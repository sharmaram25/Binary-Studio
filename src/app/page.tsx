import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaSection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { FounderCard } from "@/components/founder-card";
import { LoadReadout } from "@/components/load-readout";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { ArrowRight, Check } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { faqs } from "@/lib/faqs";
import { assurances, commitments, process } from "@/lib/how-we-work";
import { clientProjects, showcaseProjects } from "@/lib/projects";
import { services } from "@/lib/services";
import { primaryCta, site, stats } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const [featured, ...moreProjects] = clientProjects;

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="container-page pb-12 pt-8 md:pb-16 md:pt-16">
        <h1 className="display text-hero">
          Websites and <br />
          software you <br />
          can rely on.
        </h1>

        <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="lede max-w-xl">
              We design and build websites, online stores, and web, mobile and Windows apps for
              businesses, founders and professionals. You deal directly with the engineer who builds it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={primaryCta.href} className="btn btn-primary">
                <Roll>{primaryCta.label}</Roll> <ArrowRight />
              </Link>
              <Link href="/work" className="btn btn-secondary">
                <Roll>See our work</Roll>
              </Link>
            </div>
          </div>
          <ul className="grid gap-3 md:col-span-4 md:col-start-9">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Check className="h-4 w-4 flex-none text-signal" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Featured project ---------- */}
      <section aria-label="Featured project" className="container-page">
        <ProjectCard project={featured} size="large" eager as="h2" />
      </section>

      {/* ---------- Numbers ---------- */}
      <section aria-label="The studio in numbers" className="container-page mt-16 md:mt-24">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line py-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-muted">{stat.label}</dt>
              <dd className="display text-[clamp(2.5rem,4.5vw,4rem)]">
                {stat.value}
                {"unit" in stat && (
                  <span className="ml-2 font-sans text-base font-normal tracking-normal text-muted">{stat.unit}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- Services ---------- */}
      <section aria-labelledby="services-heading" className="container-page section">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:sticky md:top-32 md:col-span-5 md:self-start">
            <h2 id="services-heading" className="heading text-h2">
              What we build.
            </h2>
            <p className="lede mt-6 max-w-md">
              Tell us the problem you want solved and we’ll recommend an approach. If something
              won’t fit your budget, you’ll hear it early, with alternatives.
            </p>
            <Link href="/capabilities" className="btn btn-secondary mt-8">
              <Roll>Services in detail</Roll> <ArrowRight />
            </Link>
          </Reveal>

          <ul className="border-b border-line md:col-span-6 md:col-start-7">
            {services.map((service) => (
              <Reveal as="li" key={service.slug} className="border-t border-line">
                <Link href={`/capabilities#${service.slug}`} className="group grid grid-cols-[1fr_auto] gap-6 py-7 md:py-9">
                  <span>
                    <span className="title block text-2xl md:text-[1.75rem]">{service.title}</span>
                    <span className="mt-3 block max-w-md text-muted">{service.summary}</span>
                  </span>
                  <ArrowRight className="mt-2 h-5 w-5 text-faint transition-[color,translate] duration-200 group-hover:translate-x-1 group-hover:text-ink" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- More work ---------- */}
      <section aria-labelledby="work-heading" className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-12 md:pt-16">
          <h2 id="work-heading" className="heading text-h2">
            Client work.
          </h2>
          <Link href="/work" className="btn btn-secondary">
            <Roll>See all our work</Roll> <ArrowRight />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 md:grid-cols-2 md:gap-y-20">
          {moreProjects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Showcase ---------- */}
      <section aria-labelledby="showcase-heading" className="container-page mt-[var(--section)]">
        <Reveal className="grid gap-6 border-t border-line pt-12 md:grid-cols-12 md:items-end md:pt-16">
          <h2 id="showcase-heading" className="heading text-h2 md:col-span-6">
            What you could get.
          </h2>
          <p className="lede md:col-span-5 md:col-start-8">
            A platform demo, an online store and apps of our own, to show the range and quality you
            can expect from yours. The apps are free to download and try.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 md:grid-cols-2 md:gap-y-20">
          {showcaseProjects.slice(0, 4).map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <Link href="/work#showcase" className="btn btn-secondary">
            <Roll>See the full showcase</Roll> <ArrowRight />
          </Link>
        </Reveal>
      </section>

      {/* ---------- Process ---------- */}
      <section aria-labelledby="process-heading" className="section mt-[var(--section)] bg-night text-paper">
        <div className="container-page">
          <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="process-heading" className="heading text-h2 md:col-span-7">
              From first call to launch in four steps.
            </h2>
            <p className="lede !text-night-muted md:col-span-4 md:col-start-9">
              Most websites take one to three weeks. Online stores and larger platforms take four
              to six.
            </p>
          </Reveal>

          <ol className="mt-12 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8">
            {process.map((step, i) => (
              <Reveal as="li" key={step.title} className="border-t border-night-line pt-6">
                <span aria-hidden className="title text-xl text-signal-bright">
                  {i + 1}
                </span>
                <h3 className="title mt-4 text-xl md:mt-8">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-night-muted">{step.body}</p>
              </Reveal>
            ))}
          </ol>

          <Link href={primaryCta.href} className="btn btn-light mt-12 md:mt-16">
            <Roll>{primaryCta.label}</Roll> <ArrowRight />
          </Link>
        </div>
      </section>

      {/* ---------- Commitments ---------- */}
      <section aria-labelledby="commitments-heading" className="container-page section">
        <Reveal>
          <h2 id="commitments-heading" className="heading text-h2 max-w-[18ch]">
            What you can count on, every time.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-x-8 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {commitments.map((item) => (
            <Reveal key={item.title} className="border-t border-line pb-10 pt-6">
              <h3 className="title text-xl">{item.title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-muted">{item.body}</p>
              {item.showLoadTime && <LoadReadout />}
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Founder ---------- */}
      <section aria-labelledby="founder-heading" className="bg-paper-deep">
        <div className="container-page section grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <h2 id="founder-heading" className="heading text-h3">
              Who you’ll work with
            </h2>
            <Image
              src={site.founder.portrait}
              alt={site.founder.portraitAlt}
              width={1200}
              height={1500}
              sizes="(min-width: 1408px) 400px, (min-width: 768px) 30vw, 256px"
              className="mt-8 aspect-[4/5] w-full max-w-64 rounded-[1.5rem] bg-line object-cover md:max-w-none"
            />
          </Reveal>
          <Reveal className="flex flex-col justify-between md:col-span-8">
            <blockquote className="title text-[clamp(1.5rem,2.8vw,2.5rem)] !leading-[1.25]">
              “When you hire Binary Studio, you work with me directly. I scope the project, I write
              the code and I answer your emails. Nothing ships until I’d put my name on it.”
            </blockquote>
            <FounderCard showPhoto={false} className="mt-10 border-t border-line-strong pt-6" />
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section aria-labelledby="faq-heading" className="container-page section !pb-0">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 id="faq-heading" className="heading text-h2">
              Before you get in touch.
            </h2>
            <p className="lede mt-6 max-w-sm">The questions most people ask first.</p>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7">
            <FaqList faqs={faqs.filter((faq) => faq.onHome)} />
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
