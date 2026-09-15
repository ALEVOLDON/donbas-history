export const LOCALES = ["ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ru";
export const LOCALE_STORAGE_KEY = "zh-lang";

const LOCALE_SET = new Set<string>(LOCALES);

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && LOCALE_SET.has(value);
}

export function parseLocale(value: string | undefined | null): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export type LocalePath = {
  locale: Locale;
  pathname: string;
  hadPrefix: boolean;
};

/** Split `/en/world` → `{ locale: "en", pathname: "/world" }`. */
export function parseLocalePath(pathname: string): LocalePath {
  const clean = pathname || "/";
  const match = clean.match(/^\/(ru|en)(?=\/|$)/);
  if (!match) {
    const raw = clean === "" ? "/" : clean;
    const normalized = raw.length > 1 && raw.endsWith("/") ? raw.slice(0, -1) : raw;
    return { locale: DEFAULT_LOCALE, pathname: normalized, hadPrefix: false };
  }
  const locale = match[1] as Locale;
  const rest = clean.slice(match[0].length) || "/";
  const normalized = rest.length > 1 && rest.endsWith("/") ? rest.slice(0, -1) : rest;
  return { locale, pathname: normalized, hadPrefix: true };
}

export function withLocalePrefix(pathname: string, locale: Locale): string {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const stripped = parseLocalePath(path).pathname;
  return stripped === "/" ? `/${locale}` : `/${locale}${stripped}`;
}

export function readStoredLocale(): Locale | null {
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function persistLocale(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
}

export function htmlLang(locale: Locale): string {
  return locale === "en" ? "en" : "ru";
}

export function ogLocale(locale: Locale): string {
  return locale === "en" ? "en_US" : "ru_RU";
}

export function speechLang(locale: Locale): string {
  return locale === "en" ? "en-US" : "ru-RU";
}
