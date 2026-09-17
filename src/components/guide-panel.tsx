import { useEffect, useRef, useState } from "react";
import {
  Compass,
  Key,
  Loader2,
  MessageCircle,
  Mic,
  MicOff,
  Play,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { answerGuide, detectOfflineActions, guidePrompts, type GuideMessage } from "@/data/guide";
import { findArtifact, findPerson, getEra } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocale, useT } from "@/i18n";
import {
  getAvailableVoices,
  getPreferredVoice,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
  VoiceRecognizer,
} from "@/lib/ai/speech";
import {
  getStoredGeminiKey,
  queryGeminiGuide,
  setStoredGeminiKey,
  type GuideAction,
  type MuseumContext,
} from "@/lib/ai/gemini";

export function GuideFab() {
  const open = useAppStore((s) => s.guideOpen);
  const setOpen = useAppStore((s) => s.setGuideOpen);
  const t = useT();

  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={cn(
        "fixed z-40 size-12 rounded-full inline-flex items-center justify-center",
        "right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-8 md:right-8",
        "bg-parchment text-accent-foreground hover:bg-foreground transition-all duration-300",
        "shadow-elev",
        open && "ring-2 ring-accent",
      )}
      aria-expanded={open}
      aria-label={open ? t.guideClose : t.guideOpen}
    >
      {open ? <X className="size-4" /> : <MessageCircle className="size-4" />}
    </button>
  );
}

export function GuidePanel() {
  const open = useAppStore((s) => s.guideOpen);
  const setOpen = useAppStore((s) => s.setGuideOpen);
  const setEra = useAppStore((s) => s.setEra);
  const era = useEra();
  const locale = useLocale();
  const t = useT();
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<GuideMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [hasApiKey, setHasApiKey] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>("");

  const endRef = useRef<HTMLDivElement>(null);
  const recognizerRef = useRef<VoiceRecognizer | null>(null);
  const prompts = guidePrompts(era, locale);

  // Update voices on mount or when locale changes
  useEffect(() => {
    const updateVoices = () => {
      const voices = getAvailableVoices(locale);
      setAvailableVoices(voices);
      const preferred = getPreferredVoice(locale);
      if (preferred) {
        const saved = typeof window !== "undefined" ? window.localStorage.getItem("zh-guide-voice") : null;
        setSelectedVoice(saved || preferred.name);
      }
    };
    updateVoices();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, [locale, showKeyModal]);

  function onSelectVoice(name: string) {
    setSelectedVoice(name);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("zh-guide-voice", name);
    }
  }

  function testVoice() {
    const sample = locale === "en"
      ? "Welcome to the living history of the Seversky Donets."
      : "Северский Донец хранит двенадцать тысяч лет живой истории.";
    speakText(sample, locale);
  }

  // Load API key and TTS preferences on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedKey = getStoredGeminiKey();
    setHasApiKey(!!storedKey);
    setApiKeyInput(storedKey);

    const storedTts = window.localStorage.getItem("zh-guide-tts");
    if (storedTts === "1") {
      setTtsEnabled(true);
    }
  }, []);

  // Update initial greeting only if no active conversation is happening yet
  const eraIdRef = useRef(era.id);
  useEffect(() => {
    if (eraIdRef.current === era.id) return;
    eraIdRef.current = era.id;

    setMessages((prev) => {
      // If user hasn't started conversing (<= 1 message which is the initial greeting), update it to current era
      if (prev.length <= 1) {
        return [
          {
            role: "guide",
            text: t.guideGreeting(era.title, era.date, era.period),
          },
        ];
      }
      // If active conversation is in progress, preserve all messages
      return prev;
    });
  }, [era.id, era.title, era.date, era.period, t]);

  // Scroll to bottom of chat
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  // Stop speech synthesis when panel closes
  useEffect(() => {
    if (!open) {
      stopSpeaking();
      if (recognizerRef.current?.active) {
        recognizerRef.current.stop();
        setIsListening(false);
      }
    }
  }, [open]);


  // Execute interactive navigation actions
  function executeActions(actions: GuideAction[]) {
    const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
    for (const action of actions) {
      if (action.type === "switch_era" && action.targetId) {
        if (era.id !== action.targetId) {
          setEra(action.targetId);
        }
      } else if (action.type === "open_artifact" && action.targetId) {
        if (!currentPath.includes(`/artifacts/${action.targetId}`)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          void (navigate as any)({
            to: "/artifacts/$id",
            params: { id: action.targetId },
          });
        }
      } else if (action.type === "open_person" && action.targetId) {
        if (!currentPath.includes(`/people/${action.targetId}`)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          void (navigate as any)({
            to: "/people/$id",
            params: { id: action.targetId },
          });
        }
      } else if (action.type === "navigate_section" && action.section) {
        if (!currentPath.endsWith(`/${action.section}`)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          void (navigate as any)({
            to: `/${action.section}`,
          });
        }
      }
    }
  }

  // Handle asking question (by text or voice)
  async function ask(q: string) {
    const text = q.trim();
    if (!text || loading) return;

    stopSpeaking();
    setInput("");

    // Add user message to state
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    const currentKey = getStoredGeminiKey();

    // Extract current screen context (e.g. if looking at a specific character or artifact)
    const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
    let activePersonId: string | undefined;
    let activePersonName: string | undefined;
    let activePersonBio: string | undefined;
    let activeArtifactId: string | undefined;
    let activeArtifactName: string | undefined;
    let activeArtifactDetails: string | undefined;

    const personMatch = currentPath.match(/\/people\/([^/?#]+)/);
    if (personMatch) {
      const found = findPerson(personMatch[1]);
      if (found) {
        const p = found.person;
        activePersonId = p.id;
        activePersonName = p.name;
        activePersonBio = `${p.role} (${p.yearLabel}). ${p.summary}`;
      }
    }

    const artifactMatch = currentPath.match(/\/artifacts\/([^/?#]+)/);
    if (artifactMatch) {
      const found = findArtifact(artifactMatch[1]);
      if (found) {
        const a = found.artifact;
        activeArtifactId = a.id;
        activeArtifactName = a.name;
        activeArtifactDetails = `Материал: ${a.material}. Назначение: ${a.function}. Контекст: ${a.context}. Аналог: ${a.analogue || "степные культуры"}.`;
      }
    }

    const museumContext: MuseumContext = {
      currentPath,
      activePersonId,
      activePersonName,
      activePersonBio,
      activeArtifactId,
      activeArtifactName,
      activeArtifactDetails,
    };

    if (currentKey) {
      // Try Gemini 2.0 Flash (Free Tier)
      try {
        const response = await queryGeminiGuide(
          text,
          messages,
          era,
          locale,
          currentKey,
          museumContext,
        );

        if (response.actions.length > 0) {
          executeActions(response.actions);
        }

        setMessages((prev) => [
          ...prev,
          {
            role: "guide",
            text: response.replyText,
            actions: response.actions,
          },
        ]);

        if (ttsEnabled && response.replyText) {
          speakText(response.replyText, locale);
        }
        setLoading(false);
        return;
      } catch (err: unknown) {
        console.warn("Gemini API fallback to local guide:", err);
        const errMsg = err instanceof Error ? err.message : String(err);
        setMessages((prev) => [
          ...prev,
          {
            role: "guide",
            text: `⚠️ Gemini API: ${errMsg}. (Переключаюсь на локальную базу...)`,
          },
        ]);
      }
    }

    // Offline mode: local matching + offline action detection
    const offlineActions = detectOfflineActions(text, locale);
    if (offlineActions.length > 0) {
      executeActions(offlineActions);
    }

    const switchAct = offlineActions.find((a) => a.type === "switch_era" && a.targetId);
    const effectiveEra = switchAct?.targetId ? getEra(switchAct.targetId) : era;

    let offlineAnswer = answerGuide(text, effectiveEra, locale);

    // If looking at a character on screen and asked "о ней" / "кто это", talk about them
    if (
      activePersonName &&
      (text.toLowerCase().includes("о ней") ||
        text.toLowerCase().includes("об этой") ||
        text.toLowerCase().includes("кто она") ||
        text.toLowerCase().includes("кто это"))
    ) {
      const p = era.people.find((person) => person.name === activePersonName);
      if (p) {
        offlineAnswer = `«${p.name}» (${p.role}, ${p.yearLabel}): ${p.summary} Одежда и предметы: ${p.clothingIds.map((cid) => era.clothing.find((c) => c.id === cid)?.name).filter(Boolean).join(", ")}.`;
      }
    }

    setMessages((prev) => [
      ...prev,
      {
        role: "guide",
        text: offlineAnswer,
        actions: offlineActions.length > 0 ? offlineActions : undefined,
      },
    ]);

    if (ttsEnabled && offlineAnswer) {
      speakText(offlineAnswer, locale);
    }
    setLoading(false);
  }

  // Microphone toggle
  function toggleMic() {
    if (!isSpeechRecognitionSupported()) {
      alert(locale === "en" ? "Speech recognition is not supported in this browser." : "Распознавание речи не поддерживается в этом браузере.");
      return;
    }

    if (isListening) {
      recognizerRef.current?.stop();
      setIsListening(false);
      return;
    }

    stopSpeaking();

    const recognizer = new VoiceRecognizer({
      lang: locale === "en" ? "en-US" : "ru-RU",
      onResult: (transcript) => {
        setIsListening(false);
        if (transcript.trim()) {
          void ask(transcript);
        }
      },
      onInterim: (interim) => {
        setInput(interim);
      },
      onError: (err) => {
        console.warn("Speech error:", err);
        setIsListening(false);
      },
      onEnd: () => {
        setIsListening(false);
      },
    });

    recognizerRef.current = recognizer;
    setIsListening(true);
    recognizer.start();
  }

  // Toggle voice output (TTS)
  function toggleTts() {
    const next = !ttsEnabled;
    setTtsEnabled(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("zh-guide-tts", next ? "1" : "0");
    }
    if (!next) {
      stopSpeaking();
    }
  }

  // Save API key
  function saveApiKey() {
    setStoredGeminiKey(apiKeyInput);
    setHasApiKey(!!apiKeyInput.trim());
    setShowKeyModal(false);
  }

  // Clear API key
  function clearApiKey() {
    setApiKeyInput("");
    setStoredGeminiKey("");
    setHasApiKey(false);
  }

  return (
    <aside
      className={cn(
        "fixed z-50 flex flex-col bg-card",
        "right-0 top-0 h-dvh w-full max-w-md",
        "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border-l border-border/80 shadow-2xl",
        open ? "translate-x-0" : "translate-x-full",
      )}
      aria-hidden={!open}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4 border-b border-border bg-card/95 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-xs uppercase tracking-wider text-muted font-medium">{t.guideTitle}</p>
            <button
              type="button"
              onClick={() => setShowKeyModal(!showKeyModal)}
              className={cn(
                "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium transition-colors",
                hasApiKey
                  ? "bg-bronze/20 text-bronze-light border border-bronze/40"
                  : "bg-raised text-subtle border border-border/60 hover:text-foreground",
              )}
              title={hasApiKey ? t.guideModeGemini : t.guideModeOffline}
            >
              {hasApiKey ? <Sparkles className="size-2.5 text-accent" /> : <Key className="size-2.5" />}
              <span>{hasApiKey ? "Gemini 2.0" : "Offline"}</span>
            </button>
          </div>
          <p className="display text-xl text-parchment font-medium mt-0.5">{era.title}</p>
        </div>

        <div className="flex items-center gap-1">
          {/* TTS voice toggle */}
          {isSpeechSynthesisSupported() && (
            <Button
              variant="quiet"
              size="icon"
              onClick={toggleTts}
              aria-label={t.guideVoiceToggle}
              title={t.guideVoiceToggle}
              className={cn(ttsEnabled && "text-accent bg-accent/10")}
            >
              {ttsEnabled ? <Volume2 className="size-4" /> : <VolumeX className="size-4 text-muted" />}
            </Button>
          )}

          {/* Key settings */}
          <Button
            variant="quiet"
            size="icon"
            onClick={() => setShowKeyModal(!showKeyModal)}
            aria-label={t.guideApiKeyTitle}
            title={t.guideApiKeyTitle}
            className={cn(showKeyModal && "text-accent bg-accent/10")}
          >
            <Key className="size-4" />
          </Button>

          {/* Close button */}
          <Button variant="quiet" size="icon" onClick={() => setOpen(false)} aria-label={t.close}>
            <X className="size-5" />
          </Button>
        </div>
      </header>

      {/* Optional Settings Panel for Free Gemini Key */}
      {showKeyModal && (
        <div className="p-5 border-b border-border/70 bg-raised/90 text-sm space-y-3 animate-in fade-in duration-200 max-h-[60vh] overflow-y-auto guide-scrollbar">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-medium text-parchment flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-accent" />
                {t.guideApiKeyTitle}
              </p>
              <p className="text-xs text-muted mt-1 leading-relaxed">{t.guideApiKeyDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowKeyModal(false)}
              className="text-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex gap-2">
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder={t.guideApiKeyPlaceholder}
              className="flex-1 bg-card px-3 py-1.5 text-xs text-foreground placeholder:text-subtle rounded border border-border/60 focus:outline-none focus:border-accent"
            />
            <Button size="sm" variant="bronze" onClick={saveApiKey}>
              {t.guideApiKeySave}
            </Button>
            {hasApiKey && (
              <Button size="sm" variant="quiet" onClick={clearApiKey}>
                {t.guideApiKeyClear}
              </Button>
            )}
          </div>

          <p className="text-[11px] text-subtle">
            💡{" "}
            <a
              href="https://aistudio.google.com/"
              target="_blank"
              rel="noreferrer"
              className="underline text-accent hover:text-parchment"
            >
              {t.guideFreeHint}
            </a>
          </p>

          {/* Voice Narrator Selection */}
          {availableVoices.length > 0 && (
            <div className="pt-3 mt-1 border-t border-border/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-parchment flex items-center gap-1.5">
                  <Volume2 className="size-3.5 text-accent" />
                  {locale === "en" ? "Voice Narrator:" : "Голос экскурсовода:"}
                </span>
                <button
                  type="button"
                  onClick={testVoice}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-accent hover:text-parchment transition-colors"
                >
                  <Play className="size-3" />
                  {locale === "en" ? "Sample" : "Послушать образец"}
                </button>
              </div>

              <select
                value={selectedVoice}
                onChange={(e) => onSelectVoice(e.target.value)}
                className="w-full bg-card px-2.5 py-1.5 text-xs text-foreground rounded border border-border/60 focus:outline-none focus:border-accent"
              >
                {availableVoices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name} {v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("online") ? "✨ (Natural)" : ""}
                  </option>
                ))}
              </select>

              <p className="text-[11px] text-subtle leading-normal">
                {locale === "en"
                  ? "Select 'Microsoft Dmitry/Svetlana Online (Natural)' in Edge or 'Google русский' in Chrome for a studio-quality human voice."
                  : "Для живого студийного голоса выберите «Microsoft Dmitry/Svetlana Online (Natural)» (в Edge) или «Google русский» (в Chrome)."}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Listening Status Banner */}
      {isListening && (
        <div className="px-5 py-2.5 bg-accent/15 border-b border-accent/30 flex items-center justify-between text-xs text-parchment animate-pulse">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full size-2.5 bg-accent" />
            </span>
            <span>{t.guideListening}</span>
          </div>
          <button
            type="button"
            onClick={toggleMic}
            className="text-[11px] font-medium text-accent hover:underline"
          >
            {t.guideMicStop}
          </button>
        </div>
      )}

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto guide-scrollbar scroll-smooth px-5 py-4 flex flex-col gap-4">
        {messages.map((m, i) => (
          <div
            key={`${m.role}-${i}`}
            className={cn(
              "max-w-[92%] px-4 py-3 text-sm leading-relaxed rounded-lg",
              m.role === "guide"
                ? "self-start bg-raised text-foreground border border-border/40"
                : "self-end bg-parchment/12 text-parchment border border-parchment/20",
            )}
          >
            <div>{m.text}</div>

            {/* Action pill if navigation happened */}
            {m.actions && m.actions.length > 0 && (
              <div className="mt-2.5 pt-2 border-t border-border/40 flex flex-wrap gap-1.5">
                {m.actions.map((act, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] bg-accent/20 text-parchment font-medium"
                  >
                    <Compass className="size-3 text-accent" />
                    {act.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="self-start bg-raised text-muted px-4 py-2.5 text-xs rounded-lg flex items-center gap-2 border border-border/40">
            <Loader2 className="size-3.5 animate-spin text-accent" />
            <span>{locale === "en" ? "Thinking & consulting archives..." : "Анализирую данные и архивы..."}</span>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-5 pb-2 flex flex-wrap gap-2">
        {prompts.slice(0, 4).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => ask(p)}
            className="px-3 py-1.5 text-xs text-muted rounded-full border border-border/60 hover:text-parchment hover:border-parchment/40 transition-colors"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        className="flex items-center gap-2 p-4 border-t border-border bg-card"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input
          suppressHydrationWarning
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isListening ? t.guideListening : t.guidePlaceholder}
          disabled={loading}
          className={cn(
            "h-11 flex-1 bg-raised px-4 text-sm text-foreground rounded-lg placeholder:text-subtle",
            "border border-border/70 focus:outline-none focus:border-accent transition-colors",
            isListening && "border-accent/80 ring-1 ring-accent/50",
          )}
        />

        {/* Mic Button */}
        {isSpeechRecognitionSupported() && (
          <Button
            type="button"
            variant={isListening ? "primary" : "ghost"}
            size="icon"
            onClick={toggleMic}
            disabled={loading}
            aria-label={isListening ? t.guideMicStop : t.guideMicStart}
            title={isListening ? t.guideMicStop : t.guideMicStart}
            className={cn(
              "size-11 rounded-lg shrink-0",
              isListening && "bg-accent text-accent-foreground animate-pulse shadow-md",
            )}
          >
            {isListening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
          </Button>
        )}

        {/* Send Button */}
        <Button
          type="submit"
          variant="bronze"
          size="icon"
          disabled={loading || !input.trim()}
          aria-label={t.send}
          className="size-11 rounded-lg shrink-0"
        >
          <Send className="size-4" />
        </Button>
      </form>
    </aside>
  );
}
