import type { Certainty, Era, PersonTabId } from "@/data/types";

export type TextFact = { text: string; certainty?: Certainty };

export type ClothingPack = {
  name: string;
  material: string;
  purpose: string;
  context: string;
  analogue: string;
};

export type ArtifactPack = {
  name: string;
  period: string;
  material: string;
  function: string;
  context: string;
  analogue: string;
};

export type PersonPack = {
  name: string;
  role: string;
  yearLabel: string;
  summary: string;
  hotspots?: Record<string, string>;
  tabs: Record<
    PersonTabId,
    {
      title?: string;
      body: string;
      facts: string[];
    }
  >;
};

export type BuildingPack = {
  name: string;
  summary: string;
  body: string;
  facts: string[];
};

export type LanguagePack = {
  name: string;
  lineage: string[];
  sample: { meaning: string; note: string };
};

export type EraPack = {
  date: string;
  label: string;
  title: string;
  subtitle: string;
  kicker: string;
  description: string;
  period: string;
  environment: string;
  homeLead: string;
  peopleTitle: string;
  peopleLead: string;
  clothingLead: string;
  worldTitle: string;
  worldLead: string;
  mapTitle: string;
  mapKicker: string;
  quote: string;
  languageDisclaimer: string;
  music: {
    title: string;
    mood: string;
    instruments: string[];
    description: string;
  };
  cultures: Record<string, { name: string; short: string; summary: string }>;
  clothing: Record<string, ClothingPack>;
  artifacts: Record<string, ArtifactPack>;
  people: Record<string, PersonPack>;
  buildings: Record<string, BuildingPack>;
  worldHotspots: Record<string, string>;
  mapPins: Record<string, { name: string; note: string }>;
  dayPhases: Record<string, { name: string; title: string; beats: string[] }>;
  languages: Record<string, LanguagePack>;
  materials: Record<string, { name: string; note: string }>;
  sources: { title: string; note?: string }[];
  sites: { name: string; note: string }[];
  religion: string[];
  economy: string[];
  activities: string[];
  nature: { name: string; note: string }[];
};

export function applyEraPack(era: Era, pack: EraPack): Era {
  return {
    ...era,
    date: pack.date,
    label: pack.label,
    title: pack.title,
    subtitle: pack.subtitle,
    kicker: pack.kicker,
    description: pack.description,
    period: pack.period,
    environment: pack.environment,
    homeLead: pack.homeLead,
    peopleTitle: pack.peopleTitle,
    peopleLead: pack.peopleLead,
    clothingLead: pack.clothingLead,
    worldTitle: pack.worldTitle,
    worldLead: pack.worldLead,
    mapTitle: pack.mapTitle,
    mapKicker: pack.mapKicker,
    quote: pack.quote,
    languageDisclaimer: pack.languageDisclaimer,
    music: {
      ...era.music,
      title: pack.music.title,
      mood: pack.music.mood,
      instruments: pack.music.instruments,
      description: pack.music.description,
    },
    cultures: Object.fromEntries(
      Object.entries(era.cultures).map(([id, culture]) => {
        const next = pack.cultures[id];
        return [id, next ? { ...culture, ...next } : culture];
      }),
    ),
    clothing: era.clothing.map((item) => {
      const next = pack.clothing[item.id];
      return next ? { ...item, ...next } : item;
    }),
    artifacts: era.artifacts.map((item) => {
      const next = pack.artifacts[item.id];
      return next ? { ...item, ...next } : item;
    }),
    people: era.people.map((person) => {
      const next = pack.people[person.id];
      if (!next) return person;
      const tabs = { ...person.tabs };
      (Object.keys(tabs) as PersonTabId[]).forEach((key) => {
        const tab = next.tabs[key];
        if (!tab) return;
        tabs[key] = {
          title: tab.title ?? tabs[key].title,
          body: tab.body,
          facts: tabs[key].facts.map((fact, i) => ({
            ...fact,
            text: tab.facts[i] ?? fact.text,
          })),
        };
      });
      return {
        ...person,
        name: next.name,
        role: next.role,
        yearLabel: next.yearLabel,
        summary: next.summary,
        hotspots: person.hotspots.map((h) => ({
          ...h,
          label: next.hotspots?.[h.id] ?? h.label,
        })),
        tabs,
      };
    }),
    buildings: era.buildings.map((building) => {
      const next = pack.buildings[building.id];
      if (!next) return building;
      return {
        ...building,
        name: next.name,
        summary: next.summary,
        body: next.body,
        facts: building.facts.map((fact, i) => ({
          ...fact,
          text: next.facts[i] ?? fact.text,
        })),
      };
    }),
    worldHotspots: era.worldHotspots.map((spot) => ({
      ...spot,
      label: pack.worldHotspots[spot.id] ?? spot.label,
    })),
    mapPins: era.mapPins.map((pin) => {
      const next = pack.mapPins[pin.id];
      return next ? { ...pin, ...next } : pin;
    }),
    dayPhases: era.dayPhases.map((phase) => {
      const next = pack.dayPhases[phase.id];
      return next ? { ...phase, ...next } : phase;
    }),
    languages: era.languages.map((lang) => {
      const next = pack.languages[lang.id];
      if (!next) return lang;
      return {
        ...lang,
        name: next.name,
        lineage: next.lineage,
        sample: { ...lang.sample, meaning: next.sample.meaning, note: next.sample.note },
      };
    }),
    materials: era.materials.map((material) => {
      const next = pack.materials[material.id];
      return next ? { ...material, ...next } : material;
    }),
    sources: era.sources.map((source, i) => {
      const next = pack.sources[i];
      return next ? { ...source, title: next.title, note: next.note ?? source.note } : source;
    }),
    sites: era.sites.map((site, i) => {
      const next = pack.sites[i];
      return next ? { ...site, name: next.name, note: next.note } : site;
    }),
    religion: era.religion.map((fact, i) => ({
      ...fact,
      text: pack.religion[i] ?? fact.text,
    })),
    economy: era.economy.map((fact, i) => ({
      ...fact,
      text: pack.economy[i] ?? fact.text,
    })),
    activities: era.activities.map((item, i) => pack.activities[i] ?? item),
    nature: era.nature.map((item, i) => {
      const next = pack.nature[i];
      return next ? { ...item, name: next.name, note: next.note } : item;
    }),
  };
}
