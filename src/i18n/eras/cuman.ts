import type { EraPack } from "../pack";

export const cumanEn: EraPack = {
  date: "~1200 CE",
  label: "1200",
  title: "Cuman steppe",
  subtitle: "Around the year 1200",
  kicker: "Donbas",
  description:
    "The Cumans (Kipchaks) hold the steppe. Until the Mongol devastation (Kalka 1223, the invasion of the 1230s) this is a nomadic world of trade and war with Rus. The Khazar khaganate is already gone.",
  period: "Cuman steppe",
  environment: "The open steppe of the Donets, seasonal migrations, stone babas on barrows, merchants’ roads.",
  homeLead: "A different world from the Saltovo settlement of 800: fewer log houses, more horses and wind.",
  peopleTitle: "A Kipchak camp",
  peopleLead:
    "The Cumans are a union of hordes, not a single state with a border. Rus is nearby, but does not “own Donbas”.",
  clothingLead: "Kaftan, trousers, bow, sometimes silk through trade. Not a Cossack costume and not a Hollywood “Tatar”.",
  worldTitle: "A nomad camp",
  worldLead:
    "Felt yurts are in place here: these are already medieval Turkic nomads, not Scythians. The stone baba is a separate object on a barrow.",
  mapTitle: "The Cuman Field",
  mapKicker: "Map · ~1200",
  quote: "The steppe of the Donets around 1200 is Cuman. Tomorrow the Mongols will come. Today the horde still seethes.",
  languageDisclaimer:
    "Cuman is Turkic Kipchak. It is not Russian. There is no connected text from the bank of the Donets in 1200.",
  music: {
    title: "Field without edge",
    mood: "expanse, nomad life, a light melancholy",
    instruments: ["long bowed strings", "wind", "flute", "a rare drum"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    cuman: {
      name: "Cumans / Kipchaks",
      short: "Kipchak steppe",
      summary:
        "Turkic nomads of the 11th–13th centuries. Rus chronicles call them Polovtsy, western sources Cumans, eastern sources Kipchaks. There is no political “Cuman steppe state” with an exact border.",
    },
    rus: {
      name: "Rus (contact)",
      short: "Neighbours",
      summary:
        "The principalities of Rus fight, trade and marry with the Cuman elite. As a rule there is no standing Russian town on the middle Donets around 1200.",
    },
  },
  clothing: {
    "c-kaftan": {
      name: "Kaftan",
      material: "Wool; silk trim for the elite",
      purpose: "Riding and status",
      context: "A medieval steppe cut. Not a cherkeska of the nineteenth century.",
      analogue: "Kipchak burials and images",
    },
    "c-dress": {
      name: "Dress and kaftan",
      material: "Wool, cotton/silk rarely",
      purpose: "Women’s clothing",
      context: "A reconstruction from burials and analogies of Dasht-i Kipchak.",
      analogue: "Women’s Kipchak assemblages",
    },
    "c-pants": {
      name: "Trousers",
      material: "Wool",
      purpose: "The saddle",
      context: "A rider’s working dress.",
      analogue: "The medieval steppe",
    },
    "c-boots": {
      name: "Boots",
      material: "Leather",
      purpose: "Riding; stirrups are already in use",
      context: "Unlike the Scythians, the medieval rider uses stirrups.",
      analogue: "Kipchak assemblages",
    },
    "c-hat": {
      name: "Cap",
      material: "Felt, fur",
      purpose: "Wind",
      context: "The shape varies. Not horns.",
      analogue: "Images of the medieval steppe",
    },
    "c-belt": {
      name: "Belt",
      material: "Leather, bronze mounts",
      purpose: "Status, weapons",
      context: "Belt sets are documented.",
      analogue: "Cuman burials",
    },
  },
  artifacts: {
    "c-arrows": {
      name: "Arrowheads",
      period: "11th–13th centuries",
      material: "Iron",
      function: "The rider’s bow",
      context: "A mass type.",
      analogue: "Kipchak quiver sets",
    },
    "c-bow": {
      name: "Bow laths",
      period: "11th–13th centuries",
      material: "Bone, sinew, wood",
      function: "Composite bow",
      context: "The wood does not survive.",
      analogue: "Steppe armament",
    },
    "c-belt": {
      name: "Belt plaque",
      period: "11th–13th centuries",
      material: "Bronze",
      function: "Belt",
      context: "A type, not the hoard of a single name.",
      analogue: "Cuman cemeteries",
    },
    "c-bit": {
      name: "Bit and stirrup",
      period: "11th–13th centuries",
      material: "Iron",
      function: "The seat",
      context: "The stirrup is a marker of medieval cavalry.",
      analogue: "Kipchak assemblages",
    },
    "c-pot": {
      name: "Pottery",
      period: "12th–13th centuries",
      material: "Clay",
      function: "Food of the camp",
      context: "Nomads use both handmade ware and wheel-thrown vessels of exchange.",
      analogue: "Camps of Cuman time",
    },
    "c-baba": {
      name: "Stone baba",
      period: "11th–13th centuries",
      material: "Stone",
      function: "A commemorative statue",
      context:
        "Cuman statues are set on barrows. On the panorama — a distant object, not an “idol in the centre of the yurt”.",
      analogue: "Cuman stone babas of the steppe",
    },
  },
  people: {
    "cuman-rider": {
      name: "Cuman rider",
      role: "Rider",
      yearLabel: "~1200",
      summary: "Bow, horse, horde. Not a Mongol: the Mongols will come in a generation.",
      hotspots: {
        "cr-hat": "Cap",
        "cr-bow": "Bow",
        "cr-kaftan": "Kaftan",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A Kipchak rider before Kalka. The chronicle name “Polovtsy” is an outsider’s name.",
          facts: [
            "The Cumans dominate the steppe in the 11th to the early 13th century.",
            "The name of the particular horde at this ford is unknown.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Kaftan, trousers, boots, belt. Silk — the elite and booty.",
          facts: ["Belt sets are known."],
        },
        gear: {
          title: "Arms",
          body: "The bow is chief. A sabre is possible. Stirrups are present.",
          facts: ["Stirrups are ordinary for the twelfth century."],
        },
        life: {
          title: "Daily life",
          body: "Nomadism, raids, alliance with the princes of Rus, trade in captives and livestock — the sources describe it harshly; we neither romanticise nor demonise.",
          facts: ["Contacts with Rus are documented in the chronicles."],
        },
        language: {
          title: "Language",
          body: "Kipchak Turkic. The Codex Cumanicus (early 14th c.) is a later Cuman glossary, not a record of this camp, but the nearest text.",
          facts: ["Kipchak is attested later.", "The speech of 1200 on the Donets is not recorded."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Riders’ burials, stone babas, chance finds. Towns are few.",
          facts: ["Stone babas are a characteristic monument."],
        },
      },
    },
    "cuman-woman": {
      name: "Cuman woman",
      role: "Woman",
      yearLabel: "~1200",
      summary: "The camp, jewellery, sometimes political marriages with Rus among the elite.",
      hotspots: {
        "cw-dress": "Clothing",
      },
      tabs: {
        image: {
          title: "Image",
          body: "Not a princess from a bylina by default. An ordinary woman of the camp.",
          facts: ["Marriages of the elite with the princes of Rus are known to the sources."],
        },
        clothing: {
          title: "Clothing",
          body: "Long clothing, a kaftan, jewellery.",
          facts: ["The cut is a reconstruction."],
        },
        gear: {
          title: "Gear",
          body: "Daily life. Weapons are not obligatory.",
          facts: ["Women’s burials yield jewellery and everyday things."],
        },
        life: {
          title: "Daily life",
          body: "Yurt, livestock, children, the move.",
          facts: ["A nomadic household."],
        },
        language: {
          title: "Language",
          body: "Kipchak. In elite families they may also have known the speech of Rus — a hypothesis of contact.",
          facts: ["Bilingualism of the elite is possible."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Women’s Kipchak assemblages of the steppe.",
          facts: ["A local tie to a single ford is conventional."],
        },
      },
    },
    "cuman-herder": {
      name: "Herder",
      role: "Shepherd",
      yearLabel: "~1200",
      summary: "The basis of the horde is the herd, not only the raid.",
      hotspots: {
        "ch-kaftan": "Kaftan",
      },
      tabs: {
        image: {
          title: "Image",
          body: "The economic rear of the nomad life. Without him there is no rider.",
          facts: ["Stockbreeding is the economic basis."],
        },
        clothing: {
          title: "Clothing",
          body: "The same cut, poorer in decoration.",
          facts: ["Status by belt and horse."],
        },
        gear: {
          title: "Gear",
          body: "Staff, knife, bridle. The bow as hunting.",
          facts: ["Not every herder is heavily armed."],
        },
        life: {
          title: "Daily life",
          body: "The seasonal cycle of the grasses of the Donets.",
          facts: ["Winter camps by the river are plausible."],
        },
        language: {
          title: "Language",
          body: "Kipchak.",
          facts: ["A text of 1200 is not recorded."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Animal bones, camps, rare everyday things.",
          facts: ["Nomads’ camps are harder to catch than towns."],
        },
      },
    },
  },
  buildings: {
    yurt: {
      name: "Yurt",
      summary: "A felt house.",
      body: "For the Kipchaks the yurt is historically in place. We do not carry it into the Palaeolithic and do not make it an “eternal Scythian” dwelling.",
      facts: ["Felt dwellings of medieval nomads are attested."],
    },
    horses: {
      name: "Herd",
      summary: "The wealth of the horde.",
      body: "The horses on the panorama are the household, not extras.",
      facts: ["Horse-breeding is the basis."],
    },
    baba: {
      name: "Stone baba",
      summary: "A commemorative statue.",
      body: "It stands on a barrow, not in the middle of the cauldron. The meaning is ancestor / sign; the exact theology is disputed.",
      facts: ["Cuman statues are a mass type of the steppe."],
    },
  },
  worldHotspots: {
    yurt: "Yurt",
    people: "People",
    horses: "Horses",
    baba: "Baba",
    cloth: "Clothing",
    gear: "Bow",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "Winter camps and fords." },
    steppe: { name: "Cuman Field", note: "There is no linear state border." },
    rus: { name: "Toward Rus", note: "Raids, trade, marriages — not occupation of the land by a prince." },
    baba: { name: "Statues", note: "Stone babas on barrows." },
  },
  dayPhases: {
    dawn: { name: "Dawn", title: "Smoke of the yurts", beats: ["Horses", "Cauldron", "Wind"] },
    morning: { name: "Morning", title: "Riding out", beats: ["Bow", "Herd", "A scout"] },
    day: { name: "Day", title: "Steppe", beats: ["Pasture", "Dust", "Horizon"] },
    evening: { name: "Evening", title: "Camp", beats: ["Cauldron", "A song", "The stone baba at sunset"] },
    night: { name: "Night", title: "The watch", beats: ["Horses", "Stars", "Dogs"] },
  },
  languages: {
    kipchak: {
      name: "Kipchak (Cuman)",
      lineage: ["Turkic Kipchak languages", "later — elements of the Codex Cumanicus glossary"],
      sample: {
        meaning: "Common Turkic “horse”, “sword” — an illustration, not a phrase of 1200 on the Donets",
        note: "The Codex Cumanicus was written later and in another context.",
      },
    },
  },
  materials: {
    felt: { name: "Felt", note: "Yurt and headgear." },
    iron: { name: "Iron", note: "Arrows, stirrups, sabre." },
    silk: { name: "Silk", note: "The elite and trade." },
    stone: { name: "Stone", note: "Cuman babas." },
  },
  sources: [
    { title: "Shramko B. A. Antiquities of the Seversky Donets" },
    { title: "The Seversky Donets — the Middle Ages" },
  ],
  sites: [
    {
      name: "Cuman stone babas",
      note: "Commemorative statues of the steppe; an exact map of every specimen on the Donets is not our scheme.",
    },
  ],
  religion: [
    "A Tengri-shamanic complex of the steppe plus the influence of Islam and Christianity on part of the elite. For an ordinary camp the details are unknown.",
  ],
  economy: ["Nomadic stockbreeding, war, trade, tribute."],
  activities: ["Riding", "Herd", "Cauldron", "Stone baba", "A scout"],
  nature: [
    { name: "Feather-grass steppe", note: "Open field, wind, dust." },
    { name: "Herd", note: "The wealth of the horde." },
    { name: "Stone baba", note: "A commemorative statue on a barrow, not an idol in the yurt." },
    { name: "Winter camps by the river", note: "The Donets as a seasonal axis of nomad life." },
  ],
};
