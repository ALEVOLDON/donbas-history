import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JourneyButton } from "@/components/era-journey";
import { TimelineBar } from "@/components/timeline-bar";
import { MobileHeroEraBar } from "@/components/mobile-era-swipe";
import { FactList } from "@/components/certainty";
import { SourcesBlock } from "@/components/sources-block";
import { useEra } from "@/data/use-era";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const era = useEra();
  const t = useT();
  const cultures = Object.values(era.cultures);
  const peopleCount = era.people.length;

  return (
    <div>
      <section className="relative min-h-dvh overflow-hidden">
        <img
          key={era.heroImage}
          src={era.heroImage}
          alt={`${era.title}. ${era.subtitle}`}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover era-hero kenburns"
        />
        <div className="absolute inset-0 scrim-hero" />
        <div
          className="absolute inset-0"
          style={{
            background: `color-mix(in oklab, ${era.tint} 14%, transparent)`,
          }}
        />

        <div className="relative z-10 flex min-h-dvh flex-col justify-end page-pad pb-40 pt-28 lg:pb-32">
          <div className="stagger-in max-w-3xl" key={era.id}>
            <p className="text-sm tracking-wide text-parchment/75">{era.period}</p>
            <h1 className="display mt-4 text-[clamp(3rem,8vw,7rem)] leading-[0.92] text-foreground">
              {era.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-parchment/85 md:text-lg">
              {era.homeLead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/world">
                <Button>{t.enterWorld}</Button>
              </Link>
              <JourneyButton />
              <Link
                to="/about"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border/80 bg-raised/50 px-4 py-2 text-sm text-parchment/80 transition-colors hover:border-accent hover:bg-raised hover:text-parchment"
              >
                <BookOpen className="size-4 text-accent" />
                <span>{t.aboutProjectTeaser}</span>
              </Link>
            </div>
            <p className="mt-4 max-w-md text-sm text-parchment/60">{t.journeyHint}</p>
            <MobileHeroEraBar />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 hidden bg-gradient-to-t from-background via-background/85 to-transparent lg:block">
          <TimelineBar />
        </div>
      </section>

      <div className="border-t border-border lg:hidden">
        <TimelineBar />
      </div>

      <section className="page-pad py-24 md:py-32">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted">{era.date}</p>
            <h2 className="display mt-2 text-4xl text-parchment md:text-5xl">{era.peopleTitle}</h2>
          </div>
          <Link
            to="/people"
            className="hidden text-sm text-accent hover:text-parchment sm:inline"
          >
            {t.allFigures}
          </Link>
        </div>
        <div
          className={cn(
            "-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2",
            "md:-mx-12 md:px-12",
            "lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0",
            peopleCount >= 5
              ? "lg:grid-cols-5"
              : peopleCount === 4
                ? "lg:grid-cols-4"
                : "lg:grid-cols-3",
          )}
        >
          {era.people.map((p) => (
            <Link
              key={p.id}
              to="/people/$id"
              params={{ id: p.id }}
              className="group w-[58vw] shrink-0 snap-start sm:w-56 lg:w-auto"
            >
              <div className="overflow-hidden">
                <img
                  src={p.portrait}
                  alt={p.name}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[2/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-sm text-muted">{p.role}</p>
              <h3 className="display mt-1 text-2xl text-parchment md:text-3xl">{p.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <Link to="/world" className="group relative block overflow-hidden">
          <img
            src={era.worldImage}
            alt={era.worldTitle}
            loading="lazy"
            decoding="async"
            className="h-[min(78vh,820px)] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 scrim-stage" />
          <div className="absolute bottom-8 left-0 right-0 page-pad md:bottom-12">
            <p className="text-sm text-parchment/75">{era.worldTitle}</p>
            <h2 className="display mt-2 text-4xl text-parchment md:text-6xl">{t.enterSettlement}</h2>
          </div>
        </Link>
      </section>

      <section className="page-pad py-24 md:py-32">
        <p className="text-sm text-muted">{era.period}</p>
        <h2 className="display mt-3 max-w-4xl text-3xl text-parchment md:text-5xl">
          {era.environment}
        </h2>
        {cultures.length > 0 && (
          <p className="mt-6 max-w-2xl text-sm tracking-wide text-accent">
            {cultures.map((c) => c.name).join(" · ")}
          </p>
        )}
        <div className="mt-12 max-w-2xl">
          <FactList facts={era.economy.slice(0, 3)} />
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link to="/time">
            <Button variant="ghost">
              {t.oneDay} · {era.date}
            </Button>
          </Link>
          <Link to="/voices" className="text-sm text-accent hover:text-parchment">
            {t.voices}
          </Link>
        </div>
      </section>

      <section className="page-pad pb-28 pt-4">
        <blockquote className="display max-w-4xl text-3xl leading-snug text-parchment md:text-5xl">
          {era.quote}
        </blockquote>
        <SourcesBlock sources={era.sources} />
      </section>

      <section className="page-pad pb-28">
        <div className="rounded-xl border border-border/70 bg-card/60 p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-accent">{t.aboutKicker}</p>
            <h3 className="display mt-2 text-2xl md:text-4xl text-parchment">{t.aboutBannerTitle}</h3>
            <p className="mt-3 text-sm text-muted leading-relaxed">{t.aboutBannerDesc}</p>
          </div>
          <Link to="/about">
            <Button variant="ghost" className="border-accent/60 text-parchment hover:border-accent hover:bg-raised whitespace-nowrap">
              {t.aboutBannerButton}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
