import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CloudSun, Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { useEra } from "@/data/use-era";
import { FactList } from "@/components/certainty";
import { SourcesBlock } from "@/components/sources-block";
import { TimelineBar } from "@/components/timeline-bar";
import { Button } from "@/components/ui/button";
import { JourneyButton } from "@/components/era-journey";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export const Route = createFileRoute("/time")({ component: TimePage });

const PHASE_ICONS: Record<string, typeof Sun> = {
  dawn: Sunrise,
  morning: CloudSun,
  day: Sun,
  evening: Sunset,
  night: Moon,
};

function TimePage() {
  const era = useEra();
  const t = useT();
  const [phase, setPhase] = useState(era.dayPhases[2]?.id ?? era.dayPhases[0]?.id ?? "day");
  useEffect(() => {
    setPhase(era.dayPhases[2]?.id ?? era.dayPhases[0]?.id ?? "day");
  }, [era.id]);
  const current = era.dayPhases.find((p) => p.id === phase) ?? era.dayPhases[0];
  const currentGrade = current?.grade || current?.id || phase;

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
        {/* Base Era Image with smooth filter transition */}
        <img
          key={`${era.id}-${current?.image}`}
          src={current?.image}
          alt={current?.title}
          className={cn(
            "absolute inset-0 h-full w-full object-cover era-hero",
            currentGrade && `grade-${currentGrade}`,
          )}
        />

        {/* Dynamic atmospheric lighting layer based on time of day */}
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-700 pointer-events-none",
            currentGrade === "dawn" && "scrim-time-dawn opacity-90",
            currentGrade === "morning" && "scrim-time-morning opacity-85",
            currentGrade === "day" && "scrim-time-day opacity-75",
            currentGrade === "evening" && "scrim-time-evening opacity-95",
            currentGrade === "night" && "scrim-time-night opacity-95",
          )}
        />

        {/* Night sky celestial stars */}
        <div
          className={cn(
            "absolute inset-0 night-stars transition-opacity duration-700 pointer-events-none",
            currentGrade === "night" ? "opacity-75" : "opacity-0",
          )}
        />

        {/* Night campfire / settlement hearth warmth */}
        <div
          className={cn(
            "absolute inset-0 night-hearth-glow transition-opacity duration-700 pointer-events-none",
            currentGrade === "night" ? "opacity-90" : "opacity-0",
          )}
        />

        {/* Base contrast scrim for text legibility */}
        <div className="absolute inset-0 scrim-hero pointer-events-none" />

        <div className="relative z-10 flex min-h-[85vh] flex-col justify-end page-pad pb-16">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-parchment/80 font-medium">
            <span className="inline-block size-2 rounded-full bg-accent animate-pulse" />
            <span>{t.oneDayLabel} · {era.date}</span>
            <span className="text-muted">/</span>
            <span className="text-accent">{current?.name}</span>
          </div>

          <h2 className="display mt-3 text-5xl text-parchment md:text-7xl">{current?.name}</h2>
          <p className="mt-2 text-xl text-muted font-medium">{current?.title}</p>

          {current?.beats.length ? (
            <div className="mt-5 flex flex-wrap items-center gap-2 max-w-2xl">
              {current.beats.map((beat, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-3 py-1 rounded-md text-xs bg-card/85 border border-border/70 text-parchment/90 backdrop-blur-sm shadow-sm"
                >
                  {beat}
                </span>
              ))}
            </div>
          ) : null}

          {/* Interactive time-of-day tabs */}
          <div
            className="mt-8 flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-card/80 backdrop-blur-md border border-border/80 w-fit max-w-full shadow-lg"
            role="tablist"
            aria-label={t.hoursOfDay}
          >
            {era.dayPhases.map((p) => {
              const Icon = PHASE_ICONS[p.id] || Sun;
              const isSelected = phase === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setPhase(p.id)}
                  className={cn(
                    "inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-300",
                    isSelected
                      ? "bg-accent/25 text-parchment border border-accent/70 shadow-md shadow-accent/15 scale-[1.02]"
                      : "text-muted hover:text-parchment hover:bg-raised/60 border border-transparent",
                  )}
                >
                  <Icon
                    className={cn(
                      "size-4 shrink-0 transition-colors",
                      isSelected ? "text-accent" : "text-subtle",
                    )}
                  />
                  <span>{p.name}</span>
                </button>
              );
            })}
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
