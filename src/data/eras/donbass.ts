import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/donbass";
const plate = `${img}/artifacts.jpg`;

export const donbassEra: Era = {
  id: "donbass",
  music: ERA_MUSIC.donbass,
  year: 1900,
  date: "~1900 н.э.",
  label: "1900",
  title: "Индустриальный Донбасс",
  subtitle: "Около 1900 года",
  kicker: "Донбасс",
  description:
    "Юзовка, шахты, заводы, железная дорога. Многонациональный рабочий край: украинцы, русские, евреи, греки, британские инженеры. Дым — не метафора.",
  period: "Индустриальный Донбасс",
  environment: "Копры, кирпичные цеха, паровоз, грязь улиц, бараки и доходные дома. Степь ещё видна за трубами.",
  homeLead: "Здесь уже не зимовье. Здесь смена, гудок и уголь.",
  peopleTitle: "Люди смены",
  peopleLead: "Шахтёр, работница, железнодорожник. Типы посёлка, не портреты Юза и Горького.",
  clothingLead: "Кепка, пиджак, платок, кирза. Не каска СССР и не сюртук 1800-го.",
  worldTitle: "Юзовка и копь",
  worldLead: "Компанейский посёлок New Russia Company (Юз, 1869) к 1900 — индустриальный организм. Реконструкция типа, не один двор.",
  mapTitle: "Рельсы и копи",
  mapKicker: "Карта · ~1900",
  quote: "Донбасс как имя рождается из угля и рельса. Люди съехались сюда работать.",
  heroImage: `${img}/hero.jpg`, worldImage: `${img}/world.jpg`, mapImage: `${img}/map.jpg`,
  materialsImage: plate, artifactsPlate: plate, tint: "oklch(0.38 0.04 50)",
  sound: { wind: 0.08, water: 0.02, fire: 0.04, animals: 0.02, work: 0.12, horses: 0.04, industrial: 0.28, urban: 0.12, birds: 0.01 },
  cultures: {
    miners: { name: "Горнорабочие", short: "Шахта", summary: "Многонациональный пролетариат Донбасса. Украинское село рядом, но посёлок говорит смеси говоров." },
    town: { name: "Посёлок завода", short: "Юзовка", summary: "Компанейский город: бараки, церковь, лавка, трактир, иногда школа." },
  },
  clothing: [
    { id: "d-jacket", name: "Пиджак / куртка", slot: "outer", material: "Сукно, сажа", purpose: "Смена и улица", context: "1900, не ватник 1940-х.", analogue: "Фото рабочих Юзовки", certainty: "inferred", wornBy: ["don-miner", "don-rail"], image: `${img}/people/miner.jpg` },
    { id: "d-dress", name: "Рабочее платье", slot: "dress", material: "Хлопок, шерсть", purpose: "Фабрика и дом", context: "Платок, длинное платье. Не спецовка СССР.", analogue: "Женский труд Донбасса ок. 1900", certainty: "reconstruction", wornBy: ["don-woman"], image: `${img}/people/woman.jpg` },
    { id: "d-pants", name: "Брюки", slot: "pants", material: "Сукно", purpose: "Смена", context: "Простые.", analogue: "Фото эпохи", certainty: "inferred", wornBy: ["don-miner", "don-rail"] },
    { id: "d-boots", name: "Сапоги", slot: "footwear", material: "Кожа", purpose: "Грязь и рельс", context: "Не резиновые сапоги середины XX в. как единственный тип.", analogue: "Быт посёлка", certainty: "inferred", wornBy: ["don-miner", "don-rail", "don-woman"] },
    { id: "d-cap", name: "Картуз", slot: "headwear", material: "Сукно", purpose: "Улица и шахта", context: "Лампа может быть масляной / карбидной, не каска.", analogue: "Фото шахтёров 1900", certainty: "known", wornBy: ["don-miner", "don-rail"], image: `${img}/objects/cap.jpg` },
    { id: "d-kerchief", name: "Платок", slot: "headwear", material: "Хлопок", purpose: "Женский убор", context: "Массовый тип.", analogue: "Фото работниц", certainty: "known", wornBy: ["don-woman"] },
  ],
  artifacts: [
    { id: "d-lamp", name: "Лампочка шахтёра", period: "ок. 1900", material: "Металл, стекло, масло/карбид", function: "Свет в забое", context: "Не аккумуляторный налобник.", analogue: "Горное дело Донбасса", certainty: "known", image: `${img}/objects/lamp.jpg`, cultureIds: ["miners"] },
    { id: "d-coal", name: "Уголь", period: "ок. 1900", material: "Антрацит / каменный уголь", function: "Топливо империи и Европы", context: "Донбасс — один из главных бассейнов.", analogue: "Статистика добычи", certainty: "known", image: `${img}/objects/coal.jpg`, cultureIds: ["miners"] },
    { id: "d-spike", name: "Костыль рельса", period: "ок. 1900", material: "Железо", function: "Железная дорога", context: "Рельс связал копи и порт.", analogue: "Екатерининская железная дорога и ветки", certainty: "known", image: `${img}/objects/spike.jpg`, cultureIds: ["town"] },
    { id: "d-wrench", name: "Ключ", period: "ок. 1900", material: "Сталь", function: "Завод", context: "Слесарный быт.", analogue: "Металлургические заводы", certainty: "inferred", image: `${img}/objects/wrench.jpg`, cultureIds: ["town"] },
    { id: "d-mug", name: "Кружка", period: "ок. 1900", material: "Эмаль, жесть", function: "Чай в бараке", context: "Дешёвый быт посёлка.", analogue: "Рабочий быт", certainty: "inferred", image: `${img}/objects/mug.jpg`, cultureIds: ["miners"] },
    { id: "d-cap-a", name: "Картуз", period: "ок. 1900", material: "Сукно", function: "Одежда", context: "Маркер рабочего, не мундир.", analogue: "Фото эпохи", certainty: "known", image: `${img}/objects/cap.jpg`, cultureIds: ["miners"] },
  ],
  people: [
    {
      id: "don-miner", name: "Шахтёр", role: "Горнорабочий", cultureId: "miners", yearLabel: "~1900",
      summary: "Забой, лампа, пай. Тяжёлый труд, травмы, землячества.",
      portrait: `${img}/people/miner.jpg`, clothingIds: ["d-jacket", "d-pants", "d-boots", "d-cap"], artifactIds: ["d-lamp", "d-coal", "d-mug"],
      hotspots: [
        { id: "dm-cap", label: "Картуз", x: 50, y: 10, target: { kind: "clothing", id: "d-cap" } },
        { id: "dm-lamp", label: "Лампа", x: 30, y: 40, target: { kind: "artifact", id: "d-lamp" } },
      ],
      tabs: personTabs({
        image: { body: "Тип шахтёра Юзовки / Макеевки / Горловки ок. 1900. Происхождение разное: село Украины, центр России, Кавказ.", facts: facts([["Донбасс 1900 — край миграции рабочей силы.", "known"]]) },
        clothing: { body: "Картуз, пиджак, сапоги, сажа.", facts: facts([["Каска появится позже.", "known"]]) },
        gear: { title: "Снаряжение", body: "Лампа, кайло, вагонетка. Лошадь в шахте ещё обычна.", facts: facts([["Конная откатка документирована.", "known"]]) },
        life: { body: "Барак, смена 10–12 часов, трактир, землячество, церковь или молитвенный дом.", facts: facts([["Условия труда тяжёлые — это не ностальгия.", "known"]]) },
        language: { body: "Смесь украинских и русских говоров, плюс языки меньшинств. Суржик как контакт — правдоподобен, не «единственный язык».", facts: facts([["Многоязычие посёлка известно.", "inferred"]]) },
        archaeology: { body: "Копры, посёлки, фото, статистика. История уже письменная и визуальная.", facts: facts([["Фотоархив Донбасса ок. 1900 существует.", "known"]]) },
      }),
    },
    {
      id: "don-woman", name: "Работница", role: "Женщина посёлка", cultureId: "town", yearLabel: "~1900",
      summary: "Фабрика, стирка, дети, очередь к лавке.",
      portrait: `${img}/people/woman.jpg`, clothingIds: ["d-dress", "d-kerchief", "d-boots"], artifactIds: ["d-mug", "d-wrench"],
      hotspots: [
        { id: "dw-ker", label: "Платок", x: 50, y: 12, target: { kind: "clothing", id: "d-kerchief" } },
        { id: "dw-dress", label: "Платье", x: 50, y: 48, target: { kind: "clothing", id: "d-dress" } },
      ],
      tabs: personTabs({
        image: { body: "Женский труд на поверхности, в сортировке, на заводе. Забой обычно мужской.", facts: facts([["Женский промышленный труд растёт.", "known"]]) },
        clothing: { body: "Платок, длинное платье, фартук.", facts: facts([["Фото фиксирует этот силуэт.", "known"]]) },
        gear: { title: "Снаряжение", body: "Быт барака важнее ключа слесаря.", facts: facts([["Домашний труд не оплачивается.", "inferred"]]) },
        life: { body: "Скученность, болезни, церковь, иногда воскресная школа.", facts: facts([["Санитарные условия посёлков тяжёлые.", "known"]]) },
        language: { body: "Те же смешанные говоры посёлка.", facts: facts([["Грамотность растёт, но не всеобщая.", "inferred"]]) },
        archaeology: { body: "Бараки, фото, метрики.", facts: facts([["Имена в книгах заводов.", "known"]]) },
      }),
    },
    {
      id: "don-rail", name: "Железнодорожник", role: "Рельс", cultureId: "town", yearLabel: "~1900",
      summary: "Паровоз связал копи с миром.",
      portrait: `${img}/people/rail.jpg`, clothingIds: ["d-jacket", "d-pants", "d-boots", "d-cap"], artifactIds: ["d-spike", "d-wrench", "d-lamp"],
      hotspots: [
        { id: "dr-cap", label: "Картуз", x: 50, y: 10, target: { kind: "clothing", id: "d-cap" } },
      ],
      tabs: personTabs({
        image: { body: "Машинист, сцепщик, путеец. Отдельная каста посёлка.", facts: facts([["Железная дорога — каркас Донбасса 1900.", "known"]]) },
        clothing: { body: "Форма ближе к мундиру, чем у шахтёра, но не всегда.", facts: facts([["Форма МПС отличает часть служащих.", "inferred"]]) },
        gear: { title: "Снаряжение", body: "Фонарь, ключ, флажок.", facts: facts([["Паровоз — технология эпохи.", "known"]]) },
        life: { body: "График, гудок, казарма у станции.", facts: facts([["Железнодорожные посёлки — отдельный тип.", "known"]]) },
        language: { body: "Русский службы + местные говоры.", facts: facts([["Канцелярия дороги — русский.", "known"]]) },
        archaeology: { body: "Вокзалы, депо, насыпи — до сих пор в ландшафте.", facts: facts([["Инфраструктура 1900 частично жива.", "known"]]) },
      }),
    },
  ],
  buildings: [
    { id: "mine", name: "Шахта", summary: "Копёр и террикон ещё низкий.", body: "Надшахтное здание, клеть, дым топки.", facts: [f("Копровая архитектура характерна.", "known")], image: `${img}/hero.jpg`, x: 30, y: 36 },
    { id: "plant", name: "Завод", summary: "Мартен и труба.", body: "Металлургия Юза и соседей.", facts: [f("New Russia Company — ядро Юзовки.", "known")], image: `${img}/world.jpg`, x: 58, y: 40 },
    { id: "rail", name: "Рельс", summary: "Паровоз.", body: "Ветки к копиям.", facts: [f("Железная дорога связывает бассейн.", "known")], image: `${img}/map.jpg`, x: 74, y: 56 },
    { id: "houses", name: "Посёлок", summary: "Барак и кирпич.", body: "Скученность, грязь, лавка.", facts: [f("Компанейское жильё документировано.", "known")], image: `${img}/hero.jpg`, x: 46, y: 58 },
  ],
  worldHotspots: [
    { id: "mine", label: "Шахта", x: 30, y: 36, kind: "spot" },
    { id: "plant", label: "Завод", x: 58, y: 40, kind: "spot" },
    { id: "rail", label: "Рельс", x: 74, y: 56, kind: "spot" },
    { id: "houses", label: "Посёлок", x: 46, y: 58, kind: "spot" },
    { id: "people", label: "Люди", x: 50, y: 62, kind: "route", to: "/people" },
    { id: "cloth", label: "Одежда", x: 64, y: 48, kind: "route", to: "/clothing" },
    { id: "gear", label: "Вещи", x: 22, y: 48, kind: "route", to: "/artifacts" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 70, kind: "river", note: "Всё ещё в кадре, уже в дыму." },
    { id: "yuz", name: "Юзовка (зона)", x: 48, y: 52, kind: "industry", note: "Основана в 1869. Схема, не кадастр." },
    { id: "rail", name: "Железная дорога", x: 70, y: 44, kind: "route", note: "Ветки к копиям." },
    { id: "mines", name: "Копи", x: 36, y: 40, kind: "industry", note: "Россыпь шахт, не одна точка." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Гудок", lines: ["Смена", "Дым", "Грязь"] },
    morning: { name: "Утро", title: "Клеть", lines: ["Лампа", "Вагонетка", "Лавка"] },
    day: { name: "День", title: "Забой и мартен", lines: ["Уголь", "Пар", "Рельс"] },
    evening: { name: "Вечер", title: "Барак", lines: ["Чай", "Трактир", "Сажа"] },
    night: { name: "Ночь", title: "Ночная смена", lines: ["Копёр в огне", "Паровоз", "Собаки"] },
  }),
  languages: [{ id: "surzhyk", name: "Смешанные говоры посёлка", lineage: ["украинские и южнорусские диалекты", "русский заводской бумаги", "языки меньшинств"], sample: { script: "забой · гудок · пайка", meaning: "слова труда, не «официальный язык империи как речь двора»", note: "Многоязычие. Не один стандарт." }, certainty: "inferred" }],
  languageDisclaimer: "В посёлке 1900 года звучали украинские и русские говоры, суржик контакта, идиомы меньшинств. Канцелярия — по-русски. Не пишем: «все говорили на русском».",
  materials: [
    { id: "coal", name: "Уголь", note: "Основа края.", image: plate },
    { id: "steel", name: "Сталь", note: "Заводы Юза и соседей.", image: plate },
    { id: "rail", name: "Рельс", note: "Связь с миром.", image: plate },
    { id: "cloth", name: "Сукно", note: "Картуз и пиджак.", image: plate },
  ],
  sources: [
    { title: "Юзовка / история индустриального Донбасса", href: "https://ru.wikipedia.org/wiki/%D0%94%D0%BE%D0%BD%D0%B5%D1%86%D0%BA" },
    { title: "История Луганского края", href: "https://lg.archives.gov.ua/download/2017/luhansk_history.pdf" },
  ],
  sites: [
    { name: "Юзовка", note: "Посёлок Новороссийского общества, основан в 1869 г. Джоном Юзом.", certainty: "known" },
  ],
  religion: [f("Православные церкви, молитвенные дома иных общин. Рабочий посёлок религиозно не монолитен.", "inferred")],
  economy: [f("Уголь, металл, рельс. Село рядом ещё кормит, но имя края уже индустриальное.", "known")],
  activities: ["Забой", "Мартен", "Рельс", "Барак", "Лавка"],
  nature: [
    { name: "Копи", note: "Копёр и террикон входят в силуэт.", image: `${img}/hero.jpg` },
    { name: "Рельс", note: "Железная дорога связала копи и порт.", image: `${img}/world.jpg` },
    { name: "Степь за трубами", note: "Поле ещё видно.", image: `${img}/map.jpg` },
    { name: "Грязь улиц", note: "Посёлок растёт быстрее мостовой.", image: `${img}/world.jpg` },
  ],
};
