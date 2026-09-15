import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Scan } from "lucide-react";
import { findPerson } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { CertaintyBadge, FactList } from "@/components/certainty";
import { ReconstructionNote } from "@/components/reconstruction-note";
import { Button } from "@/components/ui/button";
import { ImageStage } from "@/components/image-stage";
import type { Hotspot, PersonTabId } from "@/data/types";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { useT } from "@/i18n";

export const Route = createFileRoute("/people/$id")({
  component: PersonPage,
});

function PersonPage() {
  const { id } = Route.useParams();
  const era = useEra();
  const t = useT();
  const hydrateEra = useAppStore((s) => s.hydrateEra);
  const navigate = useNavigate();
  const inEra = era.people.find((p) => p.id === id);
  const [tab, setTab] = useState<PersonTabId>("image");
  const [inspect, setInspect] = useState(true);
  const [focus, setFocus] = useState<Hotspot | null>(null);
  const ready = useRef(false);

  const tabOrder: { id: PersonTabId; label: string }[] = [
    { id: "image", label: t.personTabs.image },
    { id: "clothing", label: t.personTabs.clothing },
    { id: "gear", label: t.personTabs.gear },
    { id: "life", label: t.personTabs.life },
    { id: "language", label: t.personTabs.language },
    { id: "archaeology", label: t.personTabs.archaeology },
  ];

  useEffect(() => {
    const found = findPerson(id);
    if (found) hydrateEra(found.era.id);
    const timer = window.setTimeout(() => {
      ready.current = true;
    }, 0);
    return () => window.clearTimeout(timer);
  }, [id, hydrateEra]);

  useEffect(() => {
    if (!ready.current) return;
    if (!era.people.some((p) => p.id === id)) {
      void navigate({ to: "/people" });
    }
  }, [era.id, id, era.people, navigate]);

  const person = inEra;
  const clothingById = (cid: string) => era.clothing.find((c) => c.id === cid);
  const artifactById = (aid: string) => era.artifacts.find((a) => a.id === aid);

  const focusCard = useMemo(() => {
    if (!focus) return null;
    if (focus.target.kind === "clothing") return clothingById(focus.target.id);
    if (focus.target.kind === "artifact") return artifactById(focus.target.id);
    return null;
  }, [focus, era]);

  if (!person) {
    return (
      <div className="page-pad pt-32">
        <p className="text-muted">{t.personNotFound}</p>
        <Link to="/people" className="mt-4 inline-block text-accent">
          {t.toPeople}
        </Link>
      </div>
    );
  }

  const tabData = person.tabs[tab];
  const culture = era.cultures[person.cultureId];

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[1.15fr_0.85fr]">
      <div className="relative h-[70vh] lg:h-dvh">
        <ImageStage
          src={person.portrait}
          alt={person.name}
          hotspots={person.hotspots}
          inspect={inspect}
          fit="contain"
          aspect="2 / 3"
          onHotspot={(h) => {
            setFocus(h);
            if (h.target.kind === "clothing") setTab("clothing");
            if (h.target.kind === "artifact") setTab("gear");
          }}
          className="h-full w-full"
        />
        <Link
          to="/people"
          className="absolute left-4 top-20 z-20 inline-flex h-10 items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-parchment backdrop-blur-md transition-colors hover:bg-background"
        >
          <ArrowLeft className="size-3.5" />
          <span>{t.nav.people}</span>
        </Link>
        <Button
          variant="ghost"
          size="sm"
          className="absolute right-4 top-20 z-20 h-10 rounded-full border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-parchment backdrop-blur-md transition-colors hover:bg-background"
          onClick={() => setInspect((v) => !v)}
        >
          <Scan className="size-3.5" />
          <span>{inspect ? t.hidePoints : t.inspect}</span>
        </Button>
        <p className="absolute bottom-4 left-4 z-20 text-xs tracking-wide text-muted">
          {t.dragZoom}
        </p>
      </div>

      <aside className="flex flex-col bg-card px-5 py-8 md:px-10 lg:h-dvh lg:overflow-y-auto lg:pt-28">
        <p className="text-sm text-accent">{culture?.name ?? person.role}</p>
        <h1 className="display mt-2 text-4xl text-parchment md:text-5xl">{person.name}</h1>
        <p className="mt-2 text-sm text-muted">{person.yearLabel}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted">{person.summary}</p>
        <div className="mt-4">
          <ReconstructionNote kind="figure" />
        </div>

        <div className="mt-8 flex gap-1 overflow-x-auto border-b border-border" role="tablist">
          {tabOrder.map((tabItem) => (
            <button
              key={tabItem.id}
              type="button"
              role="tab"
              aria-selected={tab === tabItem.id}
              onClick={() => setTab(tabItem.id)}
              className={cn(
                "h-11 shrink-0 px-3 text-sm tracking-wide",
                tab === tabItem.id
                  ? "-mb-px border-b border-accent text-parchment"
                  : "text-muted hover:text-parchment",
              )}
            >
              {person.tabs[tabItem.id]?.title ?? tabItem.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <h2 className="display text-2xl text-parchment">{tabData.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{tabData.body}</p>
          <div className="mt-6">
            <FactList facts={tabData.facts} />
          </div>
        </div>

        {tab === "clothing" && (
          <ul className="mt-8 flex flex-col">
            {person.clothingIds.map((cid) => {
              const c = clothingById(cid);
              if (!c) return null;
              return (
                <li key={cid} className="border-t border-border py-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="display text-xl text-parchment">{c.name}</h3>
                    <CertaintyBadge value={c.certainty} />
                  </div>
                  {c.slot && (
                    <p className="mt-2 text-sm text-accent">{t.slots[c.slot]}</p>
                  )}
                  <p className="mt-2 text-sm text-muted">{c.material}</p>
                  <p className="mt-1 text-sm text-subtle">{c.purpose}</p>
                </li>
              );
            })}
          </ul>
        )}

        {tab === "language" && (
          <Link to="/voices" className="mt-8 inline-flex h-11 items-center text-sm text-accent">
            {t.voices}
          </Link>
        )}

        {focusCard && (
          <div className="mt-8 border-t border-border pt-5">
            <p className="text-sm text-accent">{focus?.label}</p>
            <h3 className="display mt-1 text-2xl text-parchment">{focusCard.name}</h3>
            {"material" in focusCard && (
              <p className="mt-2 text-sm text-muted">{focusCard.material}</p>
            )}
            {"purpose" in focusCard && (
              <p className="mt-2 text-sm text-muted">{focusCard.purpose}</p>
            )}
            {"function" in focusCard && (
              <p className="mt-2 text-sm text-muted">{focusCard.function}</p>
            )}
            <p className="mt-2 text-sm text-muted">
              {"context" in focusCard ? focusCard.context : ""}
            </p>
          </div>
        )}

        <button
          type="button"
          className="mt-10 self-start text-sm text-subtle hover:text-parchment"
          onClick={() => navigate({ to: "/people" })}
        >
          {t.otherFigures}
        </button>
      </aside>
    </div>
  );
}
