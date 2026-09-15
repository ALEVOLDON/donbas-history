import type { EraMusic } from "./types";
import { assetUrl } from "@/lib/assets";
import album from "./acestep-album.json";

const DISCLAIMER = album.disclaimer;

function eraOf(id: string) {
  const era = album.eras.find((e) => e.id === id);
  if (!era) throw new Error(`album missing ${id}`);
  return era;
}

const ERA_DURATIONS: Record<string, number> = {
  paleo: 140,
  neo: 140,
  bronze: 131,
  scythian: 140,
  migration: 144,
  "era-800": 144,
  cuman: 146,
  frontier: 146,
  cossack: 144,
  industry: 142,
  donbass: 141,
  "industrial-xx": 140,
  xxi: 139,
  today: 150,
};

function music(id: string): EraMusic {
  const e = eraOf(id);
  return {
    title: e.title,
    audioUrl: assetUrl(`/audio/${e.file}.mp3`),
    duration: ERA_DURATIONS[id] ?? 140,
    mood: e.mood,
    instruments: [...e.instruments],
    description: DISCLAIMER,
    generationPrompt: `${album.sharedStyle}, ${e.tags}`,
  };
}

export const ERA_MUSIC: Record<string, EraMusic> = {
  paleo: music("paleo"),
  neo: music("neo"),
  bronze: music("bronze"),
  scythian: music("scythian"),
  migration: music("migration"),
  "era-800": music("era-800"),
  cuman: music("cuman"),
  frontier: music("frontier"),
  cossack: music("cossack"),
  industry: music("industry"),
  donbass: music("donbass"),
  "industrial-xx": music("industrial-xx"),
  xxi: music("xxi"),
  today: music("today"),
};
