import Link from "next/link";
import { EmailText } from "@/components/ui/email-text";
import { ArrowUpRight } from "@/components/ui/icons";
import { services } from "@/lib/services";
import { navLinks, site } from "@/lib/site";

const heading = "text-sm text-night-muted";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-night pb-20 text-paper md:pb-0">
      <div className="container-page pt-16 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className={heading}>Have a project in mind?</p>
            <a
              href={`mailto:${site.email}`}
              className="heading mt-4 inline-block text-[clamp(1.5rem,2.2vw,2rem)] !leading-[1.15]"
            >
              <span className="hover-link">
                <EmailText email={site.email} />
              </span>
            </a>
            <p className="mt-4 text-night-muted">You’ll get a personal reply within {site.responseTime}.</p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:col-span-6 md:col-start-7 md:grid-cols-3">
            <div>
              <p className={heading}>Pages</p>
              <ul className="mt-3">
                {[{ href: "/", label: "Home" }, ...navLinks].map((link) => (
                  <li key={link.href} className="py-1.5">
                    <Link href={link.href} className="hover-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={heading}>Services</p>
              <ul className="mt-3">
                {services.map((service) => (
                  <li key={service.slug} className="py-1.5">
                    <Link href={`/capabilities#${service.slug}`} className="hover-link">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={heading}>Founder</p>
              <ul className="mt-3">
                {[
                  { href: site.founder.linkedin, label: "LinkedIn" },
                  { href: site.founder.portfolio, label: "Portfolio" },
                ].map((link) => (
                  <li key={link.href} className="py-1.5">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-link inline-flex items-center gap-1"
                    >
                      {link.label} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-night-line py-6 text-sm text-night-muted md:mt-20">
          <p>
            © {new Date().getFullYear()} {site.name}. Working with clients worldwide.
          </p>
          <Link href="/privacy" className="hover-link py-1 text-paper">
            Privacy
          </Link>
        </div>
      </div>

      {/* SVG text with textLength always spans the container exactly, at any width. */}
      <div aria-hidden className="container-page select-none pb-[var(--gutter)] pt-2">
        <svg viewBox="0 0 1000 158" className="block h-auto w-full overflow-visible">
          <text
            x="0"
            y="140"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="var(--color-night-soft)"
            style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "180px", letterSpacing: "-0.04em" }}
          >
            Binary Studio
          </text>
        </svg>
      </div>
    </footer>
  );
}
