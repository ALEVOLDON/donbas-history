// Web Speech API integration: Speech Recognition (STT) and Speech Synthesis (TTS)

interface ISpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: { transcript: string };
    };
  };
}

interface ISpeechRecognitionErrorEvent {
  error: string;
}

interface ISpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: ISpeechRecognitionEvent) => void) | null;
  onerror: ((event: ISpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export type SpeechRecognitionState = "idle" | "listening" | "processing";

export interface SpeechRecognitionHook {
  isSupported: boolean;
  state: SpeechRecognitionState;
  start: () => void;
  stop: () => void;
}

// Get the browser SpeechRecognition constructor
function getSpeechRecognitionClass(): (new () => ISpeechRecognition) | null {
  if (typeof window === "undefined") return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const win = window as any;
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function isSpeechRecognitionSupported(): boolean {
  return !!getSpeechRecognitionClass();
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export interface VoiceRecognitionOptions {
  lang: string;
  onResult: (transcript: string) => void;
  onInterim?: (transcript: string) => void;
  onError?: (error: string) => void;
  onEnd?: () => void;
}

export class VoiceRecognizer {
  private recognition: ISpeechRecognition | null = null;
  private isRunning = false;

  constructor(private options: VoiceRecognitionOptions) {
    const Recognition = getSpeechRecognitionClass();
    if (!Recognition) return;

    const r = new Recognition();
    r.continuous = false;
    r.interimResults = true;
    r.lang = options.lang;

    r.onresult = (event: ISpeechRecognitionEvent) => {
      let interimTranscript = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const item = event.results[i];
        if (item[0]) {
          if (item.isFinal) {
            finalTranscript += item[0].transcript;
          } else {
            interimTranscript += item[0].transcript;
          }
        }
      }

      if (interimTranscript && options.onInterim) {
        options.onInterim(interimTranscript);
      }
      if (finalTranscript) {
        options.onResult(finalTranscript);
      }
    };

    r.onerror = (event: ISpeechRecognitionErrorEvent) => {
      if (event.error !== "no-speech") {
        options.onError?.(event.error);
      }
      this.isRunning = false;
    };

    r.onend = () => {
      this.isRunning = false;
      options.onEnd?.();
    };

    this.recognition = r;
  }

  start() {
    if (!this.recognition || this.isRunning) return;
    try {
      this.isRunning = true;
      this.recognition.start();
    } catch {
      this.isRunning = false;
    }
  }

  stop() {
    if (!this.recognition || !this.isRunning) return;
    try {
      this.recognition.stop();
    } catch {
      /* ignore */
    } finally {
      this.isRunning = false;
    }
  }

  get active(): boolean {
    return this.isRunning;
  }
}

let activeUtterance: SpeechSynthesisUtterance | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  cachedVoices = window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
}

export function getAvailableVoices(locale: "ru" | "en" = "ru"): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  if (cachedVoices.length === 0) {
    cachedVoices = window.speechSynthesis.getVoices();
  }
  const prefix = locale === "en" ? "en" : "ru";
  return cachedVoices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
}

// Score voice quality to prioritize high-end neural/natural voices over old robotic SAPI5
function scoreVoice(voice: SpeechSynthesisVoice, locale: "ru" | "en"): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  let score = 0;

  const targetPrefix = locale === "en" ? "en" : "ru";
  if (!lang.startsWith(targetPrefix)) return -1000;

  // Premium Natural / Online neural voices (Microsoft Edge & Windows 11)
  if (name.includes("natural") || name.includes("online")) score += 1000;
  if (name.includes("neural")) score += 800;

  // Google neural voices
  if (name.includes("google")) score += 400;

  // High quality voices by name
  if (locale === "ru") {
    if (name.includes("dmitry") || name.includes("дмитрий")) score += 400;
    if (name.includes("svetlana") || name.includes("светлана")) score += 350;
    if (name.includes("pavel") || name.includes("павел")) score += 300;
    if (name.includes("yandex")) score += 350;
    // Heavily penalize Irina as it is the old robotic monotone SAPI5 voice
    if (name.includes("irina") || name.includes("ирина")) score -= 500;
  }

  // Penalize old legacy desktop robotic voices (like Microsoft Irina Desktop SAPI5)
  if (name.includes("desktop")) score -= 300;

  return score;
}

export function getPreferredVoice(locale: "ru" | "en" = "ru"): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  // Check if user manually saved a preferred voice (ignoring legacy robotic Irina default)
  const savedName = window.localStorage.getItem("zh-guide-voice");
  if (savedName && !savedName.toLowerCase().includes("irina")) {
    const matched = voices.find((v) => v.name === savedName);
    if (matched) return matched;
  }

  // Find best scoring voice
  const scored = voices
    .filter((v) => v.lang.toLowerCase().startsWith(locale === "en" ? "en" : "ru"))
    .map((v) => ({ voice: v, score: scoreVoice(v, locale) }))
    .sort((a, b) => b.score - a.score);

  return scored[0]?.voice ?? null;
}

export function stopSpeaking(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  activeUtterance = null;
}

export interface SpeakOptions {
  voiceName?: string;
  rate?: number;
  pitch?: number;
}

// Clean reconstructed historical language terms for realistic phonetic speech synthesis
export function cleanPhoneticsForSpeech(script: string, locale: "ru" | "en" = "ru"): string {
  if (!script || script === "—") return "";

  let s = script;
  // Replace specialized linguistic reconstruction characters with phonetic equivalents
  s = s.replace(/\*h₁éḱwos\b/gi, locale === "en" ? "ek-wos" : "эквос");
  s = s.replace(/\*dānu\b/gi, locale === "en" ? "danu" : "дану");
  s = s.replace(/\*aspa\b/gi, locale === "en" ? "aspa" : "аспа");
  s = s.replace(/qïlïč/gi, locale === "en" ? "kylych" : "кылыч");
  s = s.replace(/ӕфсӕддон/gi, "афсаддон");
  s = s.replace(/цур/gi, "цур");
  s = s.replace(/плѫгъ/gi, "плуг");
  s = s.replace(/жито/gi, "жито");

  // Remove linguistic meta notation and punctuation noise
  return s
    .replace(/[*?()#^_{}]/g, "")
    .replace(/[·/]/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

export function speakText(
  text: string,
  locale: "ru" | "en" = "ru",
  onEnd?: () => void,
  options?: SpeakOptions,
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }

  stopSpeaking();

  // Strip markdown, asterisks, brackets and links for cleaner speech
  const clean = text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*#`_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!clean) {
    onEnd?.();
    return;
  }

  const u = new SpeechSynthesisUtterance(clean);
  u.lang = locale === "en" ? "en-US" : "ru-RU";

  // Select the highest quality voice or user-specified voice
  const voices = window.speechSynthesis.getVoices();
  if (options?.voiceName) {
    const specified = voices.find((v) => v.name === options.voiceName);
    if (specified) u.voice = specified;
  }
  if (!u.voice) {
    const bestVoice = getPreferredVoice(locale);
    if (bestVoice) {
      u.voice = bestVoice;
    }
  }

  // Tuning rate and pitch for a natural, human documentary narrator tone
  const savedRate = typeof window !== "undefined" ? Number(window.localStorage.getItem("zh-speech-rate")) : 0;
  u.rate = options?.rate ?? (savedRate > 0.5 ? savedRate : 0.98);
  u.pitch = options?.pitch ?? 1.0;

  u.onend = () => {
    activeUtterance = null;
    onEnd?.();
  };

  u.onerror = () => {
    activeUtterance = null;
    onEnd?.();
  };

  activeUtterance = u;
  window.speechSynthesis.speak(u);
}
