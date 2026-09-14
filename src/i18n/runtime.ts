import {
  DEFAULT_LOCALE,
  parseLocalePath,
  persistLocale,
  readStoredLocale,
  type Locale,
} from "./locale";

let locale: Locale = DEFAULT_LOCALE;
const listeners = new Set<() => void>();

export function getLocale(): Locale {
  return locale;
}

export function subscribeLocale(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLocale(next: Locale, persist = true) {
  if (next === locale) {
    if (persist) persistLocale(next);
    return;
  }
  locale = next;
  if (persist) persistLocale(next);
  listeners.forEach((fn) => fn());
}

/** Called from the router rewrite on every location parse. */
export function syncLocaleFromPublicPath(pathname: string): Locale {
  const parsed = parseLocalePath(pathname);
  if (parsed.hadPrefix) {
    setLocale(parsed.locale, true);
    return parsed.locale;
  }
  const stored = typeof window !== "undefined" ? readStoredLocale() : null;
  const next = stored ?? DEFAULT_LOCALE;
  setLocale(next, false);
  return next;
}
