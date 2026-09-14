import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/xxi";
const plate = `${img}/artifacts.jpg`;

export const xxiEra: Era = {
  id: "xxi",
  music: ERA_MUSIC.xxi,
  year: 2010,
  date: "2000–2020",
  label: "2000–2020",
  title: "Города Донца",
  subtitle: "Начало XXI века",
  kicker: "Донбасс",
  description:
    "Постсоветские индустриальные города у Северского Донца: шахты и заводы ещё в силуэте, рынок и маршрутка в быту, интернет входит в двор. Мы показываем мир людей и реки, не карту войны.",
  period: "Современный Донбасс начала XXI века",
  environment:
    "Панельки, набережная, террикон на горизонте, подсолнечное поле за городом, огни ночной трассы.",
  homeLead: "Тот же берег. Другие вывески, та же река, ещё живой завод за кварталом.",
  peopleTitle: "Кто жил здесь в начале века",
  peopleLead:
    "Горожанин, человек реки, студент. Типы мирной повседневности 2000–2010-х. Не роли конфликта.",
  clothingLead:
    "Кожаная куртка, спорткостюм, джинсы, потом глобальная повседневность. Мода этого окна быстро устаревает — это «тогда», не вечный костюм края.",
  worldTitle: "Город и пойма",
  worldLead:
    "Кадр начала XXI века. Нажмите точки: река, квартал, память завода, степь.",
  mapTitle: "Агломерации Донца",
  mapKicker: "Карта · 2000–2020",
  quote: "Завод ещё дымит, рынок шумит, река та же. Донбасс начала века — городской край с индустриальной памятью.",
  heroImage: `${img}/hero.jpg`,
  worldImage: `${img}/world.jpg`,
  mapImage: `${img}/map.jpg`,
  materialsImage: plate,
  artifactsPlate: plate,
  tint: "oklch(0.46 0.03 210)",
  sound: {
    wind: 0.08, water: 0.1, fire: 0, animals: 0.02, work: 0.06,
    horses: 0, industrial: 0.1, urban: 0.24, birds: 0.07,
  },
  cultures: {
    urban: {
      name: "Город",
      short: "Кварталы",
      summary:
        "Многоязычные индустриальные города бассейна. Состав населения — слой XX века. Мы не рисуем «один этнос региона».",
    },
    river: {
      name: "Пойма",
      short: "Река",
      summary:
        "Северский Донец остаётся природным стержнем. Дача, рыбалка, набережная — быт, который рифмуется с более ранними эпохами, не копируя их.",
    },
  },
  clothing: [
    {
      id: "xxi-jacket", name: "Куртка", slot: "outer",
      material: "Кожа, синтетика, хлопок", purpose: "Городская повседневность",
      context: "Кожа и спорт начала 2000-х, затем более глобальный крой. Не костюм 2026-го один в один.",
      analogue: "Документальная фотография 2000–2010-х", certainty: "known",
      wornBy: ["xxi-man"], image: `${img}/people/man.jpg`,
    },
    {
      id: "xxi-coat", name: "Пальто / куртка", slot: "outer",
      material: "Разное", purpose: "Набережная и рынок",
      context: "Гражданская одежда. Не «национальный костюм».",
      analogue: "Повседневность", certainty: "known",
      wornBy: ["xxi-woman"], image: `${img}/people/woman.jpg`,
    },
    {
      id: "xxi-hoodie", name: "Худи / олимпийка", slot: "outer",
      material: "Хлопок, синтетика", purpose: "Учёба и двор",
      context: "Молодёжная одежда глобального образца.", analogue: "2000–2010-е", certainty: "known",
      wornBy: ["xxi-student"], image: `${img}/people/student.jpg`,
    },
    {
      id: "xxi-pants", name: "Джинсы / брюки", slot: "pants",
      material: "Деним, хлопок", purpose: "Ходьба",
      context: "Массовый тип.", analogue: "Повседневность", certainty: "known",
      wornBy: ["xxi-man", "xxi-student"],
    },
    {
      id: "xxi-shoes", name: "Кроссовки / ботинки", slot: "footwear",
      material: "Кожа, синтетика", purpose: "Город",
      context: "Индустриальная обувь мира, не местный уникальный крой.",
      analogue: "2000–2010-е", certainty: "known",
      wornBy: ["xxi-man", "xxi-woman", "xxi-student"],
    },
  ],
  artifacts: [
    {
      id: "xxi-pebble", name: "Гольш Донца", period: "2000–2020",
      material: "Камень реки", function: "Память ландшафта",
      context: "Река древнее всех вывесок кадра.", analogue: "Пойма Северского Донца",
      certainty: "known", image: `${img}/objects/pebble.jpg`, cultureIds: ["river"],
    },
    {
      id: "xxi-badge", name: "Значок завода / шахты", period: "XX–XXI вв.",
      material: "Металл, эмаль", function: "Память индустрии",
      context: "Промышленность ещё работает и уже становится наследием.",
      analogue: "Музеи и проходные", certainty: "known", image: `${img}/objects/gear.jpg`, cultureIds: ["urban"],
    },
    {
      id: "xxi-sun", name: "Подсолнух", period: "2000–2020",
      material: "Растение", function: "Поле на краю города",
      context: "Степь отодвинута застройкой, не уничтожена.", analogue: "Аграрный ландшафт",
      certainty: "known", image: `${img}/objects/materials.jpg`, cultureIds: ["river"],
    },
    {
      id: "xxi-ticket", name: "Билет маршрутки", period: "2000–2020",
      material: "Бумага", function: "Городской путь",
      context: "Маршрутка — наследница рельса 1900-го в быту многих дворов.",
      analogue: "Городской транспорт", certainty: "inferred", image: `${img}/objects/materials.jpg`, cultureIds: ["urban"],
    },
    {
      id: "xxi-coal", name: "Уголь как память", period: "2000–2020",
      material: "Каменный уголь", function: "Ещё ресурс и уже символ",
      context: "Шахта — часть идентичности, не вся жизнь каждого.",
      analogue: "Индустриальное наследие", certainty: "known", image: `${img}/objects/coal.jpg`, cultureIds: ["urban"],
    },
    {
      id: "xxi-phone", name: "Кнопочный телефон", period: "начало 2000-х",
      material: "Пластик, металл", function: "Связь",
      context: "Смартфон приходит не сразу. Вещь быстро устаревает — поэтому в витрине осторожно, как маркер окна, не «вечный артефакт».",
      analogue: "Бытовая электроника 2000-х", certainty: "known", image: `${img}/objects/insulator.jpg`, cultureIds: ["urban"],
    },
  ],
  people: [
    {
      id: "xxi-man", name: "Горожанин", role: "2000–2020", cultureId: "urban",
      yearLabel: "2000–2020",
      summary: "Человек кварталов у реки. Смена, рынок, двор. Не символ стороны конфликта.",
      portrait: `${img}/people/man.jpg`,
      clothingIds: ["xxi-jacket", "xxi-pants", "xxi-shoes"],
      artifactIds: ["xxi-ticket", "xxi-badge", "xxi-pebble"],
      hotspots: [
        { id: "xxim-jacket", label: "Куртка", x: 50, y: 34, target: { kind: "clothing", id: "xxi-jacket" } },
      ],
      tabs: personTabs({
        image: {
          body: "Документальный тип начала XXI века. Лицо не привязано к имени.",
          facts: facts([["Города бассейна Донца — многослойный XX век, вошедший в XXI.", "known"]]),
        },
        clothing: {
          body: "Глобальная одежда с местным акцентом двора. Местного «национального костюма повседневности» нет.",
          facts: facts([["Мода интернациональна.", "known"]]),
        },
        gear: {
          title: "Вещи",
          body: "Билет, значок, камень реки. Телефон в этом окне уже есть, но слишком текуч, чтобы быть единственным экспонатом.",
          facts: facts([["Цифровые вещи плохо архивируются.", "inferred"]]),
        },
        life: {
          body: "Работа, маршрутка, рынок, река в выходной, панельки. С 2014 года повседневность части дворов ломается — мы не делаем из этого карту войны.",
          facts: facts([
            ["Повседневность разнообразнее любого кадра.", "known"],
            ["Конфликт 2014+ не есть сюжет этого портала.", "known"],
          ]),
        },
        language: {
          body: "Русский и украинский в разных долях, суржик, языки семей. Мы не назначаем один государственный ярлык на набережную.",
          facts: facts([["Двуязычие и смешение обычны.", "known"]]),
        },
        archaeology: {
          body: "Индустриальное наследие, застройка, сами вывески — источник.",
          facts: facts([["Ранний XXI век читается по кварталам и рынкам.", "inferred"]]),
        },
      }),
    },
    {
      id: "xxi-woman", name: "У реки", role: "2000–2020", cultureId: "river",
      yearLabel: "2000–2020",
      summary: "Пойма Донца — самый древний персонаж этой шкалы.",
      portrait: `${img}/people/woman.jpg`,
      clothingIds: ["xxi-coat", "xxi-shoes"],
      artifactIds: ["xxi-pebble", "xxi-sun", "xxi-coal"],
      hotspots: [
        { id: "xxiw-coat", label: "Одежда", x: 50, y: 36, target: { kind: "clothing", id: "xxi-coat" } },
      ],
      tabs: personTabs({
        image: {
          body: "Человек у воды. Река в кадре важнее роли.",
          facts: facts([["Пойма Донца — природный коридор всех эпох.", "known"]]),
        },
        clothing: {
          body: "Гражданская одежда 2000–2010-х.",
          facts: facts([["Не костюм.", "known"]]),
        },
        gear: {
          title: "Вещи",
          body: "Камень, растение — способ сказать, что природа не декорация.",
          facts: facts([["Пойма сохраняет биоразнообразие.", "inferred"]]),
        },
        life: {
          body: "Прогулка, дача, рыбалка — быт, который рифмуется с 1700 и с палеолитом.",
          facts: facts([["Рыбалка на Донце непрерывна тысячелетиями как практика.", "inferred"]]),
        },
        language: {
          body: "Как у горожанина: смешанная среда.",
          facts: facts([["Не один язык.", "known"]]),
        },
        archaeology: {
          body: "Сама речная терраса — стратиграфия проекта.",
          facts: facts([["Стоянки всех эпох тяготеют к воде.", "known"]]),
        },
      }),
    },
    {
      id: "xxi-student", name: "Студент", role: "2000–2020", cultureId: "urban",
      yearLabel: "2000–2020",
      summary: "Первое поколение, для которого интернет — уже двор, а шахта — ещё горизонт.",
      portrait: `${img}/people/student.jpg`,
      clothingIds: ["xxi-hoodie", "xxi-pants", "xxi-shoes"],
      artifactIds: ["xxi-ticket", "xxi-phone", "xxi-badge"],
      hotspots: [
        { id: "xxis-hood", label: "Одежда", x: 50, y: 34, target: { kind: "clothing", id: "xxi-hoodie" } },
      ],
      tabs: personTabs({
        image: {
          body: "Молодёжь городов Донца начала века. Не статистика переписи.",
          facts: facts([["Университеты и колледжи — факт городской ткани.", "known"]]),
        },
        clothing: {
          body: "Глобальный молодёжный костюм.",
          facts: facts([["Локальность — в речи и маршрутах, не в крое.", "inferred"]]),
        },
        gear: {
          title: "Вещи",
          body: "Рюкзак, билет, телефон. Кнопка сменяется экраном внутри этого окна.",
          facts: facts([["Материальная культура становится цифровой.", "inferred"]]),
        },
        life: {
          body: "Учёба, подработка, набережная, чат.",
          facts: facts([["Быт разнообразен.", "known"]]),
        },
        language: {
          body: "Смешанная речь, соцсети, код-свитчинг. Стандарты школы не равны двору.",
          facts: facts([["Языковая практика гибкая.", "inferred"]]),
        },
        archaeology: {
          body: "Слой, который ещё не закрыт. Мы оставляем его открытым.",
          facts: facts([["Начало XXI века ещё не «законченная эпоха» в быту.", "known"]]),
        },
      }),
    },
  ],
  buildings: [
    { id: "embankment", name: "Набережная", summary: "Река в городе.", body: "Бетон и тополя. Тот же Донец.", facts: [f("Северский Донец пересекает современные города края.", "known")], image: `${img}/hero.jpg`, x: 48, y: 70 },
    { id: "blocks", name: "Кварталы", summary: "Панельки.", body: "Советский каркас, в котором живут уже в XXI веке.", facts: [f("Массовая застройка XX в. доминирует в силуэте.", "known")], image: `${img}/world.jpg`, x: 36, y: 42 },
    { id: "industry", name: "Трубы", summary: "Ещё работа, уже память.", body: "Индустрия не равна 1900 и не исчезла.", facts: [f("Промышленный горизонт остаётся в ландшафте.", "known")], image: `${img}/map.jpg`, x: 78, y: 36 },
    { id: "steppe", name: "Край степи", summary: "Поле за городом.", body: "Степь не уничтожена застройкой полностью.", facts: [f("Аграрный пояс окружает агломерации.", "inferred")], image: `${img}/hero.jpg`, x: 82, y: 58 },
  ],
  worldHotspots: [
    { id: "embankment", label: "Река", x: 48, y: 70, kind: "spot" },
    { id: "blocks", label: "Кварталы", x: 36, y: 42, kind: "spot" },
    { id: "industry", label: "Память завода", x: 78, y: 36, kind: "spot" },
    { id: "steppe", label: "Степь", x: 82, y: 58, kind: "spot" },
    { id: "people", label: "Люди", x: 54, y: 52, kind: "route", to: "/people" },
    { id: "cloth", label: "Одежда", x: 64, y: 46, kind: "route", to: "/clothing" },
    { id: "gear", label: "Вещи", x: 24, y: 48, kind: "route", to: "/artifacts" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 58, kind: "river", note: "Та же ось, что в палеолите." },
    { id: "cities", name: "Города", x: 48, y: 46, kind: "city", note: "Сгустки кварталов. Не рисуем спорные границы." },
    { id: "steppe", name: "Степь и поле", x: 74, y: 70, kind: "steppe", note: "Ландшафт за городом." },
    { id: "you", name: "Ориентир", x: 50, y: 50, kind: "site", note: "Схема, не GPS." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Туман на пойме", lines: ["Река", "Маршрутка", "Первые машины"] },
    morning: { name: "Утро", title: "На работу", lines: ["Остановка", "Школа", "Рынок"] },
    day: { name: "День", title: "Город", lines: ["Кварталы", "Река", "Трубы в дымке"] },
    evening: { name: "Вечер", title: "Набережная", lines: ["Прогулка", "Окна", "Степь темнеет"] },
    night: { name: "Ночь", title: "Огни", lines: ["Мост", "Тишина поймы", "Далёкий гудок"] },
  }),
  languages: [
    {
      id: "xxi-now",
      name: "Русский, украинский, смешанная речь",
      lineage: ["восточнославянские стандарты и говоры", "суржик контакта", "языки семей"],
      sample: { script: "Донец · Донбасс", meaning: "имена реки и края в живой речи", note: "Доли и политики языка спорны. Мы не назначаем один официальный ярлык как бытовую истину каждого двора." },
      certainty: "known",
    },
  ],
  languageDisclaimer:
    "В 2000–2020 годах здесь звучали русский, украинский и смешанная речь. Мы не утверждаем, что «все говорили на одном языке», и не переносим позднейшие стандарты на каждый двор.",
  materials: [
    { id: "concrete", name: "Бетон и кирпич", note: "Каркас города.", image: plate },
    { id: "river", name: "Река", note: "Древнейший материал края.", image: plate },
    { id: "steel", name: "Сталь как память", note: "Индустрия в силуэте.", image: plate },
    { id: "steppe", name: "Степь", note: "За кварталом.", image: plate },
  ],
  sources: [
    { title: "Северский Донец", href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%94%D0%BE%D0%BD%D0%B5%D1%86" },
    { title: "Донбасс", href: "https://ru.wikipedia.org/wiki/%D0%94%D0%BE%D0%BD%D0%B1%D0%B0%D1%81%D1%81" },
  ],
  sites: [
    { name: "Пойма Северского Донца", note: "Природный коридор всех эпох проекта.", certainty: "known" },
  ],
  religion: [f("Религиозная карта смешанная. Мы не ставим один храм как символ края.", "known")],
  economy: [
    f("Город, остаточная индустрия, рынок, услуги, аграрный пояс. Структура не равна 1900 и не равна 800.", "inferred"),
  ],
  activities: ["Набережная", "Квартал", "Рынок", "Память завода"],
  nature: [
    { name: "Пойма Донца", note: "Тот же берег, что у охотников.", image: `${img}/hero.jpg` },
    { name: "Кварталы", note: "Советский каркас в XXI веке.", image: `${img}/world.jpg` },
    { name: "Подсолнух", note: "Степь отодвинута, не уничтожена.", image: plate },
    { name: "Трубы", note: "Индустрия в силуэте — ещё работа и уже память.", image: `${img}/map.jpg` },
  ],
};
