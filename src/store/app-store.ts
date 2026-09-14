import { create } from "zustand";
import { DEFAULT_ERA_ID } from "@/data/eras";

type SetEraOpts = { fromJourney?: boolean };

type AppState = {
  soundOn: boolean;
  toggleSound: () => void;
  setSound: (on: boolean) => void;
  musicOn: boolean;
  ambienceOn: boolean;
  toggleMusic: () => void;
  toggleAmbience: () => void;
  masterVolume: number;
  setMasterVolume: (v: number) => void;
  musicPaused: boolean;
  togglePause: () => void;
  playerOpen: boolean;
  setPlayerOpen: (open: boolean) => void;
  guideOpen: boolean;
  setGuideOpen: (open: boolean) => void;
  eraId: string;
  fromEraId: string | null;
  toEraId: string | null;
  transitioning: boolean;
  journeyOn: boolean;
  startJourney: () => void;
  stopJourney: () => void;
  setEra: (id: string, opts?: SetEraOpts) => void;
  hydrateEra: (id: string) => void;
  hydratePrefs: () => void;
};

let transitionTimer: number | null = null;
let settleTimer: number | null = null;

function persist(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  soundOn: false,
  musicOn: true,
  ambienceOn: true,
  masterVolume: 0.85,
  musicPaused: false,
  playerOpen: false,
  setPlayerOpen: (open) => set({ playerOpen: open }),
  toggleSound: () =>
    set((s) => {
      const next = !s.soundOn;
      persist("zh-sound", next ? "1" : "0");
      return { soundOn: next, musicPaused: !next };
    }),
  setSound: (on) => {
    persist("zh-sound", on ? "1" : "0");
    set({ soundOn: on, musicPaused: !on });
  },
  toggleMusic: () =>
    set((s) => {
      const next = !s.musicOn;
      persist("zh-music", next ? "1" : "0");
      return { musicOn: next };
    }),
  toggleAmbience: () =>
    set((s) => {
      const next = !s.ambienceOn;
      persist("zh-amb", next ? "1" : "0");
      return { ambienceOn: next };
    }),
  setMasterVolume: (v) => {
    const vol = Math.max(0, Math.min(1, v));
    persist("zh-vol", String(vol));
    set({ masterVolume: vol });
  },
  togglePause: () =>
    set((s) => {
      if (!s.soundOn) {
        persist("zh-sound", "1");
        return { soundOn: true, musicPaused: false };
      }
      return { musicPaused: !s.musicPaused };
    }),
  guideOpen: false,
  setGuideOpen: (open) => set({ guideOpen: open }),
  eraId: DEFAULT_ERA_ID,
  fromEraId: null,
  toEraId: null,
  transitioning: false,
  journeyOn: false,
  startJourney: () => set({ journeyOn: true }),
  stopJourney: () => set({ journeyOn: false }),
  hydrateEra: (id) => set({ eraId: id }),
  hydratePrefs: () => {
    try {
      const music = window.localStorage.getItem("zh-music");
      const amb = window.localStorage.getItem("zh-amb");
      const vol = window.localStorage.getItem("zh-vol");
      set({
        musicOn: music !== "0",
        ambienceOn: amb !== "0",
        masterVolume: vol ? Math.max(0, Math.min(1, Number(vol))) || 0.85 : 0.85,
      });
    } catch {
      /* ignore */
    }
  },
  setEra: (id, opts) => {
    const current = get().eraId;
    if (id === current) return;
    if (get().journeyOn && !opts?.fromJourney) {
      set({ journeyOn: false });
    }
    if (transitionTimer) window.clearTimeout(transitionTimer);
    if (settleTimer) window.clearTimeout(settleTimer);
    set({ fromEraId: current, toEraId: id, transitioning: true });
    transitionTimer = window.setTimeout(() => {
      persist("zh-era", id);
      set({ eraId: id });
      settleTimer = window.setTimeout(() => {
        set({ transitioning: false, fromEraId: null, toEraId: null });
      }, 1100);
    }, 280);
  },
}));
