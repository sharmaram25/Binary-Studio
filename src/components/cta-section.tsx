import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ArrowRight } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { primaryCta, site } from "@/lib/site";

type CtaSectionProps = {
  title?: string;
  body?: string;
};

export function CtaSection({
  title = "Let’s talk about your project.",
  body = `Send a few details. The founder replies personally within ${site.responseTime}, with questions or a first view on how to approach it.`,
}: CtaSectionProps) {
  return (
    <section className="container-page section">
      <Reveal className="grid gap-10 border-t border-line pt-12 md:grid-cols-12 md:pt-16">
        <h2 className="display text-h1 md:col-span-7">{title}</h2>
        <div className="flex flex-col justify-end md:col-span-4 md:col-start-9">
          <p className="lede">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={primaryCta.href} className="btn btn-primary">
              <Roll>{primaryCta.label}</Roll> <ArrowRight />
            </Link>
            <a href={`mailto:${site.email}`} className="btn btn-secondary">
              <Roll>Email us</Roll>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
