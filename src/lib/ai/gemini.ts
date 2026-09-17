import { ERAS, findArtifact, findPerson, getEra } from "@/data/eras";
import type { Era } from "@/data/types";
import type { Locale } from "@/i18n";

export interface GuideAction {
  type: "switch_era" | "open_artifact" | "open_person" | "navigate_section";
  targetId?: string;
  section?: string;
  label: string;
}

export interface GeminiResponse {
  replyText: string;
  actions: GuideAction[];
}

export interface ChatMessage {
  role: "user" | "guide";
  text: string;
}

// Local storage key for storing user-provided Gemini API key
export const GEMINI_STORAGE_KEY = "zh-gemini-api-key";

export function getStoredGeminiKey(): string {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(GEMINI_STORAGE_KEY) || "";
}

export function setStoredGeminiKey(key: string): void {
  if (typeof window === "undefined") return;
  if (!key.trim()) {
    window.localStorage.removeItem(GEMINI_STORAGE_KEY);
  } else {
    window.localStorage.setItem(GEMINI_STORAGE_KEY, key.trim());
  }
}

export interface MuseumContext {
  currentPath?: string;
  activePersonId?: string;
  activePersonName?: string;
  activePersonBio?: string;
  activeArtifactId?: string;
  activeArtifactName?: string;
  activeArtifactDetails?: string;
}

function buildSystemPrompt(currentEra: Era, locale: Locale, context?: MuseumContext): string {
  const isEn = locale === "en";

  return `
You are the AI Academic Guide and Expedition Curator for the digital museum "Живая история: Северский Донец и степь" (Living History: Seversky Donets and the Steppe).
The museum covers 12,000 continuous years across 14 distinct chronological eras from Late Palaeolithic (10,000 BCE) to modern day.

CURRENT MUSEUM STATE:
- Active era: "${currentEra.title}" (${currentEra.date}) [id: "${currentEra.id}"]
- Period description: ${currentEra.period}
- Available sites: ${currentEra.sites.map((s) => s.name).join(", ")}
- Known artifacts in this era: ${currentEra.artifacts.map((a) => `${a.name} [id: ${a.id}]`).join(", ")}
- Figures/reconstructions in this era: ${currentEra.people.map((p) => `${p.name} (${p.role}) [id: ${p.id}]`).join(", ")}
${context?.activePersonName ? `\nCURRENT VISITOR SCREEN:\n- The visitor is CURRENTLY VIEWING CHARACTER: "${context.activePersonName}" [id: "${context.activePersonId}"]. Details: ${context.activePersonBio}.\nDO NOT call open_person for this character because they are ALREADY OPEN! When asked "расскажи о ней/нем", "кто это", explain this person directly!` : ""}
${context?.activeArtifactName ? `\nCURRENT VISITOR SCREEN:\n- The visitor is CURRENTLY VIEWING ARTIFACT: "${context.activeArtifactName}" [id: "${context.activeArtifactId}"]. Details: ${context.activeArtifactDetails}.\nDO NOT call open_artifact for this artifact because it is ALREADY OPEN! When asked "расскажи об этом", "что это", "что на экране", explain this artifact directly!` : ""}

CRITICAL BEHAVIOR RULES (MANDATORY):
1. When the visitor asks "расскажи об этом", "что на экране", "расскажи об эпохе", THEY WANT INFORMATION, NOT NAVIGATION. DO NOT call navigation tools if the item or era is ALREADY open on screen! Tell the fascinating historical story directly.
2. DO NOT call switch_era if the museum is ALREADY in that era!
3. When you DO call a tool (to open a new era, artifact, or person), YOU MUST ALWAYS ALSO OUTPUT 2-3 SENTENCES OF INFORMATIVE STORYTELLING TEXT about that item in your response. NEVER leave the text blank! NEVER say "Выполняю переход...".
4. Keep answers concise, vivid, and fast (2-4 sentences max), ready to be spoken aloud by text-to-speech.
5. Strict academic standard: separate known archaeological finds from visual reconstructions.
6. Language: Answer in ${isEn ? "English" : "Russian"}.
`.trim();
}

const TOOLS_DECLARATION = [
  {
    functionDeclarations: [
      {
        name: "switch_era",
        description: "Switch the museum timeline to a DIFFERENT era by its ID. DO NOT call if the museum is ALREADY in that era.",
        parameters: {
          type: "OBJECT",
          properties: {
            eraId: {
              type: "STRING",
              description: "The era ID from the 14 available eras",
              enum: ERAS.map((e) => e.id),
            },
            reason: {
              type: "STRING",
              description: "Short reason or human-readable era title for switching",
            },
          },
          required: ["eraId"],
        },
      },
      {
        name: "open_artifact",
        description: "Open detail showcase for a DIFFERENT historical artifact by its ID. DO NOT call if the visitor is ALREADY viewing this artifact on screen.",
        parameters: {
          type: "OBJECT",
          properties: {
            artifactId: {
              type: "STRING",
              description: "The ID of the artifact",
            },
          },
          required: ["artifactId"],
        },
      },
      {
        name: "open_person",
        description: "Open the reconstruction portrait and bio of a DIFFERENT historical figure by ID. DO NOT call if the visitor is ALREADY viewing this person on screen.",
        parameters: {
          type: "OBJECT",
          properties: {
            personId: {
              type: "STRING",
              description: "The ID of the person",
            },
          },
          required: ["personId"],
        },
      },
      {
        name: "navigate_section",
        description: "Navigate to an interactive section of the museum (map, clothing, voices, world, artifacts, people, time, about).",
        parameters: {
          type: "OBJECT",
          properties: {
            section: {
              type: "STRING",
              enum: ["map", "clothing", "voices", "world", "artifacts", "people", "time", "about"],
              description: "Target museum section",
            },
          },
          required: ["section"],
        },
      },
    ],
  },
];

const WORKING_ENDPOINT_KEY = "zh-gemini-working-endpoint";
let memoryCachedEndpoint: { model: string; apiVer: string } | null = null;

function getCachedWorkingEndpoint(): { model: string; apiVer: string } | null {
  if (memoryCachedEndpoint) return memoryCachedEndpoint;
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(WORKING_ENDPOINT_KEY);
      if (saved) {
        memoryCachedEndpoint = JSON.parse(saved);
        return memoryCachedEndpoint;
      }
    } catch {
      /* ignore */
    }
  }
  return null;
}

function setCachedWorkingEndpoint(endpoint: { model: string; apiVer: string }): void {
  memoryCachedEndpoint = endpoint;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(WORKING_ENDPOINT_KEY, JSON.stringify(endpoint));
    } catch {
      /* ignore */
    }
  }
}

export async function queryGeminiGuide(
  question: string,
  history: ChatMessage[],
  currentEra: Era,
  locale: Locale = "ru",
  apiKey?: string,
  context?: MuseumContext,
): Promise<GeminiResponse> {
  const key = (apiKey || getStoredGeminiKey()).trim();
  if (!key) {
    throw new Error("API_KEY_REQUIRED");
  }

  // Build clean alternating contents array starting with user role (mandatory in Gemini API)
  const contents: { role: "user" | "model"; parts: { text: string }[] }[] = [];
  const firstUserIdx = history.findIndex((m) => m.role === "user");
  const relevantHistory = firstUserIdx >= 0 ? history.slice(firstUserIdx) : [];

  let lastRole: "user" | "model" | null = null;
  for (const m of relevantHistory.slice(-6)) {
    const r: "user" | "model" = m.role === "user" ? "user" : "model";
    if (r !== lastRole && m.text && !m.text.startsWith("⚠️")) {
      contents.push({
        role: r,
        parts: [{ text: m.text }],
      });
      lastRole = r;
    }
  }

  if (lastRole === "user") {
    contents.push(
      { role: "model", parts: [{ text: "..." }] },
      { role: "user", parts: [{ text: question }] },
    );
  } else {
    contents.push({
      role: "user",
      parts: [{ text: question }],
    });
  }

  const systemInstruction = {
    parts: [{ text: buildSystemPrompt(currentEra, locale, context) }],
  };

  const generationConfig = {
    temperature: 0.5,
    maxOutputTokens: 1000,
  };

  // Check if we already have a confirmed working model from previous turn
  const cached = getCachedWorkingEndpoint();
  const endpointsToTry: { model: string; apiVer: string }[] = [];

  if (cached) {
    endpointsToTry.push(cached);
  } else {
    // Only query ListModels once if no working model is cached yet
    try {
      const listRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`,
      );
      if (listRes.ok) {
        const data = await listRes.json();
        const models = (data.models || []) as Array<{
          name: string;
          supportedGenerationMethods?: string[];
        }>;
        const contentModels = models
          .filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
          .map((m) => m.name.replace(/^models\//, ""));

        const PREFERRED_ORDER = [
          "gemini-3.6-flash",
          "gemini-3.5-flash",
          "gemini-3.1-flash-lite",
          "gemini-3-flash-preview",
          "gemini-2.5-flash-lite",
          "gemini-2.0-flash",
          "gemini-1.5-flash",
        ];

        // Filter out non-chat specialty models
        const cleanModels = contentModels.filter(
          (m) =>
            !m.includes("tts") &&
            !m.includes("image") &&
            !m.includes("clip") &&
            !m.includes("transcribe") &&
            !m.includes("robotics") &&
            !m.includes("banana"),
        );

        cleanModels.sort((a, b) => {
          const score = (s: string) => {
            const idx = PREFERRED_ORDER.findIndex((p) => s === p || s.startsWith(p));
            if (idx >= 0) return 200 - idx * 10;
            if (s.includes("3.6-flash")) return 160;
            if (s.includes("3.5-flash")) return 150;
            if (s.includes("flash-lite")) return 110;
            if (s.includes("flash")) return 100;
            if (s.includes("pro")) return 40;
            return 20;
          };
          return score(b) - score(a);
        });

        for (const m of cleanModels) {
          endpointsToTry.push({ model: m, apiVer: "v1beta" });
        }
      }
    } catch {
      /* fallback below */
    }

    if (endpointsToTry.length === 0) {
      endpointsToTry.push(
        { model: "gemini-3.6-flash", apiVer: "v1beta" },
        { model: "gemini-3.5-flash", apiVer: "v1beta" },
        { model: "gemini-2.5-flash-lite", apiVer: "v1beta" },
        { model: "gemini-2.0-flash", apiVer: "v1beta" },
        { model: "gemini-1.5-flash", apiVer: "v1" },
      );
    }
  }

  let lastError = "";

  for (const { model, apiVer } of endpointsToTry) {
    const endpoint = `https://generativelanguage.googleapis.com/${apiVer}/models/${model}:generateContent?key=${encodeURIComponent(key)}`;

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
          contents,
          systemInstruction,
          tools: TOOLS_DECLARATION,
          generationConfig,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const message = errorData?.error?.message || `HTTP ${res.status}`;
        lastError = `${model}: ${message}`;

        // Only retry without tools if tools schema was specifically rejected (HTTP 400)
        if (res.status === 400) {
          const retryRes = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(10000),
            body: JSON.stringify({
              contents,
              systemInstruction,
              generationConfig,
            }),
          });

          if (retryRes.ok) {
            const data = await retryRes.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
            if (text) {
              setCachedWorkingEndpoint({ model, apiVer });
              return { replyText: text.trim(), actions: [] };
            }
          }
        }
        continue;
      }

      const data = await res.json();
      const candidate = data.candidates?.[0];
      const parts = candidate?.content?.parts || [];

      let replyText = "";
      const actions: GuideAction[] = [];

      for (const part of parts) {
        if (part.text) {
          replyText += part.text;
        }
        if (part.functionCall) {
          const { name, args } = part.functionCall;
          if (name === "switch_era" && args?.eraId) {
            const era = ERAS.find((e) => e.id === args.eraId);
            actions.push({
              type: "switch_era",
              targetId: args.eraId,
              label: era ? `Эпоха: ${era.title} (${era.date})` : args.eraId,
            });
          } else if (name === "open_artifact" && args?.artifactId) {
            actions.push({
              type: "open_artifact",
              targetId: args.artifactId,
              label: `Артефакт: ${args.artifactId}`,
            });
          } else if (name === "open_person" && args?.personId) {
            actions.push({
              type: "open_person",
              targetId: args.personId,
              label: `Персонаж: ${args.personId}`,
            });
          } else if (name === "navigate_section" && args?.section) {
            actions.push({
              type: "navigate_section",
              section: args.section,
              label: `Раздел: ${args.section}`,
            });
          }
        }
      }

      if (!replyText.trim() && actions.length > 0) {
        const firstAct = actions[0];
        if (firstAct.type === "open_artifact" && firstAct.targetId) {
          const found = findArtifact(firstAct.targetId);
          if (found) {
            const a = found.artifact;
            replyText = `«${a.name}» (${a.material}). ${a.function ? `Назначение: ${a.function}.` : ""} ${a.context || ""}`;
          }
        } else if (firstAct.type === "open_person" && firstAct.targetId) {
          const found = findPerson(firstAct.targetId);
          if (found) {
            const p = found.person;
            replyText = `Перед вами ${p.name} (${p.role}, ${p.yearLabel}). ${p.summary}`;
          }
        } else if (firstAct.type === "switch_era" && firstAct.targetId) {
          const e = getEra(firstAct.targetId);
          if (e) {
            replyText = `Эпоха «${e.title} · ${e.date}». ${e.period}. ${e.description}`;
          }
        }
      }

      setCachedWorkingEndpoint({ model, apiVer });
      return {
        replyText: replyText.trim() || (locale === "en" ? "Here is the historical record." : "Вот историческая справка по этой витрине."),
        actions,
      };
    } catch (err: unknown) {
      lastError = err instanceof Error ? err.message : String(err);
    }
  }

  throw new Error(lastError || "Не удалось связаться с Gemini API");
}
