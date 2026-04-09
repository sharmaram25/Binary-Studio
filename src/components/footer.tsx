import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-black/7 pb-8 pt-8 sm:pt-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Logo variant="full" className="opacity-95" markClassName="h-6 w-6" textClassName="text-sm" asLink />
          <p className="max-w-xl text-sm text-secondaryText">
            Engineered Systems. Built to Scale.
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-black/6 pt-4 text-xs text-secondaryText sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {year} Binary Studio. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="link-underline">
              Studio
            </Link>
            <Link href="/capabilities" className="link-underline">
              Capabilities
            </Link>
            <Link href="/contact" className="link-underline">
              Contact
            </Link>
            <Link href="/work" className="link-underline">
              Work
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
