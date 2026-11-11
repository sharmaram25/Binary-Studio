import { Magnetic } from "@/components/motion/magnetic";
import { TransitionLink } from "@/components/motion/transition-link";
import { Reveal } from "@/components/reveal";
import { ArrowRight } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { site } from "@/lib/site";

type CtaSectionProps = {
  title?: string;
  body?: string;
};

export function CtaSection({
  title = "Let’s build it properly.",
  body = `Share a few details about your project. Within ${site.responseTime} you’ll have a considered reply from the founder, with a clear view on how we’d approach it.`,
}: CtaSectionProps) {
  return (
    <section className="container-page section">
      <Reveal className="grid gap-10 border-t border-line pt-12 md:grid-cols-12 md:pt-16">
        <h2 className="display text-h1 md:col-span-7">{title}</h2>
        <div className="flex flex-col justify-end md:col-span-4 md:col-start-9">
          <p className="lede">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <TransitionLink href="/contact" className="btn btn-primary">
                <Roll>Start a project</Roll> <ArrowRight />
              </TransitionLink>
            </Magnetic>
            <a href={`mailto:${site.email}`} className="btn btn-secondary">
              <Roll>Email us</Roll>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
