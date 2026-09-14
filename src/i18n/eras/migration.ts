import type { EraPack } from "../pack";

export const migrationEn: EraPack = {
  date: "~500 CE",
  label: "500 CE",
  title: "The Donets basin",
  subtitle: "Around the year 500",
  kicker: "Donbas",
  description:
    "The early Middle Ages, the Migration Period. After the Huns there is not one people here: early Slavs of the forest-steppe, remnants of Iranian-speaking groups, Turkic steppe confederations.",
  period: "the Migration Period · early Middle Ages",
  environment:
    "Forest-steppe after the Hunnic shock: pit-houses, fords, movement of groups, mixed contacts.",
  homeLead:
    "A world in motion. We do not depict everyone in one costume and under one name.",
  peopleTitle: "Different peoples of one river",
  peopleLead:
    "The Penkovka tradition, steppe riders, mixed yards. Neither the Khazar Khaganate nor Rus’ yet exists.",
  clothingLead:
    "The farmer’s linen and the rider’s kaftan stand side by side. This is not a single ‘people of the year 500’.",
  worldTitle: "A mixed frontier",
  worldLead:
    "A pit-house and a rider on the ridge — two ways of life in one frame. A reconstruction of a type, not a capital.",
  mapTitle: "After the Huns",
  mapKicker: "Map · ~500 CE",
  quote:
    "There was not one people here, but there was already a shared river — and different paths along it.",
  languageDisclaimer:
    "Around 500, early Slavic speech and steppe idioms may have been heard here. We do not insert Russian, modern Ukrainian, or a ‘Hunnic dictionary’ as fact.",
  music: {
    title: "Mixing",
    mood: "a road, several traditions at once",
    instruments: ["bowed strings", "flute", "drums", "airy unison"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    slavic: {
      name: "Early Slavs",
      short: "Penkovka circle",
      summary:
        "Archaeologists associate the Penkovka culture (roughly 5th–7th centuries) with early Slavic groups of the forest-steppe, including the Antes of the written sources — the identification is debated.",
    },
    steppe: {
      name: "Steppe groups",
      short: "Post-Hunnic steppe",
      summary:
        "Remnants of the Hunnic world, Bulgar and other Turkic confederations, Alan relics. Not a single ethnonym.",
    },
    alan: {
      name: "Alan relic",
      short: "Iranian tradition",
      summary:
        "Iranian-speaking groups may have persisted in the forest-steppe. A mass Alan movement onto the Donets is a matter of the 8th century (Saltovo).",
    },
  },
  clothing: {
    "m-tunic": {
      name: "Linen shirt",
      material: "Linen",
      purpose: "The farmer’s clothing",
      context: "Not the dress of Kievan Rus’ of the 10th–12th centuries.",
      analogue: "Early Slavic settlements of the forest-steppe",
    },
    "m-kaftan": {
      name: "Kaftan",
      material: "Wool",
      purpose: "Riding",
      context: "A steppe cut. Not Khazar parade of the 8th century.",
      analogue: "Post-Hunnic / early Turkic analogies",
    },
    "m-dress": {
      name: "Dress",
      material: "Linen, wool",
      purpose: "Women’s clothing",
      context: "Fibulae and beads matter more than embroidery.",
      analogue: "Penkovka and mixed complexes",
    },
    "m-pants": {
      name: "Trousers",
      material: "Wool, linen",
      purpose: "Field and saddle",
      context: "The cut is not known exactly.",
      analogue: "The early Middle Ages of the forest-steppe",
    },
    "m-shoes": {
      name: "Soft footwear",
      material: "Leather",
      purpose: "Walking",
      context: "A reconstruction.",
      analogue: "Settlements of the 5th–7th centuries",
    },
    "m-fibula": {
      name: "Fibula",
      material: "Bronze",
      purpose: "Fastener",
      context:
        "Finger and anthropomorphic fibulae are a marker of the early Slavic circle.",
      analogue: "Penkovka culture",
    },
  },
  artifacts: {
    "m-pot": {
      name: "Hand-built pot",
      period: "5th–7th centuries",
      material: "Clay",
      function: "Food",
      context: "Penkovka pottery. Not a Saltovo burnished jug.",
      analogue: "Penkovka settlements",
    },
    "m-fibula": {
      name: "Fibula",
      period: "5th–7th centuries",
      material: "Bronze",
      function: "Clothing fastener",
      context: "A type, not a particular hoard.",
      analogue: "Early Slavic ornaments of the forest-steppe",
    },
    "m-beads": {
      name: "Beads",
      period: "5th–7th centuries",
      material: "Glass",
      function: "Ornament, exchange",
      context: "Import and a local series.",
      analogue: "Cemeteries of the early Middle Ages",
    },
    "m-knife": {
      name: "Knife",
      period: "5th–7th centuries",
      material: "Iron",
      function: "Everyday use",
      context: "A mass find.",
      analogue: "Settlements of the forest-steppe",
    },
    "m-arrow": {
      name: "Arrowhead",
      period: "5th–7th centuries",
      material: "Iron",
      function: "Hunting and combat",
      context:
        "A steppe rider. It does not make the farmer a warrior of the khaganate.",
      analogue: "Post-Hunnic complexes",
    },
    "m-comb": {
      name: "Bone comb",
      period: "early Middle Ages",
      material: "Bone",
      function: "Everyday use",
      context: "A frequent type of the period.",
      analogue: "Settlements of the 5th–7th centuries",
    },
  },
  people: {
    "mig-farmer": {
      name: "Early Slavic farmer",
      role: "Farmer",
      yearLabel: "~500 CE",
      summary:
        "The Penkovka circle of the forest-steppe. Not a peasant of Rus’ and not a Cossack.",
      hotspots: {
        "mf-tunic": "Shirt",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A type of the Penkovka tradition. A link with the Antes of Jordanes and Procopius is a hypothesis, not a passport.",
          facts: [
            "The Penkovka culture is dated roughly to the 5th–7th centuries.",
            "The direct name of a community on the Donets is unknown.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Linen, a belt, a knife. Without the rider’s kaftan.",
          facts: ["Fibulae are a frequent marker."],
        },
        gear: {
          title: "Tools",
          body: "Sickle, knife, axe. A sword is rare.",
          facts: ["A warrior’s set is not typical of every yard."],
        },
        life: {
          title: "Daily life",
          body: "A pit-house, millet, livestock, woodland. Nearby a steppe rider passes.",
          facts: ["Sunken-floored dwellings are characteristic."],
        },
        language: {
          title: "Language",
          body: "Early Slavic speech. This is not Russian, not Ukrainian, and not Church Slavonic.",
          facts: ["A dialect map of the 5th century is not written line by line."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Penkovka settlements of the Dnieper–Donets forest-steppe. Density on the middle Donets is more modest than on the Dnieper.",
          facts: [
            "The distribution of the Penkovka culture takes in the forest-steppe.",
          ],
        },
      },
    },
    "mig-rider": {
      name: "Steppe rider",
      role: "Horseman",
      yearLabel: "~500 CE",
      summary:
        "The post-Hunnic world: Bulgars, other Turkic and mixed groups. Not a ‘Hun from a film’.",
      hotspots: {
        "mr-kaftan": "Kaftan",
        "mr-bow": "Bow",
      },
      tabs: {
        image: {
          title: "Image",
          body: "After the collapse of the Hunnic power the steppe is not empty. The particular ethnonym of this rider is unknown.",
          facts: ["An ethnic label on every complex is not admissible."],
        },
        clothing: {
          title: "Clothing",
          body: "Kaftan and bow. Stirrups may already occur — unlike the Scythian period.",
          facts: ["The spread of stirrups in the 5th century is uneven."],
        },
        gear: {
          title: "Arms",
          body: "Bow, arrows, knife. Lamellar is not obligatory.",
          facts: ["A Hollywood Hunnic helmet is out of place."],
        },
        life: {
          title: "Daily life",
          body: "Mobility, tribute, service for hire, herding. The link with settled yards is exchange and conflict.",
          facts: ["Writing is almost silent about this stretch of the Donets."],
        },
        language: {
          title: "Language",
          body: "Turkic and/or mixed idioms. The Hunnic language itself has almost not survived.",
          facts: ["The exact language is unknown."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Rare rider complexes of post-Hunnic time. Not to be confused with Saltovo of the 8th century.",
          facts: ["The Saltovo-Mayaki culture has not yet taken shape."],
        },
      },
    },
    "mig-woman": {
      name: "Woman of the frontier",
      role: "Woman",
      yearLabel: "~500 CE",
      summary:
        "Beads and a fibula of a farming milieu. She may have heard another speech as well.",
      hotspots: {
        "mw-fib": "Fibula",
        "mw-dress": "Clothing",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A mixed frontier: ornaments may belong to a ‘Slavic’ circle while the steppe is next door.",
          facts: ["Fibulae are a good dating type."],
        },
        clothing: {
          title: "Clothing",
          body: "Linen, a fibula, beads. Without later folk costume.",
          facts: ["Nineteenth-century embroidery is an anachronism."],
        },
        gear: {
          title: "Gear",
          body: "The life of the house. Weapons are not part of the figure.",
          facts: ["Spindle whorls are common."],
        },
        life: {
          title: "Daily life",
          body: "House, garden, children. Nearby — people with another speech.",
          facts: ["Multilingualism is plausible."],
        },
        language: {
          title: "Language",
          body: "Early Slavic speech; in contact — Iranian and Turkic words as a possibility, not a dictionary.",
          facts: ["There are no records."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Women’s ornaments of the Penkovka circle.",
          facts: ["A burial set ≠ an everyday one."],
        },
      },
    },
  },
  buildings: {
    houses: {
      name: "Pit-house",
      summary: "A sunken timber frame with a hearth.",
      body: "The typical dwelling of early Slavic settlements. Not a stone terem.",
      facts: ["Sunken-floored dwellings are characteristic."],
    },
    road: {
      name: "The road",
      summary: "People in motion.",
      body: "Migration is not a single column. Families, herds, riders.",
      facts: ["The particular route along this bank is unknown."],
    },
    river: {
      name: "River",
      summary: "Ford and fish.",
      body: "The Donets remains the axis.",
      facts: ["The tying of settlements to water is consistent."],
    },
  },
  worldHotspots: {
    houses: "Dwelling",
    people: "People",
    road: "The road",
    cloth: "Clothing",
    gear: "Things",
    river: "River",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "An axis of contacts." },
    forest: {
      name: "Forest-steppe",
      note: "The Penkovka way of life (a probable zone).",
    },
    steppe: { name: "Steppe", note: "Post-Hunnic riders." },
    move: {
      name: "Movement of groups",
      note: "A scheme, not a road on a General Staff map.",
    },
  },
  dayPhases: {
    dawn: {
      name: "Dawn",
      title: "Smoke of the pit-houses",
      beats: ["The hearth", "Mist", "Livestock"],
    },
    morning: {
      name: "Morning",
      title: "Two ways of life",
      beats: ["The field", "A rider on the ridge", "The river"],
    },
    day: {
      name: "Day",
      title: "Work and the road",
      beats: ["The sickle", "Dust", "Exchange"],
    },
    evening: {
      name: "Evening",
      title: "Gathering",
      beats: ["The pot", "A foreign speech nearby", "Fire"],
    },
    night: {
      name: "Night",
      title: "An uneasy edge",
      beats: ["The dog", "A watch", "The steppe"],
    },
  },
  languages: {
    slavic: {
      name: "Early Slavic speech",
      lineage: [
        "Proto-Slavic",
        "not yet the East Slavic languages of the written age",
      ],
      sample: {
        meaning: "a reconstruction of the root for ‘fortified settlement’",
        note: "Not a record of the year 500.",
      },
    },
    turkic: {
      name: "Turkic idioms of the steppe",
      lineage: ["post-Hunnic confederations", "poorly attested"],
      sample: {
        meaning: "there is no connected text",
        note: "Hunnic is almost lost.",
      },
    },
  },
  materials: {
    linen: { name: "Linen", note: "A farming milieu." },
    wool: { name: "Wool", note: "The rider’s kaftan and a cloak." },
    iron: { name: "Iron", note: "Knives, points." },
    glass: { name: "Glass", note: "Beads as exchange." },
  },
  sources: [
    { title: "Shramko B. A. Antiquities of the Seversky Donets" },
    { title: "Seversky Donets — early Middle Ages" },
  ],
  sites: [
    {
      name: "Penkovka settlements of the forest-steppe",
      note: "The distribution is wider than the Donets; local density is still being refined.",
    },
  ],
  religion: [
    "Pagan rites of the farmers and steppe cults coexist. Christianity on this bank around 500 is not everyday practice.",
  ],
  economy: [
    "Forest-steppe farming + mobile pastoralism of the steppe + exchange.",
  ],
  activities: ["Tillage", "Crossing", "The river", "Exchange", "Watch"],
  nature: [
    {
      name: "Forest-steppe",
      note: "Pit-houses and tillage of the Penkovka circle.",
    },
    {
      name: "Steppe",
      note: "Post-Hunnic riders on the ridge.",
    },
    {
      name: "River",
      note: "The ford matters more than a town.",
    },
    {
      name: "The road",
      note: "Movement of groups, not a single column.",
    },
  ],
};
