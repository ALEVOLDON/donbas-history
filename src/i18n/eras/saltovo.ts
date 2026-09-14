import type { EraPack } from "../pack";

export const saltovoEn: EraPack = {
  date: "~800 CE",
  label: "800 CE",
  title: "Seversky Donets",
  subtitle: "Around the year 800",
  kicker: "Donbas",
  description:
    "Saltovo-Mayaki culture. Forest-steppe and steppe of the Seversky Donets: Alans, Turkic groups of the Khazar circle, and early Slavs.",
  period: "The Saltovo-Mayaki world · Khazar Khaganate",
  environment:
    "A forest-steppe frontier: oak woods and open steppe, the river as a road, fortified settlements and catacomb cemeteries.",
  homeLead: "Explore the people, settlements and cultures that existed here more than a thousand years ago.",
  peopleTitle: "Five figures of one frontier",
  peopleLead:
    "Not one people. Alans, Turkic groups of the Khazar circle and early Slavs shared the forest-steppe. Below are types, not portraits of particular people.",
  clothingLead:
    "Tap the objects. Each card says what is known, what is inferred, and where reconstruction begins.",
  worldTitle: "A settlement on the Seversky Donets",
  worldLead:
    "A reconstruction after the type of Saltovo-Mayaki sites, not the plan of a single excavation. Tap a point.",
  mapTitle: "Forest-steppe and steppe",
  mapKicker: "Map · ~800 CE",
  quote:
    "Donbas was always a place of meetings — of steppe and forest, nomads and farmers, east and west. There was not a single people here, but there was a shared history.",
  languageDisclaimer:
    "Reconstruction of ancient speech carries a substantial degree of uncertainty. The modern audio versions are a popular-science reconstruction, not a recording of actual eighth-century pronunciation.",
  music: {
    title: "River and khagan",
    mood: "steppe, a trade route, a forge, a riddle",
    instruments: ["bowed strings", "flute", "dumbek", "deep drone"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    alan: {
      name: "Alans",
      short: "Iranian tradition",
      summary:
        "An Iranian-speaking population of the steppe and forest-steppe frontier. Riders, farmers, craftspeople and warriors. The catacomb burial rite is characteristic of the forest-steppe variant of the Saltovo-Mayaki culture.",
    },
    turkic: {
      name: "Turkic groups",
      short: "Steppe circle",
      summary:
        "Turkic-speaking tribes within the sphere of the Khazar Khaganate. They controlled the steppe routes. The pit burial rite is linked with the steppe variant of Saltovo-Mayaki sites.",
    },
    slavic: {
      name: "Early Slavs",
      short: "Forest-steppe farmers",
      summary:
        "Early Slavic groups of the forest-steppe (including the Volyntsevo tradition). Farming, stockbreeding, craft. They lived in the forest-steppe zone and were in contact with the Saltovo-Mayaki world.",
    },
    "khazar-sphere": {
      name: "Khazar Khaganate",
      short: "Political sphere",
      summary:
        "A political space which in the 8th–9th centuries included the multilingual groups of the Don and Donets basins. The exact limits of influence on each stretch of the river are unknown.",
    },
  },
  clothing: {
    kaftan: {
      name: "Kaftan",
      material: "Wool; silk trim is possible for the elite, through trade",
      purpose: "A rider’s outer garment: steppe wind, a seat in the saddle",
      context:
        "The cut is restored from scraps of cloth, belt fittings and analogies of the steppe circle. The exact fashion is unknown.",
      analogue: "Textile remains and belt sets from Saltovo-Mayaki cemeteries",
    },
    tunic: {
      name: "Linen shirt",
      material: "Linen, sometimes wool",
      purpose: "The farmer’s basic layer",
      context:
        "Geometric embroidery at the collar and sleeves is a reconstruction from later Slavic traditions and rare textile traces. The pattern of a particular eighth-century garment has not survived.",
      analogue: "Textiles of forest-steppe settlements; Volyntsevo-circle analogies",
    },
    trousers: {
      name: "Trousers",
      material: "Wool, more rarely linen",
      purpose: "Riding and field work",
      context:
        "The cut is taken to be narrow or moderately loose, after steppe analogies. No complete examples survive.",
      analogue: "Pictorial and burial analogies of the steppe and forest-steppe",
    },
    belt: {
      name: "Belt",
      material: "Leather, bronze and silver mounts, a buckle",
      purpose: "Carried clothing, weapons, status. Set belts are a marker of standing",
      context:
        "Belt garniture is one of the most numerous and well-dated classes of Saltovo-Mayaki finds.",
      analogue: "Belt sets from Verkhnii Saltiv, Mayatskoye and contemporary cemeteries",
    },
    "boots-steppe": {
      name: "Leather boots",
      material: "Dressed leather",
      purpose: "Riding, travel on the steppe",
      context: "Soft leather footwear of steppe type is reconstructed from remains and analogies. The cut is conventional.",
      analogue: "Leather remains in catacomb and pit burials",
    },
    "shoes-soft": {
      name: "Soft shoes",
      material: "Leather",
      purpose: "Work on foot in the settlement and the field",
      context: "A Slavic type of soft footwear. The exact eighth-century fashion is unknown.",
      analogue: "Leather finds from forest-steppe settlements",
    },
    fur: {
      name: "Fur",
      material: "Sheepskin, perhaps pelts",
      purpose: "Winter clothing and trim on headgear",
      context: "Fur almost never survives. Its presence is inferred from the climate and rare traces.",
      analogue: "Climatic and ethnographic analogies; rare hair remains",
    },
    "hat-fur": {
      name: "Fur cap",
      material: "Fur, felt, leather",
      purpose: "Protection from the steppe wind",
      context:
        "The shape of the cap is a reconstruction. Horned helmets and “barbarian” clichés are not in the material of the period.",
      analogue: "Pictorial analogies of the steppe circle; remains of fur in burials",
    },
    "hat-felt": {
      name: "Felt cap",
      material: "Felt",
      purpose: "A rider’s everyday headgear",
      context: "A Turkic type is inferred from steppe analogies. The exact cut is unknown.",
      analogue: "Steppe analogies of the 8th–9th centuries",
    },
    headscarf: {
      name: "Linen kerchief",
      material: "Linen",
      purpose: "Women’s headgear",
      context: "A covered head is a stable tradition, but the particular way of tying it in the eighth century is unknown.",
      analogue: "Later Slavic and steppe women’s headgear as a cautious analogy",
    },
    cloak: {
      name: "Woollen wrap",
      material: "Wool",
      purpose: "Protection from rain and the cold of the forest-steppe",
      context: "A simple rectangular or lightly cut wrap. The fastening may have been a fibula.",
      analogue: "Slavic fibulae and woollen remains",
    },
    "dress-alan": {
      name: "Long dress",
      material: "Wool over linen; for the elite — imported silk in the trim",
      purpose: "Women’s dress of the Alan elite",
      context:
        "Colour, length and decoration are a reconstruction from beads, metal pendants and analogies. The cut cannot be restored exactly.",
      analogue: "Women’s catacomb burials of the Saltovo-Mayaki culture",
    },
    "dress-slavic": {
      name: "Linen clothing",
      material: "Linen and wool",
      purpose: "Everyday women’s dress of a farming milieu",
      context: "Embroidery along the hem is an inference from later tradition. The exact eighth-century ornament is unknown.",
      analogue: "Early Slavic settlements of the forest-steppe",
    },
    beads: {
      name: "Beads",
      material: "Glass, carnelian, sometimes amber",
      purpose: "Ornament, a sign of means, an element of exchange",
      context: "Some beads are local production, some are imports. The colour range is known from finds.",
      analogue: "Beads from Saltovo-Mayaki and Slavic cemeteries",
    },
    jewelry: {
      name: "Metal pendants",
      material: "Bronze, more rarely silver",
      purpose: "Ornament, perhaps an amulet",
      context: "The forms are known from burials. How exactly they were worn in daily life is a reconstruction.",
      analogue: "Women’s sets from Saltovo-Mayaki catacombs",
    },
    silk: {
      name: "Silk",
      material: "Imported silk",
      purpose: "Trim on elite clothing",
      context:
        "Silk arrived through long-distance trade. Whole garments have not survived — scraps and written analogies of the period are known.",
      analogue: "Silk fragments in elite burials of the steppe circle",
    },
  },
  artifacts: {
    "buckle-alan": {
      name: "Belt buckle",
      period: "8th–9th centuries",
      material: "Bronze, sometimes gilding",
      function: "Fastening of a set belt",
      context:
        "Plant and zoomorphic decoration is characteristic of the Alan circle of Saltovo-Mayaki belts. The particular specimen on screen is a visual reconstruction, not a copy of one museum number.",
      analogue: "Belt sets from forest-steppe catacomb cemeteries",
    },
    fibula: {
      name: "Fibula",
      period: "8th–9th centuries",
      material: "Bronze",
      function: "Fastening of a cloak or shirt",
      context:
        "Round and radiate-headed fibulae occur in the Slavic milieu of the forest-steppe. The form on the reconstruction is conventional.",
      analogue: "Early Slavic fibulae of the Dnieper–Donets forest-steppe",
    },
    "buckle-saltovo": {
      name: "Buckle of Saltovo-Mayaki type",
      period: "8th–9th centuries",
      material: "Bronze",
      function: "An element of the belt set",
      context: "Lyre-shaped and frame buckles are a stable type of the Saltovo-Mayaki culture.",
      analogue: "Mass material from cemeteries of the Saltovo-Mayaki circle",
    },
    beads: {
      name: "Glass beads",
      period: "8th–9th centuries",
      material: "Glass; some imported, some local",
      function: "Ornament, exchange",
      context:
        "The colour and shape of the beads are well known. The string on the reconstruction is assembled typologically, not as a single hoard.",
      analogue: "Beads from Saltovo-Mayaki and Slavic burials",
    },
    knife: {
      name: "Knife",
      period: "8th–9th centuries",
      material: "Iron, wooden handle (the handle is a reconstruction)",
      function: "Daily life, craft, personal gear",
      context: "Knives are a mass find. The handle almost never survives.",
      analogue: "Iron knives from settlements and cemeteries",
    },
    spear: {
      name: "Spearhead",
      period: "8th–9th centuries",
      material: "Iron",
      function: "Hunting and combat",
      context: "The forms of the heads are documented. The shaft is a reconstruction.",
      analogue: "Warrior assemblages from Saltovo-Mayaki burials",
    },
    arrows: {
      name: "Arrowheads",
      period: "8th–9th centuries",
      material: "Iron",
      function: "Shooting from a composite bow",
      context: "Trilobate heads are characteristic of the steppe armament of the period.",
      analogue: "Quiver sets of Saltovo-Mayaki riders",
    },
    stirrup: {
      name: "Stirrup",
      period: "8th–9th centuries",
      material: "Iron",
      function: "A seat in the saddle, the rider’s stability",
      context: "Stirrups of this time are an important technological marker of steppe cavalry.",
      analogue: "Stirrups from Saltovo-Mayaki assemblages",
    },
  },
  people: {
    "alan-warrior": {
      name: "Alan warrior",
      role: "Rider",
      yearLabel: "~800 CE",
      summary:
        "An Iranian-speaking population of the steppe and forest-steppe frontier. Riders, farmers, craftspeople and warriors. They took part in trade and military alliances.",
      hotspots: {
        "h-hat": "Headgear",
        "h-kaftan": "Kaftan",
        "h-belt": "Belt",
        "h-bow": "Bow",
        "h-spear": "Spear",
        "h-boots": "Boots",
      },
      tabs: {
        image: {
          title: "Image",
          body: "This is not a portrait of a particular person, but a visual reconstruction of a type: an Alan rider of the forest-steppe variant of the Saltovo-Mayaki culture around 800. Face, stature and details of cut are assumptions.",
          facts: [
            "The Alan linguistic tradition belongs to the East Iranian group.",
            "A link between some Alans of the Don region and the later Ossetic line is a scholarly hypothesis, not a direct identity.",
            "The appearance of a particular eighth-century warrior is unknown.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Kaftan, trousers, leather footwear, a set belt, fur trim and headgear. This is a rider’s working costume, not a ceremonial “barbarian outfit”. The exact fashion is unknown — on screen is a reconstruction from analogies.",
          facts: [
            "Belt sets are documented in quantity.",
            "The cut of the kaftan is restored from analogies.",
          ],
        },
        gear: {
          title: "Arms",
          body: "A composite bow, arrows with trilobate heads, a spear, a knife. Sabre or sword occur in warrior assemblages, but not with every rider. Horse gear includes stirrups.",
          facts: [
            "Trilobate heads and stirrups are stable types of the period.",
            "The presence of a sword with a “typical” warrior is not proven for every burial.",
          ],
        },
        life: {
          title: "Daily life",
          body: "Alan groups of the forest-steppe combined a rider’s mobility with sedentism: beside the catacomb cemeteries stand settlements, traces of farming and craft. A “purely nomadic” image is a simplification.",
          facts: [
            "Saltovo-Mayaki settlements include houses, storage pits, craft zones.",
            "The share of stockbreeding and farming differs in each micro-region.",
          ],
        },
        language: {
          title: "Language",
          body: "Alan speech is East Iranian. There are no direct records of eighth-century speech from the banks of the Donets. Modern Ossetic is the closest living line, but not a “recording” of that language.",
          facts: [
            "No written Alan texts have been found on the Seversky Donets.",
            "The East Iranian attribution of the Alans is a consensus.",
          ],
        },
        archaeology: {
          title: "Archaeology",
          body: "The reference sites are catacomb cemeteries such as Verkhnii Saltiv and hillforts such as Mayatskoye. The reconstruction of a settlement on the Donets is assembled after the type of these sites, not after a single excavated yard.",
          facts: [
            "The catacomb rite is a characteristic feature of the forest-steppe variant.",
            "A link between the particular yard on screen and one site — no, this is a type.",
          ],
        },
      },
    },
    "turkic-rider": {
      name: "Turkic rider",
      role: "Steppe alliance",
      yearLabel: "~800 CE",
      summary:
        "Turkic-speaking groups within the sphere of the Khazar Khaganate. They controlled the steppe routes. Clothing is practical for riding.",
      hotspots: {
        "t-hat": "Cap",
        "t-kaftan": "Kaftan",
        "t-belt": "Belt",
        "t-bow": "Bow and quiver",
        "t-boots": "Boots",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A steppe rider of the Khazar circle. This is not “a Khazar as an ethnic portrait” — the Khazar Khaganate was a political space of many groups. On screen is a type of the steppe variant of Saltovo-Mayaki sites.",
          facts: [
            "Pit burials are linked with the steppe, Turkic component.",
            "The self-name of a particular person is unknown.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Kaftan, trousers, boots, belt, headgear. Everything is subordinate to riding: the slit, the length, the footwear. Belt decoration could carry status, but everyday costume was working dress.",
          facts: ["Belt garniture of the steppe variant is documented."],
        },
        gear: {
          title: "Arms",
          body: "Bow and quiver are the chief weapon of the steppe rider. Stirrups give stability. A spear and a sabre are possible, but not obligatory in every assemblage.",
          facts: ["Quiver sets are a mass type."],
        },
        life: {
          title: "Daily life",
          body: "Mobility along the steppe routes was combined with seasonal camps and ties to fortified points. A wholly “eternal nomad without settlements” is a simplification of the sources.",
          facts: ["The steppe and forest-steppe variants of the culture coexisted."],
        },
        language: {
          title: "Language",
          body: "Turkic languages of the steppe and the khaganate. The Khazar language has almost not survived: a few words and disputed inscriptions. A reconstruction of eighth-century speech here is impossible as an exact record.",
          facts: ["There are no connected Khazar texts from the Donets."],
        },
        archaeology: {
          title: "Archaeology",
          body: "The steppe variant of the Saltovo-Mayaki culture: pit burials, rider’s gear, belt sets. Ethnic labels cannot be put on every barrow.",
          facts: ["An archaeological type ≠ a single tribe."],
        },
      },
    },
    "slavic-farmer": {
      name: "Early Slavic farmer",
      role: "Farmer",
      yearLabel: "~800 CE",
      summary:
        "Early Slavic tribes of the forest-steppe. They practised farming, stockbreeding, craft. They lived in the forest-steppe zone and came into contact with the Saltovo-Mayaki world.",
      hotspots: {
        "s-tunic": "Shirt",
        "s-cloak": "Wrap",
        "s-belt": "Belt",
        "s-staff": "Staff",
        "s-shoes": "Footwear",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A farmer of the forest-steppe around 800. For the region the Volyntsevo tradition and neighbourhood with Saltovo-Mayaki sites are relevant. This is not “a peasant of Kyivan Rus” — that statehood does not yet exist.",
          facts: [
            "Volyntsevo sites are dated roughly to the 8th–9th centuries.",
            "The direct ethnic name of a particular community on the Donets is unknown.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Linen shirt, trousers, belt, simple footwear, a woollen wrap. The embroidery is a cautious reconstruction. No carnival “Slavic costume” of the eighteenth century.",
          facts: ["Linen and wool are the principal textiles of a farming milieu."],
        },
        gear: {
          title: "Arms",
          body: "For the farmer the main things are tools: sickle, hoe, knife, axe. Weapons as a warrior’s set occur more rarely than with a steppe rider. The staff on the reconstruction is everyday, not ceremonial.",
          facts: ["Mass finds are knives and tools, not swords."],
        },
        life: {
          title: "Daily life",
          body: "Arable, garden, livestock, forest craft. Dwellings are often sunken log houses (semi-dugouts) with a hearth. Nearby — Saltovo-Mayaki fortified points and the steppe.",
          facts: ["Sunken dwellings are characteristic of early Slavic settlements."],
        },
        language: {
          title: "Language",
          body: "Late Proto-Slavic / early East Slavic speech. These are the ancestors of the future East Slavic languages, not modern Russian, Ukrainian or Belarusian.",
          facts: ["The dialect map of the eighth century cannot be restored line by line."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Handmade pottery, semi-dugouts, farming tools, rare ornaments. Contacts with the Saltovo-Mayaki world are visible in imports and mixed assemblages.",
          facts: ["Contacts between the forest-steppe Slavs and the Saltovo-Mayaki culture are recorded."],
        },
      },
    },
    "alan-woman": {
      name: "Alan woman",
      role: "Woman",
      yearLabel: "~800 CE",
      summary:
        "Women of the Alan elite wore rich jewellery, often with Iranian and steppe motifs. They displayed family status and means.",
      hotspots: {
        "a-head": "Headgear",
        "a-beads": "Beads",
        "a-dress": "Dress",
        "a-belt": "Belt",
        "a-jewelry": "Pendants",
      },
      tabs: {
        image: {
          title: "Image",
          body: "Women’s costume of the Alan milieu is restored first of all from burial sets: beads, pendants, belt details. The colour of the dress and the coiffure are a reconstruction, not a portrait.",
          facts: [
            "Women’s jewellery in the catacombs is a mass source.",
            "The social status “elite” for this particular reconstruction is inferred from the richness of the set.",
          ],
        },
        clothing: {
          title: "Clothing",
          body: "Long clothing, a belt, beads, metal pendants, headgear. Silk could be only in the trim and only in some families — through trade.",
          facts: ["The cut of the dress has not survived."],
        },
        gear: {
          title: "Gear",
          body: "A warrior’s set in women’s burials is rare. A personal knife is everyday. Status is read from jewellery and the belt, not from a sword.",
          facts: ["Weapons are not a typical marker of women’s assemblages."],
        },
        life: {
          title: "Daily life",
          body: "The house, weaving, a share in the household, family rites. The exact division of labour by sex for each community is not known — we avoid nineteenth-century ethnographic clichés.",
          facts: ["Spindle whorls and weaving details occur on settlements."],
        },
        language: {
          title: "Language",
          body: "The same Alan (East Iranian) tradition. Women’s everyday speech is not separately documented.",
          facts: ["There are no gendered “different languages” in the sources."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Catacomb women’s burials give a better set of jewellery than settlements: glass, metal, sometimes silk. Settlement costume was probably more modest.",
          facts: ["Burial costume ≠ everyday costume."],
        },
      },
    },
    "slavic-woman": {
      name: "Slavic woman",
      role: "Woman",
      yearLabel: "~800 CE",
      summary:
        "Clothing of linen and wool, jewellery of bronze, glass and stone. They displayed family status and means without the steppe belt luxury of the rider.",
      hotspots: {
        "w-head": "Kerchief",
        "w-beads": "Beads",
        "w-dress": "Clothing",
        "w-belt": "Belt",
        "w-shoes": "Footwear",
      },
      tabs: {
        image: {
          title: "Image",
          body: "A woman of the farming forest-steppe. The reconstruction is more modest than an Alan ceremonial set — that better matches settlement finds, not a museum “costume”.",
          facts: ["Embroidery of the hem is an analogy, not an eighth-century find."],
        },
        clothing: {
          title: "Clothing",
          body: "Linen, wool, a belt, beads. A fibula could hold a wrap. Colours are natural: linen, brown wool, a rare dyed accent.",
          facts: ["Bright red as an obligatory colour is not proven."],
        },
        gear: {
          title: "Gear",
          body: "Knife, spindle, vessels. Warrior’s gear is not part of this image.",
          facts: ["Spindle whorls are a frequent find on settlements."],
        },
        life: {
          title: "Daily life",
          body: "The house, garden, livestock, weaving, care of children. Children took part in the household from an early age — this is a commonplace of farming societies, not a unique “trait of Donbas”.",
          facts: ["A particular daily timetable is not recorded."],
        },
        language: {
          title: "Language",
          body: "Early Slavic speech. In a mixed settlement on the edge of the steppe a person might also hear Iranian and Turkic speech — this is an inference about contacts, not a dictionary.",
          facts: ["Multilingualism of the frontier is plausible, but not measured."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Jewellery is more modest than elite Alan sets. Glass beads and bronze are present, but a “princess’s hoard” for this image would be a falsity.",
          facts: ["Social differentiation is visible, but the scale of statuses is incomplete."],
        },
      },
    },
  },
  buildings: {
    houses: {
      name: "Dwellings",
      summary: "Log houses and sunken houses with a hearth.",
      body: "On forest-steppe settlements both sunken dwellings and above-ground buildings occur. The roof is timber and reed or straw. The interior on the reconstruction is assembled from pits, hearths and analogies, not from standing walls.",
      facts: [
        "The layout of particular houses on the Donets is known only in fragments.",
        "A hearth in the centre or against the wall is the usual scheme.",
      ],
    },
    smithy: {
      name: "Forge",
      summary: "Smiths may have worked here.",
      body: "Metal went into tools, weapons, horse-gear fittings and everyday objects. Slag and furnaces are recorded on settlements of the Saltovo-Mayaki circle. The placing of the “forge” on the panorama is a scheme, not an excavated workshop.",
      facts: ["Iron metallurgy on settlements is attested."],
    },
    stable: {
      name: "Stable",
      summary: "The horse is the basis of steppe mobility.",
      body: "A separate stable in the European sense is not obligatory: a pen, a tether, an open yard. The breed composition of the horses is restored from bones, not from the coat colour in the picture.",
      facts: ["Horse bones are common in the material of the period."],
    },
    field: {
      name: "Field",
      summary: "Millet, barley, wheat — from grain finds.",
      body: "Farming in the forest-steppe is attested by palaeobotany. The set of crops and the share of arable differed on each stretch of the river. Sickle and grain-rubbers are ordinary inventory.",
      facts: ["Grains of millet and barley are known from settlements of the region."],
    },
    river: {
      name: "River",
      summary: "The Seversky Donets — a road, water, fish.",
      body: "The river linked forest and steppe. The dugout boat on the reconstruction is a type, not a find from this point on the bank. Ford and landing are shown conventionally.",
      facts: ["The exact place of a landing is unknown."],
    },
    wall: {
      name: "Fortification",
      summary: "Wattle, palisade, sometimes a ditch.",
      body: "Hillforts of the Saltovo-Mayaki circle have lines of defence. Not every settlement was a fortress. The tower on the reconstruction is a possible, not an obligatory, element.",
      facts: ["Mayatskoye and a number of hillforts have ramparts and ditches."],
    },
    workshop: {
      name: "Workshop",
      summary: "Bone, leather, wood, clay.",
      body: "Besides the forge, the settlement worked bone, leather and pottery. A “workshop” as a separate building is a convenient scheme for the screen; in reality the work may have gone on in the yard.",
      facts: ["Craft waste is recorded; the layout of shops is rare."],
    },
    trade: {
      name: "Trading zone",
      summary: "Beads, silk, amphora wine — things from far away.",
      body: "We have not mapped an open “fair square”. Imports are recorded in burials and on settlements: glass, sometimes silk, amphorae. The routes ran by river and steppe.",
      facts: ["Imports exist; a regular bazaar at this point is not proven."],
    },
  },
  worldHotspots: {
    wall: "Settlement",
    people: "People",
    smithy: "Crafts",
    stable: "Horses",
    gear: "Weapons",
    cloth: "Clothing",
    houses: "Dwellings",
    field: "Farming",
    river: "River",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "The axis of the forest-steppe and a way to the Don." },
    settlement: {
      name: "Settlement (type)",
      note: "A reconstruction after sites of the Saltovo-Mayaki circle, not a tie to a single yard.",
    },
    foreststeppe: { name: "Forest-steppe", note: "A zone of mixed economy." },
    steppe: { name: "Steppe", note: "Routes of riders and seasonal drives." },
    "route-e": { name: "Steppe road", note: "A conventional line of exchange. The exact corridor is unknown." },
    "route-n": { name: "River road", note: "A conventional direction along the valley." },
  },
  dayPhases: {
    dawn: {
      name: "Dawn",
      title: "First smoke",
      beats: ["Hearths are blown to life", "Animals are stirred", "Mist on the river", "Silence before work"],
    },
    morning: {
      name: "Morning",
      title: "The yard wakes",
      beats: ["Food is prepared", "Livestock is driven out", "The forge is lit", "Children at household tasks"],
    },
    day: {
      name: "Day",
      title: "Work",
      beats: ["The smith at the forge", "The farmer in the field", "Riders set out", "A boat is mended at the river"],
    },
    evening: {
      name: "Evening",
      title: "Gathering at the houses",
      beats: ["Food is prepared", "Animals are brought in", "Talk in the yard", "Smoke over the roofs"],
    },
    night: {
      name: "Night",
      title: "Fires and the watch",
      beats: ["Hearths in the houses", "A watch at the palisade", "River and wind", "The steppe darkens"],
    },
  },
  languages: {
    iranian: {
      name: "Iranian languages",
      lineage: ["the Alan linguistic tradition", "the modern Ossetic linguistic line"],
      sample: {
        meaning: "an illustration of modern Ossetic vocabulary (“host / warrior”) — not eighth-century speech",
        note: "A living line is shown, not a reconstructed phonetics of Saltovo time.",
      },
    },
    turkic: {
      name: "Turkic languages",
      lineage: ["languages of the steppe and the Khazar Khaganate", "poorly attested Khazar"],
      sample: {
        meaning: "Common Turkic roots “horse”, “sword” — a typical illustration, not a Khazar phrase",
        note: "The Khazar language has almost not survived.",
      },
    },
    slavic: {
      name: "Early Slavic speech",
      lineage: ["late Proto-Slavic", "ancestors of the East Slavic languages"],
      sample: {
        meaning: "a reconstruction of the roots “fortified settlement”, “to live”",
        note: "The asterisk marks a scholarly reconstruction, not an eighth-century record.",
      },
    },
  },
  materials: {
    linen: { name: "Linen", note: "The principal textile of a farming milieu." },
    leather: { name: "Leather", note: "Footwear, belts, quivers, harness." },
    fur: { name: "Fur", note: "Winter and trim. Almost never survives." },
    silk: { name: "Silk", note: "For the elite, through trade. Not local weaving." },
  },
  sources: [
    {
      title: "The Saltovo-Mayaki culture — a survey of the range and the sites",
      note: "A survey of Verkhnii Saltiv, Mayatskoye and the wider circle.",
    },
    {
      title: "Kravchenko E. E. The Sidorovo archaeological complex on the Seversky Donets",
      note: "The largest early medieval settlement of the middle Donets.",
    },
    {
      title: "Pletneva S. A. The Saltovo-Mayaki culture (classic studies)",
      note: "The Alan forest-steppe and Turkic steppe variants.",
    },
    {
      title: "Shramko B. A. Antiquities of the Seversky Donets. Kharkiv, 1962",
      note: "A survey of sites in the basin from the Stone Age to Kyivan Rus.",
    },
  ],
  sites: [
    {
      name: "Verkhnii Saltiv",
      note: "The type-site catacomb cemetery and hillfort on the Donets (Kharkiv region).",
    },
    {
      name: "Sidorovo",
      note: "A large complex on the middle Donets: hillfort, open settlements, necropolises.",
    },
    {
      name: "Mayatskoye hillfort",
      note: "A white-stone fortification on the Tikhaia Sosna; with Saltiv it gave the culture its name.",
    },
  ],
  religion: [
    "The burial rite is varied: catacombs, pits, sometimes cremations — there is no single “temple”.",
    "Some later assemblages carry traces of Islam and Christianity without the dominance of one religion.",
    "The particular prayers and names of gods for a yard at this point on the Donets are unknown.",
  ],
  economy: [
    "A combination of farming, stockbreeding, iron metallurgy and long-distance trade.",
    "Imports: glass, sometimes silk, amphorae.",
    "The share of arable and herd differs on each stretch of the river.",
  ],
  activities: ["Forge", "Field", "River", "Riders", "Weaving", "Trade exchange"],
  nature: [
    { name: "Forest-steppe", note: "Oak woods and open steppe on one river." },
    { name: "Seversky Donets", note: "A road, fish, water." },
    { name: "Horse", note: "The basis of steppe mobility." },
    { name: "Arable", note: "Millet, barley, wheat — from grain finds." },
  ],
};
