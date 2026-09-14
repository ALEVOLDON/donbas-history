import type {
  Artifact,
  Building,
  Certainty,
  ClothingItem,
  ClothingSlot,
  DayPhase,
  Fact,
  Person,
  PersonTabId,
} from "../types";

export const SLOT_LABEL: Record<ClothingSlot, string> = {
  outer: "Верхняя одежда",
  dress: "Платье / рубаха",
  pants: "Штаны",
  footwear: "Обувь",
  headwear: "Головной убор",
  jewelry: "Украшения",
  weapon: "Оружие",
  accessory: "Предметы быта",
};

export function f(text: string, certainty: Certainty): Fact {
  return { text, certainty };
}

export function facts(rows: [string, Certainty][]): Fact[] {
  return rows.map(([text, certainty]) => ({ text, certainty }));
}

type TabInput = { title?: string; body: string; facts: Fact[] };

export function personTabs(cfg: {
  image: TabInput;
  clothing: TabInput;
  gear: TabInput;
  life: TabInput;
  language: TabInput;
  archaeology: TabInput;
}): Person["tabs"] {
  const titles: Record<PersonTabId, string> = {
    image: "Образ",
    clothing: "Одежда",
    gear: "Оружие",
    life: "Быт",
    language: "Язык",
    archaeology: "Археология",
  };
  const out = {} as Person["tabs"];
  (Object.keys(titles) as PersonTabId[]).forEach((key) => {
    const src = cfg[key];
    out[key] = { title: src.title ?? titles[key], body: src.body, facts: src.facts };
  });
  return out;
}

export function cloth(
  partial: Omit<ClothingItem, "wornBy"> & { wornBy?: string[] },
): ClothingItem {
  return { wornBy: [], ...partial };
}

export function art(partial: Artifact): Artifact {
  return partial;
}

export function house(partial: Building): Building {
  return partial;
}

export function gradedDay(
  hero: string,
  beats: Record<DayPhase["id"], { name: string; title: string; lines: string[] }>,
): DayPhase[] {
  return (Object.keys(beats) as DayPhase["id"][]).map((id) => ({
    id,
    name: beats[id].name,
    title: beats[id].title,
    beats: beats[id].lines,
    image: hero,
    grade: id,
  }));
}
