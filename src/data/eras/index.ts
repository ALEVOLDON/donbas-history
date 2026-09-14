import type { Artifact, ClothingItem, Era, Person, TimelineEra } from "../types";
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

export const ERAS: Era[] = [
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

export const DEFAULT_ERA_ID = "era-800";

export const MODERN_MAP = "/images/modern-map.jpg";

export function getEra(id: string): Era {
  return ERAS.find((e) => e.id === id) ?? ERAS.find((e) => e.id === DEFAULT_ERA_ID) ?? saltovoEra;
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
