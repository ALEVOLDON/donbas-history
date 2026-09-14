import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/scythian";
const plate = `${img}/artifacts.jpg`;

export const scythianEra: Era = {
  id: "scythian",
  music: ERA_MUSIC.scythian,
  year: -800,
  date: "~800 до н.э.",
  label: "800 до н.э.",
  title: "Скифская степь",
  subtitle: "Около 800 года до н.э.",
  kicker: "Донбасс",
  description:
    "Ранний железный век. Скифский круг понтийской степи: всадники, сложный лук, курганы. На Донце — скифские и родственные группы, не «одно царство со столицей».",
  period: "Скифская эпоха · ранний железный век",
  environment: "Открытая степь, курганные гряды, сезонные кочевья, контакт с лесостепными земледельцами.",
  homeLead: "Степь стала конной. Лук, конь и курган — формула эпохи, не костюм Голливуда.",
  peopleTitle: "Всадники и стан",
  peopleLead: "Скифы — имя греческих авторов для многих степных групп. Локальное самоназвание у Донца неизвестно.",
  clothingLead: "Кафтан, штаны, мягкие сапоги, горит. Золото — у части элиты, не у каждого пастуха.",
  worldTitle: "Кочевой стан",
  worldLead: "Кибитки, кони, котёл. Каменных городов скифов на среднем Донце нет.",
  mapTitle: "Понтийская степь",
  mapKicker: "Карта · ~800 до н.э.",
  quote: "Греки писали о скифах с юга. Здесь, на Донце, мы видим археологию степного железного века, а не Геродотову карту один в один.",
  heroImage: `${img}/hero.jpg`, worldImage: `${img}/world.jpg`, mapImage: `${img}/map.jpg`,
  materialsImage: plate, artifactsPlate: plate, tint: "oklch(0.52 0.09 55)",
  sound: { wind: 0.3, water: 0.04, fire: 0.08, animals: 0.12, work: 0.02, horses: 0.18, industrial: 0, urban: 0, birds: 0.04 },
  cultures: {
    scyth: { name: "Скифский круг", short: "Степные всадники", summary: "Ираноязычные (вероятно) кочевники понтийской степи VII–III вв. до н.э. Около 800 до н.э. — раннескифский / киммерийско-скифский горизонт. Границы «Скифии» у авторов не равны раскопу." },
    forest: { name: "Лесостепные земледельцы", short: "Соседи", summary: "Оседлые группы лесостепи, контактировавшие со степью. Не «славяне»: до славян ещё века." },
  },
  clothing: [
    { id: "s-kaftan", name: "Кафтан", slot: "outer", material: "Шерсть, кожа; у знати — импортные ткани", purpose: "Езда", context: "Короткий кафтан всадника восстанавливается по изображениям и аналогиям. Точный крой донецкого всадника неизвестен.", analogue: "Скифские изображения и погребения Северного Причерноморья", certainty: "reconstruction", wornBy: ["scyth-rider", "scyth-artisan"], image: `${img}/people/rider.jpg` },
    { id: "s-pants", name: "Штаны", slot: "pants", material: "Шерсть", purpose: "Посадка в седле", context: "Греки отмечали штаны как «варварский» признак. Это рабочая одежда всадника.", analogue: "Изобразительные источники скифского круга", certainty: "inferred", wornBy: ["scyth-rider", "scyth-artisan"] },
    { id: "s-boots", name: "Мягкие сапоги", slot: "footwear", material: "Кожа", purpose: "Стремя ещё нет — захват ноги и посадка иные", context: "Стремена появятся спустя много веков.", analogue: "Скифские комплексы", certainty: "reconstruction", wornBy: ["scyth-rider", "scyth-woman", "scyth-artisan"] },
    { id: "s-hat", name: "Башлык / войлок", slot: "headwear", material: "Войлок, кожа", purpose: "Солнце и ветер", context: "Остроконечный убор известен по изображениям. Не рогатый шлем.", analogue: "Скифская торевтика и греческая вазопись", certainty: "reconstruction", wornBy: ["scyth-rider"] },
    { id: "s-dress", name: "Длинное платье", slot: "dress", material: "Шерсть", purpose: "Женская одежда", context: "Элитные головные уборы известны по курганам; повседневный наряд скромнее.", analogue: "Женские скифские погребения", certainty: "reconstruction", wornBy: ["scyth-woman"], image: `${img}/people/woman.jpg` },
    { id: "s-gold", name: "Звериный стиль", slot: "jewelry", material: "Золото, бронза", purpose: "Статус, возможно оберег", context: "Знаменитое золото — элита Причерноморья. На среднем Донце набор скромнее; не копируем Толстую Могилу как местный быт.", analogue: "Скифская торевтика; донецкие курганы дают более скромный металл", certainty: "inferred", wornBy: ["scyth-woman"] },
  ],
  artifacts: [
    { id: "s-akinak", name: "Акинак", period: "VII–IV вв. до н.э.", material: "Железо, бронзовые ножны", function: "Короткий меч всадника", context: "Не у каждого. На 800 до н.э. — ранние формы.", analogue: "Скифские воинские комплексы", certainty: "known", image: `${img}/objects/akinak.jpg`, cultureIds: ["scyth"] },
    { id: "s-arrows", name: "Бронзовые наконечники", period: "ранний железный век", material: "Бронза", function: "Сложносоставной лук", context: "Трёхгранные / втульчатые наконечники — массовый тип.", analogue: "Скифские колчанные наборы", certainty: "known", image: `${img}/objects/arrows.jpg`, cultureIds: ["scyth"] },
    { id: "s-gorytos", name: "Горит", period: "скифская эпоха", material: "Кожа, дерево, иногда золотые обкладки", function: "Футляр лука и стрел", context: "Обкладки элитны. Бытовой горит — кожа.", analogue: "Изображения и курганы", certainty: "reconstruction", image: `${img}/objects/gorytos.jpg`, cultureIds: ["scyth"] },
    { id: "s-plaque", name: "Бляха звериного стиля", period: "скифская эпоха", material: "Золото / бронза", function: "Убор коня и одежды", context: "Реконструкция типа, не конкретный шедевр музея.", analogue: "Скифская торевтика", certainty: "reconstruction", image: `${img}/objects/plaque.jpg`, cultureIds: ["scyth"] },
    { id: "s-cauldron", name: "Котёл", period: "скифская эпоха", material: "Бронза", function: "Пища стана, ритуал", context: "Литые котлы известны. Не каждый стан имел большой котёл.", analogue: "Скифские комплексы степи", certainty: "inferred", image: `${img}/objects/cauldron.jpg`, cultureIds: ["scyth"] },
    { id: "s-bit", name: "Удила", period: "ранний железный век", material: "Железо / бронза", function: "Узда", context: "Конская упряжь — ключ эпохи. Стремян нет.", analogue: "Скифские уздечные наборы", certainty: "known", image: `${img}/objects/bit.jpg`, cultureIds: ["scyth"] },
  ],
  people: [
    {
      id: "scyth-rider", name: "Скифский всадник", role: "Всадник", cultureId: "scyth", yearLabel: "~800 до н.э.",
      summary: "Лук, конь, кафтан. Не «царь Скифии»: рядовой или знатный тип без имени.",
      portrait: `${img}/people/rider.jpg`, clothingIds: ["s-kaftan", "s-pants", "s-boots", "s-hat"], artifactIds: ["s-arrows", "s-akinak", "s-gorytos", "s-bit"],
      hotspots: [
        { id: "sr-hat", label: "Убор", x: 50, y: 10, target: { kind: "clothing", id: "s-hat" } },
        { id: "sr-bow", label: "Лук", x: 22, y: 42, target: { kind: "artifact", id: "s-arrows" } },
        { id: "sr-kaftan", label: "Кафтан", x: 52, y: 36, target: { kind: "clothing", id: "s-kaftan" } },
      ],
      tabs: personTabs({
        image: { body: "Раннескифский всадник понтийской степи. Киммерийцы в письменности чуть раньше / рядом — археологически граница спорная.", facts: facts([["Скифский горизонт железного века степи документирован.", "known"], ["Самоназвание человека у Донца неизвестно.", "unknown"]]) },
        clothing: { body: "Кафтан, штаны, сапоги, войлок. Это костюм езды, не карнавал.", facts: facts([["Штаны как тип отмечают античные авторы.", "inferred"]]) },
        gear: { body: "Сложносоставной лук — главное. Акинак — не у каждого. Стремян нет: посадка другая, чем у салтовского всадника 800 н.э.", facts: facts([["Стремена в эту эпоху не используются.", "known"]]) },
        life: { body: "Кочевье, сезонность, обмен с земледельцами лесостепи и с греческими эмпориями далеко на юге.", facts: facts([["Прямая греческая колония на среднем Донце неизвестна.", "known"]]) },
        language: { body: "Вероятно восточноиранская речь скифского круга. Связных текстов с Донца нет. Осетинский — далёкий живой родственник иранской ветви, не «запись 800 до н.э.».", facts: facts([["Иранская атрибуция скифов — консенсус.", "inferred"], ["Местный диалект не записан.", "unknown"]]) },
        archaeology: { body: "Скифские курганы степи и лесостепи; на Донце материал есть, но не равен царским курганам Днепра.", facts: facts([["Не переносим Солоху на каждый донецкий холм.", "inferred"]]) },
      }),
    },
    {
      id: "scyth-woman", name: "Женщина стана", role: "Женщина", cultureId: "scyth", yearLabel: "~800 до н.э.",
      summary: "От пастушки до знатной: археология даёт спектр, не одну царицу.",
      portrait: `${img}/people/woman.jpg`, clothingIds: ["s-dress", "s-boots", "s-gold"], artifactIds: ["s-plaque", "s-cauldron"],
      hotspots: [
        { id: "sw-gold", label: "Убор", x: 52, y: 14, target: { kind: "clothing", id: "s-gold" } },
        { id: "sw-dress", label: "Платье", x: 50, y: 48, target: { kind: "clothing", id: "s-dress" } },
      ],
      tabs: personTabs({
        image: { body: "Античные авторы писали о «амазонках». Часть женских погребений со оружием есть; делать всех женщин воительницами нельзя.", facts: facts([["Женские погребения с оружием встречаются, но не норма каждого могильника.", "inferred"]]) },
        clothing: { body: "Длинная одежда, украшения. Золото — элита.", facts: facts([["Повседневный наряд скромнее курганного.", "inferred"]]) },
        gear: { title: "Снаряжение", body: "Быт стана. Оружие — исключение, которое нужно оговаривать.", facts: facts([["Котёл и узда важнее меча для большинства.", "inferred"]]) },
        life: { body: "Молочное, шерсть, перекочёвка, дети.", facts: facts([["Кочевое хозяйство — основа.", "known"]]) },
        language: { body: "Та же вероятная иранская речь. Отдельного «женского языка» источники не дают.", facts: facts([["Нет текстов.", "unknown"]]) },
        archaeology: { body: "Женские скифские комплексы степи; локальная плотность на среднем Донце скромнее днепровской.", facts: facts([["Элита ≠ рядовая женщина.", "known"]]) },
      }),
    },
    {
      id: "scyth-artisan", name: "Мастер стана", role: "Ремесленник", cultureId: "scyth", yearLabel: "~800 до н.э.",
      summary: "Кость, кожа, металл. Звериный стиль — язык форм, не обязательно местный ювелир мирового уровня.",
      portrait: `${img}/people/artisan.jpg`, clothingIds: ["s-kaftan", "s-pants", "s-boots"], artifactIds: ["s-plaque", "s-arrows", "s-bit"],
      hotspots: [
        { id: "sa-plaque", label: "Бляха", x: 40, y: 44, target: { kind: "artifact", id: "s-plaque" } },
      ],
      tabs: personTabs({
        image: { body: "Ремесло кочевья: ремонт упряжи, наконечники, кожа. Большое золото могли делать в других мастерских.", facts: facts([["Производство наконечников массовое.", "known"]]) },
        clothing: { body: "Тот же всаднический крой без парада.", facts: facts([["Реконструкция.", "reconstruction"]]) },
        gear: { title: "Снаряжение", body: "Инструмент по коже и металлу.", facts: facts([["Набор инструментов редко полон.", "inferred"]]) },
        life: { body: "Стан, обмен, заказ знати.", facts: facts([["Специализация предполагается.", "inferred"]]) },
        language: { body: "Вероятно та же иранская среда, плюс слова соседей.", facts: facts([["Многоязычие степи правдоподобно.", "inferred"]]) },
        archaeology: { body: "Следы производства в слоях стоянок и в составе кладов/погребений.", facts: facts([["Цех как здание редко уловим.", "unknown"]]) },
      }),
    },
  ],
  buildings: [
    { id: "camp", name: "Стан", summary: "Кибитки и войлок.", body: "Юрта поздних кочевников — осторожная аналогия. Скифский стан — повозки, шатры, открытый котёл.", facts: [f("Каменного города скифов на среднем Донце нет.", "known")], image: `${img}/world.jpg`, x: 44, y: 48 },
    { id: "horses", name: "Табун", summary: "Конь — оружие и пища.", body: "Без стремян. Посадка и бой другие, чем в 800 н.э.", facts: [f("Конские захоронения характерны для скифского круга.", "known")], image: `${img}/hero.jpg`, x: 18, y: 56 },
    { id: "kurgan", name: "Курган", summary: "Могила всадника.", body: "Не каждый холм — царский. Большинство насыпей скромны.", facts: [f("Скифские курганы степи документированы.", "known")], image: `${img}/map.jpg`, x: 78, y: 28 },
  ],
  worldHotspots: [
    { id: "camp", label: "Стан", x: 44, y: 48, kind: "spot" },
    { id: "people", label: "Люди", x: 52, y: 58, kind: "route", to: "/people" },
    { id: "horses", label: "Кони", x: 18, y: 56, kind: "spot" },
    { id: "kurgan", label: "Курган", x: 78, y: 28, kind: "spot" },
    { id: "cloth", label: "Одежда", x: 64, y: 40, kind: "route", to: "/clothing" },
    { id: "gear", label: "Лук", x: 32, y: 36, kind: "route", to: "/artifacts" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 64, kind: "river", note: "Вода кочевья." },
    { id: "steppe", name: "Степь", x: 70, y: 50, kind: "steppe", note: "Основное пространство скифского круга." },
    { id: "forest", name: "Лесостепь", x: 32, y: 28, kind: "forest", note: "Контакт с земледельцами. Не славянский ещё мир." },
    { id: "route", name: "Путь на юг", x: 80, y: 72, kind: "route", note: "К морю и греческим эмпориям — далеко и не каждый год." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Табун", lines: ["Кони", "Дым котла", "Трава в росе"] },
    morning: { name: "Утро", title: "Выезд", lines: ["Лук", "Дозор", "Дойка"] },
    day: { name: "День", title: "Степь", lines: ["Пастьба", "Горизонт", "Пыль"] },
    evening: { name: "Вечер", title: "Котёл", lines: ["Стан", "Рассказ", "Огонь"] },
    night: { name: "Ночь", title: "Караул", lines: ["Кони храпят", "Курган", "Звёзды"] },
  }),
  languages: [{ id: "iranian", name: "Скифский (иранская ветвь)", lineage: ["восточноиранские языки степи", "скифо-сарматский ареал", "дальняя связь с осетинской линией"], sample: { script: "*dānu · *aspa", meaning: "«вода / река» (корень имени Донец) · «конь»", note: "Реконструированные восточноиранские основы по ономастике и скифским глоссам у античных авторов." }, certainty: "inferred" }],
  languageDisclaimer: "Скифский язык почти не сохранился. Мы не озвучиваем его как современный иранский и не называем его русским.",
  materials: [
    { id: "iron", name: "Железо", note: "Мечи, удила, ножи.", image: plate },
    { id: "bronze", name: "Бронза", note: "Наконечники, котлы, бляхи.", image: plate },
    { id: "leather", name: "Кожа", note: "Горит, обувь, уздечка.", image: plate },
    { id: "gold", name: "Золото", note: "Элита, не массовый быт Донца.", image: plate },
  ],
  sources: [
    { title: "Шрамко Б. А. Древности Северского Донца — железный век", href: "http://kronk.spb.ru/library/shramko-ba-1962.htm" },
    { title: "Северский Донец — археологический обзор", href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%94%D0%BE%D0%BD%D0%B5%D1%86" },
  ],
  sites: [
    { name: "Скифские курганы степи Донца", note: "Горизонт раннего железного века; не путать с бронзовыми насыпями.", certainty: "known" },
  ],
  religion: [f("Звериный стиль и конские захоронения — ритуальный язык. Имена богов известны через греков и спорны для Донца.", "inferred")],
  economy: [f("Кочевое скотоводство, охота, обмен с лесостепью и, опосредованно, с югом.", "known")],
  activities: ["Езда", "Лук", "Табун", "Котёл", "Курган"],
  nature: [
    { name: "Конь", note: "Оружие, пища и мера богатства. Стремян ещё нет.", image: `${img}/hero.jpg` },
    { name: "Открытая степь", note: "Сезонные кочевья, не город.", image: `${img}/map.jpg` },
    { name: "Курганы", note: "Большинство насыпей скромнее царских курганов Днепра.", image: `${img}/map.jpg` },
    { name: "Овца и табун", note: "Кочевое стадо — основа.", image: `${img}/world.jpg` },
  ],
};
