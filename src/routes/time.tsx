import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useEra } from "@/data/use-era";
import { FactList } from "@/components/certainty";
import { SourcesBlock } from "@/components/sources-block";
import { TimelineBar } from "@/components/timeline-bar";
import { Button } from "@/components/ui/button";
import { JourneyButton } from "@/components/era-journey";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export const Route = createFileRoute("/time")({ component: TimePage });

function TimePage() {
  const era = useEra();
  const t = useT();
  const [phase, setPhase] = useState(era.dayPhases[2]?.id ?? era.dayPhases[0]?.id ?? "day");
  useEffect(() => {
    setPhase(era.dayPhases[2]?.id ?? era.dayPhases[0]?.id ?? "day");
  }, [era.id]);
  const current = era.dayPhases.find((p) => p.id === phase) ?? era.dayPhases[0];

  return (
    <div>
      <section className="page-pad pt-28 pb-4">
        <p className="text-sm text-muted">
          {t.timeKicker} · {era.period}
        </p>
        <h1 className="display mt-2 text-4xl text-parchment md:text-5xl">{era.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          {t.timeLeadBefore} {era.subtitle}.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <JourneyButton />
          <Link to="/voices" className="text-sm text-accent hover:text-parchment">
            {t.voices}
          </Link>
        </div>
      </section>

      <div className="border-y border-border">
        <TimelineBar />
      </div>

      <section className="relative min-h-[85vh] overflow-hidden">
        <img
          key={`${era.id}-${current?.id}`}
          src={current?.image}
          alt={current?.title}
          className={cn(
            "absolute inset-0 h-full w-full object-cover era-hero",
            current?.grade && `grade-${current.grade}`,
          )}
        />
        <div className="absolute inset-0 scrim-hero" />
        <div className="relative z-10 flex min-h-[85vh] flex-col justify-end page-pad pb-16">
          <p className="text-sm text-parchment/75">
            {t.oneDayLabel} · {era.date}
          </p>
          <h2 className="display mt-3 text-5xl text-parchment md:text-7xl">{current?.name}</h2>
          <p className="mt-2 text-xl text-muted">{current?.title}</p>
          {current?.beats.length ? (
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-parchment/80">
              {current.beats.join(" · ")}
            </p>
          ) : null}
          <div className="mt-10 flex flex-wrap gap-5" role="tablist" aria-label={t.hoursOfDay}>
            {era.dayPhases.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={phase === p.id}
                onClick={() => setPhase(p.id)}
                className={cn(
                  "h-11 border-b text-sm tracking-wide",
                  phase === p.id
                    ? "border-accent text-parchment"
                    : "border-transparent text-muted hover:text-parchment",
                )}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/world">
              <Button variant="ghost">{t.backToSettlement}</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="page-pad py-20">
        <p className="text-sm text-muted">{t.context}</p>
        <h2 className="display mt-3 text-4xl text-parchment">{era.environment}</h2>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">{era.description}</p>
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm text-accent">{t.economy}</p>
            <div className="mt-5">
              <FactList facts={era.economy} />
            </div>
          </div>
          <div>
            <p className="text-sm text-accent">{t.beliefs}</p>
            <div className="mt-5">
              <FactList facts={era.religion} />
            </div>
          </div>
        </div>
        {era.sites.length > 0 && (
          <div className="mt-16">
            <p className="text-sm text-accent">{t.sites}</p>
            <ul className="mt-4">
              {era.sites.map((s) => (
                <li key={s.name} className="border-t border-border py-5">
                  <h3 className="display text-2xl text-parchment">{s.name}</h3>
                  <p className="mt-2 text-sm text-muted">{s.note}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        <SourcesBlock sources={era.sources} />
      </section>
    </div>
  );
}
