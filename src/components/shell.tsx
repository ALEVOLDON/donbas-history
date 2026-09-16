import { useEffect, useRef, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Clock3,
  Globe2,
  Map,
  Mic,
  Shirt,
  Users,
  Volume2,
  VolumeX,
  Gem,
  BookOpen,
} from "lucide-react";
import { ERAS } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { startFromGesture } from "@/lib/audio-engine";
import { useAppStore } from "@/store/app-store";
import { EraAudio } from "@/components/era-audio";
import { EraTransition } from "@/components/era-transition";
import { EraPicker } from "@/components/era-picker";
import { GuideFab, GuidePanel } from "@/components/guide-panel";
import { MusicPlayer } from "@/components/music-player";
import { EraJourney } from "@/components/era-journey";
import { MobileEraSwipeController } from "@/components/mobile-era-swipe";
import { LangSwitcher } from "@/components/lang-switcher";
import { cn } from "@/lib/utils";
import { parseLocalePath, readStoredLocale, useT } from "@/i18n";
import { setLocale } from "@/i18n/runtime";
import { buildSeo } from "@/i18n/seo";
import { useLocale } from "@/i18n/hooks";

const NAV = [
  { to: "/world", key: "world" as const, icon: Globe2 },
  { to: "/people", key: "people" as const, icon: Users },
  { to: "/clothing", key: "clothing" as const, icon: Shirt },
  { to: "/artifacts", key: "artifacts" as const, icon: Gem },
  { to: "/map", key: "map" as const, icon: Map },
  { to: "/time", key: "time" as const, icon: Clock3 },
  { to: "/voices", key: "voices" as const, icon: Mic },
  { to: "/about", key: "about" as const, icon: BookOpen },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const overlay = pathname === "/";
  const soundOn = useAppStore((s) => s.soundOn);
  const toggleSound = useAppStore((s) => s.toggleSound);
  const musicOn = useAppStore((s) => s.musicOn);
  const ambienceOn = useAppStore((s) => s.ambienceOn);
  const masterVolume = useAppStore((s) => s.masterVolume);
  const setSound = useAppStore((s) => s.setSound);
  const hydrateEra = useAppStore((s) => s.hydrateEra);
  const hydratePrefs = useAppStore((s) => s.hydratePrefs);
  const era = useEra();
  const t = useT();
  const locale = useLocale();
  const navigate = useNavigate();
  const mobileNavRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = mobileNavRef.current;
    if (!list) return;
    const activeEl = list.querySelector<HTMLElement>("[data-active='true']");
    if (activeEl) {
      const left = activeEl.offsetLeft - list.clientWidth / 2 + activeEl.offsetWidth / 2;
      list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  }, [pathname]);

  useEffect(() => {
    try {
      if (window.localStorage.getItem("zh-sound") === "1") setSound(true);
      const saved = window.localStorage.getItem("zh-era");
      if (saved && ERAS.some((e) => e.id === saved)) hydrateEra(saved);
    } catch {
      /* ignore */
    }
    hydratePrefs();
  }, [setSound, hydrateEra, hydratePrefs]);

  useEffect(() => {
    const publicPath = window.location.pathname;
    const parsed = parseLocalePath(publicPath);
    if (!parsed.hadPrefix) {
      const stored = readStoredLocale();
      if (stored) setLocale(stored, true);
      void navigate({ to: parsed.pathname, replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    const origin = window.location.origin;
    const seo = buildSeo({
      locale,
      internalPath: pathname,
      origin,
      era,
    });
    document.title = seo.title;
    document.documentElement.lang = seo.lang;

    const ensureMeta = (selector: string, attr: string, value: string, create: Record<string, string>) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        Object.entries(create).forEach(([k, v]) => el!.setAttribute(k, v));
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    const ensureLink = (rel: string, href: string, hreflang?: string) => {
      const sel = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]:not([hreflang])`;
      let el = document.head.querySelector(sel) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement("link");
        el.rel = rel;
        if (hreflang) el.hreflang = hreflang;
        document.head.appendChild(el);
      }
      el.href = href;
    };

    ensureMeta('meta[name="description"]', "content", seo.description, { name: "description" });
    ensureMeta('meta[property="og:title"]', "content", seo.title, { property: "og:title" });
    ensureMeta('meta[property="og:description"]', "content", seo.description, { property: "og:description" });
    ensureMeta('meta[property="og:locale"]', "content", seo.ogLocale, { property: "og:locale" });
    ensureMeta('meta[property="og:locale:alternate"]', "content", seo.ogAlternate, {
      property: "og:locale:alternate",
    });
    ensureLink("canonical", seo.canonical);
    ensureLink("alternate", seo.hrefRu, "ru");
    ensureLink("alternate", seo.hrefEn, "en");
    ensureLink("alternate", seo.hrefRu, "x-default");
  }, [era, locale, pathname, t.appName]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <EraAudio />
      <EraTransition />
      <MobileEraSwipeController />
      <MusicPlayer />
      <EraJourney />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-4 py-3 md:px-6",
          overlay
            ? "bg-transparent"
            : "bg-[color-mix(in_oklab,var(--color-background)_90%,transparent)] backdrop-blur-md",
        )}
      >
        <EraPicker />

        <nav className="hidden lg:flex items-center gap-0.5" aria-label={t.navAria}>
          {NAV.map((item) => {
            const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "relative h-10 px-2.5 inline-flex items-center text-sm tracking-wide xl:px-3",
                  "transition-colors duration-150",
                  active ? "text-parchment" : "text-muted hover:text-parchment",
                )}
              >
                {t.nav[item.key]}
                {active && (
                  <span className="absolute inset-x-3 bottom-1.5 h-px bg-accent" aria-hidden />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-0.5">
          <LangSwitcher />
          <button
            type="button"
            onClick={() => {
              try {
                if (!soundOn) {
                  startFromGesture(era, {
                    volume: masterVolume,
                    musicOn,
                    ambOn: ambienceOn,
                    playing: musicOn,
                  });
                }
              } catch {
                /* ignore */
              }
              toggleSound();
            }}
            className="size-11 rounded-full inline-flex items-center justify-center text-parchment hover:bg-parchment/8"
            aria-pressed={soundOn}
            aria-label={soundOn ? t.soundOn : t.soundOff}
          >
            {soundOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
          </button>
        </div>
      </header>

      <main className="pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">{children}</main>

      <nav
        className="lg:hidden fixed inset-x-0 bottom-0 z-30 border-t border-border/80 bg-[color-mix(in_oklab,var(--color-background)_94%,transparent)] backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
        aria-label={t.navAria}
      >
        <ul
          ref={mobileNavRef}
          className="flex items-center overflow-x-auto no-scrollbar scroll-smooth px-2 py-1 gap-1"
        >
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <li key={item.to} className="shrink-0">
                <Link
                  to={item.to}
                  data-active={active ? "true" : "false"}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 min-w-[3.85rem] px-2 h-14 text-[0.65rem] font-medium tracking-wide rounded-md transition-colors whitespace-nowrap",
                    active
                      ? "text-parchment bg-parchment/12"
                      : "text-muted hover:text-parchment",
                  )}
                >
                  <Icon className="size-4" strokeWidth={active ? 2 : 1.6} />
                  <span>{t.nav[item.key]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <GuideFab />
      <GuidePanel />
    </div>
  );
}
