import type { EraPack } from "../pack";

export const neoEn: EraPack = {
  date: "~5,000 BCE",
  label: "5,000 BCE",
  title: "The first farmers",
  subtitle: "Around 5000 BCE",
  kicker: "Donbas",
  description:
    "The Neolithic of the Donets basin. Early farmers and herders of the Dnieper-Donets circle: pottery, ground stone, camp-settlements by the river.",
  period: "Neolithic · early farmers and herders",
  environment:
    "The warm Atlantic Holocene. Forest-steppe, oxbow lakes, broadleaf woodland along the Donets. The domestic ox is already appearing; hunting and fish remain important.",
  homeLead:
    "The river, clay, stone, and the first herds. The world is not yet Bronze Age, and not a ‘Trypillia town’.",
  peopleTitle: "The first settled people by the river",
  peopleLead:
    "The Dnieper-Donets circle and neighbouring traditions. This is not one tribe and not the direct ‘ancestors of the Cossacks’.",
  clothingLead:
    "Leather, plant fibre, bone. Woven linen at this date in the region is assumed with caution.",
  worldTitle: "A settlement by the oxbow",
  worldLead:
    "Small dwellings, pottery, a ground-stone axe. A reconstruction from Neolithic–Early Bronze Age settlements of the Seversky Donets.",
  mapTitle: "The Neolithic Donets basin",
  mapKicker: "Map · ~5,000 BCE",
  quote:
    "Almost all Neolithic settlements of the basin stood along the Donets and its tributaries.",
  languageDisclaimer:
    "The language of the Neolithic Donets basin is not established. Any modern speech here would be a mistake.",
  music: {
    title: "First circle",
    mood: "settled life, the river, a simple pulse",
    instruments: ["wooden percussion", "pipe", "water", "drone"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    dd: {
      name: "Dnieper-Donets circle",
      short: "Forest-steppe Neolithic",
      summary:
        "A culture of the 5th–4th millennia BCE north of the Black Sea. Hunting, fish, early pottery, and later elements of a producing economy. The ethnic name is unknown.",
    },
  },
  clothing: {
    "n-wrap": {
      name: "Leather wrap",
      material: "Dressed leather, possibly plant fibre",
      purpose: "Everyday clothing",
      context: "Textiles survive extremely rarely. The cut is a reconstruction.",
      analogue: "Neolithic settlements of the Donets basin",
    },
    "n-pants": {
      name: "Simple trousers",
      material: "Leather / fibre",
      purpose: "Work by the water and in the woods",
      context: "The cut is unknown.",
      analogue: "A cautious ethnographic analogy",
    },
    "n-shoes": {
      name: "Soft footwear",
      material: "Leather",
      purpose: "Bank and woodland",
      context: "A reconstruction.",
      analogue: "Neolithic leather almost never reaches us",
    },
    "n-beads": {
      name: "Shell beads",
      material: "Shell, bone, stone",
      purpose: "Ornament, exchange",
      context: "Beads and pendants occur in Neolithic complexes.",
      analogue: "Cemeteries of the Mariupol circle (slightly later / neighbouring)",
    },
    "n-belt": {
      name: "Belt",
      material: "Leather",
      purpose: "To carry tools",
      context: "There are no metal buckles.",
      analogue: "Neolithic settlements of the Donets",
    },
  },
  artifacts: {
    "n-pot": {
      name: "Pointed-base vessel",
      period: "6th–5th millennia BCE",
      material: "Clay",
      function: "Cooking, storage",
      context:
        "Early pottery of the Donets basin is often pointed-based. Trypillia-type painted ware is not transferred here.",
      analogue: "Neolithic settlements of the Seversky Donets (Sanzharov, Kotova and others)",
    },
    "n-adze": {
      name: "Ground-stone axe / adze",
      period: "5th millennium BCE",
      material: "Stone",
      function: "Wood, a dugout canoe",
      context: "Polished stone is a marker of the Neolithic.",
      analogue: "The Donets basin; an ancient dugout is known at the mouth of the Oskol",
    },
    "n-flint": {
      name: "Flint knife",
      period: "5th millennium BCE",
      material: "Flint",
      function: "Everyday use, butchering",
      context: "Microliths still occur; later they give way to larger tools.",
      analogue: "Sites at the Kreminna Lakes, Tuba, Aidar",
    },
    "n-harpoon": {
      name: "Bone harpoon",
      period: "5th millennium BCE",
      material: "Bone",
      function: "Fish",
      context:
        "Fishing on the Donets is inferred from bone and from the placing of camps.",
      analogue: "The Neolithic of the Donets basin",
    },
    "n-grind": {
      name: "Saddle quern",
      period: "5th millennium BCE",
      material: "Stone",
      function: "Grinding grain and pigments",
      context: "Not every settlement is a tilled field. The share of farming is debated.",
      analogue: "Neolithic–Eneolithic settlements of the Donets",
    },
    "n-beads": {
      name: "Beads",
      period: "5th–4th millennia BCE",
      material: "Shell, stone",
      function: "Ornament",
      context:
        "Some finds belong to Mariupol cemeteries — a neighbouring, not identical, horizon.",
      analogue: "Neolithic cemeteries of the Azov region and the Donets",
    },
  },
  people: {
    "neo-farmer": {
      name: "Early farmer",
      role: "Master of the yard",
      yearLabel: "~5,000 BCE",
      summary:
        "A garden plot / millet-like crops plus hunting. Not a medieval peasant.",
      hotspots: {
        "nf-wrap": "Wrap",
        "nf-adze": "Adze",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A man of the Dnieper-Donets circle. A producing economy is only beginning: this is not ‘the Neolithic Revolution as in the Fertile Crescent’.",
          facts: [
            "Domestication of cattle in the basin is recorded.",
            "The share of tillage is unknown.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Leather and fibre. ‘Slavic’-style embroidery is an anachronism by four thousand years.",
          facts: ["There are no metal buckles."],
        },
        gear: {
          title: "Tools",
          body: "Adze, knife, saddle quern. A warrior’s set is not typical.",
          facts: ["Ground stone is a stable type."],
        },
        life: {
          title: "Daily life",
          body: "A dwelling by the water, pottery, livestock, fish. A semi-subterranean house is possible, but not obligatory for every camp.",
          facts: [
            "A Neolithic dwelling has been excavated, for example, at Early Neolithic sites of the Donets basin.",
          ],
        },
        language: {
          title: "Language",
          body: "The exact language is unknown. Linking these people with Indo-Europeans can be done only as a hypothesis about neighbouring / later steppe groups, not as a caption under this yard.",
          facts: ["The language is not established."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Serebryanskoye and other multi-layer settlements of the Donets; sites at the Kreminna Lakes, Tuba, Aidar.",
          facts: [
            "The Neolithic of the Donets basin is documented in monographs by Sanzharov, Kotova and others.",
          ],
        },
      },
    },
    "neo-potter": {
      name: "Potter",
      role: "Woman",
      yearLabel: "~5,000 BCE",
      summary:
        "Hand-built pottery, without the wheel. Pointed-base vessels are a characteristic early type.",
      hotspots: {
        "np-pot": "Vessel",
        "np-beads": "Beads",
      },
      tabs: {
        image: {
          title: "Image",
          body: "Pottery is a new skill of the age. The potter’s wheel will appear much later.",
          facts: ["Hand-built pointed-base ware is characteristic."],
        },
        clothing: {
          title: "Clothing",
          body: "A modest costume. Beads — if the group had them.",
          facts: ["The cut is unknown."],
        },
        gear: {
          title: "Gear",
          body: "Clay, temper, a firing fire. Not a nineteenth-century kiln.",
          facts: ["Kilns as planned workshops are rarely laid out."],
        },
        life: {
          title: "Daily life",
          body: "The house, vessels, food, children. Fish and groats.",
          facts: ["The diet is mixed."],
        },
        language: {
          title: "Language",
          body: "The exact language is unknown.",
          facts: ["Unknown."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Ceramic complexes of Neolithic–Early Bronze Age settlements of the Donets.",
          facts: ["The typology of the ware has been published."],
        },
      },
    },
    "neo-fisher": {
      name: "Fisher-herder",
      role: "Man by the water",
      yearLabel: "~5,000 BCE",
      summary: "The Donets feeds with fish. Nearby — already domestic animals.",
      hotspots: {
        "ns-harp": "Harpoon",
      },
      tabs: {
        image: {
          title: "Image",
          body: "Not ‘only a fisherman’: the economy is mixed.",
          facts: ["Camps are tied to water."],
        },
        clothing: {
          title: "Clothing",
          body: "Practical leather by the river.",
          facts: ["A reconstruction."],
        },
        gear: {
          title: "Gear",
          body: "Harpoon, net (wood and bast almost never survive), an adze for the boat.",
          facts: ["A dugout canoe is known in the region (mouth of the Oskol)."],
        },
        life: {
          title: "Daily life",
          body: "The fish season, grazing, hunting.",
          facts: ["The domestic ox appears."],
        },
        language: {
          title: "Language",
          body: "The exact language is unknown.",
          facts: ["Unknown."],
        },
        archaeology: {
          title: "Archaeology",
          body: "The bone inventory and the placing of camps are the main argument for fish.",
          facts: ["Nets have not survived."],
        },
      },
    },
  },
  buildings: {
    houses: {
      name: "Dwellings",
      summary: "Small buildings by the water.",
      body: "Wood, reed, clay. The plan is known from the pits of particular sites, not from standing walls.",
      facts: ["Neolithic dwellings of the Donets basin have been excavated only in spots."],
    },
    yard: {
      name: "Livestock",
      summary: "Ox, perhaps a dog, hunting nearby.",
      body: "This is not yet the nomadic herd of the Bronze Age.",
      facts: ["Domestication of cattle is recorded."],
    },
    river: {
      name: "River",
      summary: "Fish, a dugout, a path.",
      body: "The oxbows of the Kreminna Lakes are an important micro-region.",
      facts: ["The tying to water is consistent."],
    },
    field: {
      name: "Plot",
      summary: "Early farming.",
      body: "Not a nineteenth-century field. A small plot, a saddle quern, a sickle that is not yet iron.",
      facts: ["The share of farming is debated."],
    },
  },
  worldHotspots: {
    houses: "Dwellings",
    people: "People",
    yard: "Livestock",
    field: "Plot",
    cloth: "Clothing",
    gear: "Pottery",
    river: "River",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "A ribbon of settlements." },
    krem: { name: "Kreminna Lakes", note: "A group of Neolithic camps." },
    forest: { name: "Forest-steppe", note: "Hunting and timber." },
    steppe: { name: "Steppe", note: "Open grounds; the edge is mobile." },
  },
  dayPhases: {
    dawn: {
      name: "Dawn",
      title: "Smoke over the reeds",
      beats: ["The hearth", "Livestock", "Mist on the oxbow"],
    },
    morning: {
      name: "Morning",
      title: "Clay and a net",
      beats: ["A vessel is built", "The dugout is mended", "The drive-out"],
    },
    day: {
      name: "Day",
      title: "Work by the water",
      beats: ["Fish", "Adze", "The plot"],
    },
    evening: {
      name: "Evening",
      title: "Cooking in the pot",
      beats: ["The hearth", "Gathering", "Midges by the river"],
    },
    night: {
      name: "Night",
      title: "The dog and the embers",
      beats: ["Dwellings", "The river", "The woods"],
    },
  },
  languages: {
    unknown: {
      name: "Language unknown",
      lineage: ["no writing", "the ethnic name cannot be read"],
      sample: {
        meaning: "The exact language of the population is unknown",
        note: "We do not insert Indo-European as a proven fact of this household.",
      },
    },
  },
  materials: {
    clay: { name: "Clay", note: "The first mass-produced vessels." },
    stone: { name: "Ground stone", note: "Axes and adzes." },
    flint: { name: "Flint", note: "Still the principal cutting material." },
    bone: { name: "Bone", note: "Harpoons, awls, beads." },
  },
  sources: [
    {
      title:
        "Sanzharov S. N., Kotova N. S. et al. Neolithic–Early Bronze Age settlements of the Seversky Donets. 2000",
      note: "The foundational monograph.",
    },
    {
      title: "Dnieper–Donets culture",
      note: "Dates and distribution.",
    },
    { title: "History of Luhansk Region (archive, Neolithic section)" },
    { title: "Shramko B. A. Antiquities of the Seversky Donets" },
  ],
  sites: [
    {
      name: "Serebryanskoye settlement",
      note: "A multi-layer site on the Donets: Neolithic–Bronze Age.",
    },
    {
      name: "Kreminna Lakes sites",
      note: "Neolithic camps of the Donets basin.",
    },
    {
      name: "Tuba / Zanovskoye",
      note: "A group of camps of the 6th–5th millennia BCE.",
    },
  ],
  religion: [
    "Burials and ornaments speak of ritual, but the pantheon is unknown.",
  ],
  economy: [
    "A mixed economy: hunting, fish, early livestock, elements of farming.",
  ],
  activities: ["Pottery", "Fish", "Livestock", "Grinding stone", "Hunting"],
  nature: [
    {
      name: "Oxbows of the Donets",
      note: "Oxbow lakes and reeds — the axis of the camps.",
    },
    {
      name: "Domestic ox",
      note: "Domestication is already appearing; hunting nearby.",
    },
    {
      name: "Broadleaf woodland",
      note: "The warm Atlantic Holocene.",
    },
    {
      name: "Fish",
      note: "The river feeds. Nets almost never survive.",
    },
  ],
};
