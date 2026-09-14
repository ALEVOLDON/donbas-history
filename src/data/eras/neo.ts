import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/neo";
const plate = `${img}/artifacts.jpg`;

export const neoEra: Era = {
  id: "neo",
  music: ERA_MUSIC.neo,
  year: -5000,
  date: "~5 000 до н.э.",
  label: "5 000 до н.э.",
  title: "Первые земледельцы",
  subtitle: "Около 5000 года до н.э.",
  kicker: "Донбасс",
  description:
    "Неолит Подонцовья. Ранние земледельцы и скотоводы днепро-донецкого круга: керамика, шлифованный камень, стоянки-поселения у реки.",
  period: "Неолит · ранние земледельцы и скотоводы",
  environment:
    "Тёплый атлантический голоцен. Лесостепь, озёра-старицы, широколиственный лес по Донцу. Домашний бык уже появляется; охота и рыба остаются важны.",
  homeLead: "Река, глина, камень и первые стада. Мир ещё не бронзовый и не «трипольский город».",
  peopleTitle: "Первые оседлые у реки",
  peopleLead:
    "Днепро-донецкий круг и соседние традиции. Это не одно племя и не прямые «предки казаков».",
  clothingLead: "Кожа, растительное волокно, кость. Тканый лён для этой даты в регионе предполагается осторожно.",
  worldTitle: "Поселение у старицы",
  worldLead: "Небольшие жилища, керамика, шлифованный топор. Реконструкция по поселениям неолита — ранней бронзы Северского Донца.",
  mapTitle: "Подонцовье неолита",
  mapKicker: "Карта · ~5 000 до н.э.",
  quote: "Почти все неолитические поселения бассейна стояли вдоль Донца и его притоков.",
  heroImage: `${img}/hero.jpg`,
  worldImage: `${img}/world.jpg`,
  mapImage: `${img}/map.jpg`,
  materialsImage: plate,
  artifactsPlate: plate,
  tint: "oklch(0.48 0.06 130)",
  sound: { wind: 0.16, water: 0.14, fire: 0.08, animals: 0.1, work: 0.06, horses: 0, industrial: 0, urban: 0, birds: 0.1 },
  cultures: {
    dd: {
      name: "Днепро-донецкий круг",
      short: "Неолит лесостепи",
      summary:
        "Культура V–IV тыс. до н.э. севернее Чёрного моря. Охота, рыба, ранняя керамика, позднее — элементы производящего хозяйства. Этническое имя неизвестно.",
    },
  },
  clothing: [
    { id: "n-wrap", name: "Кожаная накидка", slot: "outer", material: "Выделанная кожа, возможно растительное волокно", purpose: "Повседневная одежда", context: "Текстиль сохраняется крайне редко. Крой — реконструкция.", analogue: "Неолитические поселения Подонцовья", certainty: "reconstruction", wornBy: ["neo-farmer", "neo-potter", "neo-fisher"], image: `${img}/people/farmer.jpg` },
    { id: "n-pants", name: "Простые штаны", slot: "pants", material: "Кожа / волокно", purpose: "Работа у воды и в лесу", context: "Покрой неизвестен.", analogue: "Этнографическая осторожная аналогия", certainty: "inferred", wornBy: ["neo-farmer", "neo-fisher"] },
    { id: "n-shoes", name: "Мягкая обувь", slot: "footwear", material: "Кожа", purpose: "Берег и лес", context: "Реконструкция.", analogue: "Кожа неолита почти не доходит", certainty: "reconstruction", wornBy: ["neo-farmer", "neo-potter", "neo-fisher"] },
    { id: "n-beads", name: "Бусы из раковин", slot: "jewelry", material: "Раковина, кость, камень", purpose: "Украшение, обмен", context: "Бусы и подвески встречаются в неолитических комплексах.", analogue: "Могильники мариупольского круга (чуть позже / рядом)", certainty: "inferred", wornBy: ["neo-potter"] },
    { id: "n-belt", name: "Ремень", slot: "accessory", material: "Кожа", purpose: "Носить орудия", context: "Пряжек-металла нет.", analogue: "Поселения неолита Донца", certainty: "inferred", wornBy: ["neo-farmer", "neo-fisher"] },
  ],
  artifacts: [
    { id: "n-pot", name: "Остродонный сосуд", period: "VI–V тыс. до н.э.", material: "Глина", function: "Варка, хранение", context: "Ранняя керамика Подонцовья часто остродонная. Роспись трипольского типа сюда не переносится.", analogue: "Поселения неолита Северского Донца (Санжаров, Котова и др.)", certainty: "known", image: `${img}/objects/pot.jpg`, cultureIds: ["dd"] },
    { id: "n-adze", name: "Шлифованный топор / тесло", period: "V тыс. до н.э.", material: "Камень", function: "Дерево, лодка-долблёнка", context: "Полированный камень — маркер неолита.", analogue: "Подонцовье; в устье Оскола известен древний чёлн", certainty: "known", image: `${img}/objects/adze.jpg`, cultureIds: ["dd"] },
    { id: "n-flint", name: "Кремнёвый нож", period: "V тыс. до н.э.", material: "Кремень", function: "Быт, разделка", context: "Микролиты ещё встречаются, позже уступают место крупным орудиям.", analogue: "Стоянки у Кременских озёр, Тубы, Айдара", certainty: "known", image: `${img}/objects/flint.jpg`, cultureIds: ["dd"] },
    { id: "n-harpoon", name: "Костяной гарпун", period: "V тыс. до н.э.", material: "Кость", function: "Рыба", context: "Рыболовство на Донце предполагается по кости и расположению стоянок.", analogue: "Неолит Подонцовья", certainty: "inferred", image: `${img}/objects/harpoon.jpg`, cultureIds: ["dd"] },
    { id: "n-grind", name: "Зернотёрка", period: "V тыс. до н.э.", material: "Камень", function: "Растирание зерна и красок", context: "Не каждое поселение — пашня. Доля земледелия спорная.", analogue: "Поселения неолита — энеолита Донца", certainty: "inferred", image: `${img}/objects/grind.jpg`, cultureIds: ["dd"] },
    { id: "n-beads", name: "Бусы", period: "V–IV тыс. до н.э.", material: "Раковина, камень", function: "Украшение", context: "Часть находок относится к мариупольским могильникам — соседний, не тождественный горизонт.", analogue: "Неолитические могильники Приазовья и Донца", certainty: "inferred", image: `${img}/objects/beads.jpg`, cultureIds: ["dd"] },
  ],
  people: [
    {
      id: "neo-farmer", name: "Ранний земледелец", role: "Хозяин двора", cultureId: "dd", yearLabel: "~5 000 до н.э.",
      summary: "Огород / просоподобные культуры плюс охота. Не крестьянин средневековья.",
      portrait: `${img}/people/farmer.jpg`, clothingIds: ["n-wrap", "n-pants", "n-shoes", "n-belt"], artifactIds: ["n-adze", "n-grind", "n-flint"],
      hotspots: [
        { id: "nf-wrap", label: "Накидка", x: 50, y: 32, target: { kind: "clothing", id: "n-wrap" } },
        { id: "nf-adze", label: "Тесло", x: 28, y: 48, target: { kind: "artifact", id: "n-adze" } },
      ],
      tabs: personTabs({
        image: { body: "Мужчина днепро-донецкого круга. Производящее хозяйство только начинается: это не «неолитическая революция как в Плодородном полумесяце».", facts: facts([["Одомашнивание быка в бассейне фиксируется.", "known"], ["Доля пашни неизвестна.", "unknown"]]) },
        clothing: { body: "Кожа и волокно. Вышивки «славянского» типа — анахронизм на четыре тысячи лет.", facts: facts([["Металлических пряжек нет.", "known"]]) },
        gear: { title: "Орудия", body: "Тесло, нож, зернотёрка. Воинский набор не типичен.", facts: facts([["Шлифованный камень — устойчивый тип.", "known"]]) },
        life: { body: "Жилище у воды, керамика, скот, рыба. Полуземлянка возможна, но не обязательна для каждой стоянки.", facts: facts([["Жилище неолита раскопано, например, на ранненеолитических памятниках Подонцовья.", "known"]]) },
        language: { body: "Точный язык неизвестен. Связывать этих людей с индоевропейцами можно только как гипотезу соседних/поздних степных групп, не как подпись под этим двором.", facts: facts([["Язык не установлен.", "unknown"]]) },
        archaeology: { body: "Серебрянское и другие многослойные поселения Донца, стоянки у Кременских озёр, Тубы, Айдара.", facts: facts([["Неолит Подонцовья документирован монографиями Санжарова, Котовой и др.", "known"]]) },
      }),
    },
    {
      id: "neo-potter", name: "Гончарка", role: "Женщина", cultureId: "dd", yearLabel: "~5 000 до н.э.",
      summary: "Лепная керамика без круга. Остродонные сосуды — характерный ранний тип.",
      portrait: `${img}/people/potter.jpg`, clothingIds: ["n-wrap", "n-shoes", "n-beads"], artifactIds: ["n-pot", "n-beads", "n-grind"],
      hotspots: [
        { id: "np-pot", label: "Сосуд", x: 40, y: 48, target: { kind: "artifact", id: "n-pot" } },
        { id: "np-beads", label: "Бусы", x: 52, y: 22, target: { kind: "clothing", id: "n-beads" } },
      ],
      tabs: personTabs({
        image: { body: "Керамика — новый навык эпохи. Гончарный круг появится много позже.", facts: facts([["Лепная остродонная посуда характерна.", "known"]]) },
        clothing: { body: "Скромный костюм. Бусы — если группа их имела.", facts: facts([["Крой неизвестен.", "unknown"]]) },
        gear: { title: "Снаряжение", body: "Глина, отощитель, костёр обжига. Не печь XIX века.", facts: facts([["Горны как мастерские редко планируются.", "inferred"]]) },
        life: { body: "Дом, сосуды, пища, дети. Рыба и крупа.", facts: facts([["Рацион смешанный.", "inferred"]]) },
        language: { body: "Точный язык неизвестен.", facts: facts([["Неизвестно.", "unknown"]]) },
        archaeology: { body: "Керамические комплексы поселений неолита — ранней бронзы Донца.", facts: facts([["Типология посуды опубликована.", "known"]]) },
      }),
    },
    {
      id: "neo-fisher", name: "Рыболов-скотовод", role: "Мужчина у воды", cultureId: "dd", yearLabel: "~5 000 до н.э.",
      summary: "Донец кормит рыбой. Рядом — уже домашние животные.",
      portrait: `${img}/people/fisher.jpg`, clothingIds: ["n-wrap", "n-pants", "n-shoes", "n-belt"], artifactIds: ["n-harpoon", "n-flint", "n-adze"],
      hotspots: [
        { id: "ns-harp", label: "Гарпун", x: 30, y: 50, target: { kind: "artifact", id: "n-harpoon" } },
      ],
      tabs: personTabs({
        image: { body: "Не «только рыбак»: хозяйство смешанное.", facts: facts([["Стоянки привязаны к воде.", "known"]]) },
        clothing: { body: "Практичная кожа у реки.", facts: facts([["Реконструкция.", "reconstruction"]]) },
        gear: { title: "Снаряжение", body: "Гарпун, сеть (дерево и лыко почти не сохраняются), тесло для лодки.", facts: facts([["Долблёный чёлн в регионе известен (устье Оскола).", "known"]]) },
        life: { body: "Сезон рыбы, выпас, охота.", facts: facts([["Домашний бык появляется.", "known"]]) },
        language: { body: "Точный язык неизвестен.", facts: facts([["Неизвестно.", "unknown"]]) },
        archaeology: { body: "Костяной инвентарь и расположение стоянок — главный аргумент о рыбе.", facts: facts([["Сети не сохранились.", "unknown"]]) },
      }),
    },
  ],
  buildings: [
    { id: "houses", name: "Жилища", summary: "Небольшие постройки у воды.", body: "Дерево, камыш, глина. Планировка известна по ямам отдельных памятников, не по стоящим стенам.", facts: [f("Жилища неолита Подонцовья раскопаны точечно.", "inferred")], image: `${img}/world.jpg`, x: 40, y: 44 },
    { id: "yard", name: "Скот", summary: "Бык, возможно собака, охота рядом.", body: "Это ещё не кочевое стадо бронзы.", facts: [f("Одомашнивание быка фиксируется.", "known")], image: `${img}/hero.jpg`, x: 70, y: 52 },
    { id: "river", name: "Река", summary: "Рыба, чёлн, путь.", body: "Старицы Кременских озёр — важный микрорегион.", facts: [f("Привязка к воде устойчива.", "known")], image: `${img}/map.jpg`, x: 58, y: 78 },
    { id: "field", name: "Участок", summary: "Раннее земледелие.", body: "Не поле XIX века. Небольшой участок, зернотёрка, серп ещё не железный.", facts: [f("Доля земледелия спорная.", "inferred")], image: `${img}/world.jpg`, x: 78, y: 48 },
  ],
  worldHotspots: [
    { id: "houses", label: "Жилища", x: 40, y: 44, kind: "spot" },
    { id: "people", label: "Люди", x: 48, y: 56, kind: "route", to: "/people" },
    { id: "yard", label: "Скот", x: 70, y: 52, kind: "spot" },
    { id: "field", label: "Участок", x: 78, y: 48, kind: "spot" },
    { id: "cloth", label: "Одежда", x: 62, y: 38, kind: "route", to: "/clothing" },
    { id: "gear", label: "Керамика", x: 28, y: 40, kind: "route", to: "/artifacts" },
    { id: "river", label: "Река", x: 58, y: 78, kind: "spot" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 64, kind: "river", note: "Лента поселений." },
    { id: "krem", name: "Кременские озёра", x: 36, y: 42, kind: "settlement", note: "Группа неолитических стоянок." },
    { id: "forest", name: "Лесостепь", x: 30, y: 24, kind: "forest", note: "Охота и дерево." },
    { id: "steppe", name: "Степь", x: 76, y: 74, kind: "steppe", note: "Открытые угодья; граница подвижна." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Дым над камышом", lines: ["Очаг", "Скот", "Туман на старице"] },
    morning: { name: "Утро", title: "Глина и сеть", lines: ["Лепят сосуд", "Чинят чёлн", "Выгон"] },
    day: { name: "День", title: "Работа у воды", lines: ["Рыба", "Тесло", "Участок"] },
    evening: { name: "Вечер", title: "Варка в горшке", lines: ["Очаг", "Сход", "Комары у реки"] },
    night: { name: "Ночь", title: "Собака и угли", lines: ["Жилища", "Река", "Лес"] },
  }),
  languages: [{ id: "unknown", name: "Язык неизвестен", lineage: ["нет письменности", "этническое имя не читается"], sample: { script: "—", meaning: "Точный язык населения неизвестен", note: "Не подставляем индоевропейский как доказанный факт этого двора." }, certainty: "unknown" }],
  languageDisclaimer: "Для неолита Подонцовья язык не установлен. Любая современная речь здесь была бы ошибкой.",
  materials: [
    { id: "clay", name: "Глина", note: "Первая массовая посуда.", image: plate },
    { id: "stone", name: "Шлифованный камень", note: "Топоры и тёсла.", image: plate },
    { id: "flint", name: "Кремень", note: "Ещё главный режущий материал.", image: plate },
    { id: "bone", name: "Кость", note: "Гарпуны, шилья, бусы.", image: plate },
  ],
  sources: [
    { title: "Санжаров С. Н., Котова Н. С. и др. Поселения неолита — ранней бронзы Северского Донца. 2000", href: "https://www.academia.edu/49552190", note: "Базовая монография." },
    { title: "Dnieper–Donets culture", href: "https://en.wikipedia.org/wiki/Dnieper%E2%80%93Donets_culture", note: "Датировки и ареал." },
    { title: "История Луганского края (архив, раздел неолита)", href: "https://lg.archives.gov.ua/download/2017/luhansk_history.pdf" },
    { title: "Шрамко Б. А. Древности Северского Донца", href: "http://kronk.spb.ru/library/shramko-ba-1962.htm" },
  ],
  sites: [
    { name: "Серебрянское поселение", note: "Многослойный памятник на Донце: неолит — бронза.", certainty: "known" },
    { name: "Стоянки Кременских озёр", note: "Неолитические стоянки Подонцовья.", certainty: "known" },
    { name: "Туба / Зановское", note: "Группа стоянок 6–5 тыс. до н.э.", certainty: "known" },
  ],
  religion: [f("Погребения и украшения говорят о ритуале, но пантеон неизвестен.", "unknown")],
  economy: [f("Смешанное хозяйство: охота, рыба, ранний скот, элементы земледелия.", "inferred")],
  activities: ["Керамика", "Рыба", "Скот", "Шлифовка камня", "Охота"],
  nature: [
    { name: "Старицы Донца", note: "Озёра-старицы и камыш — ось стоянок.", image: `${img}/map.jpg` },
    { name: "Домашний бык", note: "Одомашнивание уже появляется; охота рядом.", image: `${img}/hero.jpg` },
    { name: "Широколиственный лес", note: "Тёплый атлантический голоцен.", image: `${img}/world.jpg` },
    { name: "Рыба", note: "Река кормит. Сети почти не сохраняются.", image: `${img}/map.jpg` },
  ],
};
