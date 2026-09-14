import type { EraPack } from "../pack";

export const frontierEn: EraPack = {
  date: "~1500 CE",
  label: "1500",
  title: "Wild Fields",
  subtitle: "Around the year 1500",
  kicker: "Donbas",
  description:
    "The late Middle Ages. After the Horde — the Crimean Khanate, the Nogais, rare merchants’ roads and watch-posts. This is not the Cossack era: winter hamlets have not yet become a system of settlement.",
  period: "Wild Fields · late Middle Ages",
  environment:
    "An almost empty steppe, river fords, a Tatar raid, a rare small ostrog. The borders of empires are not on our map as modern lines.",
  homeLead: "A frontier where it is more dangerous to live than to plough. Cossacks as an established estate do not yet exist.",
  peopleTitle: "People of the Field",
  peopleLead: "A Nogai or Crimean rider, a watchman, a merchant. We do not carry a Sich of the nineteenth century here.",
  clothingLead: "A steppe kaftan of 1500 and a watchman’s plain cloak. Not a cherkeska and not a baroque zhupan.",
  worldTitle: "A watch-post by the river",
  worldLead: "A small palisade, not Peter’s fortress. A merchant’s trace on the horizon.",
  mapTitle: "A field without a line",
  mapKicker: "Map · ~1500",
  quote: "Wild Fields is a name of fear and of the road. There are people here, but they are few, and they are different.",
  languageDisclaimer:
    "Around 1500 Kipchak dialects and the East Slavic speech of the borderland sounded in the Field. We do not place modern literary Russian or Ukrainian here.",
  music: {
    title: "Wild Field",
    mood: "a frontier, trade, several roads",
    instruments: ["plucked strings", "flute", "drum", "a second voice"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    tatar: {
      name: "Crimea / Nogais",
      short: "Steppe yurts",
      summary:
        "The Crimean Khanate and the Nogai hordes use the Field as a road of raid and of nomad life. This is a political space, not “Tatars = one people in every yard”.",
    },
    watch: {
      name: "Watch-posts",
      short: "Frontier",
      summary:
        "Rare guards of the Grand Duchy / Muscovy / local bands. A standing Cossack host does not yet exist.",
    },
    trade: {
      name: "Merchant road",
      short: "Exchange",
      summary: "Salt, fish, captives, livestock. There is no regular town.",
    },
  },
  clothing: {
    "f-kaftan": {
      name: "Steppe kaftan",
      material: "Wool, cotton",
      purpose: "Riding",
      context: "A Crimean-Nogai cut of the turn of the 15th–16th centuries. Not an Ottoman court garment.",
      analogue: "Steppe dress of the early modern period",
    },
    "f-coat": {
      name: "Cloth kaftan",
      material: "Broadcloth",
      purpose: "The watch",
      context: "A border man’s plain clothing. Not a uniform.",
      analogue: "The East European frontier around 1500",
    },
    "f-dress": {
      name: "Dress",
      material: "Wool",
      purpose: "Women’s clothing of the steppe",
      context: "A Crimean-Nogai women’s type, not a Ukrainian outfit of the nineteenth century.",
      analogue: "Steppe analogies of the sixteenth century",
    },
    "f-pants": {
      name: "Trousers",
      material: "Wool",
      purpose: "Riding",
      context: "A steppe cut.",
      analogue: "The early modern steppe",
    },
    "f-boots": {
      name: "Boots",
      material: "Leather",
      purpose: "The steppe",
      context: "A reconstruction.",
      analogue: "Leather finds and images",
    },
    "f-coat-m": {
      name: "Travelling kaftan",
      material: "Broadcloth",
      purpose: "A merchant’s road",
      context: "Modest. Not a rich guest of the seventeenth century.",
      analogue: "Merchant costume around 1500",
    },
  },
  artifacts: {
    "f-bow": {
      name: "Bow",
      period: "c. 1500",
      material: "Wood, bone, sinew",
      function: "The rider’s chief weapon",
      context: "Firearms already exist in the world, but the bow still holds on the steppe.",
      analogue: "Crimean-Nogai assemblages",
    },
    "f-arrows": {
      name: "Arrowheads",
      period: "15th–16th centuries",
      material: "Iron",
      function: "Shooting",
      context: "A mass type.",
      analogue: "Steppe finds",
    },
    "f-spear": {
      name: "Spear",
      period: "c. 1500",
      material: "Iron, wood",
      function: "Watch and combat",
      context: "Simpler than a hand-gun for a rare guard.",
      analogue: "Frontier assemblages",
    },
    "f-buckle": {
      name: "Buckle",
      period: "15th–16th centuries",
      material: "Bronze, iron",
      function: "Belt",
      context: "A type of steppe belt.",
      analogue: "Crimean-Nogai sets",
    },
    "f-jug": {
      name: "Jug",
      period: "c. 1500",
      material: "Clay",
      function: "The road, the camp",
      context: "Everyday pottery.",
      analogue: "Late medieval pottery of the steppe",
    },
    "f-beads": {
      name: "Beads of exchange",
      period: "15th–16th centuries",
      material: "Glass",
      function: "Trade",
      context: "Small change of the road, not a hoard.",
      analogue: "Trade finds of the Field",
    },
  },
  people: {
    "front-rider": {
      name: "Steppe rider",
      role: "Crimea / Nogais",
      yearLabel: "~1500",
      summary: "Raid, nomad life, scouting. Not an “enemy forever” and not a Cossack.",
      hotspots: {
        "fr-kaftan": "Kaftan",
        "fr-bow": "Bow",
      },
      tabs: {
        image: {
          title: "Image",
          body: "The Crimean Khanate and the Nogai hordes. An ethnic mix of the steppe. Not an Ottoman janissary.",
          facts: [
            "The Crimean Khanate is a political fact of the 15th–18th centuries.",
            "The name of this rider is unknown.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Kaftan, trousers, boots, bow.",
          facts: ["A cherkeska of the nineteenth century is an anachronism."],
        },
        gear: {
          title: "Arms",
          body: "The bow is still important. A sabre. A hand-gun is possible, not obligatory in every frame.",
          facts: ["Firearms are only entering the steppe of 1500."],
        },
        life: {
          title: "Daily life",
          body: "Nomad life and the raid are the economy and the politics of the khanate. Captive-taking is a cruel reality of the sources.",
          facts: ["Raids on the forest-steppe are documented."],
        },
        language: {
          title: "Language",
          body: "Kipchak dialects (ancestors of Crimean Tatar / Nogai). Not the Turkish of the palace and not Russian.",
          facts: ["The exact dialect of this rider is not recorded."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Rare assemblages; the Field is archaeologically “empty” relative to the forest-steppe.",
          facts: ["Nomads’ camps of the sixteenth century are weakly recoverable."],
        },
      },
    },
    "front-watch": {
      name: "Watchman",
      role: "Guard",
      yearLabel: "~1500",
      summary: "A rare man on a tower. Not a Cossack of the Kharkiv regiment.",
      hotspots: {
        "fw-coat": "Kaftan",
        "fw-spear": "Spear",
      },
      tabs: {
        image: {
          title: "Image",
          body: "The guard may be Muscovite, Lithuanian or a local band. We do not draw a flag.",
          facts: ["By 1500 the system of abatis lines is closer to the Oka than to the Donets."],
        },
        clothing: {
          title: "Clothing",
          body: "Broadcloth, boots, a spear.",
          facts: ["There is no uniform."],
        },
        gear: {
          title: "Arms",
          body: "Spear, bow, sometimes a hand-gun. Not regular artillery.",
          facts: ["Firearms are dear and rare at a small watch-post."],
        },
        life: {
          title: "Daily life",
          body: "Boredom, fear, fish, a smoke signal.",
          facts: ["There are no written diaries of this post."],
        },
        language: {
          title: "Language",
          body: "East Slavic speech of the borderland and/or Turkic — it depends on whose post it is. We do not put one language on everyone.",
          facts: ["The language situation is mixed."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Small ostrogs survive poorly. A reconstruction of a type.",
          facts: ["The particular tower in this frame has not been excavated."],
        },
      },
    },
    "front-merchant": {
      name: "Merchant of the road",
      role: "Trader",
      yearLabel: "~1500",
      summary: "Salt, livestock, cloth. The risk of capture.",
      hotspots: {
        "fm-coat": "Kaftan",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A man of the road, not a guild merchant of a town.",
          facts: ["A regular fair-trade at this point is not proven."],
        },
        clothing: {
          title: "Clothing",
          body: "A travelling kaftan, modest.",
          facts: ["A reconstruction."],
        },
        gear: {
          title: "Gear",
          body: "A bag, a knife, a pack-horse.",
          facts: ["Scales and coin are a rarity among finds."],
        },
        life: {
          title: "Daily life",
          body: "The season, the ford, a bargain, fear.",
          facts: ["The sources on the Field speak of risk."],
        },
        language: {
          title: "Language",
          body: "Turkic and East Slavic words in one convoy are plausible.",
          facts: ["The language of the deal is unknown for this point."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Coins and imports are traces of the road, not a map of a custom-house.",
          facts: ["There is no port on the middle Donets."],
        },
      },
    },
    "front-woman": {
      name: "Woman of the steppe",
      role: "Woman",
      yearLabel: "~1500",
      summary: "Nomad life. Not a Cossack woman.",
      hotspots: {
        "fwo-dress": "Dress",
      },
      tabs: {
        image: {
          title: "Image",
          body: "Women’s costume of the Crimean-Nogai circle. Not a vyshyvanka.",
          facts: ["Nineteenth-century ethnographic costume is out of place."],
        },
        clothing: {
          title: "Clothing",
          body: "Dress, kerchief, modest jewellery.",
          facts: ["The cut is a reconstruction."],
        },
        gear: {
          title: "Gear",
          body: "The daily life of nomadism.",
          facts: ["Weapons are not typical."],
        },
        life: {
          title: "Daily life",
          body: "Yurt, livestock, children.",
          facts: ["A nomadic cycle."],
        },
        language: {
          title: "Language",
          body: "A Kipchak dialect.",
          facts: ["Not recorded at this ford."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Rare women’s assemblages of the late medieval steppe.",
          facts: ["The material is thinner than for the Scythians and Saltovo."],
        },
      },
    },
  },
  buildings: {
    watch: {
      name: "Watch-post",
      summary: "A small palisade.",
      body: "Not a bastion and not a Cossack fortress of the 17th–18th centuries.",
      facts: ["A stone fortress in this frame is not proven."],
    },
    track: {
      name: "Track",
      summary: "The road of a convoy.",
      body: "A rut in the grass, not a post road.",
      facts: ["The exact corridor is unknown."],
    },
    river: {
      name: "River",
      summary: "A ford, fish, danger.",
      body: "The Donets is a landmark in an empty field.",
      facts: ["Fords matter more than landings."],
    },
  },
  worldHotspots: {
    watch: "Watch-post",
    people: "People",
    track: "Track",
    cloth: "Clothing",
    gear: "Weapons",
    river: "River",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "The axis of the Field." },
    steppe: { name: "Wild Fields", note: "Not a state. A space of risk." },
    crimea: { name: "Crimean track", note: "The direction of raids — a scheme." },
    watch: { name: "Watch-post (type)", note: "Rare posts, not a line of fortresses." },
  },
  dayPhases: {
    dawn: { name: "Dawn", title: "Smoke of a signal?", beats: ["A scout", "Mist", "Emptiness"] },
    morning: { name: "Morning", title: "The track", beats: ["A convoy", "Dust", "Horses"] },
    day: { name: "Day", title: "The Field", beats: ["Wind", "A rare rider", "The river"] },
    evening: { name: "Evening", title: "The watch", beats: ["A fire", "Fear", "Fish"] },
    night: { name: "Night", title: "Silence", beats: ["A dog", "The steppe", "The guard"] },
  },
  languages: {
    kipchak: {
      name: "Kipchak dialects",
      lineage: ["the Crimean Tatar / Nogai circle"],
      sample: {
        meaning: "the exact dialect of this ford is not recorded",
        note: "Not Ottoman literary language.",
      },
    },
    "east-slavic": {
      name: "East Slavic speech of the borderland",
      lineage: ["early Ukrainian / southern Russian dialects", "not yet modern standards"],
      sample: {
        meaning: "not “Russian of 1500 as it is today”",
        note: "There are no standards.",
      },
    },
  },
  materials: {
    wool: { name: "Broadcloth and wool", note: "Kaftans." },
    iron: { name: "Iron", note: "Arrowheads, spears." },
    leather: { name: "Leather", note: "Boots, harness." },
  },
  sources: [{ title: "The Seversky Donets — a historical sketch" }],
  sites: [
    {
      name: "Wild Fields",
      note: "A historical name of a space, not an administrative unit.",
    },
  ],
  religion: [
    "Islam in the Crimean-Nogai milieu, Orthodoxy among some of the border people. For a particular yard we do not draw a church that is not there.",
  ],
  economy: ["Nomad life, the raid, rare trade, fish. Arable barely holds."],
  activities: ["A scout", "The track", "Nomad life", "The river"],
  nature: [
    { name: "Empty steppe", note: "People are few. Fear and the road." },
    { name: "Fords", note: "The Donets is a landmark in the Field." },
    { name: "Track", note: "A rut in the grass, not a post road." },
  ],
};
