/**
 * Universal static asset URL resolver for base paths.
 * Resolves root-relative asset URLs (e.g. "/images/hero.jpg", "/audio/era-800.mp3")
 * against import.meta.env.BASE_URL so that assets work both at root ("/")
 * and under subpaths (such as "/donbas-history/" on GitHub Pages).
 *
 * Idempotent: safe against repeated calls and strips any duplicate base prefixes.
 */
export function assetUrl(path: string | undefined | null): string {
  if (!path) return "";
  if (/^(https?:|\/\/|data:|blob:)/i.test(path)) return path;
  const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
  let clean = path.startsWith("/") ? path : `/${path}`;
  if (!base || base === "/") return clean;
  while (clean.startsWith(`${base}/`)) {
    clean = clean.slice(base.length);
  }
  return `${base}${clean}`;
}
