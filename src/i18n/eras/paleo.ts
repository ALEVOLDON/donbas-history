import type { EraPack } from "../pack";

export const paleoEn: EraPack = {
  date: "~10,000 BCE",
  label: "10,000 BCE",
  title: "Hunters of the Donets",
  subtitle: "Around 10,000 BCE",
  kicker: "Donbas",
  description:
    "Late Palaeolithic / the Mesolithic threshold. Hunter-gatherer groups by the river: seasonal camps, flint tools, herds of large animals.",
  period: "Late Palaeolithic · hunter-gatherers",
  environment:
    "A cold late-glacial / early Holocene climate, forest-steppe and river terraces. Fauna: bison, wild horse, reindeer; by this time the mammoth is already rare and is probably disappearing.",
  homeLead:
    "This was not merely a struggle for survival. It was a life of knowledge, skill, and a deep bond with the natural world.",
  peopleTitle: "People of that time",
  peopleLead:
    "Not a named tribe. Small mobile groups. The faces on screen are types, not portraits.",
  clothingLead:
    "Hides, sinew, bone. There is no weaving. Each object is about material, function, and how far the reconstruction can be trusted.",
  worldTitle: "A camp by the river",
  worldLead:
    "A seasonal camp on a terrace of the Seversky Donets. A reconstruction of the type of Late Palaeolithic complexes in the basin, not the plan of a single excavation.",
  mapTitle: "River, steppe, flint",
  mapKicker: "Map · ~10,000 BCE",
  quote:
    "People have lived on the territory of present-day Donbas for tens of thousands of years. Around 10,000 BCE, Late Palaeolithic hunter-gatherer groups inhabited this land.",
  languageDisclaimer:
    "The language of the Late Palaeolithic Donets basin cannot be reconstructed. We do not put modern languages in its place.",
  music: {
    title: "Before names",
    mood: "cold, a fire, a vast wild silence",
    instruments: ["drone", "wind", "bone percussion", "overtone whistle"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    hunters: {
      name: "Forest-steppe hunters",
      short: "Late Palaeolithic",
      summary:
        "Mobile groups that followed the herds. Archaeologists describe them by flint industries, not by a self-name. There is no autonym.",
    },
  },
  clothing: {
    "p-fur": {
      name: "Fur clothing",
      material: "Bison hide, horse hide, sheepskin as an analogue",
      purpose: "Warmth and the wind of the terrace",
      context:
        "The cut has not survived. Reconstruction from climate, ethnographic analogies, and rare hair traces.",
      analogue: "Late Palaeolithic sites of Eastern Europe",
    },
    "p-pants": {
      name: "Trousers / leggings",
      material: "Dressed hide",
      purpose: "Walking and hunting",
      context:
        "The cut is inferred from the needs of cold and movement. No complete specimens survive.",
      analogue: "Ethnographic analogies of northern hunters — a cautious parallel",
    },
    "p-boots": {
      name: "Soft footwear",
      material: "Leather / fur",
      purpose: "Terrace stone and snow",
      context: "A reconstruction. The cut is conventional.",
      analogue: "Leather almost never survives on open sites",
    },
    "p-hat": {
      name: "Fur headgear",
      material: "Fur",
      purpose: "Wind",
      context: "The shape of the cap is unknown. No ‘horned’ clichés.",
      analogue: "Climate and rare pictorial analogies",
    },
    "p-beads": {
      name: "Bone beads",
      material: "Bone, tooth, shell",
      purpose: "Ornament, perhaps a group marker",
      context:
        "Beads and pendants occur at Palaeolithic sites of the region, but not consistently.",
      analogue: "Upper Palaeolithic ornaments of Eastern Europe",
    },
    "p-scraper-wear": {
      name: "Scraper at the belt",
      material: "Flint",
      purpose: "Working hides",
      context: "The tool was carried. How it was hung is a reconstruction.",
      analogue: "A mass type of Late Palaeolithic scrapers",
    },
  },
  artifacts: {
    "p-point": {
      name: "Spear point",
      period: "c. 12–10 thousand BCE",
      material: "Flint; the shaft — wood (reconstruction)",
      function: "Hunting",
      context: "Point forms are documented. The shaft does not survive.",
      analogue: "Late Palaeolithic complexes of the Donets basin",
    },
    "p-scraper": {
      name: "Scraper",
      period: "c. 12–10 thousand BCE",
      material: "Flint",
      function: "Working hides",
      context: "One of the most stable types.",
      analogue: "Camps and workshops of the Donets region",
    },
    "p-burin": {
      name: "Burin",
      period: "c. 12–10 thousand BCE",
      material: "Flint",
      function: "Work on bone and wood",
      context:
        "The type is known; the particular object on screen is a visual reconstruction.",
      analogue: "Final Palaeolithic industries",
    },
    "p-knife": {
      name: "Flint knife / blade",
      period: "c. 12–10 thousand BCE",
      material: "Flint",
      function: "Butchering, everyday use",
      context: "Blades from prismatic cores.",
      analogue: "Workshops such as Vydylikha",
    },
    "p-drill": {
      name: "Drill",
      period: "c. 12–10 thousand BCE",
      material: "Flint",
      function: "Piercing bone, wood, hide",
      context: "The drill-point is a known perforator type. The handle has not survived.",
      analogue: "Late Palaeolithic industries of Eastern Europe",
    },
    "p-flake": {
      name: "Stone flake / adze",
      period: "c. 12–10 thousand BCE",
      material: "Flint",
      function: "Chopping and dressing wood and bone",
      context: "A massive flake with a working edge. Not a metal axe.",
      analogue: "Workshops of the Donets region",
    },
    "p-awl": {
      name: "Bone awl",
      period: "c. 12–10 thousand BCE",
      material: "Bone",
      function: "Sewing hides",
      context: "Bone survives less well than flint.",
      analogue: "The bone inventory of the Upper Palaeolithic",
    },
    "p-core": {
      name: "Core",
      period: "c. 12–10 thousand BCE",
      material: "Flint",
      function: "A blank for blades",
      context: "Workshops at flint outcrops are a characteristic feature of the Donets basin.",
      analogue: "Biryuchya Balka, Vydylikha, Sukhaya Kamenka",
    },
    "p-hammer": {
      name: "Hammerstone",
      period: "c. 12–10 thousand BCE",
      material: "Stone",
      function: "Knapping flint",
      context: "Use-wear is readable in the pitting.",
      analogue: "Workshops of the Donets region",
    },
  },
  people: {
    "paleo-hunter": {
      name: "Hunter",
      role: "Man, ~20–40 years",
      yearLabel: "~10,000 BCE",
      summary:
        "Hunting large animals, a flint-tipped spear, knowledge of herd paths and the river.",
      hotspots: {
        "ph-hat": "Headgear",
        "ph-fur": "Fur",
        "ph-spear": "Spear",
        "ph-boots": "Footwear",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A Late Palaeolithic hunter type of the Donets forest-steppe. Face and stature are assumptions. This is not a Neanderthal and not a cartoon ‘caveman’: these are anatomically modern humans.",
          facts: [
            "Late Palaeolithic camps in the Donets basin are known.",
            "The name, kin, and language of any particular person are unknown.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Layers of fur and leather. The cut is restored from climate, not from a complete costume.",
          facts: ["Textiles are not used.", "The exact fashion is unknown."],
        },
        gear: {
          title: "Arms",
          body: "A spear with a flint point, a blade-knife, perhaps throwing weapons. A bow at 10,000 BCE in this region is not demonstrated as a given.",
          facts: [
            "Flint points are a mass type.",
            "The presence of a bow at this camp is not demonstrated.",
          ],
        },
        life: {
          title: "Daily life",
          body: "A seasonal camp by the river, a fire, butchering, working hides. The group is small. ‘Village’ is an anachronism.",
          facts: ["Seasonal camps and workshops are recorded."],
        },
        language: {
          title: "Language",
          body: "The exact language of the population is unknown. There is neither writing nor a reconstructable ‘language of the Donets’.",
          facts: ["The language family cannot be established."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Reference points are Late Palaeolithic camps and workshops of the Donets region (including complexes such as Vydylikha), and the earlier bison complex of Amvrosiivka as background to a hunting steppe.",
          facts: [
            "Amvrosiivka is an Upper Palaeolithic bison-hunting complex, older than 10,000 BCE.",
            "There is no link between this particular frame and a single excavation — this is a type.",
          ],
        },
      },
    },
    "paleo-woman": {
      name: "Gatherer",
      role: "Woman, ~20–40 years",
      yearLabel: "~10,000 BCE",
      summary:
        "Gathering plants, working hides, tending the fire, caring for children. A division of labour is assumed, not written out by a source.",
      hotspots: {
        "pw-beads": "Beads",
        "pw-fur": "Clothing",
        "pw-scrap": "Scraper",
      },
      tabs: {
        image: {
          title: "Image",
          body: "The woman’s figure is assembled from the inventory of camps, not from a burial portrait. The ‘Palaeolithic goddess’ is not imported here.",
          facts: ["Gender roles are reconstructed with caution."],
        },
        clothing: {
          title: "Clothing",
          body: "Fur and leather, bone beads if the group had them. There is no bright woven decoration.",
          facts: ["There is no cloth."],
        },
        gear: {
          title: "Gear",
          body: "Scraper, awl, knife. Not a warrior’s set.",
          facts: ["Scrapers are a mass type."],
        },
        life: {
          title: "Daily life",
          body: "Hide, fire, children, gathering. The diet was meat from the hunt plus plants; the plant share for this region is known only in fragments.",
          facts: ["Plant remains survive poorly."],
        },
        language: {
          title: "Language",
          body: "The exact language is unknown.",
          facts: ["There are no records."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Women’s kits on open camps are often indistinguishable from men’s. We do not invent a separate ‘women’s world’ apart from the material.",
          facts: ["Sex cannot be read from a flint scraper."],
        },
      },
    },
    "paleo-elder": {
      name: "Elder",
      role: "Experienced hunter",
      yearLabel: "~10,000 BCE",
      summary:
        "Knowledge of animal paths, flint, and the river. ‘Chieftain’s power’ is not demonstrated for a group of this kind.",
      hotspots: {
        "pe-hat": "Headgear",
        "pe-knife": "Knife",
      },
      tabs: {
        image: {
          title: "Image",
          body: "Age on the reconstruction is conventional. The Palaeolithic is not the same as ‘everyone died at 25’, but living to grey hair was not easy.",
          facts: ["The demography of groups is poorly known."],
        },
        clothing: {
          title: "Clothing",
          body: "The same fur costume, more worn. There are no status crowns.",
          facts: ["A hierarchy of dress cannot be read."],
        },
        gear: {
          title: "Arms",
          body: "Experience with flint matters more than ceremonial weapons.",
          facts: ["Flint workshops are the key to the region."],
        },
        life: {
          title: "Daily life",
          body: "The passing on of skill: where the flint is, where the ford is, where the herd is. Ritual is assumed, not described.",
          facts: ["Particular rites are unknown."],
        },
        language: {
          title: "Language",
          body: "The exact language is unknown.",
          facts: ["Unknown."],
        },
        archaeology: {
          title: "Archaeology",
          body: "‘Elder’ is a narrative role, not an archaeological burial type.",
          facts: ["This is a reconstruction of a social role."],
        },
      },
    },
  },
  buildings: {
    camp: {
      name: "Camp",
      summary: "A seasonal camp by the river and among the rocks.",
      body: "Light dwellings of poles and hides, sometimes against a rock shelter. This is not a permanent village.",
      facts: ["There are no long-lived log houses for this time."],
    },
    fire: {
      name: "Fire",
      summary: "The hearth is the centre of the camp.",
      body: "A stone setting, bones as fuel, the processing of food and hides.",
      facts: ["Hearths are recorded at camps."],
    },
    workshop: {
      name: "Flint",
      summary: "Knapping and repairing tools.",
      body: "The Donets basin is rich in flint and quartzite. Workshops are a characteristic site type.",
      facts: ["Late Palaeolithic workshops in the Donets region are known."],
    },
    river: {
      name: "River",
      summary: "Water, a path, the animal.",
      body: "The Seversky Donets gathers herds and people. The ford and the terrace matter more than a ‘landing-stage’.",
      facts: ["The tying of camps to the river is consistent."],
    },
    hunt: {
      name: "Hunt",
      summary: "Bison, horse, deer.",
      body: "The mammoth in the picture is a possible, already rare element of the late-glacial fauna. The main yield, probably, came from bison and horse.",
      facts: [
        "Amvrosiivka shows bison hunting in the Upper Palaeolithic of the region.",
        "Around 10,000 BCE the mammoth in this area is, rather, disappearing.",
      ],
    },
  },
  worldHotspots: {
    camp: "Camp",
    people: "People",
    fire: "Hearth",
    workshop: "Flint",
    cloth: "Clothing",
    gear: "Tools",
    hunt: "Hunt",
    river: "River",
  },
  mapPins: {
    donets: {
      name: "Seversky Donets",
      note: "The axis of camps and animal paths.",
    },
    camp: {
      name: "Camp (type)",
      note: "A reconstruction of a type, not a single excavation.",
    },
    flint: {
      name: "Flint outcrops",
      note: "Workshops at the raw material are a feature of the region.",
    },
    steppe: {
      name: "Steppe / forest-steppe",
      note: "Hunting grounds. The forest edge is mobile.",
    },
  },
  dayPhases: {
    dawn: {
      name: "Dawn",
      title: "Mist on the river",
      beats: ["The fire is stirred", "Frost on the hides", "Silence before they go out"],
    },
    morning: {
      name: "Morning",
      title: "The animal’s track",
      beats: ["The hunters leave", "A scraper at the hide", "Children by the fire"],
    },
    day: {
      name: "Day",
      title: "Work at the camp",
      beats: ["Flint", "Butchering", "Watching the valley"],
    },
    evening: {
      name: "Evening",
      title: "Meat and a story",
      beats: ["The fire", "The group returns", "Smoke over the terrace"],
    },
    night: {
      name: "Night",
      title: "Watch and beasts",
      beats: ["Embers", "Wind", "The steppe darkens"],
    },
  },
  languages: {
    unknown: {
      name: "Language unknown",
      lineage: ["no writing", "no reliable linguistic attribution"],
      sample: {
        meaning: "The exact language of the population is unknown",
        note: "Any ‘Palaeolithic speech’ would be invention.",
      },
    },
  },
  materials: {
    flint: { name: "Flint", note: "The principal raw material for tools." },
    bone: { name: "Bone and antler", note: "Awls, points, rare ornaments." },
    hide: { name: "Hide", note: "Clothing, shelter, containers. Almost never survives." },
    wood: { name: "Wood", note: "Shafts, dwelling frames. Usually disappears." },
  },
  sources: [
    {
      title: "Kolesnik A. V. The Palaeolithic of Donbas and the Donets basin",
      note: "A survey of Middle and Late Palaeolithic sites.",
    },
    {
      title: "Matyukhin A. E. Paleolithic sites in the Severskiy Donets basin",
      note: "Flint and quartzite workshops.",
    },
    {
      title: "Krotova O. Late Palaeolithic hunters of the Azov–Black Sea steppes",
      note: "Including the Amvrosiivka complex.",
    },
    { title: "Shramko B. A. Antiquities of the Seversky Donets. 1962" },
  ],
  sites: [
    {
      name: "Vydylikha",
      note: "A multi-layer site on the Donets; a Final Palaeolithic layer / workshop.",
    },
    {
      name: "Amvrosiivka",
      note: "An Upper Palaeolithic bison-hunting complex (older than the chosen date).",
    },
    {
      name: "Biryuchya Balka",
      note: "Stratified workshops on the lower Donets.",
    },
  ],
  religion: [
    "Images and burials of the European Upper Palaeolithic speak of symbolic behaviour, but the rite of any particular Donets camp is unknown.",
    "The rock figures in the reconstruction are an artistic type, not a copy of a local panel.",
  ],
  economy: [
    "Hunting and gathering. There is no producing economy.",
    "Seasonal mobility along the river and the herds.",
  ],
  activities: ["Hunting", "Working hides", "Knapping flint", "The fire", "Gathering"],
  nature: [
    {
      name: "Bison",
      note: "The probable basis of the hunt. Amvrosiivka is an Upper Palaeolithic bison-hunting complex (older than the chosen date).",
    },
    {
      name: "Wild horse",
      note: "A common species of the late-glacial steppe.",
    },
    {
      name: "Reindeer",
      note: "Seasonal migrations; the share in the diet of this bank is known only in fragments.",
    },
    {
      name: "Mammoth",
      note: "Around 10,000 BCE in this area it is, rather, already rare and disappearing. On the reconstruction — a possible, not obligatory, silhouette.",
    },
  ],
};
