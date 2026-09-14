import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/industry";
const plate = `${img}/artifacts.jpg`;

export const industryEra: Era = {
  id: "industry",
  music: ERA_MUSIC.industry,
  year: 1800,
  date: "~1800 н.э.",
  label: "1800",
  title: "Подонье у порога машин",
  subtitle: "Около 1800 года",
  kicker: "Донбасс",
  description:
    "Начало индустриализации. Луганский литейный завод (1795, Карл Гаскойн), разведка угля, ещё сельский край со слободами. Это не Юзовка 1900 года.",
  period: "Индустриализация · завод и слобода",
  environment: "Деревянные слободы, одна кирпичная труба завода, грунтовая дорога, река. Уголь уже знают, шахт-гигантов нет.",
  homeLead: "Промышленность только входит. Поле ещё важнее цеха.",
  peopleTitle: "Литейщик и поселянин",
  peopleLead: "Мастеровой казённого завода и крестьянин слободы. Не пролетарий 1905 года.",
  clothingLead: "Кафтан / сюртук раннего XIX века, платок, рабочая куртка у горна. Не кепка шахтёра 1900-х как единственный тип.",
  worldTitle: "Слобода у завода",
  worldLead: "Луганский завод — якорь. На среднем Донце картина скромнее: разведка угля, хутора, тракт.",
  mapTitle: "Завод и слободы",
  mapKicker: "Карта · ~1800",
  quote: "Уголь уже назван. Машина ещё редка. Край стоит между плугом и домной.",
  heroImage: `${img}/hero.jpg`, worldImage: `${img}/world.jpg`, mapImage: `${img}/map.jpg`,
  materialsImage: plate, artifactsPlate: plate, tint: "oklch(0.42 0.04 70)",
  sound: { wind: 0.12, water: 0.08, fire: 0.06, animals: 0.08, work: 0.14, horses: 0.08, industrial: 0.08, urban: 0.02, birds: 0.06 },
  cultures: {
    foundry: { name: "Казённый завод", short: "Луганск", summary: "Луганский литейный завод основан в 1795 по проекту Карла Гаскойна. Пушки, ядра, железо. Работные люди — не свободный пролетариат полностью." },
    peasant: { name: "Поселяне", short: "Слободы", summary: "Сельское большинство края. Слободская Украина / Екатеринославская губерния — административная рамка, границы не рисуем как современные." },
  },
  clothing: [
    { id: "i-work", name: "Рабочая куртка", slot: "outer", material: "Сукно, холст", purpose: "Горн и двор завода", context: "Ок. 1800, не спецовка XX в.", analogue: "Казённые заводы Российской империи", certainty: "reconstruction", wornBy: ["ind-founder"], image: `${img}/people/founder.jpg` },
    { id: "i-coat", name: "Свита / кафтан", slot: "outer", material: "Сукно", purpose: "Сельский двор", context: "Ранний XIX в., не вышиванка-открытка.", analogue: "Слобожанский быт", certainty: "reconstruction", wornBy: ["ind-peasant"], image: `${img}/people/peasant.jpg` },
    { id: "i-dress", name: "Юбка и рубаха", slot: "dress", material: "Лён, шерсть", purpose: "Женская одежда слободы", context: "Без пышного «национального» комплекта конца XIX в.", analogue: "Сельский костюм ок. 1800", certainty: "reconstruction", wornBy: ["ind-woman"], image: `${img}/people/woman.jpg` },
    { id: "i-pants", name: "Штаны", slot: "pants", material: "Холст, сукно", purpose: "Работа", context: "Простые.", analogue: "Быт ок. 1800", certainty: "inferred", wornBy: ["ind-founder", "ind-peasant"] },
    { id: "i-boots", name: "Сапоги / постолы", slot: "footwear", material: "Кожа", purpose: "Грязь тракта", context: "Реконструкция.", analogue: "Сельская обувь", certainty: "reconstruction", wornBy: ["ind-founder", "ind-peasant", "ind-woman"] },
    { id: "i-cap", name: "Картуз / шапка", slot: "headwear", material: "Сукно, мех", purpose: "Двор и цех", context: "Не каска шахтёра.", analogue: "Ранний XIX в.", certainty: "reconstruction", wornBy: ["ind-founder", "ind-peasant"] },
  ],
  artifacts: [
    { id: "i-pig", name: "Чушка чугуна", period: "ок. 1800", material: "Чугун", function: "Продукт завода", context: "Литьё пушек и ядер — госзаказ.", analogue: "Луганский завод", certainty: "known", image: `${img}/objects/pig.jpg`, cultureIds: ["foundry"] },
    { id: "i-ladle", name: "Льячка", period: "ок. 1800", material: "Железо", function: "Литьё", context: "Ручной цех, не конвейер.", analogue: "Литейное дело империи", certainty: "inferred", image: `${img}/objects/ladle.jpg`, cultureIds: ["foundry"] },
    { id: "i-coal", name: "Уголь", period: "конец XVIII — нач. XIX вв.", material: "Каменный уголь", function: "Топливо, разведка", context: "Месторождения уже известны; промышленная добыча ещё штучная.", analogue: "Разведки Донбасса", certainty: "known", image: `${img}/objects/coal.jpg`, cultureIds: ["foundry"] },
    { id: "i-compass", name: "Бур / компас съёмки", period: "ок. 1800", material: "Латунь, сталь", function: "Разведка недр и тракта", context: "Инженер Гаскойна и горные офицеры.", analogue: "Горное ведомство", certainty: "inferred", image: `${img}/objects/compass.jpg`, cultureIds: ["foundry"] },
    { id: "i-brick", name: "Кирпич", period: "ок. 1800", material: "Глина", function: "Заводская кладка", context: "Кирпич ещё метка казённого строительства.", analogue: "Луганский завод", certainty: "inferred", image: `${img}/objects/brick.jpg`, cultureIds: ["foundry"] },
    { id: "i-sickle", name: "Серп", period: "ок. 1800", material: "Железо", function: "Пашня", context: "Большинство людей всё ещё в поле.", analogue: "Сельский быт", certainty: "known", image: `${img}/objects/sickle.jpg`, cultureIds: ["peasant"] },
  ],
  people: [
    {
      id: "ind-founder", name: "Литейщик", role: "Мастеровой", cultureId: "foundry", yearLabel: "~1800",
      summary: "Казённый завод. Сажа и чугун. Не шахтёр Юзовки.",
      portrait: `${img}/people/founder.jpg`, clothingIds: ["i-work", "i-pants", "i-boots", "i-cap"], artifactIds: ["i-pig", "i-ladle", "i-brick"],
      hotspots: [
        { id: "if-cap", label: "Шапка", x: 50, y: 10, target: { kind: "clothing", id: "i-cap" } },
        { id: "if-coat", label: "Куртка", x: 50, y: 36, target: { kind: "clothing", id: "i-work" } },
      ],
      tabs: personTabs({
        image: { body: "Работный человек Луганского завода или подобного очага. Статус — между крестьянином и мастером, не профсоюз 1905-го.", facts: facts([["Луганский завод основан в 1795 году.", "known"]]) },
        clothing: { body: "Грубая куртка, картуз, сапоги.", facts: facts([["Каска и респиратор — анахронизм.", "known"]]) },
        gear: { title: "Снаряжение", body: "Льячка, крючья, форма. Тяжёлый ручной труд.", facts: facts([["Паровой молот ещё не норма этого двора.", "inferred"]]) },
        life: { body: "Казённая слобода при заводе, пайка, церковь, кабак.", facts: facts([["Быт заводских слобод описан источниками империи.", "inferred"]]) },
        language: { body: "Русская канцелярия завода + украинские/южнорусские говоры двора. Двуязычие правдоподобно.", facts: facts([["Заводская бумага — русский канцелярит.", "known"]]) },
        archaeology: { body: "Корпуса завода, шлак, пушки в арсеналах. Это уже история документов.", facts: facts([["Завод — сохранившийся якорь памяти.", "known"]]) },
      }),
    },
    {
      id: "ind-peasant", name: "Поселянин", role: "Земледелец", cultureId: "peasant", yearLabel: "~1800",
      summary: "Большинство края всё ещё пашет.",
      portrait: `${img}/people/peasant.jpg`, clothingIds: ["i-coat", "i-pants", "i-boots", "i-cap"], artifactIds: ["i-sickle", "i-coal"],
      hotspots: [
        { id: "ip-coat", label: "Свита", x: 50, y: 34, target: { kind: "clothing", id: "i-coat" } },
        { id: "ip-sickle", label: "Серп", x: 28, y: 50, target: { kind: "artifact", id: "i-sickle" } },
      ],
      tabs: personTabs({
        image: { body: "Слобожанин. Уголь может быть ему известен как «земляной уголь» в овраге, не как зарплата.", facts: facts([["Сельское большинство края ок. 1800 несомненно.", "known"]]) },
        clothing: { body: "Свита, холст. Без этнографического карнавала.", facts: facts([["Реконструкция.", "reconstruction"]]) },
        gear: { title: "Орудия", body: "Серп, соха, воз.", facts: facts([["Железная соха ещё не везде.", "inferred"]]) },
        life: { body: "Поле, скот, ярмарка, рекрутчина.", facts: facts([["Рекрутская повинность империи — факт.", "known"]]) },
        language: { body: "Слободские говоры.", facts: facts([["Не литературный стандарт.", "inferred"]]) },
        archaeology: { body: "Усадьбы, церкви, кладбища.", facts: facts([["Письменность уже гуще археологии.", "known"]]) },
      }),
    },
    {
      id: "ind-woman", name: "Женщина слободы", role: "Женщина", cultureId: "peasant", yearLabel: "~1800",
      summary: "Двор важнее цеха. Заводская женщина — ещё редкость.",
      portrait: `${img}/people/woman.jpg`, clothingIds: ["i-dress", "i-boots"], artifactIds: ["i-sickle", "i-brick"],
      hotspots: [
        { id: "iw-dress", label: "Одежда", x: 50, y: 46, target: { kind: "clothing", id: "i-dress" } },
      ],
      tabs: personTabs({
        image: { body: "Сельский женский труд. Не работница мартена.", facts: facts([["Женский фабричный труд массово — позже.", "known"]]) },
        clothing: { body: "Рубаха, юбка, платок.", facts: facts([["Открыточный строй — позже.", "known"]]) },
        gear: { title: "Снаряжение", body: "Серп, прялка, ведра.", facts: facts([["Быт двора.", "inferred"]]) },
        life: { body: "Огород, дети, церковь, ярмарка.", facts: facts([["Церковный приход — рамка жизни.", "inferred"]]) },
        language: { body: "Слободские говоры.", facts: facts([["Грамотность невысока.", "inferred"]]) },
        archaeology: { body: "Кладбища и усадьбы.", facts: facts([["Имена иногда в метриках.", "known"]]) },
      }),
    },
  ],
  buildings: [
    { id: "foundry", name: "Завод", summary: "Кирпич и труба.", body: "Луганский литейный — редкий якорь. Не панорама 1900 года.", facts: [f("Завод основан в 1795 г.", "known")], image: `${img}/hero.jpg`, x: 28, y: 40 },
    { id: "houses", name: "Слобода", summary: "Деревянные дома.", body: "Большинство жилья — не кирпичный посёлок компании Юза.", facts: [f("Сельская застройка преобладает.", "known")], image: `${img}/world.jpg`, x: 52, y: 50 },
    { id: "road", name: "Тракт", summary: "Воз и грязь.", body: "Железной дороги нет (ей ещё десятилетия).", facts: [f("Железная дорога в Донбассе — вторая половина XIX в.", "known")], image: `${img}/hero.jpg`, x: 70, y: 56 },
    { id: "pit", name: "Разведка угля", summary: "Яма, не шахта-гигант.", body: "Дудки и мелкие копи. Конный ворот возможен.", facts: [f("Промышленный уголь Донбасса разворачивается позже.", "known")], image: plate, x: 18, y: 52 },
  ],
  worldHotspots: [
    { id: "foundry", label: "Завод", x: 28, y: 40, kind: "spot" },
    { id: "people", label: "Люди", x: 50, y: 56, kind: "route", to: "/people" },
    { id: "houses", label: "Слобода", x: 52, y: 50, kind: "spot" },
    { id: "pit", label: "Уголь", x: 18, y: 52, kind: "spot" },
    { id: "road", label: "Тракт", x: 70, y: 56, kind: "spot" },
    { id: "cloth", label: "Одежда", x: 62, y: 38, kind: "route", to: "/clothing" },
    { id: "gear", label: "Вещи", x: 34, y: 32, kind: "route", to: "/artifacts" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 64, kind: "river", note: "Всё ещё ось края." },
    { id: "lugansk", name: "Луганский завод (зона)", x: 58, y: 48, kind: "industry", note: "1795. Точка схемы условна." },
    { id: "coal", name: "Разведки угля", x: 40, y: 56, kind: "industry", note: "Известны, не освоены как в 1900." },
    { id: "steppe", name: "Слободы", x: 30, y: 30, kind: "settlement", note: "Сельское большинство." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Дым трубы", lines: ["Горн", "Петухи", "Туман"] },
    morning: { name: "Утро", title: "Смена и поле", lines: ["Литейка", "Серп", "Воз"] },
    day: { name: "День", title: "Чугун и грязь", lines: ["Льячка", "Тракт", "Река"] },
    evening: { name: "Вечер", title: "Слобода", lines: ["Кабак", "Печь", "Колокол"] },
    night: { name: "Ночь", title: "Угли завода", lines: ["Караул", "Собаки", "Тишина поля"] },
  }),
  languages: [{ id: "mixed", name: "Говоры двора и язык бумаги", lineage: ["слободские восточнославянские говоры", "русский канцелярит завода"], sample: { script: "чугун · варница · уряд", meaning: "слова двух сфер — двор и бумага", note: "Не «все говорили по-русски» как сегодняшняя норма." }, certainty: "inferred" }],
  languageDisclaimer: "Двор говорил слободскими говорами. Бумага завода — по-русски. Не утверждаем, что «в 1800 здесь говорили на современном русском».",
  materials: [
    { id: "iron", name: "Чугун", note: "Продукт завода.", image: plate },
    { id: "coal", name: "Уголь", note: "Ещё разведка.", image: plate },
    { id: "brick", name: "Кирпич", note: "Казённая кладка.", image: plate },
    { id: "linen", name: "Холст", note: "Сельская одежда.", image: plate },
  ],
  sources: [
    { title: "История Луганского края (завод, соль, заселение)", href: "https://lg.archives.gov.ua/download/2017/luhansk_history.pdf" },
    { title: "Северский Донец", href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%94%D0%BE%D0%BD%D0%B5%D1%86" },
  ],
  sites: [
    { name: "Луганский литейный завод", note: "Основан в 1795 г. Карлом Гаскойном.", certainty: "known" },
  ],
  religion: [f("Православие приходское. Иностранные мастера завода могли быть иного исповедания.", "inferred")],
  economy: [f("Пашня + казённое литьё + разведка угля. Индустрия точечная.", "known")],
  activities: ["Литьё", "Пашня", "Тракт", "Разведка угля"],
  nature: [
    { name: "Слобода", note: "Деревянный край ещё главнее цеха.", image: `${img}/world.jpg` },
    { name: "Труба завода", note: "Луганский литейный — якорь, не весь средний Донец.", image: `${img}/hero.jpg` },
    { name: "Тракт", note: "Грунтовая дорога, не железная магистраль 1900-го.", image: `${img}/map.jpg` },
    { name: "Уголь", note: "Уже назван, ещё штучный.", image: plate },
  ],
};
