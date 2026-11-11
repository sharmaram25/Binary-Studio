import { LogoMark } from "@/components/brand/logo";
import { TransitionLink } from "@/components/motion/transition-link";
import { DesktopNav } from "@/components/nav/desktop-nav";
import { MobileDock } from "@/components/nav/mobile-dock";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <>
      {/* Mobile: a quiet top bar that scrolls away; navigation lives in the dock. */}
      <header className="container-page flex h-16 items-center justify-between md:hidden">
        <TransitionLink href="/" aria-label="Binary Studio, home" className="inline-flex items-center gap-2.5">
          <LogoMark className="h-7 w-7" />
          <span className="title text-[1.0625rem] leading-none">Binary Studio</span>
        </TransitionLink>
        <p className="meta flex items-center gap-2">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Replies in {site.responseTime.replace(" hours", "h")}
        </p>
      </header>

      <header className="hidden md:block">
        <DesktopNav />
      </header>

      <MobileDock />
    </>
  );
}
