import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Play, Volume2, Languages } from "lucide-react";
import { useEra } from "@/data/use-era";
import { CertaintyBadge } from "@/components/certainty";
import { Button } from "@/components/ui/button";
import { speechLang, useLocale, useT } from "@/i18n";
import type { LanguageGroup } from "@/data/types";

export const Route = createFileRoute("/voices")({ component: VoicesPage });

function VoicesPage() {
  const era = useEra();
  const t = useT();
  const locale = useLocale();
  const [playing, setPlaying] = useState<string | null>(null);

  function hear(g: LanguageGroup) {
    setPlaying(g.id);
    try {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setPlaying(null);
        return;
      }
      window.speechSynthesis.cancel();
      const cleanScript = g.sample.script.replace(/[*?()·]/g, " ").replace(/\s+/g, " ").trim();
      const hasWord = cleanScript && cleanScript !== "—";
      const intro = locale === "en" ? "Reconstructed term:" : "Реконструированное слово:";
      const speechText = hasWord
        ? `${cleanScript}. ${intro} ${g.sample.meaning}. ${g.sample.note}`
        : `${g.name}. ${g.sample.meaning}. ${g.sample.note}`;

      const u = new SpeechSynthesisUtterance(speechText);
      u.lang = speechLang(locale);
      u.rate = 0.82;
      u.pitch = 0.95;
      u.onend = () => setPlaying(null);
      u.onerror = () => setPlaying(null);
      window.speechSynthesis.speak(u);
    } catch {
      setPlaying(null);
    }
  }

  return (
    <div className="page-pad pt-28 pb-16 max-w-4xl mx-auto">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
        <Languages className="size-4" />
        <span>{t.voicesKicker} · {era.date}</span>
      </div>
      <h1 className="display mt-3 text-5xl text-parchment md:text-7xl">{t.voicesTitle}</h1>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">{era.languageDisclaimer}</p>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-subtle">{t.voicesReadLead}</p>

      <div className="mt-12 space-y-12">
        {era.languages.map((g) => {
          const isPlaying = playing === g.id;
          const hasScript = g.sample.script && g.sample.script !== "—";

          return (
            <article
              key={g.id}
              className="border border-border/60 rounded-xl p-6 md:p-8 bg-card/60 backdrop-blur-sm transition-colors duration-200 hover:border-border"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="display text-3xl text-parchment md:text-4xl">{g.name}</h2>
                    <CertaintyBadge value={g.certainty} />
                  </div>
                </div>
              </div>

              {/* Lineage hierarchy */}
              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-subtle mb-2">
                  {locale === "en" ? "Language lineage" : "Языковое древо"}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                  {g.lineage.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="bg-raised px-2.5 py-1 rounded border border-border/40 text-xs">
                        {step}
                      </span>
                      {i < g.lineage.length - 1 && (
                        <span className="text-subtle text-xs">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample pronunciation card */}
              <div className="mt-8 rounded-lg bg-raised/70 border border-border/40 p-5">
                <p className="text-xs uppercase tracking-wider text-subtle">
                  {locale === "en" ? "Historical Sample / Phonetics" : "Образец речи / реконструкция"}
                </p>
                <p className="display mt-3 text-2xl text-parchment md:text-4xl tracking-wide font-medium">
                  {g.sample.script}
                </p>
                <p className="mt-2 text-sm text-foreground/90 font-medium">
                  {g.sample.meaning}
                </p>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  {g.sample.note}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <Button
                  variant={isPlaying ? "primary" : "ghost"}
                  size="md"
                  className="gap-2"
                  onClick={() => hear(g)}
                >
                  {isPlaying ? (
                    <>
                      <Volume2 className="size-4 animate-pulse text-parchment" />
                      <span>{t.sounding}</span>
                    </>
                  ) : (
                    <>
                      <Play className="size-4" />
                      <span>{hasScript ? (locale === "en" ? "Pronounce sample" : "Озвучить образец") : t.hearModern}</span>
                    </>
                  )}
                </Button>
                {isPlaying && (
                  <span className="text-xs text-muted animate-pulse">
                    {locale === "en" ? "Playing synthesized phonetics..." : "Воспроизведение синтезированной фонетики..."}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
