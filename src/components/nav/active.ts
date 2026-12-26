const trim = (path: string) => path.replace(/\/$/, "") || "/";

/** True when `href` is the current page or, below the home page, one of its parents. */
export function isActive(pathname: string, href: string) {
  const path = trim(pathname);
  return path === href || (href !== "/" && path.startsWith(`${href}/`));
}
