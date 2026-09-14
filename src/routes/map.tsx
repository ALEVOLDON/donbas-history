import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MODERN_MAP } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { HotspotMark } from "@/components/hotspot";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export const Route = createFileRoute("/map")({ component: MapPage });

function MapPage() {
  const era = useEra();
  const t = useT();
  const [modern, setModern] = useState(false);
  const [active, setActive] = useState(era.mapPins[0]?.id);
  useEffect(() => {
    setActive(era.mapPins[0]?.id);
  }, [era.id]);
  const pin = era.mapPins.find((p) => p.id === active) ?? era.mapPins[0];
  const mapSrc = modern ? MODERN_MAP : era.mapImage;

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <img
        key={mapSrc}
        src={mapSrc}
        alt={modern ? t.modernMapAlt : era.mapTitle}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 scrim-stage" />

      <div className="relative z-10 page-pad pt-24 pointer-events-none">
        <p className="text-sm text-parchment/75">{modern ? t.today : era.mapKicker}</p>
        <h1 className="display mt-2 text-4xl text-parchment md:text-6xl">
          {modern ? t.whereNow : era.mapTitle}
        </h1>
        <div
          className="mt-6 flex gap-6 text-sm pointer-events-auto"
          role="group"
          aria-label={t.mapType}
        >
          <button
            type="button"
            onClick={() => setModern(false)}
            className={cn(
              "h-11 border-b",
              !modern
                ? "border-accent text-parchment"
                : "border-transparent text-muted hover:text-parchment",
            )}
          >
            {t.era}
          </button>
          <button
            type="button"
            onClick={() => setModern(true)}
            className={cn(
              "h-11 border-b",
              modern
                ? "border-accent text-parchment"
                : "border-transparent text-muted hover:text-parchment",
            )}
          >
            {t.today}
          </button>
        </div>
      </div>

      {!modern &&
        era.mapPins.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(p.id)}
            aria-label={p.name}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <HotspotMark label={p.name} active={active === p.id} />
          </button>
        ))}

      {modern && (
        <div
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: "52%", top: "48%" }}
        >
          <HotspotMark label={t.youAreHere} active />
        </div>
      )}

      {pin && !modern && (
        <aside className="absolute bottom-20 left-3 right-3 z-20 panel p-5 md:bottom-8 md:left-8 md:right-auto md:w-[380px]">
          <p className="text-sm text-muted">{t.mapKind[pin.kind]}</p>
          <h2 className="display mt-1 text-3xl text-parchment">{pin.name}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{pin.note}</p>
        </aside>
      )}
      {modern && (
        <aside className="absolute bottom-20 left-3 right-3 z-20 panel p-5 md:bottom-8 md:left-8 md:right-auto md:w-[380px]">
          <p className="text-sm text-muted">{t.landmark}</p>
          <h2 className="display mt-1 text-3xl text-parchment">{t.donetsBasin}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t.modernMapBody(era.title)}</p>
        </aside>
      )}
    </div>
  );
}
