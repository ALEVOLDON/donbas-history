import type { EraPack } from "../pack";

export const industrialXxEn: EraPack = {
  date: "1900–1950",
  label: "1900–1950",
  title: "Coal and steel",
  subtitle: "The first half of the twentieth century",
  kicker: "Donbas",
  description:
    "Donbas becomes one of the principal coal-and-metallurgy districts first of the empire, then of the USSR. Towns grow around mines and works. This is half a century of labour, plans, destruction and restoration — not a single “typical year”.",
  period: "Industrialisation · first half of the twentieth century",
  environment:
    "Headframes, spoil heaps, open-hearths, working quarters, the railway. The steppe is still visible beyond the chimneys, but the silhouette of the country is already industrial.",
  homeLead: "Half a century in which the name of Donbas finally became the name of coal and metal.",
  peopleTitle: "People of labour",
  peopleLead:
    "A miner, a woman worker, an engineer. Types of a working country, not portraits of leaders. Clothing and daily life changed inside this window — the frame is not equal to 1900 and not equal to 1960.",
  clothingLead:
    "A work jacket, a kerchief, boots. A helmet in the mine appears gradually, not from the first day of the century. Not the jacket of Yuzovka in 1900 as the only type.",
  worldTitle: "Mine and works",
  worldLead:
    "An industrial organism: headframe, shop, rail, barrack, and already a stone quarter. A reconstruction of a type, not the plan of a single combine.",
  mapTitle: "The coal basin",
  mapKicker: "Map · 1900–1950",
  quote: "A country that feeds the blast furnaces. People came here to work — and stayed to live.",
  languageDisclaimer:
    "In a working town of the first half of the twentieth century one heard Ukrainian and Russian dialects, the surzhyk of contact, the languages of minorities. School and chancery were predominantly in Russian. We do not write: “everyone spoke one language”.",
  music: {
    title: "Steel",
    mood: "the twentieth century, analogue, the shop floor, not a genre",
    instruments: ["analogue synthesizer", "kick drum", "pad", "industrial noise"],
    description:
      "A musical reconstruction / artistic interpretation of the era. This is not a surviving ancient recording. Generator — ACE-Step v1 (Apache-2.0), then a quiet sculpture for a long background.",
  },
  cultures: {
    miners: {
      name: "Mineworkers",
      short: "Mine",
      summary:
        "The multinational proletariat of the basin. The composition of the yard changed with migrations, wars and recruitment. This is not one ethnos and not one party at the face.",
    },
    plant: {
      name: "Works",
      short: "Metal",
      summary:
        "Metallurgy and machine-building beside the pit. The five-year plans raise capacity; the war of 1941–1943 destroys it; afterwards — restoration.",
    },
    town: {
      name: "Working town",
      short: "Quarter",
      summary:
        "From the barrack of Yuzovka to the stone quarters of Stalino and neighbouring towns. City names changed inside this window; we do not draw today’s borders on the map.",
    },
  },
  clothing: {
    "xx-jacket": {
      name: "Work jacket",
      material: "Broadcloth, wadding, soot",
      purpose: "Shift and street",
      context:
        "By the middle of the period a quilted jacket appears. This is not a jacket of 1900 and not overalls of the late twentieth century as the only type.",
      analogue: "Photographs of mines and works of Donbas, 1920s–1940s",
    },
    "xx-dress": {
      name: "Work dress",
      material: "Cotton, wool",
      purpose: "Shop floor, sorting, yard",
      context: "The kerchief and the long dress hold for a long time. Not a uniform of the 1970s.",
      analogue: "Women’s industrial labour in Donbas",
    },
    "xx-pants": {
      name: "Trousers",
      material: "Broadcloth",
      purpose: "The shift",
      context: "Plain working trousers.",
      analogue: "Photographs of the period",
    },
    "xx-boots": {
      name: "Boots",
      material: "Leather, kirza",
      purpose: "Mud of the yard and of the heading",
      context: "Kirza spreads in the first half of the century.",
      analogue: "Working daily life",
    },
    "xx-cap": {
      name: "Cartuz / peaked cap",
      material: "Broadcloth",
      purpose: "The street",
      context:
        "A helmet at the face is not from 1900. On the surface the cartuz and the peaked cap hold for a long time.",
      analogue: "Photographs of workers",
    },
    "xx-kerchief": {
      name: "Kerchief",
      material: "Cotton",
      purpose: "Women’s headwear and the shop floor",
      context: "A mass type for decades.",
      analogue: "Photographs of women workers",
    },
  },
  artifacts: {
    "xx-lamp": {
      name: "Miner’s lamp",
      period: "1900–1950",
      material: "Metal, glass, carbide / electricity",
      function: "Light at the face",
      context: "From oil and carbide to electric. Not a late-century battery headlamp.",
      analogue: "Mining in Donbas",
    },
    "xx-coal": {
      name: "Coal",
      period: "1900–1950",
      material: "Anthracite / hard coal",
      function: "Fuel of the country",
      context: "The basin is one of the principal ones in the USSR. Extraction figures are a source; the mine frame is a type.",
      analogue: "Extraction statistics",
    },
    "xx-rail": {
      name: "Rail",
      period: "1900–1950",
      material: "Steel",
      function: "Haulage of coal and metal",
      context: "The railway remains the frame of the country.",
      analogue: "Industrial transport",
    },
    "xx-helmet": {
      name: "Helmet",
      period: "mid-20th century",
      material: "Metal / early plastic",
      function: "Protection at the face",
      context:
        "It does not appear at once. For 1900 it is an anachronism; for the 1940s it is already plausible at some of the mines.",
      analogue: "Safety in the mines",
    },
    "xx-badge": {
      name: "Labour badge",
      period: "1920–1950",
      material: "Metal, enamel",
      function: "Distinction / memory of the shift",
      context: "Shock-work and works symbolism. Not an order as the obligatory portrait of everyone.",
      analogue: "Industrial award badges",
    },
    "xx-brick": {
      name: "Brick",
      period: "1900–1950",
      material: "Clay",
      function: "The quarter and restoration",
      context: "After the destruction of 1941–1943 brick is the material of the city’s return.",
      analogue: "Building of working towns",
    },
  },
  people: {
    "xx-miner": {
      name: "Miner",
      role: "Mineworker",
      yearLabel: "1900–1950",
      summary:
        "The face, the lamp, the shift. Labour remains heavy; technique changes inside this window.",
      hotspots: { "xxm-cap": "Cartuz", "xxm-lamp": "Lamp" },
      tabs: {
        image: {
          title: "Image",
          body: "A type of miner of the basin in the first half of the twentieth century. Origins vary: a village, other guberniyas, recruitment by quota.",
          facts: ["Donbas in these decades is a country of labour migration."],
        },
        clothing: {
          title: "Clothing",
          body: "A jacket, a peaked cap or a cartuz, boots. A helmet — not from the first day of the period.",
          facts: ["A helmet at the face spreads gradually."],
        },
        gear: {
          title: "Gear",
          body: "Lamp, pick, tub; horse haulage does not leave at once. Mechanisation is uneven from mine to mine.",
          facts: ["The pace of mechanisation differs from pit to pit."],
        },
        life: {
          title: "Daily life",
          body: "A shift, a barrack or a stone house, a queue, a club. The war of 1941–1943 breaks this daily life; restoration gathers it again.",
          facts: [
            "The occupation of 1941–1943 destroyed the mines and towns of the basin.",
            "We do not turn this frame into a battle map.",
          ],
        },
        language: {
          title: "Language",
          body: "A mixture of Ukrainian and Russian dialects, the surzhyk of contact, the languages of minorities. The chancery is in Russian.",
          facts: ["The multilingualism of the working town is known."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Headframes, photographs, statistics, oral history. This is already a written epoch.",
          facts: ["A photographic archive of Donbas industry exists."],
        },
      },
    },
    "xx-woman": {
      name: "Woman worker",
      role: "Woman of the works",
      yearLabel: "1900–1950",
      summary:
        "Sorting, the shop floor, the yard, children. Women’s industrial labour grows in these decades.",
      hotspots: { "xxw-ker": "Kerchief", "xxw-dress": "Dress" },
      tabs: {
        image: {
          title: "Image",
          body: "Women’s labour on the surface, in coal sorting, at the works. The face is mostly men’s work, but exceptions and wartime shifts are known.",
          facts: ["Women’s industrial labour is documented."],
        },
        clothing: {
          title: "Clothing",
          body: "A kerchief, a dress, an apron.",
          facts: ["Photographs fix this silhouette for decades."],
        },
        gear: {
          title: "Gear",
          body: "The daily life of the yard matters more than a fitter’s spanner. A badge — if there was one, not an obligatory portrait.",
          facts: ["Domestic labour does not vanish behind the works shift."],
        },
        life: {
          title: "Daily life",
          body: "Overcrowding, a queue, a school, sometimes a club. The famine of the early 1930s reached this country too — we note the fact; we do not make it the frame of the “world”.",
          facts: ["The famine of 1932–1933 affected the Ukrainian SSR, including Donbas."],
        },
        language: {
          title: "Language",
          body: "The same mixed dialects of the working town.",
          facts: ["Literacy grows by comparison with 1900."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Barracks, stone quarters, registers, photographs.",
          facts: ["Names in the books of works and mines."],
        },
      },
    },
    "xx-engineer": {
      name: "Technician",
      role: "Engineer / foreman",
      yearLabel: "1900–1950",
      summary: "A drawing, an estimate, a shift. Between the face and management — the person who counts the tonnes.",
      hotspots: { "xxe-cap": "Peaked cap" },
      tabs: {
        image: {
          title: "Image",
          body: "A section foreman, a technician, an engineer of a works or a railway. Not “the director of the combine” as an obligatory type.",
          facts: ["The technical intelligentsia is a layer of the working town."],
        },
        clothing: {
          title: "Clothing",
          body: "Closer to a jacket or a service tunic than a face quilted jacket. Not a parade uniform.",
          facts: ["A foreman’s clothing does not always distinguish him from the face."],
        },
        gear: {
          title: "Gear",
          body: "A ruler, a drawing, a lantern. Rail and plan are his material.",
          facts: ["The planning of extraction is a written source of the period."],
        },
        life: {
          title: "Daily life",
          body: "A flat better than a barrack, but not a mansion. War breaks this layer too.",
          facts: ["The destruction of 1941–1943 affected works and cadres."],
        },
        language: {
          title: "Language",
          body: "The Russian of the service and the mixed dialects of the yard.",
          facts: ["Chancery and institute are in Russian."],
        },
        archaeology: {
          title: "Archaeology",
          body: "Drawings, photographs of shops, surviving buildings.",
          facts: ["Industrial architecture of the first half of the century is partly still alive."],
        },
      },
    },
  },
  buildings: {
    mine: {
      name: "Mine",
      summary: "Headframe and spoil heap.",
      body: "The pithead, the cage, the smoke of the fire. Mechanisation is uneven.",
      facts: ["The headframe silhouette is characteristic of the basin."],
    },
    plant: {
      name: "Works",
      summary: "Open-hearth and chimney.",
      body: "Metallurgy beside the pit.",
      facts: ["Metal and coal are bound in one district."],
    },
    rail: {
      name: "Rail",
      summary: "Haulage.",
      body: "Branches to the pits and the works.",
      facts: ["The railway is the frame of the country."],
    },
    houses: {
      name: "Quarter",
      summary: "From barrack to stone.",
      body: "Working housing grows and after the war is restored.",
      facts: ["Stone building of working towns increases."],
    },
  },
  worldHotspots: {
    mine: "Mine",
    plant: "Works",
    rail: "Rail",
    houses: "Quarter",
    people: "People",
    cloth: "Clothing",
    gear: "Things",
  },
  mapPins: {
    donets: { name: "Seversky Donets", note: "A river in the smoke, still the axis of the country." },
    cities: {
      name: "Working towns",
      note: "Clusters of mines and works. A diagram, not a cadastre. City names changed inside this window.",
    },
    rail: { name: "Railway", note: "Branches to the pits." },
    mines: { name: "Pits", note: "A scatter of mines, not a single point." },
  },
  dayPhases: {
    dawn: { name: "Dawn", title: "The whistle", beats: ["Shift", "Smoke", "Queue"] },
    morning: { name: "Morning", title: "The cage", beats: ["Lamp", "Tub", "Shop floor"] },
    day: { name: "Day", title: "Face and open-hearth", beats: ["Coal", "Steam", "Rail"] },
    evening: { name: "Evening", title: "Quarter", beats: ["Tea", "Club", "Soot"] },
    night: { name: "Night", title: "Night shift", beats: ["Headframe", "Locomotive", "Silence of the yard"] },
  },
  languages: {
    "xx-speech": {
      name: "Mixed dialects of the working town",
      lineage: [
        "Ukrainian and southern-Russian dialects",
        "the Russian of chancery and school",
        "languages of minorities",
      ],
      sample: {
        meaning: "words of labour and of account",
        note: "Multilingualism. Not a single standard of the yard.",
      },
    },
  },
  materials: {
    coal: { name: "Coal", note: "The basis of the country." },
    steel: { name: "Steel", note: "Beside the pit." },
    rail: { name: "Rail", note: "Haulage." },
    brick: { name: "Brick", note: "The quarter and restoration." },
  },
  sources: [
    { title: "Industrial history of Donbas" },
    { title: "Yuzovka / Stalino" },
  ],
  sites: [
    {
      name: "Working towns of the basin",
      note: "Yuzovka (from 1924 — Stalino) and neighbouring industrial centres. Names and administration changed; this is a type, not a cadastre.",
    },
  ],
  religion: [
    "Churches and houses of prayer at the beginning of the century; then closures, clubs in churches, a later quiet religiosity of the yard. The map of faith in these decades is not monolithic.",
  ],
  economy: [
    "Coal and metal are the axis of the economy. The village nearby still feeds, but the name of the country is already industrial.",
    "The war of 1941–1943 destroys mines and works; the second half of the 1940s is restoration.",
  ],
  activities: ["The face", "Open-hearth", "Rail", "Quarter", "Restoration"],
  nature: [
    { name: "Pits", note: "Headframe and spoil heap are the silhouette." },
    { name: "Rail", note: "Haulage of coal and metal." },
    { name: "Steppe beyond the chimneys", note: "The field is still visible." },
    { name: "Quarter", note: "From barrack to stone." },
  ],
};
