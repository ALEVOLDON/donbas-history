import type { EraPack } from "../pack";

export const cossackEn: EraPack = {
  date: "~1700 CE",
  label: "1700",
  title: "A Donets winter hamlet",
  subtitle: "Around the year 1700",
  kicker: "Donbas",
  description:
    "The Cossack era. After the Azov campaigns and the peace of 1700: winter hamlets, Sloboda and Don Cossacks, the salt of Bakhmut, arable and fish. Not a nineteenth-century postcard.",
  period: "Cossack era · winter hamlets",
  environment:
    "The river, the forest-steppe, a small settlement with a palisade, a garden, nets. The Bakhmut salt-works are already in operation.",
  homeLead:
    "A Cossack here is the master of a winter hamlet and a man in service, not an actor with an oseledets from a lubok picture.",
  peopleTitle: "People of the winter hamlet",
  peopleLead:
    "A Cossack, a Cossack woman, a fisherman. The Sloboda regiments and the Don are close, but this is not the Zaporozhian Sich on the Dnieper.",
  clothingLead:
    "A kaftan of the turn of the 17th–18th centuries, boots, a sabre. Without a Caucasian cherkeska and without a theatrical “Zaporozhian”.",
  worldTitle: "A winter hamlet on the Donets",
  worldLead: "A few log houses, a palisade, a garden, nets. A reconstruction of a type, not a particular stanitsa.",
  mapTitle: "River and slobodas",
  mapKicker: "Map · ~1700",
  quote: "The land is settled from the north and from the Don. Salt, fish and service hold people by the river.",
  languageDisclaimer:
    "Around 1700 Sloboda and Don East Slavic dialects sounded here. These are not modern literary Russian and not modern literary Ukrainian as finished standards.",
  music: {
    title: "Winter hamlet",
    mood: "river, steppe, a settlement, a road",
    instruments: ["bandura", "svirel", "drum", "folk strings"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    cossack: {
      name: "Cossacks",
      short: "Winter hamlet",
      summary:
        "Don and Sloboda Cossacks. Around 1700 — communities in service, not an ethnos “Cossack from time immemorial”. The Izium Sloboda Regiment covers this land.",
    },
    salt: {
      name: "Salt-boilers",
      short: "Bakhmut",
      summary: "The Tor and Bakhmut works. Salt is one of the first “industries” of the land, still before coal.",
    },
  },
  clothing: {
    "k-coat": {
      name: "Kaftan",
      material: "Broadcloth, wool",
      purpose: "Service and the yard",
      context:
        "A cut around 1700: a long kaftan, not a cherkeska and not a chekmen of the nineteenth century as the only type.",
      analogue: "East European clothing of the turn of the 17th–18th centuries",
    },
    "k-shirt": {
      name: "Shirt",
      material: "Linen",
      purpose: "The under layer; women’s everyday wear",
      context: "Embroidery is possible, but not a Poltava costume of the nineteenth century.",
      analogue: "Sloboda daily life around 1700",
    },
    "k-pants": {
      name: "Trousers",
      material: "Broadcloth, linen cloth",
      purpose: "Riding and work",
      context: "Wide sharovary as an obligatory symbol are a later stereotype.",
      analogue: "Service clothing around 1700",
    },
    "k-boots": {
      name: "Boots",
      material: "Leather",
      purpose: "The yard and the saddle",
      context: "A reconstruction.",
      analogue: "Leather goods of the 17th–18th centuries",
    },
    "k-hat": {
      name: "Cap",
      material: "Fur, broadcloth",
      purpose: "Winter",
      context: "Not a smushka kubanka as the only type.",
      analogue: "Sloboda images",
    },
    "k-apron": {
      name: "Apron",
      material: "Linen",
      purpose: "Work in the yard",
      context: "A woman’s working layer.",
      analogue: "Daily life of the winter hamlet",
    },
  },
  artifacts: {
    "k-sabre": {
      name: "Sabre",
      period: "c. 1700",
      material: "Steel, wood, leather",
      function: "Service",
      context: "Not with every man in the field. A gun is already more ordinary than in 1500.",
      analogue: "Cossack weapons of the 17th–18th centuries",
    },
    "k-flask": {
      name: "Primer flask / powder horn",
      period: "c. 1700",
      material: "Horn, leather, wood",
      function: "Firearms",
      context: "A hand-gun and a musket are part of service.",
      analogue: "Military daily life at the turn of the centuries",
    },
    "k-net": {
      name: "Net sinker",
      period: "17th–18th centuries",
      material: "Stone, clay",
      function: "Fish of the Donets",
      context: "Fishing is the household of the winter hamlet.",
      analogue: "River daily life of the Donets region",
    },
    "k-bowl": {
      name: "Wooden bowl",
      period: "c. 1700",
      material: "Wood",
      function: "Food",
      context: "Clay is there too. Porcelain is a rarity.",
      analogue: "Daily life of the slobodas",
    },
    "k-cross": {
      name: "Pectoral cross",
      period: "c. 1700",
      material: "Copper, silver",
      function: "Orthodoxy",
      context: "A church in a small winter hamlet may come only once in a season.",
      analogue: "Orthodox daily life of the slobodas",
    },
    "k-pan": {
      name: "Tsren (salt pan)",
      period: "17th–18th centuries",
      material: "Iron",
      function: "Boiling salt",
      context: "Bakhmut / Tor — a salt-work. Not a coal mine.",
      analogue: "The Bakhmut works",
    },
  },
  people: {
    "cos-man": {
      name: "Cossack of the winter hamlet",
      role: "In service",
      yearLabel: "~1700",
      summary: "Arable, a horse, service. Not a Sich man from a lubok postcard.",
      hotspots: {
        "cm-hat": "Cap",
        "cm-coat": "Kaftan",
        "cm-sabre": "Sabre",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A type of Don or Sloboda Cossack around 1700. The oseledets as an obligatory sign is a later stereotype, not a passport.",
          facts: [
            "The Izium Sloboda Regiment has existed since the 1680s.",
            "The particular stanitsa of the frame is a type.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Kaftan, boots, cap. We do not make a zhupan “as in the opera” obligatory.",
          facts: ["There is no uniform."],
        },
        gear: {
          title: "Arms",
          body: "Sabre, gun, horse. A lance is possible.",
          facts: ["Firearms are ordinary."],
        },
        life: {
          title: "Daily life",
          body: "The winter hamlet: a house, a garden, livestock, fish, a campaign on order.",
          facts: ["Winter hamlets are a characteristic form of settlement."],
        },
        language: {
          title: "Language",
          body: "East Slavic dialects of the slobodas and the Don. These are ancestors of Ukrainian and southern Russian speeches, not a literary standard.",
          facts: ["Writing is the regiment’s chancery, not “the people’s language as it is now”."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Settlements of the 17th–18th centuries, churches, cemeteries, salt-works. The archaeology of the early modern period is more modest than Saltovo.",
          facts: ["Written sources already exist."],
        },
      },
    },
    "cos-woman": {
      name: "Mistress of the winter hamlet",
      role: "Woman",
      yearLabel: "~1700",
      summary: "The yard, the garden, children. Not a costumed Cossack woman of a fair.",
      hotspots: {
        "cw-shirt": "Shirt",
        "cw-apron": "Apron",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A working yard. A plakhta of the nineteenth century is too early here.",
          facts: ["The ethnographic “national costume” takes shape later."],
        },
        clothing: {
          title: "Clothing",
          body: "Linen, an apron, a kerchief.",
          facts: ["The cut is a reconstruction."],
        },
        gear: {
          title: "Gear",
          body: "Buckets, a spinning-wheel, a bowl. Not a sabre.",
          facts: ["Household inventory."],
        },
        life: {
          title: "Daily life",
          body: "While the husband is on campaign — the yard is on her. Fish, garden, livestock.",
          facts: ["Women’s labour of the winter hamlet is critical."],
        },
        language: {
          title: "Language",
          body: "The same Sloboda dialects.",
          facts: ["Not literary Ukrainian of the nineteenth century."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Daily life is read from farmsteads and cemeteries.",
          facts: ["Writing is rarely women’s."],
        },
      },
    },
    "cos-fisher": {
      name: "Fisherman",
      role: "A craft",
      yearLabel: "~1700",
      summary: "The Donets feeds. Nets by the palisade.",
      hotspots: {
        "cf-net": "Net",
      },
      tabs: {
        image: {
          title: "Image",
          body: "Fishing is a legal craft of the winter hamlet, not only “free taking”.",
          facts: ["The fish of the Donets is a stable resource."],
        },
        clothing: {
          title: "Clothing",
          body: "A working kaftan, often simpler than a service one.",
          facts: ["A reconstruction."],
        },
        gear: {
          title: "Gear",
          body: "A net, a dugout, a knife.",
          facts: ["A dugout is not a ship."],
        },
        life: {
          title: "Daily life",
          body: "The season of the fish run, salt for curing (Bakhmut).",
          facts: ["The link of fish and salt is logical."],
        },
        language: {
          title: "Language",
          body: "Sloboda / Don dialects.",
          facts: ["A professional jargon is not recorded."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Sinkers, hooks, rare boats.",
          facts: ["The organics of nets almost never arrive."],
        },
      },
    },
  },
  buildings: {
    houses: {
      name: "Winter hamlet",
      summary: "Log houses and a palisade.",
      body: "Not a nineteenth-century stanitsa with a wide street. A small yard by the river.",
      facts: ["Winter hamlets are documented in the sources."],
    },
    field: {
      name: "Garden / arable",
      summary: "Millet, vegetables, livestock.",
      body: "Farming returns to the land after the Field.",
      facts: ["Sloboda colonisation brings the plough."],
    },
    river: {
      name: "River",
      summary: "Fish and a road.",
      body: "The Donets is lived in more densely again than in 1500.",
      facts: ["River crafts are described."],
    },
    salt: {
      name: "Salt",
      summary: "Bakhmut / Tor.",
      body: "Boiling salt is a local industry before coal. On the panorama there may be only a hint.",
      facts: ["The Bakhmut works operate in the 17th–18th centuries."],
    },
  },
  worldHotspots: {
    houses: "Winter hamlet",
    people: "People",
    field: "Arable",
    salt: "Salt",
    cloth: "Clothing",
    gear: "Weapons",
    river: "River",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "The axis of the winter hamlets." },
    bakhmut: {
      name: "Bakhmut / Tor (zone)",
      note: "Salt-works. The point on the scheme is conventional.",
    },
    izyum: { name: "Toward Izium", note: "The covering Sloboda regiment." },
    don: { name: "Toward the Don", note: "The Don Cossacks." },
  },
  dayPhases: {
    dawn: { name: "Dawn", title: "Smoke from the chimney", beats: ["The stove", "Livestock", "Mist on the water"] },
    morning: { name: "Morning", title: "The yard", beats: ["Milking", "Nets", "A horse"] },
    day: { name: "Day", title: "Work", beats: ["Arable", "The river", "Service"] },
    evening: { name: "Evening", title: "The family", beats: ["Fish soup", "The yard", "Prayer"] },
    night: { name: "Night", title: "A watch at the palisade", beats: ["A dog", "The river", "Silence"] },
  },
  languages: {
    sloboda: {
      name: "Sloboda and Don dialects",
      lineage: ["East Slavic dialects", "not yet literary Ukrainian and Russian"],
      sample: {
        meaning: "words of daily life, not a quotation from a document of 1700 from this yard",
        note: "The regiment’s chancery wrote differently from how the yard spoke.",
      },
    },
  },
  materials: {
    linen: { name: "Linen", note: "Shirts, nets." },
    wool: { name: "Broadcloth", note: "Kaftans." },
    iron: { name: "Iron", note: "Sabre, the salt pan." },
    salt: { name: "Salt", note: "The Bakhmut craft." },
  },
  sources: [
    { title: "The Seversky Donets — settlement in the 17th–18th centuries" },
    { title: "A history of the Luhansk land" },
  ],
  sites: [
    { name: "Bakhmut salt-works", note: "In operation in the 17th–18th centuries." },
    { name: "Izium Sloboda Regiment", note: "The military-administrative frame of the land." },
  ],
  religion: ["Orthodoxy. A church may stand in the regimental centre, not in every winter hamlet."],
  economy: ["Arable, stockbreeding, fish, salt, military service."],
  activities: ["Arable", "Fish", "Salt", "Service", "The yard"],
  nature: [
    { name: "The Donets", note: "Fish, a road, the water of the winter hamlet." },
    { name: "Garden and arable", note: "Farming returns to the land." },
    { name: "Salt", note: "Bakhmut and Tor — a craft before coal." },
    { name: "Forest-steppe", note: "A small yard by the river, not a nineteenth-century postcard." },
  ],
};
