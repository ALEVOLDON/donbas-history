import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { eraIndex } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { useLocalizedEras, useT } from "@/i18n";
import { useAppStore } from "@/store/app-store";

function toElement(target: EventTarget | null): Element | null {
  if (!target) return null;
  if (target instanceof Element) return target;
  if (target instanceof Node && target.parentElement) return target.parentElement;
  return null;
}

function isInsideHorizontalScroller(target: EventTarget | null): boolean {
  const el = toElement(target);
  if (!el) return false;
  let cur: Element | null = el;
  while (cur && cur !== document.body && cur !== document.documentElement) {
    if (
      cur.classList.contains("era-strip") ||
      cur.classList.contains("overflow-x-auto") ||
      cur.hasAttribute("data-no-swipe") ||
      cur.hasAttribute("data-horizontal-scroll")
    ) {
      return true;
    }
    const style = window.getComputedStyle(cur);
    const overflowX = style.overflowX;
    if ((overflowX === "auto" || overflowX === "scroll") && cur.scrollWidth > cur.clientWidth) {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

function isInteractive(target: EventTarget | null): boolean {
  const el = toElement(target);
  if (!el) return false;
  return Boolean(
    el.closest('input, textarea, select, [role="slider"], [data-no-swipe], audio, video')
  );
}

export type SwipeToastInfo = {
  text: string;
  subtext?: string;
  direction?: "left" | "right";
};

let activeHudListener: ((info: SwipeToastInfo) => void) | null = null;

export function notifySwipeHud(info: SwipeToastInfo) {
  if (activeHudListener) {
    activeHudListener(info);
  }
}

/**
 * Global or container-level touch swipe hook for mobile era navigation.
 */
export function useEraSwipe(options?: { disabled?: boolean }) {
  const era = useEra();
  const eras = useLocalizedEras();
  const setEra = useAppStore((s) => s.setEra);
  const t = useT();
  const idx = Math.max(0, eraIndex(era.id));

  const touchState = useRef<{
    startX: number;
    startY: number;
    startTime: number;
    disabled: boolean;
  } | null>(null);

  useEffect(() => {
    if (options?.disabled) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touchState.current = null;
        return;
      }

      const touch = e.touches[0];
      const target = e.target as HTMLElement | null;

      // Ignore edge swipes within 24px (iOS / Android browser back/forward navigation)
      if (touch.clientX < 24 || touch.clientX > window.innerWidth - 24) {
        touchState.current = null;
        return;
      }

      // Ignore inputs, sliders, and horizontal scroll carousels
      if (isInteractive(target) || isInsideHorizontalScroller(target)) {
        touchState.current = null;
        return;
      }

      touchState.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        startTime: Date.now(),
        disabled: false,
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      const state = touchState.current;
      if (!state || state.disabled || e.touches.length !== 1) return;

      const touch = e.touches[0];
      const deltaX = touch.clientX - state.startX;
      const deltaY = touch.clientY - state.startY;

      // If predominantly vertical scrolling, cancel swipe tracking
      if (Math.abs(deltaY) > 30 && Math.abs(deltaY) > Math.abs(deltaX) * 1.2) {
        state.disabled = true;
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      const state = touchState.current;
      touchState.current = null;
      if (!state || state.disabled) return;

      const touch = e.changedTouches[0];
      if (!touch) return;

      const deltaX = touch.clientX - state.startX;
      const deltaY = touch.clientY - state.startY;
      const elapsed = Date.now() - state.startTime;

      // Must be predominantly horizontal
      const isHorizontal = Math.abs(deltaX) > Math.abs(deltaY) * 1.4;
      const isQuickSwipe = elapsed < 550 && Math.abs(deltaX) >= 45;
      const isLongSwipe = Math.abs(deltaX) >= 80;

      if (isHorizontal && (isQuickSwipe || isLongSwipe)) {
        if (deltaX < 0) {
          // Swiping left (finger moves right to left): forward in time -> next era
          if (idx < eras.length - 1) {
            const next = eras[idx + 1];
            try {
              navigator.vibrate?.(15);
            } catch {
              /* ignore */
            }
            notifySwipeHud({
              text: next.title,
              subtext: `${next.label} · ${next.date}`,
              direction: "left",
            });
            setEra(next.id);
          } else {
            notifySwipeHud({
              text: t.latestEra,
              subtext: era.title,
            });
          }
        } else {
          // Swiping right (finger moves left to right): backward in time -> prev era
          if (idx > 0) {
            const prev = eras[idx - 1];
            try {
              navigator.vibrate?.(15);
            } catch {
              /* ignore */
            }
            notifySwipeHud({
              text: prev.title,
              subtext: `${prev.label} · ${prev.date}`,
              direction: "right",
            });
            setEra(prev.id);
          } else {
            notifySwipeHud({
              text: t.earliestEra,
              subtext: era.title,
            });
          }
        }
      }
    };

    const onTouchCancel = () => {
      touchState.current = null;
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [options?.disabled, idx, eras, era.id, era.title, setEra, t]);
}

/**
 * Sleek floating HUD indicator displayed when an era is swiped or when limits are reached.
 */
export function MobileEraSwipeHud() {
  const [toast, setToast] = useState<SwipeToastInfo | null>(null);
  const hideTimer = useRef<number | null>(null);

  useEffect(() => {
    activeHudListener = (info) => {
      setToast(info);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      hideTimer.current = window.setTimeout(() => {
        setToast(null);
      }, 1600);
    };

    return () => {
      activeHudListener = null;
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, []);

  if (!toast) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-16 z-[70] flex justify-center px-4 transition-all duration-300 animate-in fade-in slide-in-from-top-3"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2.5 rounded-full border border-border/80 bg-card/95 px-4 py-2 text-parchment shadow-elev backdrop-blur-md">
        {toast.direction === "right" && <ChevronLeft className="size-4 text-accent" />}
        <div className="flex flex-col items-center text-center">
          <span className="display text-sm leading-tight text-parchment">{toast.text}</span>
          {toast.subtext && (
            <span className="text-[0.7rem] text-muted leading-tight">{toast.subtext}</span>
          )}
        </div>
        {toast.direction === "left" && <ChevronRight className="size-4 text-accent" />}
      </div>
    </div>
  );
}

/**
 * Controller mounted in Shell that enables swipe across era-specific pages.
 */
export function MobileEraSwipeController() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Disable era swiping on detail views or era-neutral pages
  const isDetailOrAbout =
    pathname === "/about" ||
    (pathname.startsWith("/artifacts/") && pathname !== "/artifacts") ||
    (pathname.startsWith("/people/") && pathname !== "/people");

  useEraSwipe({ disabled: isDetailOrAbout });

  return <MobileEraSwipeHud />;
}

/**
 * Dedicated mobile Hero Era Switcher bar with prev/next buttons and a clear "← свайп →" hint.
 */
export function MobileHeroEraBar() {
  const era = useEra();
  const eras = useLocalizedEras();
  const setEra = useAppStore((s) => s.setEra);
  const t = useT();
  const idx = Math.max(0, eraIndex(era.id));

  const prevEra = idx > 0 ? eras[idx - 1] : null;
  const nextEra = idx < eras.length - 1 ? eras[idx + 1] : null;

  return (
    <div className="lg:hidden mt-8 pt-4 border-t border-parchment/15">
      <div className="flex items-center justify-between gap-2">
        {prevEra ? (
          <button
            type="button"
            onClick={() => setEra(prevEra.id)}
            className="flex min-h-11 items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-3 py-2 text-xs text-parchment/90 backdrop-blur-md transition active:scale-95 hover:border-accent"
            aria-label={`${t.prevEra}: ${prevEra.title}`}
          >
            <ChevronLeft className="size-3.5 text-accent" />
            <span className="truncate max-w-[5.25rem] text-[0.7rem]">{prevEra.label}</span>
          </button>
        ) : (
          <span className="w-14" />
        )}

        <div className="flex flex-col items-center">
          <span className="text-[0.66rem] tracking-wider uppercase text-accent font-medium">
            {t.swipeHint}
          </span>
          <div className="mt-1 flex items-center gap-1.5 text-[0.72rem] text-parchment/70">
            <span>←</span>
            <span className="tabular-nums font-mono text-parchment">
              {idx + 1} / {eras.length}
            </span>
            <span>→</span>
          </div>
        </div>

        {nextEra ? (
          <button
            type="button"
            onClick={() => setEra(nextEra.id)}
            className="flex min-h-11 items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-3 py-2 text-xs text-parchment/90 backdrop-blur-md transition active:scale-95 hover:border-accent"
            aria-label={`${t.nextEra}: ${nextEra.title}`}
          >
            <span className="truncate max-w-[5.25rem] text-[0.7rem]">{nextEra.label}</span>
            <ChevronRight className="size-3.5 text-accent" />
          </button>
        ) : (
          <span className="w-14" />
        )}
      </div>
    </div>
  );
}
