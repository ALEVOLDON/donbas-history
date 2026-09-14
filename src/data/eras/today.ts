import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/today";
const plate = `${img}/artifacts.jpg`;

export const todayEra: Era = {
  id: "today",
  music: ERA_MUSIC.today,
  year: 2026,
  date: "сегодня",
  label: "сегодня",
  title: "Донбасс",
  subtitle: "Наше время",
  kicker: "Донбасс",
  description:
    "Современный городской и природный ландшафт: Донец, кварталы, степь на краю города, память индустрии. Мы показываем мир людей и реки, не карту войны.",
  period: "Современный Донбасс",
  environment: "Набережная, многоэтажки, пойма тополя, силуэты труб на горизонте. Повседневность.",
  homeLead: "Тот же берег, что видели охотники. Другие голоса, та же река.",
  peopleTitle: "Кто живёт здесь",
  peopleLead: "Горожанин, человек реки, студент. Не роли войны. Типы мирной повседневности.",
  clothingLead: "Обычная одежда 2020-х. Здесь нечего «реконструировать» — нужно не выдать моду за вечность.",
  worldTitle: "Город и пойма",
  worldLead: "Современный кадр. Нажмите точки: река, квартал, память завода, степь.",
  mapTitle: "Где это сегодня",
  mapKicker: "Карта · настоящее",
  quote: "Донбасс всегда был местом встреч. Это верно и для сегодняшнего берега.",
  heroImage: `${img}/hero.jpg`, worldImage: `${img}/world.jpg`, mapImage: `${img}/map.jpg`,
  materialsImage: plate, artifactsPlate: plate, tint: "oklch(0.5 0.03 220)",
  sound: { wind: 0.08, water: 0.1, fire: 0, animals: 0.02, work: 0.04, horses: 0, industrial: 0.06, urban: 0.22, birds: 0.08 },
  cultures: {
    urban: { name: "Город", short: "Кварталы", summary: "Многоязычные города бассейна Донца. Состав населения менялся весь XX век; мы не рисуем «один этнос региона»." },
    river: { name: "Пойма", short: "Река", summary: "Северский Донец — природный стержень, который переживает все эпохи этой шкалы." },
  },
  clothing: [
    { id: "t-jacket", name: "Куртка", slot: "outer", material: "Синтетика, хлопок", purpose: "Городская повседневность", context: "Мода 2020-х быстро устаревает. Это «сейчас», не вечный костюм.", analogue: "Документальная фотография", certainty: "known", wornBy: ["today-man"], image: `${img}/people/man.jpg` },
    { id: "t-coat", name: "Пальто / куртка", slot: "outer", material: "Разное", purpose: "Набережная", context: "Обычная гражданская одежда.", analogue: "Повседневность", certainty: "known", wornBy: ["today-woman"], image: `${img}/people/woman.jpg` },
    { id: "t-hoodie", name: "Худи / рюкзак", slot: "outer", material: "Хлопок", purpose: "Учёба и город", context: "Глобальная молодёжная одежда.", analogue: "2020-е", certainty: "known", wornBy: ["today-student"], image: `${img}/people/student.jpg` },
    { id: "t-pants", name: "Брюки / джинсы", slot: "pants", material: "Деним, хлопок", purpose: "Ходьба", context: "Массовый тип.", analogue: "Повседневность", certainty: "known", wornBy: ["today-man", "today-student"] },
    { id: "t-shoes", name: "Кроссовки / ботинки", slot: "footwear", material: "Кожа, синтетика", purpose: "Город", context: "Индустриальная обувь мира, не местный уникальный крой.", analogue: "2020-е", certainty: "known", wornBy: ["today-man", "today-woman", "today-student"] },
  ],
  artifacts: [
    { id: "t-pebble", name: "Гольш Донца", period: "сегодня", material: "Камень реки", function: "Память ландшафта", context: "Река древнее всех империй кадра.", analogue: "Пойма Северского Донца", certainty: "known", image: `${img}/objects/pebble.jpg`, cultureIds: ["river"] },
    { id: "t-badge", name: "Значок завода / музея", period: "XX–XXI вв.", material: "Металл, эмаль", function: "Память индустрии", context: "Промышленность стала наследием и, частично, настоящим.", analogue: "Музеи края", certainty: "known", image: `${img}/objects/badge.jpg`, cultureIds: ["urban"] },
    { id: "t-sun", name: "Подсолнух", period: "сегодня", material: "Растение", function: "Поле на краю города", context: "Степь не исчезла — она отодвинута.", analogue: "Аграрный ландшафт", certainty: "known", image: `${img}/objects/sun.jpg`, cultureIds: ["river"] },
    { id: "t-ticket", name: "Билет", period: "сегодня", material: "Бумага / пластик", function: "Городской путь", context: "Трамвай, автобус, маршрутка — наследники рельса 1900.", analogue: "Городской транспорт", certainty: "inferred", image: `${img}/objects/ticket.jpg`, cultureIds: ["urban"] },
    { id: "t-coal", name: "Уголь как память", period: "сегодня", material: "Каменный уголь", function: "Музейный и ещё рабочий ресурс", context: "Шахта — часть идентичности, не вся жизнь каждого.", analogue: "Индустриальное наследие", certainty: "known", image: `${img}/objects/coal.jpg`, cultureIds: ["urban"] },
    { id: "t-feather", name: "Перо степи", period: "сегодня", material: "Природа", function: "Напоминание, что степь жива", context: "За кварталом — поле.", analogue: "Пойма и степные участки", certainty: "inferred", image: `${img}/objects/feather.jpg`, cultureIds: ["river"] },
  ],
  people: [
    {
      id: "today-man", name: "Горожанин", role: "Сегодня", cultureId: "urban", yearLabel: "сегодня",
      summary: "Человек кварталов у реки. Не символ стороны конфликта.",
      portrait: `${img}/people/man.jpg`, clothingIds: ["t-jacket", "t-pants", "t-shoes"], artifactIds: ["t-ticket", "t-badge", "t-pebble"],
      hotspots: [
        { id: "tm-jacket", label: "Куртка", x: 50, y: 34, target: { kind: "clothing", id: "t-jacket" } },
      ],
      tabs: personTabs({
        image: { body: "Документальный тип, не историческая реконструкция. Лицо не привязано к имени.", facts: facts([["Города бассейна Донца — многослойный XX век.", "known"]]) },
        clothing: { body: "Глобальная одежда. Местного «национального костюма повседневности» нет.", facts: facts([["Мода интернациональна.", "known"]]) },
        gear: { title: "Вещи", body: "Телефон мы не кладём в витрину артефактов как «находку» — он слишком текуч. Билет и значок держат время лучше.", facts: facts([["Цифровые вещи плохо архивируются.", "inferred"]]) },
        life: { body: "Работа, транспорт, река в выходной, панельки.", facts: facts([["Повседневность разнообразнее любого кадра.", "known"]]) },
        language: { body: "Русский и украинский в разных долях, суржик, языки семей. Карта речи спорная и личная. Мы не назначаем один государственный ярлык на набережную.", facts: facts([["Двуязычие и смешение обычны.", "known"], ["Точная доля языков в каждом дворе не есть наша карта.", "unknown"]]) },
        archaeology: { body: "Индустриальное наследие, музеи, сама застройка — источник.", facts: facts([["XX век читается по кварталам.", "known"]]) },
      }),
    },
    {
      id: "today-woman", name: "У реки", role: "Сегодня", cultureId: "river", yearLabel: "сегодня",
      summary: "Пойма Донца — самый древний персонаж этой шкалы.",
      portrait: `${img}/people/woman.jpg`, clothingIds: ["t-coat", "t-shoes"], artifactIds: ["t-pebble", "t-sun", "t-feather"],
      hotspots: [
        { id: "tw-coat", label: "Одежда", x: 50, y: 36, target: { kind: "clothing", id: "t-coat" } },
      ],
      tabs: personTabs({
        image: { body: "Человек у воды. Река в кадре важнее роли.", facts: facts([["Пойма Донца — природный коридор всех эпох.", "known"]]) },
        clothing: { body: "Гражданская одежда 2020-х.", facts: facts([["Не костюм.", "known"]]) },
        gear: { title: "Вещи", body: "Камень, растение, перо — способ сказать, что природа не декорация.", facts: facts([["Пойма сохраняет биоразнообразие.", "inferred"]]) },
        life: { body: "Прогулка, дача, рыбалка — быт, который рифмуется с 1700 и с палеолитом, не копируя их.", facts: facts([["Рыбалка на Донце непрерывна тысячелетиями как практика.", "inferred"]]) },
        language: { body: "Как у горожанина: смешанная среда.", facts: facts([["Не один язык.", "known"]]) },
        archaeology: { body: "Сама речная терраса — стратиграфия проекта.", facts: facts([["Стоянки всех эпох тяготеют к воде.", "known"]]) },
      }),
    },
    {
      id: "today-student", name: "Студент", role: "Сегодня", cultureId: "urban", yearLabel: "сегодня",
      summary: "Тот, кто может двигать эту шкалу дальше.",
      portrait: `${img}/people/student.jpg`, clothingIds: ["t-hoodie", "t-pants", "t-shoes"], artifactIds: ["t-ticket", "t-badge"],
      hotspots: [
        { id: "ts-hood", label: "Одежда", x: 50, y: 34, target: { kind: "clothing", id: "t-hoodie" } },
      ],
      tabs: personTabs({
        image: { body: "Молодёжь городов Донца. Не статистика переписи.", facts: facts([["Университеты и колледжи — факт городской ткани.", "known"]]) },
        clothing: { body: "Глобальный молодёжный костюм.", facts: facts([["Локальность — в речи и маршрутах, не в крое.", "inferred"]]) },
        gear: { title: "Вещи", body: "Рюкзак, билет, телефон вне витрины.", facts: facts([["Материальная культура цифровая.", "inferred"]]) },
        life: { body: "Учёба, подработка, набережная.", facts: facts([["Быт разнообразен.", "known"]]) },
        language: { body: "Смешанная речь, соцсети, код-свитчинг. Стандарты школы не равны двору.", facts: facts([["Языковая практика гибкая.", "inferred"]]) },
        archaeology: { body: "Будущий слой. Мы оставляем его открытым.", facts: facts([["Настоящее не закрыто как эпоха.", "known"]]) },
      }),
    },
  ],
  buildings: [
    { id: "embankment", name: "Набережная", summary: "Река в городе.", body: "Бетон и тополя. Тот же Донец.", facts: [f("Северский Донец пересекает современные города края.", "known")], image: `${img}/hero.jpg`, x: 48, y: 70 },
    { id: "blocks", name: "Кварталы", summary: "Многоэтажки.", body: "Советский и постсоветский каркас.", facts: [f("Массовая застройка XX в. доминирует в силуэте.", "known")], image: `${img}/world.jpg`, x: 36, y: 42 },
    { id: "industry", name: "Трубы", summary: "Память и ещё работа.", body: "Индустрия не исчезла и не равна 1900.", facts: [f("Промышленный горизонт остаётся в ландшафте.", "known")], image: `${img}/map.jpg`, x: 78, y: 36 },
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
    { id: "you", name: "Вы здесь (примерно)", x: 50, y: 50, kind: "site", note: "Ориентир, не GPS-метка пользователя." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Туман на пойме", lines: ["Река", "Дворник", "Первые машины"] },
    morning: { name: "Утро", title: "На работу", lines: ["Автобус", "Школа", "Кофе"] },
    day: { name: "День", title: "Город", lines: ["Кварталы", "Река", "Трубы в дымке"] },
    evening: { name: "Вечер", title: "Набережная", lines: ["Прогулка", "Окна", "Степь темнеет"] },
    night: { name: "Ночь", title: "Огни", lines: ["Мост", "Тишина поймы", "Далёкий гудок"] },
  }),
  languages: [{ id: "now", name: "Русский, украинский, смешанная речь", lineage: ["восточнославянские стандарты и говоры", "суржик контакта", "языки семей"], sample: { script: "Донец · Донбасс", meaning: "имена реки и края в живой речи", note: "Доли и политики языка спорны. Мы не назначаем один официальный ярлык как бытовую истину каждого двора." }, certainty: "known" }],
  languageDisclaimer: "Сегодня здесь звучат русский, украинский и смешанная речь. Мы не утверждаем, что «все говорят на одном языке», и не переносим современные стандарты в прошлое.",
  materials: [
    { id: "concrete", name: "Бетон и кирпич", note: "Каркас города.", image: plate },
    { id: "river", name: "Река", note: "Древнейший материал края.", image: plate },
    { id: "steel", name: "Сталь как память", note: "Индустрия в силуэте.", image: plate },
    { id: "steppe", name: "Степь", note: "За кварталом.", image: plate },
  ],
  sources: [
    { title: "Северский Донец", href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%94%D0%BE%D0%BD%D0%B5%D1%86" },
    { title: "Шрамко Б. А. Древности Северского Донца (длинный горизонт края)", href: "http://kronk.spb.ru/library/shramko-ba-1962.htm" },
  ],
  sites: [
    { name: "Пойма Северского Донца", note: "Природный коридор всех эпох проекта.", certainty: "known" },
  ],
  religion: [f("Современная религиозная карта смешанная. Мы не ставим один храм как символ края.", "known")],
  economy: [f("Город, остаточная индустрия, услуги, аграрный пояс. Структура не равна 1900 и не равна 800.", "inferred")],
  activities: ["Набережная", "Квартал", "Поле", "Память завода"],
  nature: [
    { name: "Пойма Донца", note: "Тот же берег, что у охотников.", image: `${img}/hero.jpg` },
    { name: "Кварталы", note: "Советский и постсоветский каркас.", image: `${img}/world.jpg` },
    { name: "Подсолнух", note: "Степь отодвинута, не уничтожена.", image: plate },
    { name: "Трубы", note: "Индустрия в силуэте — память и ещё работа.", image: `${img}/map.jpg` },
  ],
};
