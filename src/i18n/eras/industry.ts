import type { EraPack } from "../pack";

export const industryEn: EraPack = {
  date: "~1800 CE",
  label: "1800",
  title: "The Donets at the threshold of machines",
  subtitle: "Around 1800",
  kicker: "Donbas",
  description:
    "The beginning of industrialisation. The Lugansk foundry (1795, Charles Gascoigne), coal prospecting, still a rural country of slobodas (free settlements). This is not Yuzovka in 1900.",
  period: "Industrialisation · foundry and sloboda",
  environment:
    "Wooden slobodas, one brick factory chimney, a dirt road, the river. Coal is already known; there are no giant mines yet.",
  homeLead: "Industry is only just arriving. The field still matters more than the shop floor.",
  peopleTitle: "Foundryman and settler",
  peopleLead: "A craftsman of the state foundry and a peasant of the sloboda. Not a proletarian of 1905.",
  clothingLead:
    "An early-nineteenth-century kaftan / frock coat, a kerchief, a work jacket at the furnace. Not the miner’s cap of the 1900s as the only type.",
  worldTitle: "A sloboda by the foundry",
  worldLead:
    "The Lugansk foundry is the anchor. On the middle Donets the picture is more modest: coal prospecting, hamlets, a high road.",
  mapTitle: "Foundry and slobodas",
  mapKicker: "Map · ~1800",
  quote: "Coal has already been named. The machine is still rare. The country stands between the plough and the blast furnace.",
  languageDisclaimer:
    "The yard spoke sloboda dialects. The foundry’s paper was in Russian. We do not claim that “in 1800 people here spoke modern Russian”.",
  music: {
    title: "Machine threshold",
    mood: "a tradition into which a mechanism enters",
    instruments: ["folk strings", "svirel", "mechanical pulse", "steam"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    foundry: {
      name: "State foundry",
      short: "Lugansk",
      summary:
        "The Lugansk foundry was founded in 1795 to a design by Charles Gascoigne. Cannon, shot, iron. The workforce were labouring people — not a fully free proletariat.",
    },
    peasant: {
      name: "Settlers",
      short: "Slobodas",
      summary:
        "The rural majority of the country. Sloboda Ukraine / Yekaterinoslav Governorate is the administrative frame; we do not draw the borders as modern ones.",
    },
  },
  clothing: {
    "i-work": {
      name: "Work jacket",
      material: "Broadcloth, canvas",
      purpose: "Furnace and foundry yard",
      context: "c. 1800, not twentieth-century overalls.",
      analogue: "State foundries of the Russian Empire",
    },
    "i-coat": {
      name: "Svita / kaftan",
      material: "Broadcloth",
      purpose: "Rural yard",
      context: "Early nineteenth century, not a postcard vyshyvanka.",
      analogue: "Sloboda-Ukraine daily life",
    },
    "i-dress": {
      name: "Skirt and shirt",
      material: "Linen, wool",
      purpose: "Women’s dress of the sloboda",
      context: "Without the lavish “national” set of the late nineteenth century.",
      analogue: "Rural costume c. 1800",
    },
    "i-pants": {
      name: "Trousers",
      material: "Canvas, broadcloth",
      purpose: "Work",
      context: "Plain.",
      analogue: "Daily life c. 1800",
    },
    "i-boots": {
      name: "Boots / postoly",
      material: "Leather",
      purpose: "Mud of the high road",
      context: "A reconstruction.",
      analogue: "Rural footwear",
    },
    "i-cap": {
      name: "Cartuz / cap",
      material: "Broadcloth, fur",
      purpose: "Yard and shop floor",
      context: "Not a miner’s helmet.",
      analogue: "Early nineteenth century",
    },
  },
  artifacts: {
    "i-pig": {
      name: "Pig of iron",
      period: "c. 1800",
      material: "Cast iron",
      function: "Product of the foundry",
      context: "Casting of cannon and shot — a state order.",
      analogue: "Lugansk foundry",
    },
    "i-ladle": {
      name: "Ladle",
      period: "c. 1800",
      material: "Iron",
      function: "Casting",
      context: "A hand shop, not a conveyor.",
      analogue: "Foundry practice of the empire",
    },
    "i-coal": {
      name: "Coal",
      period: "late 18th – early 19th centuries",
      material: "Hard coal",
      function: "Fuel, prospecting",
      context: "The deposits are already known; industrial extraction is still piecemeal.",
      analogue: "Prospecting of Donbas",
    },
    "i-compass": {
      name: "Drill / survey compass",
      period: "c. 1800",
      material: "Brass, steel",
      function: "Prospecting of the ground and the high road",
      context: "Gascoigne’s engineer and mining officers.",
      analogue: "The mining department",
    },
    "i-brick": {
      name: "Brick",
      period: "c. 1800",
      material: "Clay",
      function: "Foundry masonry",
      context: "Brick is still a mark of state building.",
      analogue: "Lugansk foundry",
    },
    "i-sickle": {
      name: "Sickle",
      period: "c. 1800",
      material: "Iron",
      function: "Arable field",
      context: "Most people are still in the field.",
      analogue: "Rural daily life",
    },
  },
  people: {
    "ind-founder": {
      name: "Foundryman",
      role: "Craftsman",
      yearLabel: "~1800",
      summary: "A state foundry. Soot and cast iron. Not a miner of Yuzovka.",
      hotspots: { "if-cap": "Cap", "if-coat": "Jacket" },
      tabs: {
        image: {
          title: "Image",
          body: "A labouring man of the Lugansk foundry or a similar hearth. Status — between peasant and master, not a union of 1905.",
          facts: ["The Lugansk foundry was founded in 1795."],
        },
        clothing: {
          title: "Clothing",
          body: "A coarse jacket, a cartuz, boots.",
          facts: ["A helmet and a respirator are an anachronism."],
        },
        gear: {
          title: "Gear",
          body: "Ladle, hooks, moulds. Heavy manual labour.",
          facts: ["A steam hammer is not yet the norm of this yard."],
        },
        life: {
          title: "Daily life",
          body: "A state sloboda at the foundry, a ration, a church, a tavern.",
          facts: ["The daily life of foundry slobodas is described in imperial sources."],
        },
        language: {
          title: "Language",
          body: "The Russian chancery of the foundry + Ukrainian / southern-Russian dialects of the yard. Bilingualism is plausible.",
          facts: ["Foundry paper is Russian officialese."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Foundry buildings, slag, cannon in arsenals. This is already a history of documents.",
          facts: ["The foundry is a surviving anchor of memory."],
        },
      },
    },
    "ind-peasant": {
      name: "Settler",
      role: "Farmer",
      yearLabel: "~1800",
      summary: "Most of the country still ploughs.",
      hotspots: { "ip-coat": "Svita", "ip-sickle": "Sickle" },
      tabs: {
        image: {
          title: "Image",
          body: "A sloboda dweller. Coal may be known to him as “earth coal” in a ravine, not as a wage.",
          facts: ["The rural majority of the country c. 1800 is beyond doubt."],
        },
        clothing: {
          title: "Clothing",
          body: "A svita, canvas. Without an ethnographic carnival.",
          facts: ["A reconstruction."],
        },
        gear: {
          title: "Tools",
          body: "Sickle, sokha, cart.",
          facts: ["An iron plough is not yet everywhere."],
        },
        life: {
          title: "Daily life",
          body: "Field, livestock, fair, conscription.",
          facts: ["Imperial recruit duty is a fact."],
        },
        language: {
          title: "Language",
          body: "Sloboda dialects.",
          facts: ["Not a literary standard."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Homesteads, churches, cemeteries.",
          facts: ["Writing is already denser than archaeology."],
        },
      },
    },
    "ind-woman": {
      name: "Woman of the sloboda",
      role: "Woman",
      yearLabel: "~1800",
      summary: "The yard matters more than the shop floor. A foundry woman is still rare.",
      hotspots: { "iw-dress": "Clothing" },
      tabs: {
        image: {
          title: "Image",
          body: "Rural women’s labour. Not a worker of the open-hearth.",
          facts: ["Mass women’s factory labour comes later."],
        },
        clothing: {
          title: "Clothing",
          body: "Shirt, skirt, kerchief.",
          facts: ["The postcard ensemble comes later."],
        },
        gear: {
          title: "Gear",
          body: "Sickle, spinning wheel, buckets.",
          facts: ["The daily life of the yard."],
        },
        life: {
          title: "Daily life",
          body: "Kitchen garden, children, church, fair.",
          facts: ["The church parish is the frame of life."],
        },
        language: {
          title: "Language",
          body: "Sloboda dialects.",
          facts: ["Literacy is not high."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Cemeteries and homesteads.",
          facts: ["Names sometimes survive in parish registers."],
        },
      },
    },
  },
  buildings: {
    foundry: {
      name: "Foundry",
      summary: "Brick and a chimney.",
      body: "The Lugansk foundry is a rare anchor. Not a panorama of 1900.",
      facts: ["The foundry was founded in 1795."],
    },
    houses: {
      name: "Sloboda",
      summary: "Wooden houses.",
      body: "Most housing is not a brick settlement of Hughes’s company.",
      facts: ["Rural building predominates."],
    },
    road: {
      name: "High road",
      summary: "Cart and mud.",
      body: "There is no railway (it is still decades away).",
      facts: ["The railway in Donbas belongs to the second half of the nineteenth century."],
    },
    pit: {
      name: "Coal prospecting",
      summary: "A pit, not a giant mine.",
      body: "Narrow shafts and small workings. A horse gin is possible.",
      facts: ["Industrial coal of Donbas unfolds later."],
    },
  },
  worldHotspots: {
    foundry: "Foundry",
    people: "People",
    houses: "Sloboda",
    pit: "Coal",
    road: "High road",
    cloth: "Clothing",
    gear: "Things",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "Still the axis of the country." },
    lugansk: { name: "Lugansk foundry (zone)", note: "1795. The point on the diagram is conventional." },
    coal: { name: "Coal prospecting", note: "Known, not worked as in 1900." },
    steppe: { name: "Slobodas", note: "The rural majority." },
  },
  dayPhases: {
    dawn: { name: "Dawn", title: "Chimney smoke", beats: ["Furnace", "Cockerels", "Fog"] },
    morning: { name: "Morning", title: "Shift and field", beats: ["Foundry", "Sickle", "Cart"] },
    day: { name: "Day", title: "Iron and mud", beats: ["Ladle", "High road", "River"] },
    evening: { name: "Evening", title: "Sloboda", beats: ["Tavern", "Stove", "Bell"] },
    night: { name: "Night", title: "Foundry embers", beats: ["Watch", "Dogs", "Silence of the field"] },
  },
  languages: {
    mixed: {
      name: "Speech of the yard and language of paper",
      lineage: ["sloboda East Slavic dialects", "Russian officialese of the foundry"],
      sample: {
        meaning: "words of two spheres — the yard and the paper",
        note: "Not “everyone spoke Russian” as today’s norm.",
      },
    },
  },
  materials: {
    iron: { name: "Cast iron", note: "Product of the foundry." },
    coal: { name: "Coal", note: "Still prospecting." },
    brick: { name: "Brick", note: "State masonry." },
    linen: { name: "Canvas", note: "Rural clothing." },
  },
  sources: [
    { title: "History of the Lugansk country (foundry, salt, settlement)" },
    { title: "Seversky Donets" },
  ],
  sites: [{ name: "Lugansk foundry", note: "Founded in 1795 by Charles Gascoigne." }],
  religion: [
    "Parish Orthodoxy. Foreign masters at the foundry may have been of another confession.",
  ],
  economy: ["Arable field + state casting + coal prospecting. Industry is localised."],
  activities: ["Casting", "Arable field", "High road", "Coal prospecting"],
  nature: [
    { name: "Sloboda", note: "The wooden country is still more important than the shop floor." },
    { name: "Foundry chimney", note: "The Lugansk foundry is the anchor, not the whole middle Donets." },
    { name: "High road", note: "A dirt road, not the iron main line of 1900." },
    { name: "Coal", note: "Already named, still piecemeal." },
  ],
};
