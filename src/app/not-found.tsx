import type { Metadata } from "next";
import Link from "next/link";
import { Roll } from "@/components/ui/roll";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center py-24">
      <h1 className="display text-h1 max-w-[12ch]">This page doesn’t exist.</h1>
      <p className="lede mt-8 max-w-lg">
        The link may be old or mistyped. Try the home page, or have a look at our work.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">
          <Roll>Back to home</Roll> <ArrowRight />
        </Link>
        <Link href="/work" className="btn btn-secondary">
          <Roll>See our work</Roll>
        </Link>
      </div>
    </section>
  );
}
