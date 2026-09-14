import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/industrial-xx";
const plate = `${img}/artifacts.jpg`;

export const industrialXxEra: Era = {
  id: "industrial-xx",
  music: ERA_MUSIC["industrial-xx"],
  year: 1930,
  date: "1900–1950",
  label: "1900–1950",
  title: "Уголь и сталь",
  subtitle: "Первая половина XX века",
  kicker: "Донбасс",
  description:
    "Донбасс становится одним из главных угольно-металлургических районов сначала империи, затем СССР. Города растут вокруг шахт и заводов. Это полвека труда, планов, разрушения и восстановления — не один «типичный год».",
  period: "Индустриализация · первая половина XX века",
  environment:
    "Копры, терриконы, мартены, рабочие кварталы, железная дорога. Степь всё ещё видна за трубами, но силуэт края уже промышленный.",
  homeLead: "Полвека, в которых имя Донбасса окончательно стало именем угля и металла.",
  peopleTitle: "Люди труда",
  peopleLead:
    "Шахтёр, работница, инженер. Типы рабочего края, не портреты вождей. Одежда и быт менялись внутри этого окна — кадр не равен 1900 и не равен 1960.",
  clothingLead:
    "Рабочая куртка, платок, сапоги. Каска в шахте появляется постепенно, не с первого дня века. Не пиджак Юзовки 1900-го как единственный тип.",
  worldTitle: "Шахта и завод",
  worldLead:
    "Индустриальный организм: копёр, цех, рельс, барак и уже каменный квартал. Реконструкция типа, не план одного комбината.",
  mapTitle: "Бассейн угля",
  mapKicker: "Карта · 1900–1950",
  quote: "Край, который кормит домны. Люди съехались сюда работать — и остались жить.",
  heroImage: `${img}/hero.jpg`,
  worldImage: `${img}/world.jpg`,
  mapImage: `${img}/map.jpg`,
  materialsImage: plate,
  artifactsPlate: plate,
  tint: "oklch(0.36 0.03 55)",
  sound: {
    wind: 0.06, water: 0.02, fire: 0.06, animals: 0.01, work: 0.16,
    horses: 0.02, industrial: 0.32, urban: 0.16, birds: 0.01,
  },
  cultures: {
    miners: {
      name: "Горнорабочие",
      short: "Шахта",
      summary:
        "Многонациональный пролетариат бассейна. Состав двора менялся миграциями, войнами и наборами. Это не один этнос и не одна партия в забое.",
    },
    plant: {
      name: "Завод",
      short: "Металл",
      summary:
        "Металлургия и машиностроение рядом с копью. Пятилетки наращивают мощность; война 1941–1943 разрушает её; после — восстановление.",
    },
    town: {
      name: "Рабочий город",
      short: "Квартал",
      summary:
        "От барака Юзовки к каменным кварталам Сталино и соседних городов. Имена городов в этом окне менялись; на карте мы не рисуем современные границы.",
    },
  },
  clothing: [
    {
      id: "xx-jacket", name: "Рабочая куртка", slot: "outer",
      material: "Сукно, вата, сажа", purpose: "Смена и улица",
      context: "К середине периода появляется стёганка. Это не пиджак 1900-го и не спецовка конца XX в. как единственный тип.",
      analogue: "Фото шахт и заводов Донбасса 1920–1940-х", certainty: "inferred",
      wornBy: ["xx-miner", "xx-engineer"], image: `${img}/people/miner.jpg`,
    },
    {
      id: "xx-dress", name: "Рабочее платье", slot: "dress",
      material: "Хлопок, шерсть", purpose: "Цех, сортировка, двор",
      context: "Платок и длинное платье держатся долго. Не форма 1970-х.",
      analogue: "Женский промышленный труд Донбасса", certainty: "reconstruction",
      wornBy: ["xx-woman"], image: `${img}/people/woman.jpg`,
    },
    {
      id: "xx-pants", name: "Брюки", slot: "pants", material: "Сукно", purpose: "Смена",
      context: "Простые рабочие.", analogue: "Фото эпохи", certainty: "inferred",
      wornBy: ["xx-miner", "xx-engineer"],
    },
    {
      id: "xx-boots", name: "Сапоги", slot: "footwear", material: "Кожа, кирза",
      purpose: "Грязь двора и штрека", context: "Кирза распространяется в первой половине века.",
      analogue: "Рабочий быт", certainty: "inferred",
      wornBy: ["xx-miner", "xx-woman", "xx-engineer"],
    },
    {
      id: "xx-cap", name: "Картуз / кепка", slot: "headwear", material: "Сукно",
      purpose: "Улица", context: "Каска в забое — не с 1900 года. На поверхности долго держатся картуз и кепка.",
      analogue: "Фото рабочих", certainty: "known",
      wornBy: ["xx-miner", "xx-engineer"],
    },
    {
      id: "xx-kerchief", name: "Платок", slot: "headwear", material: "Хлопок",
      purpose: "Женский убор и цех", context: "Массовый тип на десятилетия.",
      analogue: "Фото работниц", certainty: "known",
      wornBy: ["xx-woman"],
    },
  ],
  artifacts: [
    {
      id: "xx-lamp", name: "Шахтёрская лампа", period: "1900–1950",
      material: "Металл, стекло, карбид / электричество", function: "Свет в забое",
      context: "От масляной и карбидной к электрической. Не налобный аккумулятор конца века.",
      analogue: "Горное дело Донбасса", certainty: "known", image: `${img}/objects/lamp.jpg`, cultureIds: ["miners"],
    },
    {
      id: "xx-coal", name: "Уголь", period: "1900–1950",
      material: "Антрацит / каменный уголь", function: "Топливо страны",
      context: "Бассейн — один из главных в СССР. Цифры добычи — источник; кадр шахты — тип.",
      analogue: "Статистика добычи", certainty: "known", image: `${img}/objects/coal.jpg`, cultureIds: ["miners"],
    },
    {
      id: "xx-rail", name: "Рельс", period: "1900–1950",
      material: "Сталь", function: "Вывоз угля и металла",
      context: "Железная дорога остаётся каркасом края.", analogue: "Промышленный транспорт",
      certainty: "known", image: `${img}/objects/rail.jpg`, cultureIds: ["plant"],
    },
    {
      id: "xx-helmet", name: "Каска", period: "середина XX в.",
      material: "Металл / ранний пластик", function: "Защита в забое",
      context: "Появляется не сразу. Для 1900 — анахронизм; для 1940-х — уже правдоподобна на части шахт.",
      analogue: "Охрана труда в шахтах", certainty: "inferred", image: `${img}/objects/helmet.jpg`, cultureIds: ["miners"],
    },
    {
      id: "xx-badge", name: "Значок труда", period: "1920–1950",
      material: "Металл, эмаль", function: "Отличие / память смены",
      context: "Ударничество и заводская символика. Не орден как обязательный портрет каждого.",
      analogue: "Наградные знаки промышленности", certainty: "inferred", image: `${img}/objects/badge.jpg`, cultureIds: ["plant"],
    },
    {
      id: "xx-brick", name: "Кирпич", period: "1900–1950",
      material: "Глина", function: "Квартал и восстановление",
      context: "После разрушения 1941–1943 кирпич — материал возвращения города.",
      analogue: "Застройка рабочих городов", certainty: "known", image: `${img}/objects/brick.jpg`, cultureIds: ["town"],
    },
  ],
  people: [
    {
      id: "xx-miner", name: "Шахтёр", role: "Горнорабочий", cultureId: "miners",
      yearLabel: "1900–1950",
      summary: "Забой, лампа, смена. Труд остаётся тяжёлым; техника меняется внутри этого окна.",
      portrait: `${img}/people/miner.jpg`,
      clothingIds: ["xx-jacket", "xx-pants", "xx-boots", "xx-cap"],
      artifactIds: ["xx-lamp", "xx-coal", "xx-helmet"],
      hotspots: [
        { id: "xxm-cap", label: "Картуз", x: 50, y: 10, target: { kind: "clothing", id: "xx-cap" } },
        { id: "xxm-lamp", label: "Лампа", x: 30, y: 40, target: { kind: "artifact", id: "xx-lamp" } },
      ],
      tabs: personTabs({
        image: {
          body: "Тип шахтёра бассейна первой половины XX века. Происхождение разное: село, другие губернии, набор по лимиту.",
          facts: facts([["Донбасс в эти десятилетия — край трудовой миграции.", "known"]]),
        },
        clothing: {
          body: "Куртка, кепка или картуз, сапоги. Каска — не с первого дня периода.",
          facts: facts([["Каска в забое распространяется постепенно.", "inferred"]]),
        },
        gear: {
          title: "Снаряжение",
          body: "Лампа, кайло, вагонетка; конная откатка уходит не сразу. Механизация неравна по шахтам.",
          facts: facts([["Темп механизации по рудникам разный.", "known"]]),
        },
        life: {
          body: "Смена, барак или каменный дом, очередь, клуб. Война 1941–1943 ломает этот быт; восстановление собирает его снова.",
          facts: facts([
            ["Оккупация 1941–1943 разрушила шахты и города бассейна.", "known"],
            ["Мы не делаем из этого кадра карту сражений.", "known"],
          ]),
        },
        language: {
          body: "Смесь украинских и русских говоров, суржик контакта, языки меньшинств. Канцелярия — по-русски.",
          facts: facts([["Многоязычие рабочего города известно.", "inferred"]]),
        },
        archaeology: {
          body: "Копры, фото, статистика, устная история. Это уже письменная эпоха.",
          facts: facts([["Фотоархив промышленности Донбасса существует.", "known"]]),
        },
      }),
    },
    {
      id: "xx-woman", name: "Работница", role: "Женщина завода", cultureId: "plant",
      yearLabel: "1900–1950",
      summary: "Сортировка, цех, двор, дети. Женский промышленный труд в эти десятилетия растёт.",
      portrait: `${img}/people/woman.jpg`,
      clothingIds: ["xx-dress", "xx-kerchief", "xx-boots"],
      artifactIds: ["xx-badge", "xx-brick"],
      hotspots: [
        { id: "xxw-ker", label: "Платок", x: 50, y: 12, target: { kind: "clothing", id: "xx-kerchief" } },
        { id: "xxw-dress", label: "Платье", x: 50, y: 48, target: { kind: "clothing", id: "xx-dress" } },
      ],
      tabs: personTabs({
        image: {
          body: "Женский труд на поверхности, в сортировке угля, на заводе. Забой в основном мужской, но исключения и смены войны известны.",
          facts: facts([["Женский промышленный труд документирован.", "known"]]),
        },
        clothing: {
          body: "Платок, платье, фартук.",
          facts: facts([["Фото фиксирует этот силуэт десятилетиями.", "known"]]),
        },
        gear: {
          title: "Снаряжение",
          body: "Быт двора важнее ключа слесаря. Значок — если был, не обязательный портрет.",
          facts: facts([["Домашний труд не исчезает за заводской сменой.", "inferred"]]),
        },
        life: {
          body: "Скученность, очередь, школа, иногда клуб. Голод начала 1930-х затронул и этот край — мы отмечаем факт, не ставим его кадром «мира».",
          facts: facts([["Голод 1932–1933 затронул Украинскую ССР, включая Донбасс.", "known"]]),
        },
        language: {
          body: "Те же смешанные говоры рабочего города.",
          facts: facts([["Грамотность растёт по сравнению с 1900.", "inferred"]]),
        },
        archaeology: {
          body: "Бараки, каменные кварталы, метрики, фото.",
          facts: facts([["Имена в книгах заводов и шахт.", "known"]]),
        },
      }),
    },
    {
      id: "xx-engineer", name: "Техник", role: "Инженер / мастер", cultureId: "plant",
      yearLabel: "1900–1950",
      summary: "Чертёж, смета, смена. Между забоем и управлением — человек, который считает тонны.",
      portrait: `${img}/people/rail.jpg`,
      clothingIds: ["xx-jacket", "xx-pants", "xx-boots", "xx-cap"],
      artifactIds: ["xx-rail", "xx-badge", "xx-lamp"],
      hotspots: [
        { id: "xxe-cap", label: "Кепка", x: 50, y: 10, target: { kind: "clothing", id: "xx-cap" } },
      ],
      tabs: personTabs({
        image: {
          body: "Мастер участка, техник, инженер завода или дороги. Не «директор комбината» как обязательный тип.",
          facts: facts([["Техническая интеллигенция — слой рабочего города.", "inferred"]]),
        },
        clothing: {
          body: "Ближе к пиджаку или кителю, чем забойная стёганка. Не мундир парада.",
          facts: facts([["Одежда мастера отличает его от забоя не всегда.", "inferred"]]),
        },
        gear: {
          title: "Снаряжение",
          body: "Линейка, чертёж, фонарь. Рельс и план — его материал.",
          facts: facts([["Планирование добычи — письменный источник эпохи.", "known"]]),
        },
        life: {
          body: "Квартира лучше барака, но не особняк. Война ломает и этот слой.",
          facts: facts([["Разрушение 1941–1943 затронуло заводы и кадры.", "known"]]),
        },
        language: {
          body: "Русский службы и смешанные говоры двора.",
          facts: facts([["Канцелярия и институт — русский.", "known"]]),
        },
        archaeology: {
          body: "Чертежи, фото цехов, сохранившиеся корпуса.",
          facts: facts([["Промышленная архитектура первой половины века частично жива.", "known"]]),
        },
      }),
    },
  ],
  buildings: [
    { id: "mine", name: "Шахта", summary: "Копёр и террикон.", body: "Надшахтное, клеть, дым топки. Механизация неравна.", facts: [f("Копровый силуэт характерен для бассейна.", "known")], image: `${img}/hero.jpg`, x: 30, y: 36 },
    { id: "plant", name: "Завод", summary: "Мартен и труба.", body: "Металлургия рядом с копью.", facts: [f("Металл и уголь связаны в одном районе.", "known")], image: `${img}/world.jpg`, x: 58, y: 40 },
    { id: "rail", name: "Рельс", summary: "Вывоз.", body: "Ветки к копиям и заводам.", facts: [f("Железная дорога — каркас края.", "known")], image: `${img}/map.jpg`, x: 74, y: 56 },
    { id: "houses", name: "Квартал", summary: "От барака к камню.", body: "Рабочее жильё растёт и после войны восстанавливается.", facts: [f("Каменная застройка рабочих городов нарастает.", "inferred")], image: `${img}/hero.jpg`, x: 46, y: 58 },
  ],
  worldHotspots: [
    { id: "mine", label: "Шахта", x: 30, y: 36, kind: "spot" },
    { id: "plant", label: "Завод", x: 58, y: 40, kind: "spot" },
    { id: "rail", label: "Рельс", x: 74, y: 56, kind: "spot" },
    { id: "houses", label: "Квартал", x: 46, y: 58, kind: "spot" },
    { id: "people", label: "Люди", x: 50, y: 62, kind: "route", to: "/people" },
    { id: "cloth", label: "Одежда", x: 64, y: 48, kind: "route", to: "/clothing" },
    { id: "gear", label: "Вещи", x: 22, y: 48, kind: "route", to: "/artifacts" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 70, kind: "river", note: "Река в дыму, всё ещё ось края." },
    { id: "cities", name: "Рабочие города", x: 48, y: 52, kind: "industry", note: "Сгустки шахт и заводов. Схема, не кадастр. Имена городов в этом окне менялись." },
    { id: "rail", name: "Железная дорога", x: 70, y: 44, kind: "route", note: "Ветки к копиям." },
    { id: "mines", name: "Копи", x: 36, y: 40, kind: "industry", note: "Россыпь шахт, не одна точка." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Гудок", lines: ["Смена", "Дым", "Очередь"] },
    morning: { name: "Утро", title: "Клеть", lines: ["Лампа", "Вагонетка", "Цех"] },
    day: { name: "День", title: "Забой и мартен", lines: ["Уголь", "Пар", "Рельс"] },
    evening: { name: "Вечер", title: "Квартал", lines: ["Чай", "Клуб", "Сажа"] },
    night: { name: "Ночь", title: "Ночная смена", lines: ["Копёр", "Паровоз", "Тишина двора"] },
  }),
  languages: [
    {
      id: "xx-speech",
      name: "Смешанные говоры рабочего города",
      lineage: ["украинские и южнорусские диалекты", "русский канцелярии и школы", "языки меньшинств"],
      sample: { script: "забой · гудок · план", meaning: "слова труда и учёта", note: "Многоязычие. Не один стандарт двора." },
      certainty: "inferred",
    },
  ],
  languageDisclaimer:
    "В рабочем городе первой половины XX века звучали украинские и русские говоры, суржик контакта, языки меньшинств. Школа и канцелярия — преимущественно по-русски. Не пишем: «все говорили на одном языке».",
  materials: [
    { id: "coal", name: "Уголь", note: "Основа края.", image: plate },
    { id: "steel", name: "Сталь", note: "Рядом с копью.", image: plate },
    { id: "rail", name: "Рельс", note: "Вывоз.", image: plate },
    { id: "brick", name: "Кирпич", note: "Квартал и восстановление.", image: plate },
  ],
  sources: [
    { title: "Индустриальная история Донбасса", href: "https://ru.wikipedia.org/wiki/%D0%94%D0%BE%D0%BD%D0%B1%D0%B0%D1%81%D1%81" },
    { title: "Юзовка / Сталино", href: "https://ru.wikipedia.org/wiki/%D0%94%D0%BE%D0%BD%D0%B5%D1%86%D0%BA" },
  ],
  sites: [
    { name: "Рабочие города бассейна", note: "Юзовка (с 1924 — Сталино) и соседние индустриальные центры. Имена и администрация менялись; это тип, не кадастр.", certainty: "known" },
  ],
  religion: [
    f("Церкви и молитвенные дома начала века; затем закрытия, клубы в храмах, поздняя тихая религиозность двора. Карта веры в эти десятилетия не монолитна.", "inferred"),
  ],
  economy: [
    f("Уголь и металл — ось хозяйства. Село рядом ещё кормит, но имя края уже индустриальное.", "known"),
    f("Война 1941–1943 разрушает шахты и заводы; вторая половина 1940-х — восстановление.", "known"),
  ],
  activities: ["Забой", "Мартен", "Рельс", "Квартал", "Восстановление"],
  nature: [
    { name: "Копи", note: "Копёр и террикон — силуэт.", image: `${img}/hero.jpg` },
    { name: "Рельс", note: "Вывоз угля и металла.", image: `${img}/world.jpg` },
    { name: "Степь за трубами", note: "Поле ещё видно.", image: `${img}/map.jpg` },
    { name: "Квартал", note: "От барака к камню.", image: `${img}/world.jpg` },
  ],
};
