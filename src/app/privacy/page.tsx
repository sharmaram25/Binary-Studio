import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { pageMetadata, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What Binary Studio collects when you get in touch, where it goes, and how to have it deleted.",
  path: "/privacy/",
});

const email = (
  <a href={`mailto:${site.email}`} className="text-link text-ink">
    {site.email}
  </a>
);

// Keep this in step with src/lib/submit-enquiry.ts and any analytics added later.
const sections = [
  {
    title: "What we collect",
    body: [
      "If you send an enquiry, we receive what you type into the form: your name, email address and message, plus your company, timeline and budget if you choose to add them. If you email us, we receive your email.",
      "This site has no advertising, analytics or tracking cookies.",
    ],
  },
  {
    title: "What we use it for",
    body: ["Only to reply to you and to discuss your project. We don’t sell your details or add you to a mailing list."],
  },
  {
    title: "Where it goes",
    body: [
      "The site and its enquiry form run on Netlify, which stores form submissions for us. Like any web host, Netlify may also log technical details such as your IP address. If Netlify’s form service is unavailable, a service called FormSubmit emails your enquiry to us instead. Our inbox is hosted by Google.",
    ],
  },
  {
    title: "What stays in your browser",
    body: [
      "While you fill in the form, a draft is kept in your browser tab so you don’t lose it if you look at another page. We can’t see the draft. It is removed when you send the form or close the tab.",
    ],
  },
  {
    title: "Your choices",
    body: [
      <>You can ask what we hold about you, or ask us to correct or delete it, by writing to {email}.</>,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy.">What we collect when you get in touch, where it goes, and how to have it deleted.</PageIntro>
      <div className="container-page pb-[var(--section)]">
        {sections.map((section) => (
          <section key={section.title} className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8">
            <h2 className="title text-xl md:col-span-4">{section.title}</h2>
            <div className="grid max-w-2xl gap-4 leading-relaxed text-muted md:col-span-8">
              {section.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
        <p className="border-t border-line pt-6 text-sm text-muted">
          {site.name} is run by {site.founder.name}. Last updated December 2026.
        </p>
      </div>
    </>
  );
}
