import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Play, Volume2, VolumeX, Languages, Sliders, Sparkles, Square } from "lucide-react";
import { useEra } from "@/data/use-era";
import { CertaintyBadge } from "@/components/certainty";
import { Button } from "@/components/ui/button";
import { useLocale, useT } from "@/i18n";
import type { LanguageGroup } from "@/data/types";
import {
  cleanPhoneticsForSpeech,
  getAvailableVoices,
  getPreferredVoice,
  speakText,
  stopSpeaking,
} from "@/lib/ai/speech";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/voices")({ component: VoicesPage });

export function VoicesPage() {
  const era = useEra();
  const t = useT();
  const locale = useLocale();

  const [playingId, setPlayingId] = useState<string | null>(null);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>("");
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [showSettings, setShowSettings] = useState(false);

  // Initialize voices and user settings
  useEffect(() => {
    const updateVoices = () => {
      const voices = getAvailableVoices(locale);
      setAvailableVoices(voices);

      const savedVoice = typeof window !== "undefined" ? window.localStorage.getItem("zh-guide-voice") : null;
      if (savedVoice && !savedVoice.toLowerCase().includes("irina") && voices.some((v) => v.name === savedVoice)) {
        setSelectedVoice(savedVoice);
      } else {
        const best = getPreferredVoice(locale);
        if (best) setSelectedVoice(best.name);
      }

      const savedRate = typeof window !== "undefined" ? Number(window.localStorage.getItem("zh-speech-rate")) : 0;
      if (savedRate > 0.5) setSpeechRate(savedRate);
    };

    updateVoices();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, [locale]);

  function onSelectVoice(name: string) {
    setSelectedVoice(name);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("zh-guide-voice", name);
    }
  }

  function onSelectRate(rate: number) {
    setSpeechRate(rate);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("zh-speech-rate", String(rate));
    }
  }

  function testVoiceSample() {
    stopSpeaking();
    setPlayingId("sample");
    const sample =
      locale === "en"
        ? "Historical reconstruction and living voices of the Seversky Donets."
        : "Живая история Северского Донца: подлинное звучание степи, ремёсел и древних культур.";

    speakText(
      sample,
      locale,
      () => setPlayingId(null),
      { voiceName: selectedVoice, rate: speechRate, pitch: 1.0 },
    );
  }

  function stopAll() {
    stopSpeaking();
    setPlayingId(null);
  }

  // Pronounce just the historical word phonetically
  function hearWordOnly(g: LanguageGroup) {
    stopSpeaking();
    const cleanWord = cleanPhoneticsForSpeech(g.sample.script, locale);
    if (!cleanWord) return;

    setPlayingId(`${g.id}-word`);
    speakText(
      cleanWord,
      locale,
      () => setPlayingId(null),
      { voiceName: selectedVoice, rate: speechRate * 0.95, pitch: 1.0 },
    );
  }

  // Pronounce word with concise translation (clean, natural, no bibliography)
  function hearWithMeaning(g: LanguageGroup) {
    stopSpeaking();
    const cleanWord = cleanPhoneticsForSpeech(g.sample.script, locale);
    const hasWord = !!cleanWord;

    const speechText = hasWord
      ? `${cleanWord}. В переводе: ${g.sample.meaning.replace(/[*()]/g, "")}.`
      : `${g.name}. ${g.sample.meaning.replace(/[*()]/g, "")}.`;

    setPlayingId(`${g.id}-full`);
    speakText(
      speechText,
      locale,
      () => setPlayingId(null),
      { voiceName: selectedVoice, rate: speechRate, pitch: 1.0 },
    );
  }

  return (
    <div className="page-pad pt-28 pb-16 max-w-4xl mx-auto">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
        <Languages className="size-4" />
        <span>{t.voicesKicker} · {era.date}</span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mt-3">
        <h1 className="display text-4xl text-parchment md:text-6xl">{t.voicesTitle}</h1>

        {/* Narrator Voice Settings Button */}
        <Button
          variant="quiet"
          size="sm"
          onClick={() => setShowSettings(!showSettings)}
          className={cn("gap-2 border border-border/60", showSettings && "border-accent bg-accent/10 text-parchment")}
        >
          <Sliders className="size-3.5 text-accent" />
          <span>{locale === "en" ? "Narrator Voice Studio" : "Студия голоса диктора"}</span>
        </Button>
      </div>

      {/* Narrator Settings Studio Box */}
      {showSettings && (
        <div className="mt-6 p-6 rounded-2xl bg-card/85 border border-border/80 shadow-elev space-y-4 backdrop-blur-md animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-accent" />
              <p className="text-sm font-medium text-parchment">
                {locale === "en" ? "Speech Synthesis & Narrator Configuration" : "Настройки синтеза речи и голоса диктора"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowSettings(false)}
              className="text-xs text-muted hover:text-foreground"
            >
              ✕
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Voice select */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted mb-1.5 font-medium">
                {locale === "en" ? "Select Voice:" : "Выбор голоса:"}
              </label>
              {availableVoices.length > 0 ? (
                <select
                  value={selectedVoice}
                  onChange={(e) => onSelectVoice(e.target.value)}
                  className="w-full bg-raised px-3 py-2 text-xs text-foreground rounded-lg border border-border/70 focus:outline-none focus:border-accent"
                >
                  {availableVoices.map((v) => (
                    <option key={v.name} value={v.name}>
                      {v.name} {v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("online") ? "✨ (Natural)" : ""}
                    </option>
                  ))}
                </select>
              ) : (
                <p className="text-xs text-muted">
                  {locale === "en" ? "Loading browser voices..." : "Загрузка голосов браузера..."}
                </p>
              )}
            </div>

            {/* Speed select */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted mb-1.5 font-medium">
                {locale === "en" ? "Speaking Speed:" : "Скорость речи:"}
              </label>
              <div className="flex items-center gap-2">
                {[
                  { rate: 0.9, label: "0.9x (Размеренно)" },
                  { rate: 1.0, label: "1.0x (Естественно)" },
                  { rate: 1.12, label: "1.1x (Быстро)" },
                ].map((item) => (
                  <button
                    key={item.rate}
                    type="button"
                    onClick={() => onSelectRate(item.rate)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                      Math.abs(speechRate - item.rate) < 0.05
                        ? "bg-accent/20 border-accent text-parchment"
                        : "bg-raised/70 border-border/60 text-muted hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
            <Button
              size="sm"
              variant="bronze"
              onClick={testVoiceSample}
              disabled={playingId === "sample"}
              className="gap-2"
            >
              <Play className="size-3.5" />
              <span>{locale === "en" ? "Test Narrator Voice" : "Послушать образец диктора"}</span>
            </Button>

            <p className="text-[11px] text-subtle leading-relaxed max-w-md">
              💡{" "}
              {locale === "en"
                ? "For high-definition human voices, open the site in Microsoft Edge (Microsoft Dmitry/Svetlana Online) or Chrome (Google русский)."
                : "Для максимально живого студийного звука рекомендуем Microsoft Edge (там доступны нейросетевые голоса Microsoft Dmitry и Svetlana Online) или Chrome (Google русский)."}
            </p>
          </div>
        </div>
      )}

      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">{era.languageDisclaimer}</p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-subtle">{t.voicesReadLead}</p>

      {/* Languages List */}
      <div className="mt-10 space-y-10">
        {era.languages.map((g) => {
          const isPlayingWord = playingId === `${g.id}-word`;
          const isPlayingFull = playingId === `${g.id}-full`;
          const isPlaying = isPlayingWord || isPlayingFull;
          const cleanWord = cleanPhoneticsForSpeech(g.sample.script, locale);
          const hasScript = !!cleanWord && g.sample.script !== "—";

          return (
            <article
              key={g.id}
              className={cn(
                "border rounded-2xl p-6 md:p-8 bg-card/75 backdrop-blur-sm transition-all duration-300",
                isPlaying ? "border-accent/80 shadow-lg shadow-accent/10" : "border-border/60 hover:border-border",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h2 className="display text-3xl text-parchment md:text-4xl">{g.name}</h2>
                  <CertaintyBadge value={g.certainty} />
                </div>
              </div>

              {/* Lineage hierarchy */}
              <div className="mt-5">
                <p className="text-xs uppercase tracking-wider text-subtle mb-2 font-medium">
                  {locale === "en" ? "Language lineage" : "Языковое древо"}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                  {g.lineage.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="bg-raised px-2.5 py-1 rounded-md border border-border/40 text-xs">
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
              <div className="mt-6 rounded-xl bg-raised/80 border border-border/50 p-5 md:p-6 shadow-sm">
                <p className="text-xs uppercase tracking-wider text-accent font-medium">
                  {locale === "en" ? "Historical Reconstructed Phonetics" : "Реконструированная историческая фонетика"}
                </p>
                <p className="display mt-2 text-3xl text-parchment md:text-4xl tracking-wide font-medium">
                  {g.sample.script}
                </p>
                <p className="mt-2 text-sm text-foreground/90 font-medium">
                  {g.sample.meaning}
                </p>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  {g.sample.note}
                </p>
              </div>

              {/* Playback action buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {hasScript ? (
                  <>
                    {/* Speak Word Button */}
                    <Button
                      variant={isPlayingWord ? "primary" : "bronze"}
                      size="sm"
                      className="gap-2"
                      onClick={() => (isPlayingWord ? stopAll() : hearWordOnly(g))}
                    >
                      {isPlayingWord ? (
                        <>
                          <Square className="size-3.5 fill-current" />
                          <span>{locale === "en" ? "Stop" : "Остановить"}</span>
                        </>
                      ) : (
                        <>
                          <Play className="size-3.5" />
                          <span>{locale === "en" ? "Pronounce term" : "Произнести слово"}</span>
                        </>
                      )}
                    </Button>

                    {/* Speak Word with Meaning Button */}
                    <Button
                      variant={isPlayingFull ? "primary" : "ghost"}
                      size="sm"
                      className="gap-2 border border-border/60"
                      onClick={() => (isPlayingFull ? stopAll() : hearWithMeaning(g))}
                    >
                      {isPlayingFull ? (
                        <>
                          <Square className="size-3.5 fill-current" />
                          <span>{locale === "en" ? "Stop" : "Остановить"}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="size-3.5 text-accent" />
                          <span>{locale === "en" ? "With explanation" : "С толкованием"}</span>
                        </>
                      )}
                    </Button>
                  </>
                ) : (
                  <Button
                    variant={isPlayingFull ? "primary" : "ghost"}
                    size="sm"
                    className="gap-2 border border-border/60"
                    onClick={() => (isPlayingFull ? stopAll() : hearWithMeaning(g))}
                  >
                    {isPlayingFull ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5 text-accent" />}
                    <span>{t.hearModern}</span>
                  </Button>
                )}

                {/* Pulsating animation when playing */}
                {isPlaying && (
                  <div className="flex items-center gap-2 text-xs text-accent animate-pulse font-medium ml-2">
                    <span className="relative flex size-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex rounded-full size-2 bg-accent" />
                    </span>
                    <span>
                      {isPlayingWord
                        ? (locale === "en" ? "Pronouncing term..." : "Звучит исторический термин...")
                        : (locale === "en" ? "Narrating phonetics & meaning..." : "Диктор читает термин и толкование...")}
                    </span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
