import { TransitionLink } from "@/components/motion/transition-link";
import { EmailText } from "@/components/ui/email-text";
import { ArrowUpRight } from "@/components/ui/icons";
import { navLinks, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-night pb-20 text-paper md:pb-0">
      <div className="container-page pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="meta !text-night-muted">New project</p>
            <a
              href={`mailto:${site.email}`}
              className="heading mt-4 inline-block text-[clamp(1.5rem,2.4vw,2.25rem)] !leading-[1.15]"
            >
              <span className="hover-link">
                <EmailText email={site.email} />
              </span>
            </a>
            <p className="mt-4 text-night-muted">
              Every enquiry gets a personal reply within {site.responseTime}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:col-start-7 md:grid-cols-3 lg:col-span-5 lg:col-start-8">
            <div>
              <p className="meta !text-night-muted">Pages</p>
              <ul className="mt-4 space-y-3">
                {[{ href: "/", label: "Home" }, ...navLinks].map((link) => (
                  <li key={link.href}>
                    <TransitionLink href={link.href} className="hover-link">
                      {link.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="meta !text-night-muted">Elsewhere</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={site.founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-link inline-flex items-center gap-1"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={site.founder.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-link inline-flex items-center gap-1"
                  >
                    Founder <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <p className="meta !text-night-muted">Studio</p>
              <p className="mt-4 leading-relaxed">
                Founder-led.
                <br />
                Working worldwide.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-night-line py-6 text-sm text-night-muted sm:flex-row sm:items-center sm:justify-between md:mt-24">
          <p>© {new Date().getFullYear()} Binary Studio</p>
          <p>Designed and engineered in-house</p>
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
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontStretch: "112%",
              fontSize: "180px",
              letterSpacing: "-0.04em",
            }}
          >
            Binary Studio
          </text>
        </svg>
      </div>
    </footer>
  );
}
