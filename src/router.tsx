import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { parseLocalePath, withLocalePrefix } from "@/i18n/locale";
import { getLocale, syncLocaleFromPublicPath } from "@/i18n/runtime";
import { routeTree } from "./routeTree.gen";

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

function stripBase(pathname: string): string {
  if (!BASE || BASE === "/") return pathname;
  if (pathname === BASE || pathname === `${BASE}/`) return "/";
  if (pathname.startsWith(`${BASE}/`)) {
    return pathname.slice(BASE.length) || "/";
  }
  return pathname;
}

export function getRouter() {
  return createRouter({
    routeTree,
    basepath: import.meta.env.BASE_URL || "/",
    defaultErrorComponent: AppErrorComponent,
    rewrite: {
      input: ({ url }) => {
        const stripped = stripBase(url.pathname);
        const parsed = parseLocalePath(stripped);
        syncLocaleFromPublicPath(stripped);
        if (!parsed.hadPrefix && parsed.pathname === url.pathname) return url;
        const next = new URL(url);
        next.pathname = parsed.pathname;
        return next;
      },
      output: ({ url }) => {
        const stripped = stripBase(url.pathname);
        const locale = getLocale();
        const parsed = parseLocalePath(stripped);
        if (parsed.hadPrefix && parsed.locale === locale) return url;
        const next = new URL(url);
        next.pathname = withLocalePrefix(parsed.pathname, locale);
        return next;
      },
    },
  });
}
