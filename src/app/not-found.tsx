import type { Metadata } from "next";
import { TransitionLink } from "@/components/motion/transition-link";
import { Roll } from "@/components/ui/roll";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center py-24">
      <p className="eyebrow">Error 404</p>
      <h1 className="display text-h1 mt-8 max-w-[12ch]">This page doesn’t exist.</h1>
      <p className="lede mt-8 max-w-lg">
        The link may be old or mistyped. Everything we do is a click away from the home page.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <TransitionLink href="/" className="btn btn-primary">
          <Roll>Back to home</Roll> <ArrowRight />
        </TransitionLink>
        <TransitionLink href="/work" className="btn btn-secondary">
          <Roll>See our work</Roll>
        </TransitionLink>
      </div>
    </section>
  );
}
