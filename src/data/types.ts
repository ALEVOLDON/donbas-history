export type Certainty = "known" | "inferred" | "reconstruction" | "unknown";

export type CultureId = string;

export type ClothingSlot =
  | "outer"
  | "dress"
  | "pants"
  | "footwear"
  | "headwear"
  | "jewelry"
  | "weapon"
  | "accessory";

export type HotspotTarget =
  | { kind: "clothing"; id: string }
  | { kind: "artifact"; id: string }
  | { kind: "building"; id: string }
  | { kind: "person"; id: string }
  | { kind: "note"; id: string };

export type Hotspot = {
  id: string;
  label: string;
  x: number;
  y: number;
  target: HotspotTarget;
};

export type Fact = {
  text: string;
  certainty: Certainty;
};

export type ClothingItem = {
  id: string;
  name: string;
  material: string;
  purpose: string;
  context: string;
  analogue: string;
  certainty: Certainty;
  wornBy: string[];
  image?: string;
  slot?: ClothingSlot;
};

export type Artifact = {
  id: string;
  name: string;
  period: string;
  material: string;
  function: string;
  context: string;
  analogue: string;
  certainty: Certainty;
  image: string;
  cultureIds: CultureId[];
};

export type PersonTabId = "image" | "clothing" | "gear" | "life" | "language" | "archaeology";

export type Person = {
  id: string;
  name: string;
  role: string;
  cultureId: CultureId;
  yearLabel: string;
  summary: string;
  portrait: string;
  /** Future GLB/GLTF hook — unused in MVP. */
  modelUrl?: string;
  clothingIds: string[];
  artifactIds: string[];
  hotspots: Hotspot[];
  tabs: Record<PersonTabId, { title: string; body: string; facts: Fact[] }>;
};

export type Building = {
  id: string;
  name: string;
  summary: string;
  body: string;
  facts: Fact[];
  image: string;
  x: number;
  y: number;
};

export type TimelineEra = {
  id: string;
  label: string;
  year: string;
  available: boolean;
  cultures: string[];
  note: string;
};

export type DayPhase = {
  id: "dawn" | "morning" | "day" | "evening" | "night";
  name: string;
  image: string;
  title: string;
  beats: string[];
  grade?: "dawn" | "morning" | "day" | "evening" | "night";
};

export type LanguageGroup = {
  id: string;
  name: string;
  lineage: string[];
  sample: { script: string; meaning: string; note: string };
  certainty: Certainty;
};

export type MapPin = {
  id: string;
  name: string;
  x: number;
  y: number;
  kind: "settlement" | "river" | "steppe" | "forest" | "route" | "site" | "industry" | "city";
  note: string;
};

export type WorldHotspot = {
  id: string;
  label: string;
  x: number;
  y: number;
  kind: "route" | "spot";
  to?: "/people" | "/artifacts" | "/clothing";
};

export type Source = {
  title: string;
  href: string;
  note?: string;
};

export type Site = {
  name: string;
  note: string;
  certainty: Certainty;
};

export type EraCulture = {
  name: string;
  short: string;
  summary: string;
};

export type EraSound = {
  wind: number;
  water: number;
  fire: number;
  animals: number;
  work: number;
  horses: number;
  industrial: number;
  urban: number;
  birds: number;
};

export type EraMusic = {
  title: string;
  audioUrl: string;
  duration: number;
  mood: string;
  instruments: string[];
  description: string;
  generationPrompt: string;
};


export type NatureItem = {
  name: string;
  note: string;
  image?: string;
};

export type Era = {
  id: string;
  year: number;
  date: string;
  label: string;
  title: string;
  subtitle: string;
  kicker: string;
  period: string;
  description: string;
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
  heroImage: string;
  worldImage: string;
  mapImage: string;
  materialsImage: string;
  footwearImage?: string;
  headwearImage?: string;
  artifactsPlate: string;
  tint: string;
  sound: EraSound;
  music: EraMusic;
  cultures: Record<string, EraCulture>;
  clothing: ClothingItem[];
  artifacts: Artifact[];
  people: Person[];
  buildings: Building[];
  worldHotspots: WorldHotspot[];
  mapPins: MapPin[];
  dayPhases: DayPhase[];
  languages: LanguageGroup[];
  languageDisclaimer: string;
  materials: { id: string; name: string; note: string; image: string }[];
  sources: Source[];
  sites: Site[];
  religion: Fact[];
  economy: Fact[];
  activities: string[];
  nature: NatureItem[];
};
