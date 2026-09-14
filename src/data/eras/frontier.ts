import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/frontier";
const plate = `${img}/artifacts.jpg`;

export const frontierEra: Era = {
  id: "frontier",
  music: ERA_MUSIC.frontier,
  year: 1500,
  date: "~1500 н.э.",
  label: "1500",
  title: "Дикое поле",
  subtitle: "Около 1500 года",
  kicker: "Донбасс",
  description:
    "Позднее Средневековье. После Орды — Крымское ханство, ногаи, редкие пути купцов и сторожи. Это не казацкая эпоха: зимовья ещё не стали системой заселения.",
  period: "Дикое поле · позднее Средневековье",
  environment: "Почти пустая степь, речные броды, татарский наезд, редкий острожек. Границ империй на нашей карте нет как современных линий.",
  homeLead: "Пограничье, где опаснее жить, чем пахать. Казаков как сложившегося сословия ещё нет.",
  peopleTitle: "Люди Поля",
  peopleLead: "Ногайский или крымский всадник, сторож, купец. Не переносим сюда сечь XIX века.",
  clothingLead: "Степной кафтан 1500 года и простой плащ сторожа. Не черкеска и не жупан барокко.",
  worldTitle: "Сторожа у реки",
  worldLead: "Малый частокол, не крепость Петра. Купеческий след на горизонте.",
  mapTitle: "Поле без черты",
  mapKicker: "Карта · ~1500",
  quote: "Дикое поле — имя страха и пути. Люди здесь есть, но их мало, и они разные.",
  heroImage: `${img}/hero.jpg`, worldImage: `${img}/world.jpg`, mapImage: `${img}/map.jpg`,
  materialsImage: plate, artifactsPlate: plate, tint: "oklch(0.44 0.04 80)",
  sound: { wind: 0.28, water: 0.08, fire: 0.06, animals: 0.06, work: 0.02, horses: 0.12, industrial: 0, urban: 0, birds: 0.05 },
  cultures: {
    tatar: { name: "Крым / ногаи", short: "Степные юрты", summary: "Крымское ханство и ногайские орды используют Поле как путь набега и кочевья. Это политическое пространство, не «татары = один народ на все дворы»." },
    watch: { name: "Сторожи", short: "Пограничье", summary: "Редкие караулы Великого княжества / Москвы / местных ватаг. Постоянного казачьего войска ещё нет." },
    trade: { name: "Купеческий путь", short: "Обмен", summary: "Соль, рыба, полон, скот. Регулярного города нет." },
  },
  clothing: [
    { id: "f-kaftan", name: "Степной кафтан", slot: "outer", material: "Шерсть, хлопок", purpose: "Езда", context: "Крымско-ногайский крой рубежа XV–XVI вв. Не османский дворцовый.", analogue: "Степное платье раннего Нового времени", certainty: "reconstruction", wornBy: ["front-rider"], image: `${img}/people/rider.jpg` },
    { id: "f-coat", name: "Суконный кафтан", slot: "outer", material: "Сукно", purpose: "Сторожа", context: "Простая одежда пограничника. Не мундир.", analogue: "Восточноевропейское пограничье ок. 1500", certainty: "reconstruction", wornBy: ["front-watch"], image: `${img}/people/watch.jpg` },
    { id: "f-dress", name: "Платье", slot: "dress", material: "Шерсть", purpose: "Женская одежда степи", context: "Крымско-ногайский женский тип, не украинский строй XIX в.", analogue: "Степные аналогии XVI в.", certainty: "reconstruction", wornBy: ["front-woman"], image: `${img}/people/woman.jpg` },
    { id: "f-pants", name: "Штаны", slot: "pants", material: "Шерсть", purpose: "Езда", context: "Покрой степной.", analogue: "Раннее Новое время степи", certainty: "inferred", wornBy: ["front-rider", "front-watch", "front-merchant"] },
    { id: "f-boots", name: "Сапоги", slot: "footwear", material: "Кожа", purpose: "Степь", context: "Реконструкция.", analogue: "Кожаные находки и изображения", certainty: "reconstruction", wornBy: ["front-rider", "front-watch", "front-merchant", "front-woman"] },
    { id: "f-coat-m", name: "Дорожный кафтан", slot: "outer", material: "Сукно", purpose: "Путь купца", context: "Скромно. Не богатый гость XVII в.", analogue: "Купеческий костюм ок. 1500", certainty: "reconstruction", wornBy: ["front-merchant"], image: `${img}/people/merchant.jpg` },
  ],
  artifacts: [
    { id: "f-bow", name: "Лук", period: "ок. 1500", material: "Дерево, кость, сухожилие", function: "Главное оружие всадника", context: "Огнестрельное оружие уже существует в мире, но лук в степи ещё держится.", analogue: "Крымско-ногайские комплексы", certainty: "inferred", image: `${img}/objects/bow.jpg`, cultureIds: ["tatar"] },
    { id: "f-arrows", name: "Наконечники", period: "XV–XVI вв.", material: "Железо", function: "Стрельба", context: "Массовый тип.", analogue: "Степные находки", certainty: "known", image: `${img}/objects/arrows.jpg`, cultureIds: ["tatar"] },
    { id: "f-spear", name: "Копьё", period: "ок. 1500", material: "Железо, дерево", function: "Сторожа и бой", context: "Проще пищали для редкого караула.", analogue: "Пограничные комплексы", certainty: "inferred", image: `${img}/objects/spear.jpg`, cultureIds: ["watch"] },
    { id: "f-buckle", name: "Пряжка", period: "XV–XVI вв.", material: "Бронза, железо", function: "Пояс", context: "Тип степного пояса.", analogue: "Крымско-ногайские наборы", certainty: "known", image: `${img}/objects/buckle.jpg`, cultureIds: ["tatar"] },
    { id: "f-jug", name: "Кувшин", period: "ок. 1500", material: "Глина", function: "Путь, стан", context: "Бытовая керамика.", analogue: "Позднесредневековая керамика степи", certainty: "inferred", image: `${img}/objects/jug.jpg`, cultureIds: ["trade"] },
    { id: "f-beads", name: "Бусы обмена", period: "XV–XVI вв.", material: "Стекло", function: "Торговля", context: "Мелочь пути, не клад.", analogue: "Торговые находки Поля", certainty: "inferred", image: `${img}/objects/beads.jpg`, cultureIds: ["trade"] },
  ],
  people: [
    {
      id: "front-rider", name: "Степной всадник", role: "Крым / ногаи", cultureId: "tatar", yearLabel: "~1500",
      summary: "Наезд, кочевье, разведка. Не «враг навсегда» и не казак.",
      portrait: `${img}/people/rider.jpg`, clothingIds: ["f-kaftan", "f-pants", "f-boots"], artifactIds: ["f-bow", "f-arrows", "f-buckle"],
      hotspots: [
        { id: "fr-kaftan", label: "Кафтан", x: 50, y: 34, target: { kind: "clothing", id: "f-kaftan" } },
        { id: "fr-bow", label: "Лук", x: 22, y: 44, target: { kind: "artifact", id: "f-bow" } },
      ],
      tabs: personTabs({
        image: { body: "Крымское ханство и ногайские орды. Этническая смесь степи. Не османский янычар.", facts: facts([["Крымское ханство — политический факт XV–XVIII вв.", "known"], ["Имя этого всадника неизвестно.", "unknown"]]) },
        clothing: { body: "Кафтан, штаны, сапоги, лук.", facts: facts([["Черкеска XIX в. — анахронизм.", "known"]]) },
        gear: { body: "Лук ещё важен. Сабля. Пищаль возможна, не обязательна в каждом кадре.", facts: facts([["Огнестрел в степи 1500 только входит.", "inferred"]]) },
        life: { body: "Кочевье и набег — хозяйство и политика ханства. Полоны — жестокая реальность источников.", facts: facts([["Набеги на лесостепь документированы.", "known"]]) },
        language: { body: "Кыпчакские диалекты (крымскотатарский / ногайский предки). Не турецкий дворца и не русский.", facts: facts([["Точный диалект этого всадника не записан.", "unknown"]]) },
        archaeology: { body: "Редкие комплексы; Поле археологически «пустое» относительно лесостепи.", facts: facts([["Стоянки кочевников XVI в. уловимы слабо.", "inferred"]]) },
      }),
    },
    {
      id: "front-watch", name: "Сторож", role: "Караул", cultureId: "watch", yearLabel: "~1500",
      summary: "Редкий человек на башне. Не казак Харьковского полка.",
      portrait: `${img}/people/watch.jpg`, clothingIds: ["f-coat", "f-pants", "f-boots"], artifactIds: ["f-spear", "f-arrows"],
      hotspots: [
        { id: "fw-coat", label: "Кафтан", x: 50, y: 32, target: { kind: "clothing", id: "f-coat" } },
        { id: "fw-spear", label: "Копьё", x: 72, y: 40, target: { kind: "artifact", id: "f-spear" } },
      ],
      tabs: personTabs({
        image: { body: "Караул может быть московским, литовским или местной ватагой. Не рисуем флаг.", facts: facts([["Система засечных черт к 1500 ближе к Оке, чем к Донцу.", "inferred"]]) },
        clothing: { body: "Сукно, сапоги, копьё.", facts: facts([["Мундира нет.", "known"]]) },
        gear: { body: "Копьё, лук, иногда пищаль. Не регулярная артиллерия.", facts: facts([["Огнестрел дорог и редок на малой стороже.", "inferred"]]) },
        life: { body: "Скука, страх, рыба, дым сигнала.", facts: facts([["Письменных дневников этого поста нет.", "unknown"]]) },
        language: { body: "Восточнославянская речь порубежья и/или тюркская — зависит от того, чей пост. Мы не ставим один язык на всех.", facts: facts([["Языковая ситуация смешанная.", "inferred"]]) },
        archaeology: { body: "Малые острожки плохо сохраняются. Реконструкция типа.", facts: facts([["Конкретная башня на этом кадре не раскопана.", "reconstruction"]]) },
      }),
    },
    {
      id: "front-merchant", name: "Купец пути", role: "Торговец", cultureId: "trade", yearLabel: "~1500",
      summary: "Соль, скот, ткани. Риск полона.",
      portrait: `${img}/people/merchant.jpg`, clothingIds: ["f-coat-m", "f-pants", "f-boots"], artifactIds: ["f-jug", "f-beads"],
      hotspots: [
        { id: "fm-coat", label: "Кафтан", x: 50, y: 32, target: { kind: "clothing", id: "f-coat-m" } },
      ],
      tabs: personTabs({
        image: { body: "Человек пути, не цеховой купец города.", facts: facts([["Регулярного торга-ярмарки в этой точке не доказано.", "inferred"]]) },
        clothing: { body: "Дорожный кафтан, скромно.", facts: facts([["Реконструкция.", "reconstruction"]]) },
        gear: { title: "Снаряжение", body: "Сумка, нож, вьючная лошадь.", facts: facts([["Весы и монета — редкость находки.", "inferred"]]) },
        life: { body: "Сезон, брод, договор, страх.", facts: facts([["Источники о Поле говорят о риске.", "known"]]) },
        language: { body: "Тюркские и восточнославянские слова в одном обозе правдоподобны.", facts: facts([["Язык сделки неизвестен для этой точки.", "unknown"]]) },
        archaeology: { body: "Монеты и импорт — следы пути, не карта таможни.", facts: facts([["Нет порта на среднем Донце.", "known"]]) },
      }),
    },
    {
      id: "front-woman", name: "Женщина степи", role: "Женщина", cultureId: "tatar", yearLabel: "~1500",
      summary: "Кочевье. Не казачка.",
      portrait: `${img}/people/woman.jpg`, clothingIds: ["f-dress", "f-boots"], artifactIds: ["f-jug", "f-beads"],
      hotspots: [
        { id: "fwo-dress", label: "Платье", x: 50, y: 46, target: { kind: "clothing", id: "f-dress" } },
      ],
      tabs: personTabs({
        image: { body: "Женский костюм крымско-ногайского круга. Не вышиванка.", facts: facts([["Этнографический костюм XIX в. неуместен.", "known"]]) },
        clothing: { body: "Платье, платок, скромные украшения.", facts: facts([["Крой — реконструкция.", "reconstruction"]]) },
        gear: { title: "Снаряжение", body: "Быт кочевья.", facts: facts([["Оружие не типично.", "inferred"]]) },
        life: { body: "Юрта, скот, дети.", facts: facts([["Кочевой цикл.", "inferred"]]) },
        language: { body: "Кыпчакский диалект.", facts: facts([["Не записан у этого брода.", "unknown"]]) },
        archaeology: { body: "Редкие женские комплексы позднего Средневековья степи.", facts: facts([["Материал тоньше, чем для скифов и салтова.", "inferred"]]) },
      }),
    },
  ],
  buildings: [
    { id: "watch", name: "Сторожа", summary: "Малый частокол.", body: "Не бастион и не казачья крепость XVII–XVIII вв.", facts: [f("Каменная крепость на этом кадре не доказана.", "unknown")], image: `${img}/world.jpg`, x: 36, y: 40 },
    { id: "track", name: "Шлях", summary: "Путь обоза.", body: "Колея в траве, не почтовый тракт.", facts: [f("Точный коридор неизвестен.", "unknown")], image: `${img}/hero.jpg`, x: 70, y: 48 },
    { id: "river", name: "Река", summary: "Брод, рыба, опасность.", body: "Донец — ориентир в пустом поле.", facts: [f("Броды важнее пристаней.", "inferred")], image: `${img}/map.jpg`, x: 56, y: 78 },
  ],
  worldHotspots: [
    { id: "watch", label: "Сторожа", x: 36, y: 40, kind: "spot" },
    { id: "people", label: "Люди", x: 50, y: 56, kind: "route", to: "/people" },
    { id: "track", label: "Шлях", x: 70, y: 48, kind: "spot" },
    { id: "cloth", label: "Одежда", x: 62, y: 36, kind: "route", to: "/clothing" },
    { id: "gear", label: "Оружие", x: 24, y: 34, kind: "route", to: "/artifacts" },
    { id: "river", label: "Река", x: 56, y: 78, kind: "spot" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 64, kind: "river", note: "Ось Поля." },
    { id: "steppe", name: "Дикое поле", x: 68, y: 48, kind: "steppe", note: "Не государство. Пространство риска." },
    { id: "crimea", name: "Крымский шлях", x: 80, y: 78, kind: "route", note: "Направление набегов — схема." },
    { id: "watch", name: "Сторожа (тип)", x: 38, y: 36, kind: "settlement", note: "Редкие посты, не линия крепостей." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Дым сигнала?", lines: ["Дозор", "Туман", "Пустота"] },
    morning: { name: "Утро", title: "Шлях", lines: ["Обоз", "Пыль", "Кони"] },
    day: { name: "День", title: "Поле", lines: ["Ветер", "Редкий всадник", "Река"] },
    evening: { name: "Вечер", title: "Сторожа", lines: ["Огонь", "Страх", "Рыба"] },
    night: { name: "Ночь", title: "Тишина", lines: ["Собака", "Степь", "Караул"] },
  }),
  languages: [
    { id: "kipchak", name: "Кыпчакские диалекты", lineage: ["половецкое наследие", "крымскотатарский и ногайский круг степи"], sample: { script: "yol · suv", meaning: "«дорога / шлях» · «вода» — ключевая лексика переправ и шляхов", note: "Степные тюркские идиомы Поля не были единой канцелярской нормой." }, certainty: "inferred" },
    { id: "east-slavic", name: "Восточнославянская речь порубежья", lineage: ["ранние украинские и южнорусские говоры", "язык казачьих сторож и слобод"], sample: { script: "сторожа · шлях · сакма", meaning: "«дозорный пост», «степной путь», «конный след орды»", note: "Термины полевой службы по росписям сторож на Донце XVI века." }, certainty: "known" },
  ],
  languageDisclaimer: "Около 1500 года в Поле звучали кыпчакские диалекты и восточнославянская речь порубежья. Современный русский или украинский литературный язык сюда не ставим.",
  materials: [
    { id: "wool", name: "Сукно и шерсть", note: "Кафтаны.", image: plate },
    { id: "iron", name: "Железо", note: "Наконечники, копья.", image: plate },
    { id: "leather", name: "Кожа", note: "Сапоги, сбруя.", image: plate },
  ],
  sources: [
    { title: "Северский Донец — исторический очерк", href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%94%D0%BE%D0%BD%D0%B5%D1%86" },
  ],
  sites: [{ name: "Дикое поле", note: "Историческое имя пространства, не административная единица.", certainty: "inferred" }],
  religion: [f("Ислам в крымско-ногайской среде, православие у части порубежников. Для конкретного двора не рисуем храм, которого нет.", "inferred")],
  economy: [f("Кочевье, набег, редкий торг, рыба. Пашня почти не держится.", "inferred")],
  activities: ["Дозор", "Шлях", "Кочевье", "Река"],
  nature: [
    { name: "Пустая степь", note: "Людей мало. Страх и путь.", image: `${img}/hero.jpg` },
    { name: "Броды", note: "Донец — ориентир в Поле.", image: `${img}/map.jpg` },
    { name: "Шлях", note: "Колея в траве, не почтовый тракт.", image: `${img}/world.jpg` },
  ],
};
