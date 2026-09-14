import type { EraPack } from "../pack";

export const todayEn: EraPack = {
  date: "today",
  label: "today",
  title: "Donbas",
  subtitle: "Our time",
  kicker: "Donbas",
  description:
    "A contemporary urban and natural landscape: the Donets, quarters, the steppe at the edge of the city, the memory of industry. We show the world of people and of the river, not a map of war.",
  period: "Contemporary Donbas",
  environment:
    "An embankment, tower blocks, a poplar floodplain, silhouettes of chimneys on the horizon. Everyday life.",
  homeLead: "The same bank the hunters saw. Other voices, the same river.",
  peopleTitle: "Who lives here",
  peopleLead: "A city-dweller, a person of the river, a student. Not roles of war. Types of peaceful everyday life.",
  clothingLead:
    "Ordinary clothing of the 2020s. There is nothing here to “reconstruct” — one must not pass fashion off as eternity.",
  worldTitle: "City and floodplain",
  worldLead: "A contemporary frame. Press the points: river, quarter, memory of the works, steppe.",
  mapTitle: "Where this is today",
  mapKicker: "Map · the present",
  quote: "Donbas has always been a place of meetings. That is true of today’s bank as well.",
  languageDisclaimer:
    "Today one hears Russian, Ukrainian, and mixed speech here. We do not claim that “everyone speaks one language”, and we do not carry today’s standards into the past.",
  music: {
    title: "Continuation",
    mood: "not a finale — breath going on",
    instruments: ["piano", "cinematic pad", "acoustics", "quiet pulse"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    urban: {
      name: "City",
      short: "Quarters",
      summary:
        "Multilingual cities of the Donets basin. The composition of the population changed through the whole twentieth century; we do not draw “one ethnos of the region”.",
    },
    river: {
      name: "Floodplain",
      short: "River",
      summary: "The Seversky Donets is the natural spine that outlasts all the epochs of this scale.",
    },
  },
  clothing: {
    "t-jacket": {
      name: "Jacket",
      material: "Synthetics, cotton",
      purpose: "Urban everyday",
      context: "Fashion of the 2020s dates quickly. This is “now”, not an eternal costume.",
      analogue: "Documentary photography",
    },
    "t-coat": {
      name: "Coat / jacket",
      material: "Various",
      purpose: "The embankment",
      context: "Ordinary civilian clothing.",
      analogue: "Everyday life",
    },
    "t-hoodie": {
      name: "Hoodie / rucksack",
      material: "Cotton",
      purpose: "Study and the city",
      context: "Global youth clothing.",
      analogue: "The 2020s",
    },
    "t-pants": {
      name: "Trousers / jeans",
      material: "Denim, cotton",
      purpose: "Walking",
      context: "A mass type.",
      analogue: "Everyday life",
    },
    "t-shoes": {
      name: "Trainers / boots",
      material: "Leather, synthetics",
      purpose: "The city",
      context: "Industrial footwear of the world, not a local unique cut.",
      analogue: "The 2020s",
    },
  },
  artifacts: {
    "t-pebble": {
      name: "Donets pebble",
      period: "today",
      material: "River stone",
      function: "Memory of the landscape",
      context: "The river is older than all the empires in the frame.",
      analogue: "Floodplain of the Seversky Donets",
    },
    "t-badge": {
      name: "Works / museum badge",
      period: "20th–21st centuries",
      material: "Metal, enamel",
      function: "Memory of industry",
      context: "Industry has become heritage and, in part, the present.",
      analogue: "Museums of the country",
    },
    "t-sun": {
      name: "Sunflower",
      period: "today",
      material: "Plant",
      function: "A field at the edge of the city",
      context: "The steppe has not vanished — it has been pushed back.",
      analogue: "Agrarian landscape",
    },
    "t-ticket": {
      name: "Ticket",
      period: "today",
      material: "Paper / plastic",
      function: "A city journey",
      context: "Tram, bus, marshrutka — heirs of the rail of 1900.",
      analogue: "Urban transport",
    },
    "t-coal": {
      name: "Coal as memory",
      period: "today",
      material: "Hard coal",
      function: "A museum resource and still a working one",
      context: "The mine is part of identity, not the whole of everyone’s life.",
      analogue: "Industrial heritage",
    },
    "t-feather": {
      name: "Steppe feather",
      period: "today",
      material: "Nature",
      function: "A reminder that the steppe is alive",
      context: "Beyond the quarter — a field.",
      analogue: "Floodplain and steppe tracts",
    },
  },
  people: {
    "today-man": {
      name: "City-dweller",
      role: "Today",
      yearLabel: "today",
      summary: "A person of the quarters by the river. Not a symbol of a side of a conflict.",
      hotspots: { "tm-jacket": "Jacket" },
      tabs: {
        image: {
          title: "Image",
          body: "A documentary type, not a historical reconstruction. The face is not tied to a name.",
          facts: ["The cities of the Donets basin are a layered twentieth century."],
        },
        clothing: {
          title: "Clothing",
          body: "Global clothing. There is no local “national costume of everyday life”.",
          facts: ["Fashion is international."],
        },
        gear: {
          title: "Things",
          body: "We do not put a phone in the artefact case as a “find” — it is too fluid. A ticket and a badge hold time better.",
          facts: ["Digital things archive poorly."],
        },
        life: {
          title: "Daily life",
          body: "Work, transport, the river on a day off, panel blocks.",
          facts: ["Everyday life is more various than any frame."],
        },
        language: {
          title: "Language",
          body: "Russian and Ukrainian in different shares, surzhyk, the languages of families. The map of speech is contested and personal. We do not appoint one state label to the embankment.",
          facts: [
            "Bilingualism and mixing are ordinary.",
            "The exact share of languages in each yard is not our map.",
          ],
        },
        archaeology: {
          title: "Archaeology",
          body: "Industrial heritage, museums, the building itself — a source.",
          facts: ["The twentieth century is read in the quarters."],
        },
      },
    },
    "today-woman": {
      name: "By the river",
      role: "Today",
      yearLabel: "today",
      summary: "The floodplain of the Donets is the oldest character on this scale.",
      hotspots: { "tw-coat": "Clothing" },
      tabs: {
        image: {
          title: "Image",
          body: "A person by the water. The river in the frame matters more than the role.",
          facts: ["The floodplain of the Donets is the natural corridor of all the epochs."],
        },
        clothing: {
          title: "Clothing",
          body: "Civilian clothing of the 2020s.",
          facts: ["Not a costume."],
        },
        gear: {
          title: "Things",
          body: "A stone, a plant, a feather — a way of saying that nature is not a decoration.",
          facts: ["The floodplain keeps biodiversity."],
        },
        life: {
          title: "Daily life",
          body: "A walk, a dacha, fishing — a daily life that rhymes with 1700 and with the Palaeolithic without copying them.",
          facts: ["Fishing on the Donets is continuous for millennia as a practice."],
        },
        language: {
          title: "Language",
          body: "As with the city-dweller: a mixed milieu.",
          facts: ["Not one language."],
        },
        archaeology: {
          title: "Archaeology",
          body: "The river terrace itself is the stratigraphy of the project.",
          facts: ["Sites of all epochs tend toward water."],
        },
      },
    },
    "today-student": {
      name: "Student",
      role: "Today",
      yearLabel: "today",
      summary: "The one who can move this scale further.",
      hotspots: { "ts-hood": "Clothing" },
      tabs: {
        image: {
          title: "Image",
          body: "The youth of the cities of the Donets. Not census statistics.",
          facts: ["Universities and colleges are a fact of the urban fabric."],
        },
        clothing: {
          title: "Clothing",
          body: "A global youth costume.",
          facts: ["Locality is in speech and routes, not in the cut."],
        },
        gear: {
          title: "Things",
          body: "A rucksack, a ticket, a phone outside the case.",
          facts: ["Material culture is digital."],
        },
        life: {
          title: "Daily life",
          body: "Study, a side job, the embankment.",
          facts: ["Daily life is various."],
        },
        language: {
          title: "Language",
          body: "Mixed speech, social networks, code-switching. School standards are not equal to the yard.",
          facts: ["Language practice is flexible."],
        },
        archaeology: {
          title: "Archaeology",
          body: "A future layer. We leave it open.",
          facts: ["The present is not closed as an epoch."],
        },
      },
    },
  },
  buildings: {
    embankment: {
      name: "Embankment",
      summary: "The river in the city.",
      body: "Concrete and poplars. The same Donets.",
      facts: ["The Seversky Donets crosses the modern cities of the country."],
    },
    blocks: {
      name: "Quarters",
      summary: "Tower blocks.",
      body: "A Soviet and post-Soviet frame.",
      facts: ["Mass building of the twentieth century dominates the silhouette."],
    },
    industry: {
      name: "Chimneys",
      summary: "Memory and still work.",
      body: "Industry has not vanished and is not equal to 1900.",
      facts: ["The industrial horizon remains in the landscape."],
    },
    steppe: {
      name: "Edge of the steppe",
      summary: "A field beyond the city.",
      body: "The steppe is not destroyed by building entirely.",
      facts: ["An agrarian belt surrounds the agglomerations."],
    },
  },
  worldHotspots: {
    embankment: "River",
    blocks: "Quarters",
    industry: "Memory of the works",
    steppe: "Steppe",
    people: "People",
    cloth: "Clothing",
    gear: "Things",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "The same axis as in the Palaeolithic." },
    cities: { name: "Cities", note: "Clusters of quarters. We do not draw disputed borders." },
    steppe: { name: "Steppe and field", note: "The landscape beyond the city." },
    you: { name: "You are here (approx.)", note: "A landmark, not a user’s GPS pin." },
  },
  dayPhases: {
    dawn: { name: "Dawn", title: "Fog on the floodplain", beats: ["River", "Street sweeper", "First cars"] },
    morning: { name: "Morning", title: "To work", beats: ["Bus", "School", "Coffee"] },
    day: { name: "Day", title: "City", beats: ["Quarters", "River", "Chimneys in haze"] },
    evening: { name: "Evening", title: "Embankment", beats: ["Walk", "Windows", "The steppe darkens"] },
    night: { name: "Night", title: "Lights", beats: ["Bridge", "Silence of the floodplain", "A distant whistle"] },
  },
  languages: {
    now: {
      name: "Russian, Ukrainian, mixed speech",
      lineage: ["East Slavic standards and dialects", "the surzhyk of contact", "languages of families"],
      sample: {
        meaning: "the names of the river and of the country in living speech",
        note: "Shares and language politics are contested. We do not appoint one official label as the everyday truth of every yard.",
      },
    },
  },
  materials: {
    concrete: { name: "Concrete and brick", note: "The frame of the city." },
    river: { name: "River", note: "The oldest material of the country." },
    steel: { name: "Steel as memory", note: "Industry in the silhouette." },
    steppe: { name: "Steppe", note: "Beyond the quarter." },
  },
  sources: [
    { title: "Seversky Donets" },
    { title: "B. A. Shramko, Antiquities of the Seversky Donets (the long horizon of the country)" },
  ],
  sites: [
    { name: "Floodplain of the Seversky Donets", note: "The natural corridor of all the epochs of the project." },
  ],
  religion: ["The contemporary religious map is mixed. We do not set one temple as a symbol of the country."],
  economy: [
    "The city, residual industry, services, an agrarian belt. The structure is not equal to 1900 and not equal to 800.",
  ],
  activities: ["Embankment", "Quarter", "Field", "Memory of the works"],
  nature: [
    { name: "Floodplain of the Donets", note: "The same bank as for the hunters." },
    { name: "Quarters", note: "A Soviet and post-Soviet frame." },
    { name: "Sunflower", note: "The steppe is pushed back, not destroyed." },
    { name: "Chimneys", note: "Industry in the silhouette — memory and still work." },
  ],
};
