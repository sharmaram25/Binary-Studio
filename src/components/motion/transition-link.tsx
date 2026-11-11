"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps, type MouseEvent } from "react";

/*
 * Page transitions using the browser's View Transitions API.
 *
 * On click we start a transition, push the route, and hold the transition
 * open until the new page has committed (signalled by <RouteChangeSignal />).
 * Browsers without the API, modified clicks and reduced-motion users all get
 * a plain client-side navigation.
 */

let resolvePending: (() => void) | null = null;

const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

export function RouteChangeSignal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!resolvePending) return;
    const resolve = resolvePending;
    resolvePending = null;
    // One frame lets layout and Next's scroll restoration settle first.
    requestAnimationFrame(() => resolve());
  }, [pathname]);

  return null;
}

type Router = ReturnType<typeof useRouter>;

/** Push a route inside a view transition (or plainly when unsupported / reduced motion). */
export function navigateWithTransition(router: Router, href: string) {
  if (
    !("startViewTransition" in document) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    router.push(href);
    return;
  }

  document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        const fallback = window.setTimeout(() => {
          resolvePending = null;
          resolve();
        }, 2500);
        resolvePending = () => {
          window.clearTimeout(fallback);
          resolve();
        };
        router.push(href);
      }),
  );
}

type TransitionLinkProps = ComponentProps<typeof Link>;

export function TransitionLink({ href, onClick, target, ...rest }: TransitionLinkProps) {
  const router = useRouter();
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (target && target !== "_self") return;
    if (typeof href !== "string" || !href.startsWith("/")) return;
    if (!("startViewTransition" in document)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const url = new URL(href, window.location.href);
    if (normalize(url.pathname) === normalize(pathname)) return;

    event.preventDefault();
    navigateWithTransition(router, href);
  }

  return <Link href={href} target={target} onClick={handleClick} {...rest} />;
}
