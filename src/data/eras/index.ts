import type { Artifact, ClothingItem, Era, Person, TimelineEra } from "../types";
import { assetUrl } from "@/lib/assets";
import { bronzeEra } from "./bronze";
import { cossackEra } from "./cossack";
import { cumanEra } from "./cuman";
import { donbassEra } from "./donbass";
import { frontierEra } from "./frontier";
import { industryEra } from "./industry";
import { industrialXxEra } from "./industrial-xx";
import { migrationEra } from "./migration";
import { neoEra } from "./neo";
import { paleoEra } from "./paleo";
import { saltovoEra } from "./saltovo";
import { scythianEra } from "./scythian";
import { todayEra } from "./today";
import { xxiEra } from "./xxi";

function normalizeEraAssets(era: Era): Era {
  return {
    ...era,
    heroImage: assetUrl(era.heroImage),
    worldImage: assetUrl(era.worldImage),
    mapImage: assetUrl(era.mapImage),
    materialsImage: assetUrl(era.materialsImage),
    footwearImage: era.footwearImage ? assetUrl(era.footwearImage) : undefined,
    headwearImage: era.headwearImage ? assetUrl(era.headwearImage) : undefined,
    artifactsPlate: assetUrl(era.artifactsPlate),
    music: era.music
      ? { ...era.music, audioUrl: assetUrl(era.music.audioUrl) }
      : era.music,
    clothing: era.clothing.map((c) => ({
      ...c,
      image: c.image ? assetUrl(c.image) : undefined,
    })),
    artifacts: era.artifacts.map((a) => ({
      ...a,
      image: assetUrl(a.image),
    })),
    people: era.people.map((p) => ({
      ...p,
      portrait: assetUrl(p.portrait),
    })),
    buildings: era.buildings.map((b) => ({
      ...b,
      image: assetUrl(b.image),
    })),
    dayPhases: era.dayPhases.map((d) => ({
      ...d,
      image: assetUrl(d.image),
    })),
    materials: era.materials.map((m) => ({
      ...m,
      image: assetUrl(m.image),
    })),
    nature: era.nature
      ? era.nature.map((n) => ({
          ...n,
          image: n.image ? assetUrl(n.image) : undefined,
        }))
      : [],
  };
}

const RAW_ERAS: Era[] = [
  paleoEra,
  neoEra,
  bronzeEra,
  scythianEra,
  migrationEra,
  saltovoEra,
  cumanEra,
  frontierEra,
  cossackEra,
  industryEra,
  donbassEra,
  industrialXxEra,
  xxiEra,
  todayEra,
];

export const ERAS: Era[] = RAW_ERAS.map(normalizeEraAssets);

export const DEFAULT_ERA_ID = "era-800";

export const MODERN_MAP = assetUrl("/images/modern-map.jpg");

export function getEra(id: string): Era {
  return ERAS.find((e) => e.id === id) ?? ERAS.find((e) => e.id === DEFAULT_ERA_ID) ?? ERAS[5];
}

export const timeline: TimelineEra[] = ERAS.map((e) => ({
  id: e.id,
  label: e.label,
  year: e.date,
  available: true,
  cultures: Object.values(e.cultures).map((c) => c.short),
  note: e.description,
}));

export function findPerson(id: string): { person: Person; era: Era } | null {
  for (const era of ERAS) {
    const person = era.people.find((p) => p.id === id);
    if (person) return { person, era };
  }
  return null;
}

export function findArtifact(id: string): { artifact: Artifact; era: Era } | null {
  for (const era of ERAS) {
    const artifact = era.artifacts.find((a) => a.id === id);
    if (artifact) return { artifact, era };
  }
  return null;
}

export function findClothing(id: string, era: Era): ClothingItem | undefined {
  return era.clothing.find((c) => c.id === id);
}

export function eraIndex(id: string) {
  const i = ERAS.findIndex((e) => e.id === id);
  return i < 0 ? ERAS.findIndex((e) => e.id === DEFAULT_ERA_ID) : i;
}
