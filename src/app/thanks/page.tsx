import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { ArrowRight } from "@/components/ui/icons";
import { Roll } from "@/components/ui/roll";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank you",
  alternates: { canonical: "/thanks/" },
  robots: { index: false },
};

/** Where the enquiry form lands when it is submitted without JavaScript. */
export default function ThanksPage() {
  return (
    <>
      <PageIntro title="Thank you.">
        Your message has arrived. {site.founder.name} will reply personally within {site.responseTime}.
      </PageIntro>
      <div className="container-page pb-[var(--section)]">
        <Link href="/work" className="btn btn-primary">
          <Roll>Browse our work</Roll> <ArrowRight />
        </Link>
      </div>
    </>
  );
}
