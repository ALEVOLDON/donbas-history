import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/migration";
const plate = `${img}/artifacts.jpg`;

export const migrationEra: Era = {
  id: "migration",
  music: ERA_MUSIC.migration,
  year: 500,
  date: "~500 н.э.",
  label: "500 н.э.",
  title: "Подонцовье",
  subtitle: "Около 500 года",
  kicker: "Донбасс",
  description:
    "Раннее Средневековье, эпоха Великого переселения народов. После гуннов здесь нет одного народа: ранние славяне лесостепи, остатки ираноязычных групп, тюркские степные союзы.",
  period: "Великое переселение · раннее Средневековье",
  environment: "Лесостепь после гуннского потрясения: полуземлянки, броды, движение групп, смешанные контакты.",
  homeLead: "Мир в движении. Не изображаем всех одним костюмом и одним именем.",
  peopleTitle: "Разные люди одной реки",
  peopleLead: "Пеньковская традиция, степные всадники, смешанные дворы. Ни хазарского каганата, ни Руси ещё нет.",
  clothingLead: "Лён земледельца и кафтан всадника соседствуют. Это не единый «народ 500 года».",
  worldTitle: "Смешанное пограничье",
  worldLead: "Полуземлянка и всадник на гребне — два уклада в одном кадре. Реконструкция типа, не столица.",
  mapTitle: "После гуннов",
  mapKicker: "Карта · ~500 н.э.",
  quote: "Здесь не было одного народа, но уже была общая река — и разные пути вдоль неё.",
  heroImage: `${img}/hero.jpg`, worldImage: `${img}/world.jpg`, mapImage: `${img}/map.jpg`,
  materialsImage: plate, artifactsPlate: plate, tint: "oklch(0.46 0.06 55)",
  sound: { wind: 0.2, water: 0.1, fire: 0.08, animals: 0.08, work: 0.04, horses: 0.1, industrial: 0, urban: 0, birds: 0.06 },
  cultures: {
    slavic: { name: "Ранние славяне", short: "Пеньковский круг", summary: "Археологи связывают пеньковскую культуру (примерно V–VII вв.) с раннеславянскими группами лесостепи, в том числе антами письменных источников — отождествление спорно." },
    steppe: { name: "Степные группы", short: "Постгуннская степь", summary: "Остатки гуннского мира, булгарские и иные тюркские союзы, аланские реликты. Не один этноним." },
    alan: { name: "Аланский реликт", short: "Иранская традиция", summary: "Ираноязычные группы могли сохраняться в лесостепи. Массовое аланское переселение на Донец — дело VIII в. (салтово)." },
  },
  clothing: [
    { id: "m-tunic", name: "Льняная рубаха", slot: "outer", material: "Лён", purpose: "Одежда земледельца", context: "Не костюм Киевской Руси X–XII вв.", analogue: "Раннеславянские поселения лесостепи", certainty: "reconstruction", wornBy: ["mig-farmer"], image: `${img}/people/farmer.jpg` },
    { id: "m-kaftan", name: "Кафтан", slot: "outer", material: "Шерсть", purpose: "Езда", context: "Степной крой. Не хазарский парад VIII в.", analogue: "Постгуннские / раннетюркские аналогии", certainty: "reconstruction", wornBy: ["mig-rider"], image: `${img}/people/rider.jpg` },
    { id: "m-dress", name: "Платье", slot: "dress", material: "Лён, шерсть", purpose: "Женская одежда", context: "Фибулы и бусы важнее вышивки.", analogue: "Пеньковские и смешанные комплексы", certainty: "reconstruction", wornBy: ["mig-woman"], image: `${img}/people/woman.jpg` },
    { id: "m-pants", name: "Штаны", slot: "pants", material: "Шерсть, лён", purpose: "Поле и седло", context: "Покрой неизвестен точно.", analogue: "Раннее Средневековье лесостепи", certainty: "inferred", wornBy: ["mig-farmer", "mig-rider"] },
    { id: "m-shoes", name: "Мягкая обувь", slot: "footwear", material: "Кожа", purpose: "Ходьба", context: "Реконструкция.", analogue: "Поселения V–VII вв.", certainty: "reconstruction", wornBy: ["mig-farmer", "mig-woman", "mig-rider"] },
    { id: "m-fibula", name: "Фибула", slot: "jewelry", material: "Бронза", purpose: "Застёжка", context: "Пальчатые и антропоморфные фибулы — маркер раннеславянского круга.", analogue: "Пеньковская культура", certainty: "known", wornBy: ["mig-woman"] },
  ],
  artifacts: [
    { id: "m-pot", name: "Лепной горшок", period: "V–VII вв.", material: "Глина", function: "Пища", context: "Пеньковская керамика. Не салтовский лощёный кувшин.", analogue: "Пеньковские поселения", certainty: "known", image: `${img}/objects/pot.jpg`, cultureIds: ["slavic"] },
    { id: "m-fibula", name: "Фибула", period: "V–VII вв.", material: "Бронза", function: "Застёжка одежды", context: "Тип, не конкретный клад.", analogue: "Раннеславянские украшения лесостепи", certainty: "known", image: `${img}/objects/fibula.jpg`, cultureIds: ["slavic"] },
    { id: "m-beads", name: "Бусы", period: "V–VII вв.", material: "Стекло", function: "Украшение, обмен", context: "Импорт и местный ряд.", analogue: "Могильники раннего Средневековья", certainty: "known", image: `${img}/objects/beads.jpg`, cultureIds: ["slavic", "alan"] },
    { id: "m-knife", name: "Нож", period: "V–VII вв.", material: "Железо", function: "Быт", context: "Массовая находка.", analogue: "Поселения лесостепи", certainty: "known", image: `${img}/objects/knife.jpg`, cultureIds: ["slavic", "steppe"] },
    { id: "m-arrow", name: "Наконечник стрелы", period: "V–VII вв.", material: "Железо", function: "Охота и бой", context: "Степной всадник. Не делает земледельца воином каганата.", analogue: "Постгуннские комплексы", certainty: "inferred", image: `${img}/objects/arrow.jpg`, cultureIds: ["steppe"] },
    { id: "m-comb", name: "Костяной гребень", period: "раннее Средневековье", material: "Кость", function: "Быт", context: "Частый тип эпохи.", analogue: "Поселения V–VII вв.", certainty: "known", image: `${img}/objects/comb.jpg`, cultureIds: ["slavic"] },
  ],
  people: [
    {
      id: "mig-farmer", name: "Раннеславянский земледелец", role: "Земледелец", cultureId: "slavic", yearLabel: "~500 н.э.",
      summary: "Пеньковский круг лесостепи. Не крестьянин Руси и не казак.",
      portrait: `${img}/people/farmer.jpg`, clothingIds: ["m-tunic", "m-pants", "m-shoes"], artifactIds: ["m-pot", "m-knife", "m-comb"],
      hotspots: [
        { id: "mf-tunic", label: "Рубаха", x: 50, y: 32, target: { kind: "clothing", id: "m-tunic" } },
      ],
      tabs: personTabs({
        image: { body: "Тип пеньковской традиции. Связь с антами Иордана и Прокопия — гипотеза, не паспорт.", facts: facts([["Пеньковская культура датируется примерно V–VII вв.", "known"], ["Прямое имя общины у Донца неизвестно.", "unknown"]]) },
        clothing: { body: "Лён, пояс, нож. Без кафтана всадника.", facts: facts([["Фибулы — частый маркер.", "known"]]) },
        gear: { title: "Орудия", body: "Серп, нож, топор. Меч редок.", facts: facts([["Воинский набор не типичен для каждого двора.", "inferred"]]) },
        life: { body: "Полуземлянка, просо, скот, лес. Рядом проходит степной всадник.", facts: facts([["Углублённые жилища характерны.", "known"]]) },
        language: { body: "Раннеславянская речь. Это не русский, не украинский и не церковнославянский.", facts: facts([["Диалектная карта V века не пишется построчно.", "unknown"]]) },
        archaeology: { body: "Пеньковские поселения лесостепи Днепра–Донца. Плотность на среднем Донце скромнее днепровской.", facts: facts([["Ареал пеньковской культуры захватывает лесостепь.", "inferred"]]) },
      }),
    },
    {
      id: "mig-rider", name: "Степной всадник", role: "Всадник", cultureId: "steppe", yearLabel: "~500 н.э.",
      summary: "Постгуннский мир: булгары, иные тюркские и смешанные группы. Не «гунн из фильма».",
      portrait: `${img}/people/rider.jpg`, clothingIds: ["m-kaftan", "m-pants", "m-shoes"], artifactIds: ["m-arrow", "m-knife"],
      hotspots: [
        { id: "mr-kaftan", label: "Кафтан", x: 50, y: 34, target: { kind: "clothing", id: "m-kaftan" } },
        { id: "mr-bow", label: "Лук", x: 22, y: 44, target: { kind: "artifact", id: "m-arrow" } },
      ],
      tabs: personTabs({
        image: { body: "После распада гуннской державы степь не пуста. Конкретный этноним этого всадника неизвестен.", facts: facts([["Этнический ярлык на каждый комплекс недопустим.", "inferred"]]) },
        clothing: { body: "Кафтан и лук. Стремена уже могут встречаться — в отличие от скифской эпохи.", facts: facts([["Распространение стремян в V в. неравномерно.", "inferred"]]) },
        gear: { body: "Лук, стрелы, нож. Ламелляр не обязателен.", facts: facts([["Голливудский гуннский шлем неуместен.", "known"]]) },
        life: { body: "Подвижность, дань, наём, пастьба. Связь с оседлыми дворами — обмен и конфликт.", facts: facts([["Письменность об этом участке Донца почти молчит.", "unknown"]]) },
        language: { body: "Тюркские и/или смешанные идиомы. Гуннский язык сам по себе почти не сохранился.", facts: facts([["Точный язык неизвестен.", "unknown"]]) },
        archaeology: { body: "Редкие всаднические комплексы постгуннского времени. Не путать с салтовом VIII в.", facts: facts([["Салтово-маяцкая культура ещё не сложилась.", "known"]]) },
      }),
    },
    {
      id: "mig-woman", name: "Женщина пограничья", role: "Женщина", cultureId: "slavic", yearLabel: "~500 н.э.",
      summary: "Бусы и фибула земледельческой среды. Могла слышать и другую речь.",
      portrait: `${img}/people/woman.jpg`, clothingIds: ["m-dress", "m-shoes", "m-fibula"], artifactIds: ["m-fibula", "m-beads", "m-pot"],
      hotspots: [
        { id: "mw-fib", label: "Фибула", x: 54, y: 28, target: { kind: "clothing", id: "m-fibula" } },
        { id: "mw-dress", label: "Одежда", x: 50, y: 48, target: { kind: "clothing", id: "m-dress" } },
      ],
      tabs: personTabs({
        image: { body: "Смешанное пограничье: украшения могут быть «славянского» круга при соседстве степи.", facts: facts([["Фибулы — хороший датирующий тип.", "known"]]) },
        clothing: { body: "Лён, фибула, бусы. Без позднего народного костюма.", facts: facts([["Вышивка XIX века — анахронизм.", "known"]]) },
        gear: { title: "Снаряжение", body: "Быт дома. Оружие не часть образа.", facts: facts([["Пряслица обычны.", "inferred"]]) },
        life: { body: "Дом, огород, дети. Рядом — люди с другой речью.", facts: facts([["Многоязычие правдоподобно.", "inferred"]]) },
        language: { body: "Раннеславянская речь; в контакте — иранские и тюркские слова как возможность, не словарь.", facts: facts([["Записей нет.", "unknown"]]) },
        archaeology: { body: "Женские украшения пеньковского круга.", facts: facts([["Погребальный набор ≠ повседневный.", "inferred"]]) },
      }),
    },
  ],
  buildings: [
    { id: "houses", name: "Полуземлянка", summary: "Углублённый сруб с очагом.", body: "Типичное жилище раннеславянских поселений. Не каменный терем.", facts: [f("Углублённые жилища характерны.", "known")], image: `${img}/world.jpg`, x: 40, y: 50 },
    { id: "road", name: "Путь", summary: "Люди в движении.", body: "Переселение — не одна колонна. Семьи, стада, всадники.", facts: [f("Конкретный маршрут по этому берегу неизвестен.", "unknown")], image: `${img}/hero.jpg`, x: 68, y: 40 },
    { id: "river", name: "Река", summary: "Брод и рыба.", body: "Донец остаётся осью.", facts: [f("Привязка поселений к воде устойчива.", "known")], image: `${img}/map.jpg`, x: 56, y: 78 },
  ],
  worldHotspots: [
    { id: "houses", label: "Жилище", x: 40, y: 50, kind: "spot" },
    { id: "people", label: "Люди", x: 50, y: 58, kind: "route", to: "/people" },
    { id: "road", label: "Путь", x: 68, y: 40, kind: "spot" },
    { id: "cloth", label: "Одежда", x: 58, y: 36, kind: "route", to: "/clothing" },
    { id: "gear", label: "Вещи", x: 28, y: 38, kind: "route", to: "/artifacts" },
    { id: "river", label: "Река", x: 56, y: 78, kind: "spot" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 64, kind: "river", note: "Ось контактов." },
    { id: "forest", name: "Лесостепь", x: 34, y: 32, kind: "forest", note: "Пеньковский уклад (вероятная зона)." },
    { id: "steppe", name: "Степь", x: 74, y: 70, kind: "steppe", note: "Постгуннские всадники." },
    { id: "move", name: "Движение групп", x: 60, y: 44, kind: "route", note: "Схема, не дорога на карте Генштаба." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Дым полуземлянок", lines: ["Очаг", "Туман", "Скот"] },
    morning: { name: "Утро", title: "Два уклада", lines: ["Поле", "Всадник на гребне", "Река"] },
    day: { name: "День", title: "Работа и путь", lines: ["Серп", "Пыль", "Обмен"] },
    evening: { name: "Вечер", title: "Сход", lines: ["Горшок", "Чужая речь рядом", "Огонь"] },
    night: { name: "Ночь", title: "Неспокойный край", lines: ["Собака", "Дозор", "Степь"] },
  }),
  languages: [
    { id: "slavic", name: "Раннеславянская речь", lineage: ["праславянский", "ещё не восточнославянские языки письменной эпохи"], sample: { script: "*gordъ", meaning: "реконструкция корня «укреплённое поселение»", note: "Не запись 500 года." }, certainty: "reconstruction" },
    { id: "turkic", name: "Тюркские идиомы степи", lineage: ["постгуннские союзы", "ранние кочевые объединения степи"], sample: { script: "tengri · qan (?)", meaning: "«небо / высшее начало» · «правитель» — степная ономастика эпохи", note: "Гуннский и раннетюркские языки V–VI веков сохранились лишь в отдельных именах и титулах у византийских авторов." }, certainty: "inferred" },
  ],
  languageDisclaimer: "Около 500 года здесь могли звучать ранняя славянская речь и степные идиомы. Ни русский, ни современный украинский, ни «гуннский словарь» мы не подставляем как факт.",
  materials: [
    { id: "linen", name: "Лён", note: "Земледельческая среда.", image: plate },
    { id: "wool", name: "Шерсть", note: "Кафтан всадника и плащ.", image: plate },
    { id: "iron", name: "Железо", note: "Ножи, наконечники.", image: plate },
    { id: "glass", name: "Стекло", note: "Бусы как обмен.", image: plate },
  ],
  sources: [
    { title: "Шрамко Б. А. Древности Северского Донца", href: "http://kronk.spb.ru/library/shramko-ba-1962.htm" },
    { title: "Северский Донец — раннее Средневековье", href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%94%D0%BE%D0%BD%D0%B5%D1%86" },
  ],
  sites: [
    { name: "Пеньковские поселения лесостепи", note: "Ареал шире Донца; локальная плотность уточняется.", certainty: "inferred" },
  ],
  religion: [f("Языческие обряды земледельцев и степные культы сосуществуют. Христианство на этом берегу около 500 не является бытовой нормой.", "inferred")],
  economy: [f("Земледелие лесостепи + подвижное скотоводство степи + обмен.", "inferred")],
  activities: ["Пашня", "Переход", "Река", "Обмен", "Дозор"],
  nature: [
    { name: "Лесостепь", note: "Полуземлянки и пашня пеньковского круга.", image: `${img}/world.jpg` },
    { name: "Степь", note: "Постгуннские всадники на гребне.", image: `${img}/hero.jpg` },
    { name: "Река", note: "Брод важнее города.", image: `${img}/map.jpg` },
    { name: "Путь", note: "Движение групп, не одна колонна.", image: `${img}/hero.jpg` },
  ],
};
