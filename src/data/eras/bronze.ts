import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/bronze";
const plate = `${img}/artifacts.jpg`;

export const bronzeEra: Era = {
  id: "bronze",
  music: ERA_MUSIC.bronze,
  year: -2000,
  date: "~2 000 до н.э.",
  label: "2 000 до н.э.",
  title: "Степь Донца",
  subtitle: "Около 2000 года до н.э.",
  kicker: "Донбасс",
  description:
    "Бронзовый век. Степные скотоводческие культуры: финал катакомбного мира и становление срубной (Timber-grave) общности. Курганы, металл, повозка.",
  period: "Бронзовый век · степные скотоводы",
  environment: "Открытая степь и лесостепь, курганный горизонт, стада, редкие поселения у воды.",
  homeLead: "Не город и не кочевье «навечно»: подвижные скотоводы с металлом и керамикой.",
  peopleTitle: "Люди курганной степи",
  peopleLead: "Катакомбная и срубная традиции. Этнические ярлыки («арии», «киммерийцы») на этот двор не вешаем.",
  clothingLead: "Шерсть, кожа, бронза как редкий акцент. Не скифский звериный стиль — он позже.",
  worldTitle: "Стоянка срубного круга",
  worldLead: "Повозка, стадо, курганы на горизонте. Реконструкция по типу, не один курган.",
  mapTitle: "Курганная степь",
  mapKicker: "Карта · ~2 000 до н.э.",
  quote: "Бронза меняет инструменты и статус. Степь Донца входит в большую скотоводческую общность.",
  heroImage: `${img}/hero.jpg`, worldImage: `${img}/world.jpg`, mapImage: `${img}/map.jpg`,
  materialsImage: plate, artifactsPlate: plate, tint: "oklch(0.5 0.08 70)",
  sound: { wind: 0.24, water: 0.06, fire: 0.08, animals: 0.14, work: 0.08, horses: 0.08, industrial: 0, urban: 0, birds: 0.04 },
  cultures: {
    srub: { name: "Срубная общность", short: "Timber-grave", summary: "Культурно-историческая общность поздней бронзы степи и лесостепи (примерно XVIII–XII вв. до н.э.). Около 2000 до н.э. — переход от позднекатакомбных традиций. Имя народа неизвестно." },
    catacomb: { name: "Катакомбный круг", short: "Средняя бронза", summary: "Предшествующая традиция (в том числе харьковско-воронежский вариант на Донце). Катакомбный обряд в курганах." },
  },
  clothing: [
    { id: "b-wrap", name: "Шерстяной плащ", slot: "outer", material: "Шерсть", purpose: "Ветер степи", context: "Ткань почти не сохраняется. Крой — реконструкция.", analogue: "Срубные и катакомбные комплексы", certainty: "reconstruction", wornBy: ["bronze-herder", "bronze-smith"], image: `${img}/people/herder.jpg` },
    { id: "b-dress", name: "Шерстяное платье", slot: "dress", material: "Шерсть", purpose: "Женская одежда", context: "Орнамент и цвет неизвестны точно.", analogue: "Женские погребения степной бронзы", certainty: "reconstruction", wornBy: ["bronze-woman"], image: `${img}/people/woman.jpg` },
    { id: "b-pants", name: "Штаны", slot: "pants", material: "Шерсть, кожа", purpose: "Езда и пастьба", context: "Покрой предполагается.", analogue: "Степные аналогии бронзы", certainty: "inferred", wornBy: ["bronze-herder", "bronze-smith"] },
    { id: "b-boots", name: "Кожаная обувь", slot: "footwear", material: "Кожа", purpose: "Степь", context: "Реконструкция.", analogue: "Редкие кожаные остатки", certainty: "reconstruction", wornBy: ["bronze-herder", "bronze-woman", "bronze-smith"] },
    { id: "b-rings", name: "Височные кольца", slot: "jewelry", material: "Бронза", purpose: "Украшение", context: "Металл в женских погребениях — статус и ремесло.", analogue: "Катакомбные / срубные женские наборы", certainty: "known", wornBy: ["bronze-woman"] },
    { id: "b-belt", name: "Пояс", slot: "accessory", material: "Кожа, бронзовая бляха редко", purpose: "Носить нож", context: "Бронза не на каждом поясе.", analogue: "Погребения бронзы Донца", certainty: "inferred", wornBy: ["bronze-herder", "bronze-smith"] },
  ],
  artifacts: [
    { id: "b-knife", name: "Бронзовый нож", period: "ок. 2000 до н.э.", material: "Бронза", function: "Быт, жертва, статус", context: "Металл ещё не дешёвый. Рукоять обычно дерево.", analogue: "Срубные и позднекатакомбные комплексы", certainty: "known", image: `${img}/objects/knife.jpg`, cultureIds: ["srub", "catacomb"] },
    { id: "b-axe", name: "Бронзовый топор", period: "II тыс. до н.э.", material: "Бронза", function: "Работа и, реже, бой", context: "Не каждый мужчина — воин с топором.", analogue: "Степная бронза Восточной Европы", certainty: "known", image: `${img}/objects/axe.jpg`, cultureIds: ["srub"] },
    { id: "b-pot", name: "Срубный сосуд", period: "II тыс. до н.э.", material: "Глина", function: "Пища, погребение", context: "Банки и горшки с валиком / оттиском — тип. Не катакомбная реповидная посуда как единственный вид.", analogue: "Поселения и курганы срубной общности", certainty: "known", image: `${img}/objects/pot.jpg`, cultureIds: ["srub"] },
    { id: "b-cheek", name: "Псалий", period: "II тыс. до н.э.", material: "Кость, рог, позже металл", function: "Узда", context: "Упряжь и повозка. Колесница как боевая гомеровская — не обязательна.", analogue: "Степные комплексы бронзы", certainty: "inferred", image: `${img}/objects/cheek.jpg`, cultureIds: ["srub"] },
    { id: "b-awl", name: "Шило", period: "II тыс. до н.э.", material: "Бронза", function: "Кожа, дерево", context: "Массовый мелкий металл.", analogue: "Поселения бронзы Донца", certainty: "known", image: `${img}/objects/awl.jpg`, cultureIds: ["srub", "catacomb"] },
    { id: "b-mace", name: "Навершие", period: "III–II тыс. до н.э.", material: "Камень, редко металл", function: "Знак статуса / оружие", context: "Не у каждого пастуха.", analogue: "Курганные комплексы", certainty: "inferred", image: `${img}/objects/mace.jpg`, cultureIds: ["catacomb"] },
  ],
  people: [
    {
      id: "bronze-herder", name: "Скотовод", role: "Пастух-воин?", cultureId: "srub", yearLabel: "~2 000 до н.э.",
      summary: "Стадо — богатство. Оружие есть, но это не армия.",
      portrait: `${img}/people/herder.jpg`, clothingIds: ["b-wrap", "b-pants", "b-boots", "b-belt"], artifactIds: ["b-knife", "b-cheek", "b-axe"],
      hotspots: [
        { id: "bh-wrap", label: "Плащ", x: 50, y: 34, target: { kind: "clothing", id: "b-wrap" } },
        { id: "bh-knife", label: "Нож", x: 32, y: 48, target: { kind: "artifact", id: "b-knife" } },
      ],
      tabs: personTabs({
        image: { body: "Тип степного скотовода рубежа средней и поздней бронзы. Не скиф и не киммериец: те ярлыки — железный век.", facts: facts([["Срубная общность — археологический, не этнический ярлык.", "known"]]) },
        clothing: { body: "Шерсть и кожа. Звериный стиль скифов сюда рано.", facts: facts([["Ткань не сохранилась.", "unknown"]]) },
        gear: { body: "Нож, иногда топор, узда. Колесница/повозка — транспорт стада, не гонка.", facts: facts([["Повозки степной бронзы известны.", "inferred"]]) },
        life: { body: "Сезонная подвижность, курганный обряд, поселения у воды.", facts: facts([["Курганы — массовый тип памятников.", "known"]]) },
        language: { body: "Часто предполагают ранние индоиранские / индоевропейские диалекты степи — это научная гипотеза, не запись. Точный язык двора неизвестен.", facts: facts([["Прямых текстов нет.", "unknown"], ["Индоевропейская гипотеза для степной бронзы обсуждается.", "inferred"]]) },
        archaeology: { body: "Курганы Донца, поселения срубной общности, слой поздней катакомбы на Серебрянском.", facts: facts([["Харьковско-воронежская катакомба на Донце документирована.", "known"]]) },
      }),
    },
    {
      id: "bronze-woman", name: "Женщина степи", role: "Женщина", cultureId: "srub", yearLabel: "~2 000 до н.э.",
      summary: "Керамика, украшения, стадо. Статус читается по металлу в погребении.",
      portrait: `${img}/people/woman.jpg`, clothingIds: ["b-dress", "b-boots", "b-rings"], artifactIds: ["b-pot", "b-awl", "b-rings"],
      hotspots: [
        { id: "bw-rings", label: "Кольца", x: 52, y: 16, target: { kind: "clothing", id: "b-rings" } },
        { id: "bw-pot", label: "Сосуд", x: 40, y: 52, target: { kind: "artifact", id: "b-pot" } },
      ],
      tabs: personTabs({
        image: { body: "Погребальный костюм, вероятно, богаче повседневного.", facts: facts([["Височные кольца — известный тип.", "known"]]) },
        clothing: { body: "Шерсть, металл у висков. Цвет платья — догадка.", facts: facts([["Крой неизвестен.", "unknown"]]) },
        gear: { title: "Снаряжение", body: "Сосуд, шило. Оружие редко.", facts: facts([["Женские наборы отличаются от мужских.", "inferred"]]) },
        life: { body: "Молочное, шерсть, дети, перекочёвка.", facts: facts([["Скотоводство — основа.", "known"]]) },
        language: { body: "Точный язык неизвестен.", facts: facts([["Нет текстов.", "unknown"]]) },
        archaeology: { body: "Женские погребения курганов Донца.", facts: facts([["Погребение ≠ повседневность.", "inferred"]]) },
      }),
    },
    {
      id: "bronze-smith", name: "Литейщик", role: "Ремесленник", cultureId: "srub", yearLabel: "~2 000 до н.э.",
      summary: "Малая бронза: ножи, шилья, украшения. Не завод.",
      portrait: `${img}/people/smith.jpg`, clothingIds: ["b-wrap", "b-pants", "b-boots", "b-belt"], artifactIds: ["b-awl", "b-knife", "b-axe"],
      hotspots: [
        { id: "bs-axe", label: "Топор", x: 30, y: 48, target: { kind: "artifact", id: "b-axe" } },
      ],
      tabs: personTabs({
        image: { body: "Металл в степи — навык и обмен сырьём. Оловянная бронза требует сетей.", facts: facts([["Литьё бронзы на поселениях фиксируется.", "inferred"]]) },
        clothing: { body: "Рабочая шерсть, копоть. Парадных доспехов нет.", facts: facts([["Доспех бронзы здесь не типичен.", "known"]]) },
        gear: { title: "Снаряжение", body: "Тигель, льячка, литейная форма. На экране — тип.", facts: facts([["Формы известны по аналогиям.", "inferred"]]) },
        life: { body: "Ремесло внутри скотоводческого мира, не отдельный «цех города».", facts: facts([["Поселения бронзы на Донце есть, но редки относительно курганов.", "known"]]) },
        language: { body: "Точный язык неизвестен.", facts: facts([["Неизвестно.", "unknown"]]) },
        archaeology: { body: "Шлак, обломки тиглей, готовые изделия.", facts: facts([["Полный цех редко сохраняется.", "inferred"]]) },
      }),
    },
  ],
  buildings: [
    { id: "camp", name: "Стоянка", summary: "Жилище и загон.", body: "Сруб в могиле — обряд, не обязательно архитектура дома. Дом — дерево и камыш.", facts: [f("Связь названия «срубная» с жилым срубом не прямая.", "inferred")], image: `${img}/world.jpg`, x: 42, y: 46 },
    { id: "wagon", name: "Повозка", summary: "Колёсный транспорт.", body: "Тяжёлая повозка степной бронзы. Боевая колесница ближневосточного типа не доказана для каждого стана.", facts: [f("Колесо и упряжь в степной бронзе известны.", "inferred")], image: `${img}/hero.jpg`, x: 22, y: 52 },
    { id: "herd", name: "Стадо", summary: "Крупный и мелкий рогатый скот, лошадь.", body: "Кости животных — основной источник по хозяйству.", facts: [f("Скотоводство — экономическая основа.", "known")], image: `${img}/hero.jpg`, x: 72, y: 50 },
    { id: "kurgan", name: "Курган", summary: "Могила на горизонте.", body: "Курганный ландшафт Донбасса складывается именно в эпохи ямной — катакомбной — срубной.", facts: [f("Курганы — массовый памятник региона.", "known")], image: `${img}/map.jpg`, x: 80, y: 28 },
  ],
  worldHotspots: [
    { id: "camp", label: "Стоянка", x: 42, y: 46, kind: "spot" },
    { id: "people", label: "Люди", x: 50, y: 54, kind: "route", to: "/people" },
    { id: "wagon", label: "Повозка", x: 22, y: 52, kind: "spot" },
    { id: "herd", label: "Стадо", x: 72, y: 50, kind: "spot" },
    { id: "kurgan", label: "Курган", x: 80, y: 28, kind: "spot" },
    { id: "cloth", label: "Одежда", x: 60, y: 40, kind: "route", to: "/clothing" },
    { id: "gear", label: "Металл", x: 30, y: 36, kind: "route", to: "/artifacts" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 64, kind: "river", note: "Вода и зимние стоянки." },
    { id: "kurgans", name: "Курганная степь", x: 70, y: 40, kind: "steppe", note: "Могильник как ландшафт." },
    { id: "settlement", name: "Поселение (тип)", x: 40, y: 48, kind: "settlement", note: "Реже курганов, но есть." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Пыль стада", lines: ["Выгон", "Дым", "Курганы в дымке"] },
    morning: { name: "Утро", title: "Узда и котелок", lines: ["Доят", "Чинят колесо", "Литьё"] },
    day: { name: "День", title: "Пастьба", lines: ["Степь", "Нож у пояса", "Горизонт"] },
    evening: { name: "Вечер", title: "Костёр стана", lines: ["Мясо не каждый день", "Песни неизвестны", "Звёзды"] },
    night: { name: "Ночь", title: "Караул у овец", lines: ["Волки", "Ветер", "Курган чёрный"] },
  }),
  languages: [{ id: "ie", name: "Предположительно индоевропейская речь", lineage: ["степная бронза", "гипотеза, не словарь"], sample: { script: "*h₁éḱwos ?", meaning: "иллюстрация праформы «конь» — не надпись 2000 до н.э.", note: "Звёздочка = реконструкция. Точный язык двора неизвестен." }, certainty: "inferred" }],
  languageDisclaimer: "Язык степной бронзы Донца прямо не засвидетельствован. Индоевропейская атрибуция — гипотеза широкого ареала, не подпись под сосудом.",
  materials: [
    { id: "bronze", name: "Бронза", note: "Ножи, шилья, украшения.", image: plate },
    { id: "wool", name: "Шерсть", note: "Главная ткань скотоводов.", image: plate },
    { id: "clay", name: "Керамика", note: "Срубные банки и горшки.", image: plate },
    { id: "bone", name: "Кость", note: "Псалии, орудия.", image: plate },
  ],
  sources: [
    { title: "Санжаров С. Н. Поселения неолита — ранней бронзы Северского Донца", href: "https://www.academia.edu/49552190" },
    { title: "Шрамко Б. А. Древности Северского Донца — раздел бронзы", href: "http://kronk.spb.ru/library/shramko-ba-1962.htm" },
    { title: "Серебрянское поселение (катакомбный слой)", href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D1%80%D0%B5%D0%B1%D1%80%D1%8F%D0%BD%D1%81%D0%BA%D0%BE%D0%B5_%D0%BC%D0%BD%D0%BE%D0%B3%D0%BE%D1%81%D0%BB%D0%BE%D0%B9%D0%BD%D0%BE%D0%B5_%D0%BF%D0%BE%D1%81%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5_%D0%BD%D0%B0_%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%BE%D0%BC_%D0%94%D0%BE%D0%BD%D1%86%D0%B5" },
  ],
  sites: [
    { name: "Курганы Подонцовья", note: "Катакомбные и срубные насыпи — основной фонд.", certainty: "known" },
    { name: "Серебрянское", note: "Позднекатакомбный слой на поселении.", certainty: "known" },
  ],
  religion: [f("Курганный обряд, иногда сруб в яме, сосуды у тела. Имена богов неизвестны.", "inferred")],
  economy: [f("Скотоводство, металл через обмен, керамика, ограниченное земледелие.", "known")],
  activities: ["Пастьба", "Литьё", "Повозка", "Курган", "Керамика"],
  nature: [
    { name: "Степь", note: "Открытый горизонт и курганная гряда.", image: `${img}/map.jpg` },
    { name: "Стадо", note: "Крупный и мелкий рогатый скот, лошадь.", image: `${img}/hero.jpg` },
    { name: "Курганы", note: "Могильный ландшафт складывается в ямной — катакомбной — срубной эпохах.", image: `${img}/map.jpg` },
    { name: "Река", note: "Зимние стоянки у воды.", image: `${img}/world.jpg` },
  ],
};
