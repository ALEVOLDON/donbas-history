import { useEffect, useRef } from "react";
import { ERAS } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n";

const STEP_MS = 2600;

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
  const indexRef = useRef(0);

  useEffect(() => {
    if (!journeyOn) return;
    indexRef.current = 0;
    const first = ERAS[0];
    if (first) setEra(first.id, { fromJourney: true });
    const timer = window.setInterval(() => {
      const next = indexRef.current + 1;
      if (next >= ERAS.length) {
        stopJourney();
        return;
      }
      indexRef.current = next;
      const eraItem = ERAS[next];
      if (eraItem) setEra(eraItem.id, { fromJourney: true });
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [journeyOn, setEra, stopJourney]);

  if (!journeyOn) return null;

  const idx = Math.max(0, ERAS.findIndex((e) => e.id === era.id));

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[5.5rem] z-40 px-4 md:bottom-8 lg:bottom-10">
      <div className="pointer-events-auto mx-auto flex max-w-xl items-center justify-between gap-4 border border-border bg-[color-mix(in_oklab,var(--color-background)_92%,transparent)] px-4 py-3 backdrop-blur-md">
        <div>
          <p className="text-[0.68rem] tracking-[0.14em] uppercase text-accent">{t.journey}</p>
          <p className="display text-xl text-parchment">
            {era.title} · {era.date}
          </p>
          <p className="mt-1 text-sm text-subtle">
            {idx + 1} / {ERAS.length}
          </p>
        </div>
        <Button type="button" variant="ghost" size="md" onClick={stopJourney}>
          {t.journeyStop}
        </Button>
      </div>
    </div>
  );
}
