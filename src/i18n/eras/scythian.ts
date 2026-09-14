import type { EraPack } from "../pack";

export const scythianEn: EraPack = {
  date: "~800 BCE",
  label: "800 BCE",
  title: "The Scythian steppe",
  subtitle: "Around 800 BCE",
  kicker: "Donbas",
  description:
    "The Early Iron Age. The Scythian circle of the Pontic steppe: horsemen, the composite bow, kurgans. On the Donets — Scythian and related groups, not ‘one kingdom with a capital’.",
  period: "Scythian period · Early Iron Age",
  environment:
    "Open steppe, ridges of kurgans, seasonal moves, contact with forest-steppe farmers.",
  homeLead:
    "The steppe became mounted. Bow, horse, and kurgan are the formula of the age, not a Hollywood costume.",
  peopleTitle: "Riders and the camp",
  peopleLead:
    "Scythians is a name Greek authors used for many steppe groups. The local self-name on the Donets is unknown.",
  clothingLead:
    "Kaftan, trousers, soft boots, gorytos. Gold belongs to part of the elite, not to every herder.",
  worldTitle: "A nomadic camp",
  worldLead:
    "Wagons, horses, a cauldron. There are no stone Scythian towns on the middle Donets.",
  mapTitle: "The Pontic steppe",
  mapKicker: "Map · ~800 BCE",
  quote:
    "The Greeks wrote of the Scythians from the south. Here, on the Donets, we see the archaeology of the steppe Iron Age, not Herodotus’s map one-to-one.",
  languageDisclaimer:
    "The Scythian language has almost not survived. We do not voice it as a modern Iranian tongue and do not call it Russian.",
  music: {
    title: "Steppe gait",
    mood: "horse, open space, restrained martial presence",
    instruments: ["bowed strings", "frame drum", "flute", "horse gait"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    scyth: {
      name: "Scythian circle",
      short: "Steppe horsemen",
      summary:
        "Iranian-speaking (probably) nomads of the Pontic steppe in the 7th–3rd centuries BCE. Around 800 BCE — an early Scythian / Cimmerian–Scythian horizon. The borders of ‘Scythia’ in the authors are not equal to an excavation.",
    },
    forest: {
      name: "Forest-steppe farmers",
      short: "Neighbours",
      summary:
        "Settled groups of the forest-steppe who were in contact with the steppe. Not ‘Slavs’: centuries remain before the Slavs.",
    },
  },
  clothing: {
    "s-kaftan": {
      name: "Kaftan",
      material: "Wool, leather; among the nobility — imported cloth",
      purpose: "Riding",
      context:
        "The rider’s short kaftan is restored from images and analogies. The exact cut of a Donets rider is unknown.",
      analogue: "Scythian images and burials of the northern Black Sea region",
    },
    "s-pants": {
      name: "Trousers",
      material: "Wool",
      purpose: "The seat in the saddle",
      context:
        "The Greeks noted trousers as a ‘barbarian’ trait. This is the rider’s working dress.",
      analogue: "Pictorial sources of the Scythian circle",
    },
    "s-boots": {
      name: "Soft boots",
      material: "Leather",
      purpose: "There are no stirrups yet — the grip of the foot and the seat are different",
      context: "Stirrups will appear many centuries later.",
      analogue: "Scythian complexes",
    },
    "s-hat": {
      name: "Bashlyk / felt",
      material: "Felt, leather",
      purpose: "Sun and wind",
      context: "A pointed head-dress is known from images. Not a horned helmet.",
      analogue: "Scythian toreutics and Greek vase-painting",
    },
    "s-dress": {
      name: "Long dress",
      material: "Wool",
      purpose: "Women’s clothing",
      context:
        "Elite headdresses are known from kurgans; everyday dress is more modest.",
      analogue: "Women’s Scythian burials",
    },
    "s-gold": {
      name: "Animal style",
      material: "Gold, bronze",
      purpose: "Status, perhaps an amulet",
      context:
        "The famous gold is the elite of the Black Sea region. On the middle Donets the set is more modest; we do not copy Tovsta Mohyla as local everyday life.",
      analogue:
        "Scythian toreutics; Donets kurgans yield more modest metal",
    },
  },
  artifacts: {
    "s-akinak": {
      name: "Akinakes",
      period: "7th–4th centuries BCE",
      material: "Iron, bronze scabbard",
      function: "The rider’s short sword",
      context: "Not on every man. At 800 BCE — early forms.",
      analogue: "Scythian warrior complexes",
    },
    "s-arrows": {
      name: "Bronze points",
      period: "Early Iron Age",
      material: "Bronze",
      function: "Composite bow",
      context: "Triangular / socketed points are a mass type.",
      analogue: "Scythian quiver sets",
    },
    "s-gorytos": {
      name: "Gorytos",
      period: "Scythian period",
      material: "Leather, wood, sometimes gold fittings",
      function: "Case for bow and arrows",
      context: "The fittings are elite. An everyday gorytos is leather.",
      analogue: "Images and kurgans",
    },
    "s-plaque": {
      name: "Animal-style plaque",
      period: "Scythian period",
      material: "Gold / bronze",
      function: "Horse gear and clothing",
      context: "A reconstruction of a type, not a particular museum masterpiece.",
      analogue: "Scythian toreutics",
    },
    "s-cauldron": {
      name: "Cauldron",
      period: "Scythian period",
      material: "Bronze",
      function: "Food of the camp, ritual",
      context: "Cast cauldrons are known. Not every camp had a large cauldron.",
      analogue: "Scythian complexes of the steppe",
    },
    "s-bit": {
      name: "Bit",
      period: "Early Iron Age",
      material: "Iron / bronze",
      function: "Bridle",
      context: "Horse harness is the key of the age. There are no stirrups.",
      analogue: "Scythian bridle sets",
    },
  },
  people: {
    "scyth-rider": {
      name: "Scythian rider",
      role: "Horseman",
      yearLabel: "~800 BCE",
      summary:
        "Bow, horse, kaftan. Not a ‘king of Scythia’: a rank-and-file or noble type without a name.",
      hotspots: {
        "sr-hat": "Headgear",
        "sr-bow": "Bow",
        "sr-kaftan": "Kaftan",
      },
      tabs: {
        image: {
          title: "Image",
          body: "An early Scythian rider of the Pontic steppe. The Cimmerians in writing are slightly earlier / neighbouring — archaeologically the boundary is debated.",
          facts: [
            "The Scythian horizon of the steppe Iron Age is documented.",
            "The self-name of a person on the Donets is unknown.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Kaftan, trousers, boots, felt. This is riding dress, not a carnival.",
          facts: ["Trousers as a type are noted by ancient authors."],
        },
        gear: {
          title: "Arms",
          body: "The composite bow is the main thing. An akinakes is not on every man. There are no stirrups: the seat is different from that of a Saltovo rider of 800 CE.",
          facts: ["Stirrups are not used in this period."],
        },
        life: {
          title: "Daily life",
          body: "Nomadism, seasonality, exchange with forest-steppe farmers and with Greek emporia far to the south.",
          facts: ["A direct Greek colony on the middle Donets is unknown."],
        },
        language: {
          title: "Language",
          body: "Probably East Iranian speech of the Scythian circle. There are no connected texts from the Donets. Ossetic is a distant living relative of the Iranian branch, not a ‘record of 800 BCE’.",
          facts: [
            "An Iranian attribution of the Scythians is a consensus.",
            "The local dialect is not recorded.",
          ],
        },
        archaeology: {
          title: "Archaeology",
          body: "Scythian kurgans of steppe and forest-steppe; on the Donets the material exists, but it is not equal to the royal kurgans of the Dnieper.",
          facts: ["We do not transplant Solokha onto every Donets hill."],
        },
      },
    },
    "scyth-woman": {
      name: "Woman of the camp",
      role: "Woman",
      yearLabel: "~800 BCE",
      summary:
        "From herder to noblewoman: archaeology gives a spectrum, not a single queen.",
      hotspots: {
        "sw-gold": "Headgear",
        "sw-dress": "Dress",
      },
      tabs: {
        image: {
          title: "Image",
          body: "Ancient authors wrote of ‘Amazons’. Some women’s burials with weapons exist; making every woman a warrior is not allowed.",
          facts: [
            "Women’s burials with weapons occur, but they are not the norm of every cemetery.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Long clothing, ornaments. Gold is the elite.",
          facts: ["Everyday dress is more modest than the kurgan costume."],
        },
        gear: {
          title: "Gear",
          body: "The life of the camp. Weapons are an exception that needs to be stated.",
          facts: ["A cauldron and a bridle matter more than a sword for most."],
        },
        life: {
          title: "Daily life",
          body: "Dairy, wool, moving camp, children.",
          facts: ["A nomadic economy is the foundation."],
        },
        language: {
          title: "Language",
          body: "The same probable Iranian speech. The sources do not give a separate ‘women’s language’.",
          facts: ["There are no texts."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Women’s Scythian complexes of the steppe; local density on the middle Donets is more modest than on the Dnieper.",
          facts: ["The elite ≠ an ordinary woman."],
        },
      },
    },
    "scyth-artisan": {
      name: "Craftsman of the camp",
      role: "Craftsman",
      yearLabel: "~800 BCE",
      summary:
        "Bone, leather, metal. The animal style is a language of forms, not necessarily a local jeweller of world rank.",
      hotspots: {
        "sa-plaque": "Plaque",
      },
      tabs: {
        image: {
          title: "Image",
          body: "The craft of a nomadic camp: repairing harness, points, leather. The great gold may have been made in other workshops.",
          facts: ["The production of points is mass."],
        },
        clothing: {
          title: "Clothing",
          body: "The same rider’s cut without parade.",
          facts: ["A reconstruction."],
        },
        gear: {
          title: "Gear",
          body: "Tools for leather and metal.",
          facts: ["A full tool set is rarely complete."],
        },
        life: {
          title: "Daily life",
          body: "The camp, exchange, a commission from the nobility.",
          facts: ["Specialisation is assumed."],
        },
        language: {
          title: "Language",
          body: "Probably the same Iranian milieu, plus the words of neighbours.",
          facts: ["The multilingualism of the steppe is plausible."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Traces of production in camp layers and in the composition of hoards/burials.",
          facts: ["A workshop as a building is rarely catchable."],
        },
      },
    },
  },
  buildings: {
    camp: {
      name: "Camp",
      summary: "Wagons and felt.",
      body: "The yurt of later nomads is a cautious analogy. A Scythian camp is wagons, tents, an open cauldron.",
      facts: ["There is no stone Scythian town on the middle Donets."],
    },
    horses: {
      name: "Herd of horses",
      summary: "The horse is a weapon and food.",
      body: "Without stirrups. Seat and fighting are different from those of 800 CE.",
      facts: ["Horse burials are characteristic of the Scythian circle."],
    },
    kurgan: {
      name: "Kurgan",
      summary: "A rider’s grave.",
      body: "Not every hill is royal. Most mounds are modest.",
      facts: ["Scythian kurgans of the steppe are documented."],
    },
  },
  worldHotspots: {
    camp: "Camp",
    people: "People",
    horses: "Horses",
    kurgan: "Kurgan",
    cloth: "Clothing",
    gear: "Bow",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "Water of nomadic life." },
    steppe: {
      name: "Steppe",
      note: "The principal space of the Scythian circle.",
    },
    forest: {
      name: "Forest-steppe",
      note: "Contact with farmers. Not yet a Slavic world.",
    },
    route: {
      name: "The road south",
      note: "Toward the sea and the Greek emporia — far, and not every year.",
    },
  },
  dayPhases: {
    dawn: {
      name: "Dawn",
      title: "The horse herd",
      beats: ["Horses", "Smoke of the cauldron", "Grass in dew"],
    },
    morning: {
      name: "Morning",
      title: "Riding out",
      beats: ["The bow", "A patrol", "Milking"],
    },
    day: {
      name: "Day",
      title: "The steppe",
      beats: ["Herding", "The horizon", "Dust"],
    },
    evening: {
      name: "Evening",
      title: "The cauldron",
      beats: ["The camp", "A story", "Fire"],
    },
    night: {
      name: "Night",
      title: "Watch",
      beats: ["Horses snort", "The kurgan", "Stars"],
    },
  },
  languages: {
    iranian: {
      name: "Scythian (Iranian branch)",
      lineage: [
        "East Iranian languages of the steppe",
        "a distant link with the Ossetic line",
      ],
      sample: {
        meaning: "there is no connected Scythian text from the Donets",
        note: "Names and glosses in Greek authors are not a dictionary of this camp.",
      },
    },
  },
  materials: {
    iron: { name: "Iron", note: "Swords, bits, knives." },
    bronze: { name: "Bronze", note: "Points, cauldrons, plaques." },
    leather: { name: "Leather", note: "Gorytos, footwear, bridle." },
    gold: { name: "Gold", note: "The elite, not the mass everyday life of the Donets." },
  },
  sources: [
    {
      title: "Shramko B. A. Antiquities of the Seversky Donets — Iron Age",
    },
    { title: "Seversky Donets — archaeological overview" },
  ],
  sites: [
    {
      name: "Scythian kurgans of the Donets steppe",
      note: "An Early Iron Age horizon; not to be confused with Bronze Age mounds.",
    },
  ],
  religion: [
    "The animal style and horse burials are a ritual language. The names of the gods are known through the Greeks and are disputed for the Donets.",
  ],
  economy: [
    "Nomadic pastoralism, hunting, exchange with the forest-steppe and, indirectly, with the south.",
  ],
  activities: ["Riding", "The bow", "The horse herd", "The cauldron", "The kurgan"],
  nature: [
    {
      name: "Horse",
      note: "Weapon, food, and a measure of wealth. There are no stirrups yet.",
    },
    {
      name: "Open steppe",
      note: "Seasonal moves, not a town.",
    },
    {
      name: "Kurgans",
      note: "Most mounds are more modest than the royal kurgans of the Dnieper.",
    },
    {
      name: "Sheep and the horse herd",
      note: "The nomadic herd is the foundation.",
    },
  ],
};
