import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { findArtifact } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { CertaintyBadge } from "@/components/certainty";
import { EvidenceLayers } from "@/components/evidence-layers";
import { ReconstructionNote } from "@/components/reconstruction-note";
import { mediaKind } from "@/lib/media-kind";
import { useAppStore } from "@/store/app-store";
import { useEffect, useRef } from "react";
import { useT } from "@/i18n";

export const Route = createFileRoute("/artifacts/$id")({
  component: ArtifactPage,
});

function ArtifactPage() {
  const { id } = Route.useParams();
  const era = useEra();
  const t = useT();
  const hydrateEra = useAppStore((s) => s.hydrateEra);
  const navigate = useNavigate();
  const inEra = era.artifacts.find((a) => a.id === id);
  const ready = useRef(false);

  useEffect(() => {
    const found = findArtifact(id);
    if (found) hydrateEra(found.era.id);
    const timer = window.setTimeout(() => {
      ready.current = true;
    }, 0);
    return () => window.clearTimeout(timer);
  }, [id, hydrateEra]);

  useEffect(() => {
    if (!ready.current) return;
    if (!era.artifacts.some((a) => a.id === id)) {
      void navigate({ to: "/artifacts" });
    }
  }, [era.id, id, era.artifacts, navigate]);

  const item = inEra;

  if (!item) {
    return (
      <div className="page-pad pt-32 text-muted">
        {t.itemNotFound}{" "}
        <Link to="/artifacts" className="text-accent">
          {t.toCollection}
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-2">
      <div className="relative flex h-[55vh] items-center justify-center bg-raised lg:h-dvh">
        {mediaKind(item.image, era) === "object" ? (
          <img
            src={item.image}
            alt={item.name}
            className="vitrine max-h-full max-w-full object-contain p-8 md:p-16"
          />
        ) : (
          <div className="page-pad max-w-md">
            <p className="text-[0.68rem] tracking-[0.14em] uppercase text-accent">{t.noSeparateImage}</p>
            <p className="display mt-4 text-4xl text-parchment">{item.name}</p>
            <p className="mt-3 text-sm text-muted">{item.material}</p>
          </div>
        )}
        <Link
          to="/artifacts"
          className="absolute left-4 top-20 z-10 inline-flex h-10 items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-parchment backdrop-blur-md transition-colors hover:bg-background"
        >
          <ArrowLeft className="size-3.5" />
          <span>{t.collection}</span>
        </Link>
      </div>
      <article className="page-pad py-10 lg:pt-28">
        <CertaintyBadge value={item.certainty} />
        <p className="mt-4 text-sm text-accent">{era.date}</p>
        <h1 className="display mt-2 text-5xl text-parchment">{item.name}</h1>
        <div className="mt-4">
          <ReconstructionNote src={item.image} artifactsPlate={era.artifactsPlate} />
        </div>
        <EvidenceLayers item={item} />
        <dl className="mt-10 flex flex-col">
          <Row k={t.period} v={item.period} />
          <Row k={t.material} v={item.material} />
          <Row k={t.function} v={item.function} />
          <Row k={t.culturalContext} v={item.context} />
          <Row k={t.sourceAnalogue} v={item.analogue} />
          <Row
            k={t.circle}
            v={item.cultureIds.map((c) => era.cultures[c]?.name ?? c).join(" · ")}
          />
        </dl>
      </article>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-border py-5">
      <dt className="text-sm text-accent">{k}</dt>
      <dd className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{v}</dd>
    </div>
  );
}
