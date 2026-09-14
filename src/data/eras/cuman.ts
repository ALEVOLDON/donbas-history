import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/cuman";
const plate = `${img}/artifacts.jpg`;

export const cumanEra: Era = {
  id: "cuman",
  music: ERA_MUSIC.cuman,
  year: 1200,
  date: "~1200 н.э.",
  label: "1200",
  title: "Половецкая степь",
  subtitle: "Около 1200 года",
  kicker: "Донбасс",
  description:
    "Половцы (куманы, кипчаки) держат степь. До монгольского погрома (Калке 1223, нашествие 1230-х) это кочевой мир с торговлей и войной с Русью. Каганата хазар уже нет.",
  period: "Половецкая степь",
  environment: "Открытая степь Донца, сезонные кочевья, каменные бабы на курганах, пути купцов.",
  homeLead: "Другой мир, чем салтовское поселение 800 года: меньше срубов, больше коней и ветра.",
  peopleTitle: "Кыпчакский стан",
  peopleLead: "Половцы — союз орд, не одно государство с границей. Русь рядом, но не «владеет Донбассом».",
  clothingLead: "Кафтан, штаны, лук, иногда шёлк через торговлю. Не казачий костюм и не голливудский «татарин».",
  worldTitle: "Кочевая стоянка",
  worldLead: "Войлочные юрты здесь уместны: это уже средневековые тюркские кочевники, не скифы. Каменная баба — отдельный объект на кургане.",
  mapTitle: "Поле половецкое",
  mapKicker: "Карта · ~1200",
  quote: "Степь Донца около 1200 года — половецкая. Завтра придут монголы. Сегодня ещё кипит орда.",
  heroImage: `${img}/hero.jpg`, worldImage: `${img}/world.jpg`, mapImage: `${img}/map.jpg`,
  materialsImage: plate, artifactsPlate: plate, tint: "oklch(0.5 0.07 65)",
  sound: { wind: 0.32, water: 0.04, fire: 0.1, animals: 0.1, work: 0.02, horses: 0.2, industrial: 0, urban: 0, birds: 0.03 },
  cultures: {
    cuman: { name: "Половцы / кыпчаки", short: "Кыпчакская степь", summary: "Тюркские кочевники XI–XIII вв. Русские летописи зовут их половцами, западные — куманами, восточные — кипчаками. Политического «государства Половецкая степь» с точной границей нет." },
    rus: { name: "Русь (контакт)", short: "Соседи", summary: "Княжества Руси воюют, торгуют и женятся с половецкой знатью. Постоянного русского города на среднем Донце около 1200, как правило, нет." },
  },
  clothing: [
    { id: "c-kaftan", name: "Кафтан", slot: "outer", material: "Шерсть; у знати шёлковая отделка", purpose: "Езда и статус", context: "Средневековый степной крой. Не черкеска XIX в.", analogue: "Кыпчакские погребения и изображения", certainty: "reconstruction", wornBy: ["cuman-rider", "cuman-herder"], image: `${img}/people/rider.jpg` },
    { id: "c-dress", name: "Платье и кафтан", slot: "dress", material: "Шерсть, хлопок/шёлк редко", purpose: "Женская одежда", context: "Реконструкция по погребениям и аналогиям Дешт-и-Кипчак.", analogue: "Женские кыпчакские комплексы", certainty: "reconstruction", wornBy: ["cuman-woman"], image: `${img}/people/woman.jpg` },
    { id: "c-pants", name: "Штаны", slot: "pants", material: "Шерсть", purpose: "Седло", context: "Рабочая одежда всадника.", analogue: "Степное Средневековье", certainty: "inferred", wornBy: ["cuman-rider", "cuman-herder"] },
    { id: "c-boots", name: "Сапоги", slot: "footwear", material: "Кожа", purpose: "Езда; стремена уже есть", context: "В отличие от скифов, средневековый всадник использует стремена.", analogue: "Кыпчакские комплексы", certainty: "reconstruction", wornBy: ["cuman-rider", "cuman-woman", "cuman-herder"] },
    { id: "c-hat", name: "Шапка", slot: "headwear", material: "Войлок, мех", purpose: "Ветер", context: "Форма варьирует. Не рога.", analogue: "Изображения степного Средневековья", certainty: "reconstruction", wornBy: ["cuman-rider"] },
    { id: "c-belt", name: "Пояс", slot: "accessory", material: "Кожа, бронзовые накладки", purpose: "Статус, оружие", context: "Поясные наборы документированы.", analogue: "Половецкие погребения", certainty: "known", wornBy: ["cuman-rider"] },
  ],
  artifacts: [
    { id: "c-arrows", name: "Наконечники стрел", period: "XI–XIII вв.", material: "Железо", function: "Лук всадника", context: "Массовый тип.", analogue: "Кыпчакские колчанные наборы", certainty: "known", image: `${img}/objects/arrows.jpg`, cultureIds: ["cuman"] },
    { id: "c-bow", name: "Обкладки лука", period: "XI–XIII вв.", material: "Кость, сухожилие, дерево", function: "Сложносоставной лук", context: "Дерево не сохраняется.", analogue: "Степное вооружение", certainty: "reconstruction", image: `${img}/objects/bow.jpg`, cultureIds: ["cuman"] },
    { id: "c-belt", name: "Поясная бляха", period: "XI–XIII вв.", material: "Бронза", function: "Пояс", context: "Тип, не клад одного имени.", analogue: "Половецкие могильники", certainty: "known", image: `${img}/objects/belt.jpg`, cultureIds: ["cuman"] },
    { id: "c-bit", name: "Удила и стремя", period: "XI–XIII вв.", material: "Железо", function: "Посадка", context: "Стремя — маркер средневековой кавалерии.", analogue: "Кыпчакские комплексы", certainty: "known", image: `${img}/objects/bit.jpg`, cultureIds: ["cuman"] },
    { id: "c-pot", name: "Керамика", period: "XII–XIII вв.", material: "Глина", function: "Пища стана", context: "Кочевники используют и лепную, и круговую посуду обмена.", analogue: "Стоянки половецкого времени", certainty: "inferred", image: `${img}/objects/pot.jpg`, cultureIds: ["cuman"] },
    { id: "c-baba", name: "Каменная баба", period: "XI–XIII вв.", material: "Камень", function: "Поминальная статуя", context: "Половецкие изваяния ставят на курганах. На панораме — дальний объект, не «идол в центре юрты».", analogue: "Половецкие каменные бабы степи", certainty: "known", image: `${img}/objects/baba.jpg`, cultureIds: ["cuman"] },
  ],
  people: [
    {
      id: "cuman-rider", name: "Половецкий всадник", role: "Всадник", cultureId: "cuman", yearLabel: "~1200",
      summary: "Лук, конь, орда. Не монгол: монголы придут через поколение.",
      portrait: `${img}/people/rider.jpg`, clothingIds: ["c-kaftan", "c-pants", "c-boots", "c-hat", "c-belt"], artifactIds: ["c-arrows", "c-bow", "c-bit", "c-belt"],
      hotspots: [
        { id: "cr-hat", label: "Шапка", x: 50, y: 10, target: { kind: "clothing", id: "c-hat" } },
        { id: "cr-bow", label: "Лук", x: 22, y: 42, target: { kind: "artifact", id: "c-arrows" } },
        { id: "cr-kaftan", label: "Кафтан", x: 52, y: 36, target: { kind: "clothing", id: "c-kaftan" } },
      ],
      tabs: personTabs({
        image: { body: "Кыпчакский всадник до Калки. Летописное «половцы» — внешнее имя.", facts: facts([["Половцы доминируют в степи XI — начала XIII в.", "known"], ["Имя конкретной орды у этого брода неизвестно.", "unknown"]]) },
        clothing: { body: "Кафтан, штаны, сапоги, пояс. Шёлк — знать и трофей.", facts: facts([["Поясные наборы известны.", "known"]]) },
        gear: { body: "Лук — главное. Сабля возможна. Стремена есть.", facts: facts([["Стремена обычны для XII в.", "known"]]) },
        life: { body: "Кочевье, набеги, союз с князьями Руси, торговля невольниками и скотом — источники описывают жёстко; мы не романтизируем и не демонизируем.", facts: facts([["Контакты с Русью документированы летописями.", "known"]]) },
        language: { body: "Кыпчакский тюркский. Codex Cumanicus (нач. XIV в.) — поздний словарь куманского, не запись этого стана, но ближайший текст.", facts: facts([["Кыпчакский засвидетельствован позже.", "inferred"], ["Речь 1200 года у Донца не записана.", "unknown"]]) },
        archaeology: { body: "Погребения всадников, каменные бабы, случайные находки. Городов мало.", facts: facts([["Каменные бабы — характерный памятник.", "known"]]) },
      }),
    },
    {
      id: "cuman-woman", name: "Половчанка", role: "Женщина", cultureId: "cuman", yearLabel: "~1200",
      summary: "Стан, украшения, иногда политические браки с Русью у знати.",
      portrait: `${img}/people/woman.jpg`, clothingIds: ["c-dress", "c-boots"], artifactIds: ["c-pot", "c-belt"],
      hotspots: [
        { id: "cw-dress", label: "Одежда", x: 50, y: 46, target: { kind: "clothing", id: "c-dress" } },
      ],
      tabs: personTabs({
        image: { body: "Не княжна из былины по умолчанию. Рядовая женщина стана.", facts: facts([["Браки знати с князьями Руси известны источникам.", "known"]]) },
        clothing: { body: "Длинная одежда, кафтан, украшения.", facts: facts([["Крой — реконструкция.", "reconstruction"]]) },
        gear: { title: "Снаряжение", body: "Быт. Оружие не обязательно.", facts: facts([["Женские погребения дают украшения и быт.", "inferred"]]) },
        life: { body: "Юрта, скот, дети, перекочёвка.", facts: facts([["Кочевое хозяйство.", "known"]]) },
        language: { body: "Кыпчакский. В знатных семьях могли знать и речь Руси — гипотеза контакта.", facts: facts([["Двуязычие знати возможно.", "inferred"]]) },
        archaeology: { body: "Женские кыпчакские комплексы степи.", facts: facts([["Локальная привязка к одному броду условна.", "reconstruction"]]) },
      }),
    },
    {
      id: "cuman-herder", name: "Чабан", role: "Пастух", cultureId: "cuman", yearLabel: "~1200",
      summary: "Основа орды — стадо, не только набег.",
      portrait: `${img}/people/herder.jpg`, clothingIds: ["c-kaftan", "c-pants", "c-boots"], artifactIds: ["c-pot", "c-bit"],
      hotspots: [
        { id: "ch-kaftan", label: "Кафтан", x: 50, y: 34, target: { kind: "clothing", id: "c-kaftan" } },
      ],
      tabs: personTabs({
        image: { body: "Хозяйственный тыл кочевья. Без него нет всадника.", facts: facts([["Скотоводство — экономическая основа.", "known"]]) },
        clothing: { body: "Тот же крой, беднее декором.", facts: facts([["Статус по поясу и коню.", "inferred"]]) },
        gear: { title: "Снаряжение", body: "Посох, нож, узда. Лук как охота.", facts: facts([["Не каждый пастух — тяжеловооружённый.", "inferred"]]) },
        life: { body: "Сезонный цикл трав Донца.", facts: facts([["Зимники у реки правдоподобны.", "inferred"]]) },
        language: { body: "Кыпчакский.", facts: facts([["Текст 1200 года не записан.", "unknown"]]) },
        archaeology: { body: "Кости животных, стоянки, редкий быт.", facts: facts([["Стоянки кочевников уловимы хуже городов.", "inferred"]]) },
      }),
    },
  ],
  buildings: [
    { id: "yurt", name: "Юрта", summary: "Войлочный дом.", body: "Для кыпчаков юрта исторически уместна. Не переносим её в палеолит и не делаем её «вечной скифской».", facts: [f("Войлочные жилища средневековых кочевников засвидетельствованы.", "inferred")], image: `${img}/world.jpg`, x: 46, y: 48 },
    { id: "horses", name: "Табун", summary: "Богатство орды.", body: "Кони на панораме — хозяйство, не массовка.", facts: [f("Коневодство — основа.", "known")], image: `${img}/hero.jpg`, x: 18, y: 56 },
    { id: "baba", name: "Каменная баба", summary: "Курганный маркер.", body: "Половецкие святилища на курганах, холмах и водоразделах. Фигуры мужчин и женщин с сосудом у живота, в характерных шапках и с косами.", facts: [f("Сотни статуй зафиксированы в бассейне Донца и Приазовья.", "known")], image: `${img}/objects/baba.jpg`, x: 78, y: 26 },
  ],
  worldHotspots: [
    { id: "yurt", label: "Юрта", x: 46, y: 48, kind: "spot" },
    { id: "people", label: "Люди", x: 54, y: 58, kind: "route", to: "/people" },
    { id: "horses", label: "Кони", x: 18, y: 56, kind: "spot" },
    { id: "baba", label: "Баба", x: 78, y: 26, kind: "spot" },
    { id: "cloth", label: "Одежда", x: 64, y: 40, kind: "route", to: "/clothing" },
    { id: "gear", label: "Лук", x: 30, y: 36, kind: "route", to: "/artifacts" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 64, kind: "river", note: "Зимники и броды." },
    { id: "steppe", name: "Половецкое поле", x: 68, y: 48, kind: "steppe", note: "Нет линейной границы государства." },
    { id: "rus", name: "К Руси", x: 28, y: 18, kind: "route", note: "Набеги, торговля, браки — не оккупация края князем." },
    { id: "baba", name: "Изваяния", x: 74, y: 36, kind: "site", note: "Каменные бабы на курганах." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Дым юрт", lines: ["Кони", "Котёл", "Ветер"] },
    morning: { name: "Утро", title: "Выезд", lines: ["Лук", "Табун", "Дозор"] },
    day: { name: "День", title: "Степь", lines: ["Пастьба", "Пыль", "Горизонт"] },
    evening: { name: "Вечер", title: "Стан", lines: ["Котёл", "Песня", "Баба на закате"] },
    night: { name: "Ночь", title: "Караул", lines: ["Кони", "Звёзды", "Собаки"] },
  }),
  languages: [{ id: "kipchak", name: "Кыпчакский (половецкий)", lineage: ["тюркские кыпчакские языки", "позже — элементы словаря Codex Cumanicus"], sample: { script: "at · qïlïč", meaning: "общетюркские «конь», «меч» — иллюстрация, не фраза 1200 года у Донца", note: "Codex Cumanicus записан позже и в другом контексте." }, certainty: "inferred" }],
  languageDisclaimer: "Половецкий — тюркский кыпчакский. Это не русский. Связного текста с берега Донца 1200 года нет.",
  materials: [
    { id: "felt", name: "Войлок", note: "Юрта и убор.", image: plate },
    { id: "iron", name: "Железо", note: "Стрелы, стремена, сабля.", image: plate },
    { id: "silk", name: "Шёлк", note: "Знать и торговля.", image: plate },
    { id: "stone", name: "Камень", note: "Половецкие бабы.", image: plate },
  ],
  sources: [
    { title: "Шрамко Б. А. Древности Северского Донца", href: "http://kronk.spb.ru/library/shramko-ba-1962.htm" },
    { title: "Северский Донец — средневековье", href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%94%D0%BE%D0%BD%D0%B5%D1%86" },
  ],
  sites: [
    { name: "Половецкие каменные бабы", note: "Поминальные изваяния степи; точная карта каждого экземпляра у Донца не равна нашей схеме.", certainty: "known" },
  ],
  religion: [f("Тенгрианско-шаманский комплекс степи плюс влияние ислама и христианства на часть элиты. Для рядового стана детали неизвестны.", "inferred")],
  economy: [f("Кочевое скотоводство, война, торговля, дань.", "known")],
  activities: ["Езда", "Табун", "Котёл", "Каменная баба", "Дозор"],
  nature: [
    { name: "Ковыльная степь", note: "Открытое поле, ветер, пыль.", image: `${img}/hero.jpg` },
    { name: "Табун", note: "Богатство орды.", image: `${img}/world.jpg` },
    { name: "Каменная баба", note: "Поминальная статуя на кургане, не идол в юрте.", image: plate },
    { name: "Зимники у реки", note: "Донец как сезонная ось кочевья.", image: `${img}/map.jpg` },
  ],
};
