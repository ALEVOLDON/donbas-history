import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { useEra } from "@/data/use-era";
import { FactList } from "@/components/certainty";
import { HotspotMark } from "@/components/hotspot";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Building } from "@/data/types";
import { useT } from "@/i18n";

type Search = { spot?: string };

export const Route = createFileRoute("/world")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    spot: typeof s.spot === "string" ? s.spot : undefined,
  }),
  component: WorldPage,
});

function WorldPage() {
  const { spot } = Route.useSearch();
  const navigate = useNavigate();
  const era = useEra();
  const t = useT();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const selected = useMemo(
    () => era.buildings.find((b) => b.id === spot) ?? null,
    [spot, era.buildings],
  );

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduce) return;
    const onMove = (e: MouseEvent) => {
      setTilt({
        x: (e.clientX / window.innerWidth - 0.5) * 8,
        y: (e.clientY / window.innerHeight - 0.5) * 5,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="relative min-h-dvh overflow-hidden bg-background">
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translate(${tilt.x}px, ${tilt.y}px) scale(1.06)`,
          transition: "transform 140ms linear",
        }}
      >
        <img
          key={era.worldImage}
          src={era.worldImage}
          alt={era.worldTitle}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 scrim-stage" />

      <div className="relative z-10 page-pad pt-24 pointer-events-none">
        <p className="text-sm text-parchment/75">{era.date}</p>
        <h1 className="display mt-2 text-3xl text-parchment md:text-5xl">{era.worldTitle}</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{era.worldLead}</p>
      </div>

      <div className="absolute inset-0 z-10">
        {era.worldHotspots.map((h) =>
          h.kind === "route" && h.to ? (
            <Link
              key={h.id}
              to={h.to}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
            >
              <HotspotMark label={h.label} />
            </Link>
          ) : (
            <button
              key={h.id}
              type="button"
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              aria-label={h.label}
              onClick={() => navigate({ to: "/world", search: { spot: h.id } })}
            >
              <HotspotMark label={h.label} active={spot === h.id} />
            </button>
          ),
        )}
      </div>

      {selected && (
        <BuildingPanel
          building={selected}
          objectLabel={t.object}
          closeLabel={t.close}
          onClose={() => navigate({ to: "/world", search: { spot: undefined } })}
        />
      )}
    </div>
  );
}

function BuildingPanel({
  building,
  onClose,
  objectLabel,
  closeLabel,
}: {
  building: Building;
  onClose: () => void;
  objectLabel: string;
  closeLabel: string;
}) {
  return (
    <aside
      className={cn(
        "absolute z-20 panel overflow-hidden",
        "bottom-20 left-3 right-3 max-h-[70vh] overflow-y-auto",
        "md:bottom-6 md:left-auto md:right-6 md:w-[400px] md:max-h-[80vh]",
      )}
    >
      <img src={building.image} alt="" className="h-40 w-full object-cover" />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted">{objectLabel}</p>
            <h2 className="display text-3xl text-parchment">{building.name}</h2>
          </div>
          <Button variant="quiet" size="icon" onClick={onClose} aria-label={closeLabel}>
            <X className="size-4" />
          </Button>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">{building.body}</p>
        <div className="mt-5">
          <FactList facts={building.facts} />
        </div>
      </div>
    </aside>
  );
}
