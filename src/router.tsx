import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { parseLocalePath, withLocalePrefix } from "@/i18n/locale";
import { getLocale, syncLocaleFromPublicPath } from "@/i18n/runtime";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    basepath: import.meta.env.BASE_URL || "/",
    defaultErrorComponent: AppErrorComponent,
    rewrite: {
      input: ({ url }) => {
        const parsed = parseLocalePath(url.pathname);
        syncLocaleFromPublicPath(url.pathname);
        if (!parsed.hadPrefix) return url;
        const next = new URL(url);
        next.pathname = parsed.pathname;
        return next;
      },
      output: ({ url }) => {
        const locale = getLocale();
        const parsed = parseLocalePath(url.pathname);
        if (parsed.hadPrefix && parsed.locale === locale) return url;
        const next = new URL(url);
        next.pathname = withLocalePrefix(parsed.pathname, locale);
        return next;
      },
    },
  });
}
