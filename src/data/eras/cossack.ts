import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f, facts, gradedDay, personTabs } from "./helpers";

const img = "/images/eras/cossack";
const plate = `${img}/artifacts.jpg`;

export const cossackEra: Era = {
  id: "cossack",
  music: ERA_MUSIC.cossack,
  year: 1700,
  date: "~1700 н.э.",
  label: "1700",
  title: "Донецкое зимовье",
  subtitle: "Около 1700 года",
  kicker: "Донбасс",
  description:
    "Казацкая эпоха. После Азовских походов и мира 1700 года: зимовья, слободские и донские казаки, соль Бахмута, пашня и рыба. Не открытка XIX века.",
  period: "Казацкая эпоха · зимовья",
  environment: "Река, лесостепь, малое поселение с тыном, огород, сети. Бахмутские соляные промыслы уже работают.",
  homeLead: "Казак здесь — хозяин зимовья и служилый, не артист с оселедцем из лубочной картины.",
  peopleTitle: "Люди зимовья",
  peopleLead: "Казак, казачка, рыбак. Слободские полки и Дон близко, но это не Запорожская Сечь на Днепре.",
  clothingLead: "Кафтан рубежа XVII–XVIII вв., сапоги, сабля. Без черкески Кавказа и без театрального «запорожца».",
  worldTitle: "Зимовье на Донце",
  worldLead: "Несколько срубов, тын, огород, сети. Реконструкция типа, не конкретная станица.",
  mapTitle: "Река и слободы",
  mapKicker: "Карта · ~1700",
  quote: "Край заселяется с севера и с Дона. Соль, рыба и служба держат людей у реки.",
  heroImage: `${img}/hero.jpg`, worldImage: `${img}/world.jpg`, mapImage: `${img}/map.jpg`,
  materialsImage: plate, artifactsPlate: plate, tint: "oklch(0.48 0.05 120)",
  sound: { wind: 0.14, water: 0.16, fire: 0.06, animals: 0.08, work: 0.06, horses: 0.1, industrial: 0, urban: 0, birds: 0.1 },
  cultures: {
    cossack: { name: "Казаки", short: "Зимовье", summary: "Донские и слободские казаки. Около 1700 — служилые сообщества, не этнос «казак испокон». Изюмский слободской полк прикрывает этот край." },
    salt: { name: "Солевары", short: "Бахмут", summary: "Торские и бахмутские промыслы. Соль — один из первых «индустрий» края, ещё до угля." },
  },
  clothing: [
    { id: "k-coat", name: "Кафтан", slot: "outer", material: "Сукно, шерсть", purpose: "Служба и двор", context: "Крой ок. 1700: длинный кафтан, не черкеска и не чекмень XIX в. как единственный тип.", analogue: "Восточноевропейская одежда рубежа XVII–XVIII вв.", certainty: "reconstruction", wornBy: ["cos-man"], image: `${img}/people/cossack.jpg` },
    { id: "k-shirt", name: "Рубаха", slot: "dress", material: "Лён", purpose: "Нижний слой; женская повседневность", context: "Вышивка возможна, но не костюм Полтавщины XIX в.", analogue: "Слобожанский быт ок. 1700", certainty: "reconstruction", wornBy: ["cos-woman"], image: `${img}/people/woman.jpg` },
    { id: "k-pants", name: "Штаны", slot: "pants", material: "Сукно, полотно", purpose: "Езда и работа", context: "Широкие шаровары как обязательный символ — поздний стереотип.", analogue: "Служилая одежда ок. 1700", certainty: "inferred", wornBy: ["cos-man", "cos-fisher"] },
    { id: "k-boots", name: "Сапоги", slot: "footwear", material: "Кожа", purpose: "Двор и седло", context: "Реконструкция.", analogue: "Кожаные изделия XVII–XVIII вв.", certainty: "reconstruction", wornBy: ["cos-man", "cos-woman", "cos-fisher"] },
    { id: "k-hat", name: "Шапка", slot: "headwear", material: "Мех, сукно", purpose: "Зима", context: "Не смушковая кубанка как единственный тип.", analogue: "Слобожанские изображения", certainty: "reconstruction", wornBy: ["cos-man"] },
    { id: "k-apron", name: "Запон", slot: "accessory", material: "Лён", purpose: "Работа во дворе", context: "Женский рабочий слой.", analogue: "Быт зимовья", certainty: "inferred", wornBy: ["cos-woman"] },
  ],
  artifacts: [
    { id: "k-sabre", name: "Сабля", period: "ок. 1700", material: "Сталь, дерево, кожа", function: "Служба", context: "Не у каждого в поле. Ружьё уже обычнее, чем в 1500.", analogue: "Казачье оружие XVII–XVIII вв.", certainty: "known", image: `${img}/objects/sabre.jpg`, cultureIds: ["cossack"] },
    { id: "k-flask", name: "Натруска / пороховница", period: "ок. 1700", material: "Рог, кожа, дерево", function: "Огнестрел", context: "Пищаль и ружьё — часть службы.", analogue: "Военный быт рубежа веков", certainty: "inferred", image: `${img}/objects/flask.jpg`, cultureIds: ["cossack"] },
    { id: "k-net", name: "Грузило сети", period: "XVII–XVIII вв.", material: "Камень, глина", function: "Рыба Донца", context: "Рыболовство — хозяйство зимовья.", analogue: "Речной быт Подонцовья", certainty: "inferred", image: `${img}/objects/net.jpg`, cultureIds: ["cossack"] },
    { id: "k-bowl", name: "Деревянная миска", period: "ок. 1700", material: "Дерево", function: "Пища", context: "Глина тоже есть. Фарфор — редкость.", analogue: "Быт слобод", certainty: "inferred", image: `${img}/objects/bowl.jpg`, cultureIds: ["cossack"] },
    { id: "k-cross", name: "Нательный крест", period: "ок. 1700", material: "Медь, серебро", function: "Православие", context: "Церковь в малом зимовье может быть раз в сезоне.", analogue: "Православный быт слобод", certainty: "known", image: `${img}/objects/cross.jpg`, cultureIds: ["cossack"] },
    { id: "k-pan", name: "Црен (солеварня)", period: "XVII–XVIII вв.", material: "Железо", function: "Выварка соли", context: "Бахмут / Тор — соляной промысел. Не угольная шахта.", analogue: "Бахмутские промыслы", certainty: "known", image: `${img}/objects/pan.jpg`, cultureIds: ["salt"] },
  ],
  people: [
    {
      id: "cos-man", name: "Казак зимовья", role: "Служилый", cultureId: "cossack", yearLabel: "~1700",
      summary: "Пашня, конь, служба. Не сечевик с лубочной открытки.",
      portrait: `${img}/people/cossack.jpg`, clothingIds: ["k-coat", "k-pants", "k-boots", "k-hat"], artifactIds: ["k-sabre", "k-flask", "k-cross"],
      hotspots: [
        { id: "cm-hat", label: "Шапка", x: 50, y: 10, target: { kind: "clothing", id: "k-hat" } },
        { id: "cm-coat", label: "Кафтан", x: 52, y: 36, target: { kind: "clothing", id: "k-coat" } },
        { id: "cm-sabre", label: "Сабля", x: 78, y: 48, target: { kind: "artifact", id: "k-sabre" } },
      ],
      tabs: personTabs({
        image: { body: "Тип донского или слободского казака ок. 1700. Оселедец как обязательный знак — поздний стереотип, не паспорт.", facts: facts([["Изюмский слободской полк существует с 1680-х.", "known"], ["Конкретная станица кадра — тип.", "reconstruction"]]) },
        clothing: { body: "Кафтан, сапоги, шапка. Жупан «как в опере» не ставим обязательным.", facts: facts([["Мундирной униформы нет.", "known"]]) },
        gear: { body: "Сабля, ружьё, конь. Пика возможна.", facts: facts([["Огнестрел обычен.", "known"]]) },
        life: { body: "Зимовье: дом, огород, скот, рыба, поход по приказу.", facts: facts([["Зимовья — характерная форма освоения.", "known"]]) },
        language: { body: "Восточнославянские диалекты слобод и Дона. Это предки украинских и южнорусских говоров, не литературный стандарт.", facts: facts([["Письмо — канцелярия полка, не «язык народа как сейчас».", "inferred"]]) },
        archaeology: { body: "Поселения XVII–XVIII вв., церкви, кладбища, солеварни. Археология Нового времени скромнее, чем салтово.", facts: facts([["Письменные источники уже есть.", "known"]]) },
      }),
    },
    {
      id: "cos-woman", name: "Хозяйка зимовья", role: "Женщина", cultureId: "cossack", yearLabel: "~1700",
      summary: "Двор, огород, дети. Не костюмированная казачка ярмарки.",
      portrait: `${img}/people/woman.jpg`, clothingIds: ["k-shirt", "k-apron", "k-boots"], artifactIds: ["k-bowl", "k-cross", "k-net"],
      hotspots: [
        { id: "cw-shirt", label: "Рубаха", x: 50, y: 34, target: { kind: "clothing", id: "k-shirt" } },
        { id: "cw-apron", label: "Запон", x: 50, y: 48, target: { kind: "clothing", id: "k-apron" } },
      ],
      tabs: personTabs({
        image: { body: "Рабочий двор. Плахта XIX века сюда рано.", facts: facts([["Этнографический «национальный костюм» складывается позже.", "known"]]) },
        clothing: { body: "Лён, запон, платок.", facts: facts([["Крой — реконструкция.", "reconstruction"]]) },
        gear: { title: "Снаряжение", body: "Ведра, прялка, миска. Не сабля.", facts: facts([["Хозяйственный инвентарь.", "inferred"]]) },
        life: { body: "Пока муж в походе — двор на ней. Рыба, огород, скот.", facts: facts([["Женский труд зимовья критичен.", "inferred"]]) },
        language: { body: "Те же слободские говоры.", facts: facts([["Не литературный украинский XIX в.", "inferred"]]) },
        archaeology: { body: "Быт читается по усадьбам и кладбищам.", facts: facts([["Письмо редко женское.", "inferred"]]) },
      }),
    },
    {
      id: "cos-fisher", name: "Рыбак", role: "Промысел", cultureId: "cossack", yearLabel: "~1700",
      summary: "Донец кормит. Сети у тына.",
      portrait: `${img}/people/fisher.jpg`, clothingIds: ["k-coat", "k-pants", "k-boots"], artifactIds: ["k-net", "k-bowl", "k-pan"],
      hotspots: [
        { id: "cf-net", label: "Сеть", x: 30, y: 50, target: { kind: "artifact", id: "k-net" } },
      ],
      tabs: personTabs({
        image: { body: "Рыболовство — легальный промысел зимовья, не только «вольная добыча».", facts: facts([["Рыба Донца — устойчивый ресурс.", "known"]]) },
        clothing: { body: "Рабочий кафтан, часто проще служилого.", facts: facts([["Реконструкция.", "reconstruction"]]) },
        gear: { title: "Снаряжение", body: "Сеть, чёлн, нож.", facts: facts([["Чёлн не корабль.", "known"]]) },
        life: { body: "Сезон хода рыбы, соль для засола (Бахмут).", facts: facts([["Связь рыбы и соли логична.", "inferred"]]) },
        language: { body: "Слободские / донские говоры.", facts: facts([["Профессиональный жаргон не записан.", "unknown"]]) },
        archaeology: { body: "Грузила, крючки, редкие лодки.", facts: facts([["Органика сетей почти не доходит.", "inferred"]]) },
      }),
    },
  ],
  buildings: [
    { id: "houses", name: "Зимовье", summary: "Срубы и тын.", body: "Не станица XIX века с широкой улицей. Малый двор у реки.", facts: [f("Зимовья документированы источниками.", "known")], image: `${img}/world.jpg`, x: 42, y: 46 },
    { id: "field", name: "Огород / пашня", summary: "Просо, овощ, скот.", body: "Земледелие возвращается в край после Поля.", facts: [f("Слободская колонизация несёт пашню.", "known")], image: `${img}/hero.jpg`, x: 74, y: 52 },
    { id: "river", name: "Река", summary: "Рыба и путь.", body: "Донец снова обжит плотно, чем в 1500.", facts: [f("Речные промыслы описаны.", "inferred")], image: `${img}/map.jpg`, x: 56, y: 78 },
    { id: "salt", name: "Соль", summary: "Бахмут / Тор.", body: "Выварка соли — местная индустрия до угля. На панораме может быть лишь намёк.", facts: [f("Бахмутские промыслы действуют в XVII–XVIII вв.", "known")], image: plate, x: 22, y: 40 },
  ],
  worldHotspots: [
    { id: "houses", label: "Зимовье", x: 42, y: 46, kind: "spot" },
    { id: "people", label: "Люди", x: 50, y: 56, kind: "route", to: "/people" },
    { id: "field", label: "Пашня", x: 74, y: 52, kind: "spot" },
    { id: "salt", label: "Соль", x: 22, y: 40, kind: "spot" },
    { id: "cloth", label: "Одежда", x: 62, y: 38, kind: "route", to: "/clothing" },
    { id: "gear", label: "Оружие", x: 30, y: 34, kind: "route", to: "/artifacts" },
    { id: "river", label: "Река", x: 56, y: 78, kind: "spot" },
  ],
  mapPins: [
    { id: "donets", name: "Северский Донец", x: 52, y: 64, kind: "river", note: "Ось зимовий." },
    { id: "bakhmut", name: "Бахмут / Тор (зона)", x: 40, y: 48, kind: "settlement", note: "Соляные промыслы. Точка на схеме условна." },
    { id: "izyum", name: "К Изюму", x: 28, y: 22, kind: "route", note: "Слободской полк прикрытия." },
    { id: "don", name: "К Дону", x: 82, y: 70, kind: "route", note: "Донское казачество." },
  ],
  dayPhases: gradedDay(`${img}/hero.jpg`, {
    dawn: { name: "Рассвет", title: "Дым из трубы", lines: ["Печь", "Скот", "Туман на воде"] },
    morning: { name: "Утро", title: "Двор", lines: ["Доят", "Сети", "Конь"] },
    day: { name: "День", title: "Работа", lines: ["Пашня", "Река", "Служба"] },
    evening: { name: "Вечер", title: "Семья", lines: ["Уха", "Двор", "Молитва"] },
    night: { name: "Ночь", title: "Караул тына", lines: ["Собака", "Река", "Тишина"] },
  }),
  languages: [{ id: "sloboda", name: "Слободские и донские говоры", lineage: ["восточнославянские диалекты", "ещё не литературные украинский и русский"], sample: { script: "зимовье · варница", meaning: "слова быта, не цитата документа 1700 года с этого двора", note: "Канцелярия полка писала иначе, чем двор говорил." }, certainty: "inferred" }],
  languageDisclaimer: "Около 1700 года здесь звучали слободские и донские восточнославянские говоры. Это не современный литературный русский и не современный литературный украинский как готовые стандарты.",
  materials: [
    { id: "linen", name: "Лён", note: "Рубахи, сети.", image: plate },
    { id: "wool", name: "Сукно", note: "Кафтаны.", image: plate },
    { id: "iron", name: "Железо", note: "Сабля, црен соли.", image: plate },
    { id: "salt", name: "Соль", note: "Бахмутский промысел.", image: plate },
  ],
  sources: [
    { title: "Северский Донец — заселение XVII–XVIII вв.", href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%94%D0%BE%D0%BD%D0%B5%D1%86" },
    { title: "История Луганского края", href: "https://lg.archives.gov.ua/download/2017/luhansk_history.pdf" },
  ],
  sites: [
    { name: "Бахмутские соляные промыслы", note: "Действуют в XVII–XVIII вв.", certainty: "known" },
    { name: "Изюмский слободской полк", note: "Военно-административная рамка края.", certainty: "known" },
  ],
  religion: [f("Православие. Церковь может стоять в полковом центре, не в каждом зимовье.", "known")],
  economy: [f("Пашня, скотоводство, рыба, соль, военная служба.", "known")],
  activities: ["Пашня", "Рыба", "Соль", "Служба", "Двор"],
  nature: [
    { name: "Донец", note: "Рыба, путь, вода зимовья.", image: `${img}/map.jpg` },
    { name: "Огород и пашня", note: "Земледелие возвращается в край.", image: `${img}/hero.jpg` },
    { name: "Соль", note: "Бахмут и Тор — промысел до угля.", image: plate },
    { name: "Лесостепь", note: "Малый двор у реки, не открытка XIX века.", image: `${img}/world.jpg` },
  ],
};
