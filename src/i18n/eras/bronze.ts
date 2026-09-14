import type { EraPack } from "../pack";

export const bronzeEn: EraPack = {
  date: "~2,000 BCE",
  label: "2,000 BCE",
  title: "The Donets steppe",
  subtitle: "Around 2000 BCE",
  kicker: "Donbas",
  description:
    "The Bronze Age. Steppe pastoral cultures: the close of the Catacomb world and the making of the Srubnaya (Timber-grave) community. Kurgans, metal, the wagon.",
  period: "Bronze Age · steppe pastoralists",
  environment:
    "Open steppe and forest-steppe, a kurgan horizon, herds, sparse settlements by the water.",
  homeLead:
    "Neither a town nor nomadism ‘for ever’: mobile pastoralists with metal and pottery.",
  peopleTitle: "People of the kurgan steppe",
  peopleLead:
    "Catacomb and Srubnaya traditions. We do not hang ethnic labels (‘Aryans’, ‘Cimmerians’) on this yard.",
  clothingLead:
    "Wool, leather, bronze as a rare accent. Not the Scythian animal style — that comes later.",
  worldTitle: "A camp of the Srubnaya circle",
  worldLead:
    "A wagon, a herd, kurgans on the horizon. A reconstruction of the type, not a single mound.",
  mapTitle: "The kurgan steppe",
  mapKicker: "Map · ~2,000 BCE",
  quote:
    "Bronze changes tools and status. The Donets steppe enters a larger pastoral community.",
  languageDisclaimer:
    "The language of the Bronze Age Donets steppe is not directly attested. An Indo-European attribution is a hypothesis of a wide area, not a caption under a pot.",
  music: {
    title: "Copper and wind",
    mood: "a people on the move, metal, the steppe",
    instruments: ["drum", "bronze strike", "flute", "steppe wind"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    srub: {
      name: "Srubnaya community",
      short: "Timber-grave",
      summary:
        "A cultural-historical community of the Late Bronze Age steppe and forest-steppe (roughly 18th–12th centuries BCE). Around 2000 BCE — the transition from late Catacomb traditions. The name of the people is unknown.",
    },
    catacomb: {
      name: "Catacomb circle",
      short: "Middle Bronze Age",
      summary:
        "The preceding tradition (including the Kharkiv–Voronezh variant on the Donets). The catacomb rite in kurgans.",
    },
  },
  clothing: {
    "b-wrap": {
      name: "Woollen cloak",
      material: "Wool",
      purpose: "The wind of the steppe",
      context: "Cloth almost never survives. The cut is a reconstruction.",
      analogue: "Srubnaya and Catacomb complexes",
    },
    "b-dress": {
      name: "Woollen dress",
      material: "Wool",
      purpose: "Women’s clothing",
      context: "Ornament and colour are not known exactly.",
      analogue: "Women’s burials of the steppe Bronze Age",
    },
    "b-pants": {
      name: "Trousers",
      material: "Wool, leather",
      purpose: "Riding and herding",
      context: "The cut is inferred.",
      analogue: "Steppe analogies of the Bronze Age",
    },
    "b-boots": {
      name: "Leather footwear",
      material: "Leather",
      purpose: "The steppe",
      context: "A reconstruction.",
      analogue: "Rare leather remains",
    },
    "b-rings": {
      name: "Temple rings",
      material: "Bronze",
      purpose: "Ornament",
      context: "Metal in women’s burials — status and craft.",
      analogue: "Catacomb / Srubnaya women’s sets",
    },
    "b-belt": {
      name: "Belt",
      material: "Leather, a bronze plaque rarely",
      purpose: "To carry a knife",
      context: "Bronze is not on every belt.",
      analogue: "Bronze Age burials of the Donets",
    },
  },
  artifacts: {
    "b-knife": {
      name: "Bronze knife",
      period: "c. 2000 BCE",
      material: "Bronze",
      function: "Everyday use, offering, status",
      context: "Metal is not yet cheap. The handle is usually wood.",
      analogue: "Srubnaya and late Catacomb complexes",
    },
    "b-axe": {
      name: "Bronze axe",
      period: "2nd millennium BCE",
      material: "Bronze",
      function: "Work and, more rarely, combat",
      context: "Not every man is a warrior with an axe.",
      analogue: "The steppe Bronze Age of Eastern Europe",
    },
    "b-pot": {
      name: "Srubnaya vessel",
      period: "2nd millennium BCE",
      material: "Clay",
      function: "Food, burial",
      context:
        "Jars and pots with a cordon / impression — a type. Not Catacomb turnip-shaped ware as the only form.",
      analogue: "Settlements and kurgans of the Srubnaya community",
    },
    "b-cheek": {
      name: "Cheekpiece",
      period: "2nd millennium BCE",
      material: "Bone, antler, later metal",
      function: "Bridle",
      context:
        "Harness and wagon. A fighting chariot of Homeric type is not obligatory.",
      analogue: "Steppe complexes of the Bronze Age",
    },
    "b-awl": {
      name: "Awl",
      period: "2nd millennium BCE",
      material: "Bronze",
      function: "Leather, wood",
      context: "Mass small metal.",
      analogue: "Bronze Age settlements of the Donets",
    },
    "b-mace": {
      name: "Mace-head",
      period: "3rd–2nd millennia BCE",
      material: "Stone, rarely metal",
      function: "A mark of status / a weapon",
      context: "Not on every herder.",
      analogue: "Kurgan complexes",
    },
  },
  people: {
    "bronze-herder": {
      name: "Pastoralist",
      role: "Herder-warrior?",
      yearLabel: "~2,000 BCE",
      summary: "The herd is wealth. Weapons exist, but this is not an army.",
      hotspots: {
        "bh-wrap": "Cloak",
        "bh-knife": "Knife",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A steppe pastoralist type at the turn of the Middle and Late Bronze Age. Not a Scythian and not a Cimmerian: those labels belong to the Iron Age.",
          facts: [
            "Srubnaya is an archaeological, not an ethnic, label.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Wool and leather. The Scythian animal style is too early here.",
          facts: ["The cloth has not survived."],
        },
        gear: {
          title: "Arms",
          body: "A knife, sometimes an axe, a bridle. The chariot/wagon is transport for the herd, not a race.",
          facts: ["Wagons of the steppe Bronze Age are known."],
        },
        life: {
          title: "Daily life",
          body: "Seasonal mobility, the kurgan rite, settlements by the water.",
          facts: ["Kurgans are a mass site type."],
        },
        language: {
          title: "Language",
          body: "Early Indo-Iranian / Indo-European dialects of the steppe are often assumed — this is a scholarly hypothesis, not a record. The exact language of the yard is unknown.",
          facts: [
            "There are no direct texts.",
            "The Indo-European hypothesis for the steppe Bronze Age is discussed.",
          ],
        },
        archaeology: {
          title: "Archaeology",
          body: "Kurgans of the Donets, settlements of the Srubnaya community, a late Catacomb layer at Serebryanskoye.",
          facts: [
            "The Kharkiv–Voronezh Catacomb on the Donets is documented.",
          ],
        },
      },
    },
    "bronze-woman": {
      name: "Woman of the steppe",
      role: "Woman",
      yearLabel: "~2,000 BCE",
      summary:
        "Pottery, ornaments, the herd. Status is read from metal in the burial.",
      hotspots: {
        "bw-rings": "Rings",
        "bw-pot": "Vessel",
      },
      tabs: {
        image: {
          title: "Image",
          body: "The burial costume is probably richer than everyday dress.",
          facts: ["Temple rings are a known type."],
        },
        clothing: {
          title: "Clothing",
          body: "Wool, metal at the temples. The colour of the dress is a guess.",
          facts: ["The cut is unknown."],
        },
        gear: {
          title: "Gear",
          body: "A vessel, an awl. Weapons are rare.",
          facts: ["Women’s sets differ from men’s."],
        },
        life: {
          title: "Daily life",
          body: "Dairy, wool, children, moving camp.",
          facts: ["Pastoralism is the foundation."],
        },
        language: {
          title: "Language",
          body: "The exact language is unknown.",
          facts: ["There are no texts."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Women’s burials in the kurgans of the Donets.",
          facts: ["A burial ≠ everyday life."],
        },
      },
    },
    "bronze-smith": {
      name: "Caster",
      role: "Craftsman",
      yearLabel: "~2,000 BCE",
      summary: "Small bronze: knives, awls, ornaments. Not a factory.",
      hotspots: {
        "bs-axe": "Axe",
      },
      tabs: {
        image: {
          title: "Image",
          body: "Metal on the steppe is a skill and an exchange of raw material. Tin bronze requires networks.",
          facts: ["Bronze casting at settlements is recorded."],
        },
        clothing: {
          title: "Clothing",
          body: "Working wool, soot. There is no parade armour.",
          facts: ["Bronze armour is not typical here."],
        },
        gear: {
          title: "Gear",
          body: "Crucible, ladle, mould. On screen — a type.",
          facts: ["Moulds are known from analogies."],
        },
        life: {
          title: "Daily life",
          body: "Craft inside a pastoral world, not a separate ‘town workshop’.",
          facts: [
            "Bronze Age settlements on the Donets exist, but they are rare relative to kurgans.",
          ],
        },
        language: {
          title: "Language",
          body: "The exact language is unknown.",
          facts: ["Unknown."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Slag, crucible fragments, finished objects.",
          facts: ["A complete workshop rarely survives."],
        },
      },
    },
  },
  buildings: {
    camp: {
      name: "Camp",
      summary: "Dwelling and pen.",
      body: "A timber frame in the grave is a rite, not necessarily the architecture of the house. The house is wood and reed.",
      facts: [
        "The link between the name ‘Timber-grave’ and a lived-in log house is not direct.",
      ],
    },
    wagon: {
      name: "Wagon",
      summary: "Wheeled transport.",
      body: "A heavy wagon of the steppe Bronze Age. A Near Eastern fighting chariot is not demonstrated for every camp.",
      facts: ["The wheel and harness in the steppe Bronze Age are known."],
    },
    herd: {
      name: "Herd",
      summary: "Cattle and small stock, the horse.",
      body: "Animal bone is the principal source for the economy.",
      facts: ["Pastoralism is the economic foundation."],
    },
    kurgan: {
      name: "Kurgan",
      summary: "A grave on the horizon.",
      body: "The kurgan landscape of Donbas takes shape precisely in the Yamnaya–Catacomb–Srubnaya epochs.",
      facts: ["Kurgans are a mass monument of the region."],
    },
  },
  worldHotspots: {
    camp: "Camp",
    people: "People",
    wagon: "Wagon",
    herd: "Herd",
    kurgan: "Kurgan",
    cloth: "Clothing",
    gear: "Metal",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "Water and winter camps." },
    kurgans: { name: "Kurgan steppe", note: "The cemetery as landscape." },
    settlement: {
      name: "Settlement (type)",
      note: "Rarer than kurgans, but they exist.",
    },
  },
  dayPhases: {
    dawn: {
      name: "Dawn",
      title: "Dust of the herd",
      beats: ["The drive-out", "Smoke", "Kurgans in the haze"],
    },
    morning: {
      name: "Morning",
      title: "Bridle and kettle",
      beats: ["Milking", "Mending a wheel", "Casting"],
    },
    day: {
      name: "Day",
      title: "Herding",
      beats: ["The steppe", "A knife at the belt", "The horizon"],
    },
    evening: {
      name: "Evening",
      title: "The camp fire",
      beats: ["Meat is not every day", "The songs are unknown", "Stars"],
    },
    night: {
      name: "Night",
      title: "Watch over the sheep",
      beats: ["Wolves", "Wind", "The kurgan is black"],
    },
  },
  languages: {
    ie: {
      name: "Presumably Indo-European speech",
      lineage: ["the steppe Bronze Age", "a hypothesis, not a dictionary"],
      sample: {
        meaning: "an illustration of the proto-form for ‘horse’ — not an inscription of 2000 BCE",
        note: "The asterisk marks a reconstruction. The exact language of the camp is unknown.",
      },
    },
  },
  materials: {
    bronze: { name: "Bronze", note: "Knives, awls, ornaments." },
    wool: { name: "Wool", note: "The principal cloth of pastoralists." },
    clay: { name: "Pottery", note: "Srubnaya jars and pots." },
    bone: { name: "Bone", note: "Cheekpieces, tools." },
  },
  sources: [
    {
      title:
        "Sanzharov S. N. Neolithic–Early Bronze Age settlements of the Seversky Donets",
    },
    {
      title: "Shramko B. A. Antiquities of the Seversky Donets — Bronze Age section",
    },
    { title: "Serebryanskoye settlement (Catacomb layer)" },
  ],
  sites: [
    {
      name: "Kurgans of the Donets basin",
      note: "Catacomb and Srubnaya mounds — the principal corpus.",
    },
    {
      name: "Serebryanskoye",
      note: "A late Catacomb layer at the settlement.",
    },
  ],
  religion: [
    "The kurgan rite, sometimes a timber frame in the pit, vessels by the body. The names of the gods are unknown.",
  ],
  economy: [
    "Pastoralism, metal through exchange, pottery, limited farming.",
  ],
  activities: ["Herding", "Casting", "The wagon", "The kurgan", "Pottery"],
  nature: [
    {
      name: "Steppe",
      note: "An open horizon and a ridge of kurgans.",
    },
    {
      name: "Herd",
      note: "Cattle and small stock, the horse.",
    },
    {
      name: "Kurgans",
      note: "The burial landscape takes shape in the Yamnaya–Catacomb–Srubnaya epochs.",
    },
    {
      name: "River",
      note: "Winter camps by the water.",
    },
  ],
};
