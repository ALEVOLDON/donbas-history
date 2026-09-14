import type { Era } from "@/data/types";
import { htmlLang, ogLocale, withLocalePrefix, type Locale } from "./locale";
import { getUi } from "./ui";

export type SeoPage =
  | "home"
  | "world"
  | "people"
  | "person"
  | "clothing"
  | "artifacts"
  | "artifact"
  | "map"
  | "time"
  | "voices";

function pageKind(pathname: string): SeoPage {
  if (pathname.startsWith("/people/") && pathname !== "/people/") return "person";
  if (pathname.startsWith("/artifacts/") && pathname !== "/artifacts/") return "artifact";
  if (pathname.startsWith("/people")) return "people";
  if (pathname.startsWith("/artifacts")) return "artifacts";
  if (pathname.startsWith("/clothing")) return "clothing";
  if (pathname.startsWith("/world")) return "world";
  if (pathname.startsWith("/map")) return "map";
  if (pathname.startsWith("/time")) return "time";
  if (pathname.startsWith("/voices")) return "voices";
  return "home";
}

export function buildSeo(opts: {
  locale: Locale;
  internalPath: string;
  origin: string;
  era: Era;
}) {
  const { locale, internalPath, origin, era } = opts;
  const t = getUi(locale);
  const kind = pageKind(internalPath);
  const path = internalPath === "/" ? "/" : internalPath.replace(/\/$/, "") || "/";
  const ruHref = `${origin}${withLocalePrefix(path, "ru")}`;
  const enHref = `${origin}${withLocalePrefix(path, "en")}`;
  const canonical = locale === "en" ? enHref : ruHref;
  const pageLabel = t.seo[kind];
  const title = `${era.title} · ${era.date} · ${t.appName}`;
  const description =
    locale === "en"
      ? `${pageLabel}. ${era.period}. ${era.homeLead}`
      : `${pageLabel}. ${era.period}. ${era.homeLead}`;

  return {
    title,
    description,
    lang: htmlLang(locale),
    ogLocale: ogLocale(locale),
    ogAlternate: locale === "en" ? "ru_RU" : "en_US",
    canonical,
    hrefRu: ruHref,
    hrefEn: enHref,
  };
}
