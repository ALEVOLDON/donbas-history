import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { ERAS } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n";

const STEP_MS = 6000;

export function JourneyButton({ className }: { className?: string }) {
  const t = useT();
  const journeyOn = useAppStore((s) => s.journeyOn);
  const startJourney = useAppStore((s) => s.startJourney);
  const stopJourney = useAppStore((s) => s.stopJourney);

  return (
    <Button
      type="button"
      variant="ghost"
      className={className}
      onClick={() => (journeyOn ? stopJourney() : startJourney())}
    >
      {journeyOn ? t.journeyStop : t.journey}
    </Button>
  );
}

export function EraJourney() {
  const t = useT();
  const era = useEra();
  const journeyOn = useAppStore((s) => s.journeyOn);
  const stopJourney = useAppStore((s) => s.stopJourney);
  const setEra = useAppStore((s) => s.setEra);

  const [paused, setPaused] = useState(false);
  const indexRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const [stepKey, setStepKey] = useState(0);

  const currentIdx = Math.max(0, ERAS.findIndex((e) => e.id === era.id));

  const clearCurrentTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const goToIndex = useCallback(
    (index: number) => {
      indexRef.current = index;
      const eraItem = ERAS[index];
      if (eraItem) {
        setEra(eraItem.id, { fromJourney: true });
        setStepKey((k) => k + 1);
      }
    },
    [setEra],
  );

  const scheduleNext = useCallback(() => {
    clearCurrentTimer();
    if (paused || !journeyOn) return;

    timerRef.current = window.setTimeout(() => {
      const next = indexRef.current + 1;
      if (next >= ERAS.length) {
        stopJourney();
        return;
      }
      goToIndex(next);
    }, STEP_MS);
  }, [paused, journeyOn, clearCurrentTimer, goToIndex, stopJourney]);

  // Initial journey start
  useEffect(() => {
    if (!journeyOn) {
      clearCurrentTimer();
      setPaused(false);
      return;
    }

    // Start from current era if not at the very end; if at the end, wrap to start
    const cur = Math.max(0, ERAS.findIndex((e) => e.id === useAppStore.getState().eraId));
    const startIdx = cur >= ERAS.length - 1 ? 0 : cur;
    indexRef.current = startIdx;

    const startEra = ERAS[startIdx];
    if (startEra && startEra.id !== useAppStore.getState().eraId) {
      setEra(startEra.id, { fromJourney: true });
    }
    setStepKey((k) => k + 1);
  }, [journeyOn, clearCurrentTimer, setEra]);

  // Schedule timer when stepKey or paused changes
  useEffect(() => {
    if (!journeyOn) return;
    if (paused) {
      clearCurrentTimer();
    } else {
      scheduleNext();
    }
    return () => clearCurrentTimer();
  }, [journeyOn, paused, stepKey, clearCurrentTimer, scheduleNext]);

  if (!journeyOn) return null;

  const handlePrev = () => {
    const prev = Math.max(0, indexRef.current - 1);
    goToIndex(prev);
  };

  const handleNext = () => {
    const next = indexRef.current + 1;
    if (next >= ERAS.length) {
      stopJourney();
      return;
    }
    goToIndex(next);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(8.25rem+env(safe-area-inset-bottom))] z-40 px-3 md:bottom-10 md:px-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      <div className="pointer-events-auto mx-auto max-w-xl overflow-hidden rounded-2xl border border-border/90 bg-card/95 shadow-elev backdrop-blur-md">
        {/* Animated 6-second progress bar */}
        <div className="h-1 w-full bg-border/40 overflow-hidden">
          <div
            key={`${stepKey}-${paused ? "paused" : "running"}`}
            className="journey-bar h-full bg-accent"
            style={{
              animationDuration: `${STEP_MS}ms`,
              animationPlayState: paused ? "paused" : "running",
            }}
          />
        </div>

        <div className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 md:gap-3 md:px-4 md:py-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[0.66rem] tracking-[0.14em] uppercase text-accent font-medium">
                {t.journey}
              </span>
              <span className="text-[0.66rem] tabular-nums text-muted font-mono">
                {currentIdx + 1} / {ERAS.length}
              </span>
            </div>
            <p className="display text-base md:text-lg text-parchment truncate mt-0.5">
              {era.title}{" "}
              <span className="text-xs md:text-sm font-sans font-normal text-parchment/70">· {era.date}</span>
            </p>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIdx <= 0}
              className="size-8 md:size-9 rounded-full inline-flex items-center justify-center text-muted hover:text-parchment hover:bg-parchment/10 transition disabled:opacity-30 disabled:pointer-events-none"
              aria-label={t.prevEra}
            >
              <ChevronLeft className="size-4" />
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="size-8 md:size-9 rounded-full inline-flex items-center justify-center text-parchment bg-parchment/12 hover:bg-parchment/20 transition active:scale-95"
              aria-label={paused ? t.journeyResume : t.journeyPause}
            >
              {paused ? (
                <Play className="size-3.5 md:size-4 fill-parchment ml-0.5" />
              ) : (
                <Pause className="size-3.5 md:size-4 fill-parchment" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentIdx >= ERAS.length - 1}
              className="size-8 md:size-9 rounded-full inline-flex items-center justify-center text-muted hover:text-parchment hover:bg-parchment/10 transition disabled:opacity-30 disabled:pointer-events-none"
              aria-label={t.nextEra}
            >
              <ChevronRight className="size-4" />
            </button>

            <button
              type="button"
              onClick={stopJourney}
              className="ml-0.5 size-8 md:size-9 rounded-full inline-flex items-center justify-center text-muted hover:text-parchment hover:bg-red-500/20 hover:text-red-300 transition"
              aria-label={t.journeyStop}
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
