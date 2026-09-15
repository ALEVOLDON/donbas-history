/**
 * Universal static asset URL resolver for base paths.
 * Resolves root-relative asset URLs (e.g. "/images/hero.jpg", "/audio/era-800.mp3")
 * against import.meta.env.BASE_URL so that assets work both at root ("/")
 * and under subpaths (such as "/donbas-history/" on GitHub Pages).
 */
export function assetUrl(path: string | undefined | null): string {
  if (!path) return "";
  if (/^(https?:|\/\/|data:|blob:)/i.test(path)) return path;
  const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return base ? `${base}${clean}` : clean;
}
