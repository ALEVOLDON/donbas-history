import type { EraPack } from "../pack";

export const donbassEn: EraPack = {
  date: "~1900 CE",
  label: "1900",
  title: "Industrial Donbas",
  subtitle: "Around 1900",
  kicker: "Donbas",
  description:
    "Yuzovka, mines, works, the railway. A multinational working country: Ukrainians, Russians, Jews, Greeks, British engineers. The smoke is not a metaphor.",
  period: "Industrial Donbas",
  environment:
    "Headframes, brick shops, a steam locomotive, muddy streets, barracks and tenements. The steppe is still visible beyond the chimneys.",
  homeLead: "This is no longer a winter camp. Here it is the shift, the whistle, and coal.",
  peopleTitle: "People of the shift",
  peopleLead: "A miner, a woman worker, a railwayman. Types of the settlement, not portraits of Hughes and Gorky.",
  clothingLead: "A peaked cap, a jacket, a kerchief, leather. Not a Soviet helmet and not a frock coat of 1800.",
  worldTitle: "Yuzovka and the pit",
  worldLead:
    "The company settlement of the New Russia Company (Hughes, 1869) is by 1900 an industrial organism. A reconstruction of a type, not of a single yard.",
  mapTitle: "Rails and pits",
  mapKicker: "Map · ~1900",
  quote: "Donbas as a name is born of coal and rail. People came here to work.",
  languageDisclaimer:
    "In a settlement of 1900 one heard Ukrainian and Russian dialects, the surzhyk of contact, and the idioms of minorities. The chancery was in Russian. We do not write: “everyone spoke Russian”.",
  music: {
    title: "Coal",
    mood: "works, rails, a working city",
    instruments: ["anvil", "low brass", "machine rhythm", "steam"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    miners: {
      name: "Mineworkers",
      short: "Mine",
      summary:
        "The multinational proletariat of Donbas. A Ukrainian village is nearby, but the settlement speaks a mixture of dialects.",
    },
    town: {
      name: "Works settlement",
      short: "Yuzovka",
      summary: "A company town: barracks, a church, a shop, a tavern, sometimes a school.",
    },
  },
  clothing: {
    "d-jacket": {
      name: "Jacket / coat",
      material: "Broadcloth, soot",
      purpose: "Shift and street",
      context: "1900, not a quilted jacket of the 1940s.",
      analogue: "Photographs of Yuzovka workers",
    },
    "d-dress": {
      name: "Work dress",
      material: "Cotton, wool",
      purpose: "Factory and home",
      context: "A kerchief, a long dress. Not Soviet overalls.",
      analogue: "Women’s labour in Donbas c. 1900",
    },
    "d-pants": {
      name: "Trousers",
      material: "Broadcloth",
      purpose: "The shift",
      context: "Plain.",
      analogue: "Photographs of the period",
    },
    "d-boots": {
      name: "Boots",
      material: "Leather",
      purpose: "Mud and rail",
      context: "Not mid-twentieth-century rubber boots as the only type.",
      analogue: "Daily life of the settlement",
    },
    "d-cap": {
      name: "Cartuz",
      material: "Broadcloth",
      purpose: "Street and mine",
      context: "The lamp may be oil or carbide, not a helmet.",
      analogue: "Photographs of miners, 1900",
    },
    "d-kerchief": {
      name: "Kerchief",
      material: "Cotton",
      purpose: "Women’s headwear",
      context: "A mass type.",
      analogue: "Photographs of women workers",
    },
  },
  artifacts: {
    "d-lamp": {
      name: "Miner’s lamp",
      period: "c. 1900",
      material: "Metal, glass, oil/carbide",
      function: "Light at the face",
      context: "Not a battery headlamp.",
      analogue: "Mining in Donbas",
    },
    "d-coal": {
      name: "Coal",
      period: "c. 1900",
      material: "Anthracite / hard coal",
      function: "Fuel of the empire and of Europe",
      context: "Donbas is one of the principal basins.",
      analogue: "Extraction statistics",
    },
    "d-spike": {
      name: "Rail spike",
      period: "c. 1900",
      material: "Iron",
      function: "The railway",
      context: "The rail linked the pits and the port.",
      analogue: "The Catherine Railway and its branches",
    },
    "d-wrench": {
      name: "Spanner",
      period: "c. 1900",
      material: "Steel",
      function: "The works",
      context: "A fitter’s daily life.",
      analogue: "Metallurgical works",
    },
    "d-mug": {
      name: "Mug",
      period: "c. 1900",
      material: "Enamel, tin",
      function: "Tea in the barracks",
      context: "The cheap daily life of the settlement.",
      analogue: "Working daily life",
    },
    "d-cap-a": {
      name: "Cartuz",
      period: "c. 1900",
      material: "Broadcloth",
      function: "Clothing",
      context: "A worker’s marker, not a uniform.",
      analogue: "Photographs of the period",
    },
  },
  people: {
    "don-miner": {
      name: "Miner",
      role: "Mineworker",
      yearLabel: "~1900",
      summary: "The face, the lamp, the ration. Heavy labour, injuries, home-district networks.",
      hotspots: { "dm-cap": "Cartuz", "dm-lamp": "Lamp" },
      tabs: {
        image: {
          title: "Image",
          body: "A type of miner of Yuzovka / Makeevka / Gorlovka c. 1900. Origins vary: a village of Ukraine, central Russia, the Caucasus.",
          facts: ["Donbas in 1900 is a country of labour migration."],
        },
        clothing: {
          title: "Clothing",
          body: "A cartuz, a jacket, boots, soot.",
          facts: ["The helmet will appear later."],
        },
        gear: {
          title: "Gear",
          body: "Lamp, pick, tub. A horse in the mine is still ordinary.",
          facts: ["Horse haulage is documented."],
        },
        life: {
          title: "Daily life",
          body: "A barrack, a shift of 10–12 hours, a tavern, a home-district network, a church or a house of prayer.",
          facts: ["Working conditions are hard — this is not nostalgia."],
        },
        language: {
          title: "Language",
          body: "A mixture of Ukrainian and Russian dialects, plus the languages of minorities. Surzhyk as contact is plausible, not “the only language”.",
          facts: ["The multilingualism of the settlement is known."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Headframes, settlements, photographs, statistics. The history is already written and visual.",
          facts: ["A photographic archive of Donbas c. 1900 exists."],
        },
      },
    },
    "don-woman": {
      name: "Woman worker",
      role: "Woman of the settlement",
      yearLabel: "~1900",
      summary: "The factory, the washing, the children, the queue at the shop.",
      hotspots: { "dw-ker": "Kerchief", "dw-dress": "Dress" },
      tabs: {
        image: {
          title: "Image",
          body: "Women’s labour on the surface, in sorting, at the works. The face is usually men’s work.",
          facts: ["Women’s industrial labour is growing."],
        },
        clothing: {
          title: "Clothing",
          body: "A kerchief, a long dress, an apron.",
          facts: ["Photographs fix this silhouette."],
        },
        gear: {
          title: "Gear",
          body: "The daily life of the barrack matters more than a fitter’s spanner.",
          facts: ["Domestic labour is unpaid."],
        },
        life: {
          title: "Daily life",
          body: "Overcrowding, illness, a church, sometimes a Sunday school.",
          facts: ["Sanitary conditions in the settlements are hard."],
        },
        language: {
          title: "Language",
          body: "The same mixed dialects of the settlement.",
          facts: ["Literacy is growing, but is not universal."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Barracks, photographs, parish registers.",
          facts: ["Names in the books of the works."],
        },
      },
    },
    "don-rail": {
      name: "Railwayman",
      role: "The rail",
      yearLabel: "~1900",
      summary: "The steam locomotive linked the pits to the world.",
      hotspots: { "dr-cap": "Cartuz" },
      tabs: {
        image: {
          title: "Image",
          body: "A driver, a coupler, a platelayer. A separate caste of the settlement.",
          facts: ["The railway is the frame of Donbas in 1900."],
        },
        clothing: {
          title: "Clothing",
          body: "The uniform is closer to a tunic than a miner’s, but not always.",
          facts: ["The uniform of the Ministry of Ways distinguishes some of the staff."],
        },
        gear: {
          title: "Gear",
          body: "Lantern, spanner, flag.",
          facts: ["The steam locomotive is the technology of the period."],
        },
        life: {
          title: "Daily life",
          body: "A timetable, a whistle, a barracks by the station.",
          facts: ["Railway settlements are a separate type."],
        },
        language: {
          title: "Language",
          body: "The Russian of the service + local dialects.",
          facts: ["The railway chancery is Russian."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Stations, depots, embankments — still in the landscape.",
          facts: ["Infrastructure of 1900 is partly still alive."],
        },
      },
    },
  },
  buildings: {
    mine: {
      name: "Mine",
      summary: "A headframe and a still-low spoil heap.",
      body: "The pithead building, the cage, the smoke of the fire.",
      facts: ["Headframe architecture is characteristic."],
    },
    plant: {
      name: "Works",
      summary: "Open-hearth and chimney.",
      body: "The metallurgy of Hughes and his neighbours.",
      facts: ["The New Russia Company is the core of Yuzovka."],
    },
    rail: {
      name: "Rail",
      summary: "A steam locomotive.",
      body: "Branches to the pits.",
      facts: ["The railway binds the basin."],
    },
    houses: {
      name: "Settlement",
      summary: "Barrack and brick.",
      body: "Overcrowding, mud, a shop.",
      facts: ["Company housing is documented."],
    },
  },
  worldHotspots: {
    mine: "Mine",
    plant: "Works",
    rail: "Rail",
    houses: "Settlement",
    people: "People",
    cloth: "Clothing",
    gear: "Things",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "Still in the frame, already in the smoke." },
    yuz: { name: "Yuzovka (zone)", note: "Founded in 1869. A diagram, not a cadastre." },
    rail: { name: "Railway", note: "Branches to the pits." },
    mines: { name: "Pits", note: "A scatter of mines, not a single point." },
  },
  dayPhases: {
    dawn: { name: "Dawn", title: "The whistle", beats: ["Shift", "Smoke", "Mud"] },
    morning: { name: "Morning", title: "The cage", beats: ["Lamp", "Tub", "Shop"] },
    day: { name: "Day", title: "Face and open-hearth", beats: ["Coal", "Steam", "Rail"] },
    evening: { name: "Evening", title: "Barrack", beats: ["Tea", "Tavern", "Soot"] },
    night: { name: "Night", title: "Night shift", beats: ["Headframe alight", "Locomotive", "Dogs"] },
  },
  languages: {
    surzhyk: {
      name: "Mixed dialects of the settlement",
      lineage: ["Ukrainian and southern-Russian dialects", "the Russian of works paper", "languages of minorities"],
      sample: {
        meaning: "words of labour, not “the official language of the empire as the speech of the yard”",
        note: "Multilingualism. Not a single standard.",
      },
    },
  },
  materials: {
    coal: { name: "Coal", note: "The basis of the country." },
    steel: { name: "Steel", note: "The works of Hughes and his neighbours." },
    rail: { name: "Rail", note: "A link with the world." },
    cloth: { name: "Broadcloth", note: "Cartuz and jacket." },
  },
  sources: [
    { title: "Yuzovka / history of industrial Donbas" },
    { title: "History of the Lugansk country" },
  ],
  sites: [
    {
      name: "Yuzovka",
      note: "Settlement of the New Russia Company, founded in 1869 by John Hughes.",
    },
  ],
  religion: [
    "Orthodox churches, houses of prayer of other communities. A working settlement is not religiously monolithic.",
  ],
  economy: [
    "Coal, metal, rail. The village nearby still feeds, but the name of the country is already industrial.",
  ],
  activities: ["The face", "Open-hearth", "Rail", "Barrack", "Shop"],
  nature: [
    { name: "Pits", note: "Headframe and spoil heap enter the silhouette." },
    { name: "Rail", note: "The railway linked the pits and the port." },
    { name: "Steppe beyond the chimneys", note: "The field is still visible." },
    { name: "Mud of the streets", note: "The settlement grows faster than the pavement." },
  ],
};
