import type {
  Artifact,
  Building,
  ClothingItem,
  CultureId,
  DayPhase,
  LanguageGroup,
  MapPin,
  Person,
  TimelineEra,
} from "./types";

export const APP_NAME = "Живая история";
export const ERA_LABEL = "Северский Донец · ~800 н.э.";
export const PLACE_NAME = "Донбасс";

export const certaintyLabel: Record<string, string> = {
  known: "Известно",
  inferred: "Предполагается",
  reconstruction: "Реконструкция",
  unknown: "Неизвестно",
};

export const cultures: Record<
  CultureId,
  { name: string; short: string; summary: string }
> = {
  alan: {
    name: "Аланы",
    short: "Иранская традиция",
    summary:
      "Ираноязычное население степного и лесостепного пограничья. Всадники, земледельцы, ремесленники и воины. Катакомбный обряд погребения характерен для лесостепного варианта салтово-маяцкой культуры.",
  },
  turkic: {
    name: "Тюркские группы",
    short: "Степной круг",
    summary:
      "Тюркоязычные племена, входившие в сферу влияния Хазарского каганата. Контролировали степные маршруты. Ямный обряд погребения связывают со степным вариантом салтово-маяцких памятников.",
  },
  slavic: {
    name: "Ранние славяне",
    short: "Лесостепные земледельцы",
    summary:
      "Раннеславянские группы лесостепи (в том числе круг волынцевской традиции). Земледелие, скотоводство, ремесло. Жили в лесостепной зоне и контактировали с салтово-маяцким миром.",
  },
  "khazar-sphere": {
    name: "Хазарский каганат",
    short: "Политическая сфера",
    summary:
      "Политическое пространство, в которое в VIII–IX вв. входили разноязычные группы Подонья и Подонцовья. Точные границы влияния на каждом участке реки неизвестны.",
  },
};

export const clothing: ClothingItem[] = [
  {
    id: "kaftan",
    name: "Кафтан",
    slot: "outer",
    material: "Шерсть; у знати возможна шёлковая отделка через торговлю",
    purpose: "Верхняя одежда всадника: ветер степи, посадка в седле",
    context:
      "Раскрой восстанавливается по обрывкам ткани, фурнитуре пояса и аналогиям степного круга. Точный фасон неизвестен.",
    analogue: "Текстильные остатки и поясные наборы салтово-маяцких могильников",
    certainty: "reconstruction",
    wornBy: ["alan-warrior", "turkic-rider"],
    image: "/images/person-alan-warrior.jpg",
  },
  {
    id: "tunic",
    name: "Льняная рубаха",
    slot: "dress",
    material: "Лён, иногда шерсть",
    purpose: "Основной слой одежды земледельца",
    context:
      "Геометрическая вышивка по вороту и рукавам — реконструкция по поздним славянским традициям и редким текстильным следам. Рисунок конкретного изделия VIII в. не сохранился.",
    analogue: "Текстиль лесостепных поселений; аналогии волынцевского круга",
    certainty: "reconstruction",
    wornBy: ["slavic-farmer", "slavic-woman"],
    image: "/images/person-slavic-farmer.jpg",
  },
  {
    id: "trousers",
    name: "Штаны",
    slot: "pants",
    material: "Шерсть, реже лён",
    purpose: "Верховая езда и полевые работы",
    context:
      "Покрой предполагается узким или умеренно свободным — по степным аналогиям. Сохранившихся полных экземпляров нет.",
    analogue: "Изобразительные и погребальные аналогии степи и лесостепи",
    certainty: "inferred",
    wornBy: ["alan-warrior", "turkic-rider", "slavic-farmer"],
  },
  {
    id: "belt",
    name: "Пояс",
    slot: "accessory",
    material: "Кожа, бронзовые и серебряные накладки, пряжка",
    purpose: "Нес одежду, оружие, статус. Наборные пояса — маркер положения",
    context:
      "Поясная гарнитура — один из самых массовых и хорошо датируемых классов находок салтово-маяцкой культуры.",
    analogue: "Поясные наборы Верхнего Салтова, Маяцкого и синхронных могильников",
    certainty: "known",
    wornBy: ["alan-warrior", "turkic-rider", "alan-woman", "slavic-farmer", "slavic-woman"],
    image: "/images/artifact-buckle-alan.jpg",
  },
  {
    id: "boots-steppe",
    name: "Кожаные сапоги",
    slot: "footwear",
    material: "Выделанная кожа",
    purpose: "Верховая езда, степной ход",
    context: "Мягкая кожаная обувь степного типа реконструируется по остаткам и аналогиям. Крой условен.",
    analogue: "Кожаные остатки в катакомбных и ямных погребениях",
    certainty: "reconstruction",
    wornBy: ["alan-warrior", "turkic-rider"],
    image: "/images/footwear.jpg",
  },
  {
    id: "shoes-soft",
    name: "Мягкие башмаки",
    slot: "footwear",
    material: "Кожа",
    purpose: "Пешая работа в поселении и поле",
    context: "Славянский тип мягкой обуви. Точный фасон VIII в. неизвестен.",
    analogue: "Кожаные находки лесостепных поселений",
    certainty: "reconstruction",
    wornBy: ["slavic-farmer", "slavic-woman"],
    image: "/images/footwear.jpg",
  },
  {
    id: "fur",
    name: "Мех",
    slot: "outer",
    material: "Овчина, возможно пушнина",
    purpose: "Зимняя одежда и отделка головных уборов",
    context: "Мех почти не сохраняется. Его присутствие предполагается по климату и редким следам.",
    analogue: "Климатические и этнографические аналогии; редкие волосяные остатки",
    certainty: "inferred",
    wornBy: ["alan-warrior", "turkic-rider", "alan-woman"],
    image: "/images/materials.jpg",
  },
  {
    id: "hat-fur",
    name: "Меховая шапка",
    slot: "headwear",
    material: "Мех, войлок, кожа",
    purpose: "Защита от ветра степи",
    context: "Форма шапки — реконструкция. Рогатых шлемов и «варварских» клише нет в материале эпохи.",
    analogue: "Изобразительные аналогии степного круга; остатки меха в погребениях",
    certainty: "reconstruction",
    wornBy: ["alan-warrior", "turkic-rider"],
    image: "/images/headwear.jpg",
  },
  {
    id: "hat-felt",
    name: "Войлочная шапка",
    slot: "headwear",
    material: "Войлок",
    purpose: "Повседневный головной убор всадника",
    context: "Тюркский тип предполагается по степным аналогиям. Точный крой неизвестен.",
    analogue: "Степные аналогии VIII–IX вв.",
    certainty: "reconstruction",
    wornBy: ["turkic-rider"],
    image: "/images/headwear.jpg",
  },
  {
    id: "headscarf",
    name: "Льняной платок",
    slot: "headwear",
    material: "Лён",
    purpose: "Женский головной убор",
    context: "Покрытая голова — устойчивая традиция, но конкретный способ повязывания для VIII в. неизвестен.",
    analogue: "Поздние славянские и степные женские уборы как осторожная аналогия",
    certainty: "reconstruction",
    wornBy: ["slavic-woman", "alan-woman"],
    image: "/images/headwear.jpg",
  },
  {
    id: "cloak",
    name: "Шерстяная накидка",
    slot: "outer",
    material: "Шерсть",
    purpose: "Защита от дождя и холода лесостепи",
    context: "Простая прямоугольная или слабо кроенная накидка. Застёжка могла быть фибулой.",
    analogue: "Славянские фибулы и шерстяные остатки",
    certainty: "reconstruction",
    wornBy: ["slavic-farmer"],
    image: "/images/person-slavic-farmer.jpg",
  },
  {
    id: "dress-alan",
    name: "Длинное платье",
    slot: "dress",
    material: "Шерсть поверх льна; у знати — импортный шёлк в отделке",
    purpose: "Женская одежда аланской знати",
    context:
      "Цвет, длина и декор — реконструкция по бусам, металлическим подвескам и аналогиям. Крой не восстанавливается точно.",
    analogue: "Женские катакомбные погребения салтово-маяцкой культуры",
    certainty: "reconstruction",
    wornBy: ["alan-woman"],
    image: "/images/person-alan-woman.jpg",
  },
  {
    id: "dress-slavic",
    name: "Льняная одежда",
    slot: "dress",
    material: "Лён и шерсть",
    purpose: "Повседневная женская одежда земледельческой среды",
    context: "Вышивка по подолу — предположение по поздней традиции. Точный орнамент VIII в. неизвестен.",
    analogue: "Раннеславянские поселения лесостепи",
    certainty: "reconstruction",
    wornBy: ["slavic-woman"],
    image: "/images/person-slavic-woman.jpg",
  },
  {
    id: "beads",
    name: "Бусы",
    slot: "jewelry",
    material: "Стекло, сердолик, иногда янтарь",
    purpose: "Украшение, знак достатка, элемент обмена",
    context: "Часть бус — местное производство, часть — импорт. Цветовая гамма известна по находкам.",
    analogue: "Бусы салтово-маяцких и славянских могильников",
    certainty: "known",
    wornBy: ["alan-woman", "slavic-woman"],
    image: "/images/artifact-beads.jpg",
  },
  {
    id: "jewelry",
    name: "Металлические подвески",
    slot: "jewelry",
    material: "Бронза, реже серебро",
    purpose: "Украшение, возможно оберег",
    context: "Формы известны по погребениям. Как именно носились в быту — реконструкция.",
    analogue: "Женские наборы салтово-маяцких катакомб",
    certainty: "known",
    wornBy: ["alan-woman"],
    image: "/images/artifact-buckle-alan.jpg",
  },
  {
    id: "silk",
    name: "Шёлк",
    slot: "accessory",
    material: "Импортный шёлк",
    purpose: "Отделка одежды знати",
    context:
      "Шёлк попадал через дальнюю торговлю. Целые одежды не сохранились — известны обрывки и письменные аналогии эпохи.",
    analogue: "Шёлковые фрагменты в элитных погребениях степного круга",
    certainty: "inferred",
    wornBy: ["alan-woman"],
    image: "/images/materials.jpg",
  },
];

export const artifacts: Artifact[] = [
  {
    id: "buckle-alan",
    name: "Поясная пряжка",
    period: "VIII–IX вв.",
    material: "Бронза, иногда позолота",
    function: "Застёжка наборного пояса",
    context:
      "Растительный и зооморфный декор характерен для аланского круга салтово-маяцких поясов. Конкретный экземпляр на экране — визуальная реконструкция, не копия одного музейного номера.",
    analogue: "Поясные наборы лесостепных катакомбных могильников",
    certainty: "reconstruction",
    image: "/images/artifact-buckle-alan.jpg",
    cultureIds: ["alan"],
  },
  {
    id: "fibula",
    name: "Фибула",
    period: "VIII–IX вв.",
    material: "Бронза",
    function: "Застёжка плаща или рубахи",
    context: "Круглые и пальчатые фибулы встречаются в славянской среде лесостепи. Форма на реконструкции условна.",
    analogue: "Раннеславянские фибулы Днепро-Донецкой лесостепи",
    certainty: "reconstruction",
    image: "/images/artifact-fibula.jpg",
    cultureIds: ["slavic"],
  },
  {
    id: "buckle-saltovo",
    name: "Пряжка салтово-маяцкого типа",
    period: "VIII–IX вв.",
    material: "Бронза",
    function: "Элемент поясного набора",
    context: "Лировидные и рамчатые пряжки — устойчивый тип салтово-маяцкой культуры.",
    analogue: "Массовый материал могильников салтово-маяцкого круга",
    certainty: "known",
    image: "/images/artifact-buckle-saltovo.jpg",
    cultureIds: ["alan", "turkic"],
  },
  {
    id: "beads",
    name: "Стеклянные бусы",
    period: "VIII–IX вв.",
    material: "Стекло; часть — импорт, часть — местное производство",
    function: "Украшение, обмен",
    context: "Цвет и форма бус хорошо известны. Нитка на реконструкции собрана типологически, не как один клад.",
    analogue: "Бусы салтово-маяцких и славянских погребений",
    certainty: "known",
    image: "/images/artifact-beads.jpg",
    cultureIds: ["alan", "slavic", "turkic"],
  },
  {
    id: "knife",
    name: "Нож",
    period: "VIII–IX вв.",
    material: "Железо, деревянная рукоять (реконструкция рукояти)",
    function: "Быт, ремесло, личное снаряжение",
    context: "Ножи — массовая находка. Рукоять почти никогда не сохраняется.",
    analogue: "Железные ножи поселений и могильников",
    certainty: "reconstruction",
    image: "/images/artifact-knife.jpg",
    cultureIds: ["alan", "turkic", "slavic"],
  },
  {
    id: "spear",
    name: "Наконечник копья",
    period: "VIII–IX вв.",
    material: "Железо",
    function: "Охота и бой",
    context: "Формы наконечников документированы. Древко — реконструкция.",
    analogue: "Воинские комплексы салтово-маяцких погребений",
    certainty: "known",
    image: "/images/artifact-spear.jpg",
    cultureIds: ["alan", "turkic"],
  },
  {
    id: "arrows",
    name: "Наконечники стрел",
    period: "VIII–IX вв.",
    material: "Железо",
    function: "Стрельба из сложносоставного лука",
    context: "Трёхлопастные наконечники характерны для степного вооружения эпохи.",
    analogue: "Колчанные наборы салтово-маяцких всадников",
    certainty: "known",
    image: "/images/artifact-arrows.jpg",
    cultureIds: ["alan", "turkic"],
  },
  {
    id: "stirrup",
    name: "Стремя",
    period: "VIII–IX вв.",
    material: "Железо",
    function: "Посадка в седле, устойчивость всадника",
    context: "Стремена этого времени — важный технологический маркер степной кавалерии.",
    analogue: "Стремена салтово-маяцких комплексов",
    certainty: "known",
    image: "/images/artifact-stirrup.jpg",
    cultureIds: ["alan", "turkic"],
  },
];

export const people: Person[] = [
  {
    id: "alan-warrior",
    name: "Аланский воин",
    role: "Всадник",
    cultureId: "alan",
    yearLabel: "~800 н.э.",
    summary:
      "Ираноязычное население степного и лесостепного пограничья. Всадники, земледельцы, ремесленники и воины. Участвовали в торговле и военных союзах.",
    portrait: "/images/person-alan-warrior.jpg",
    clothingIds: ["kaftan", "trousers", "belt", "boots-steppe", "fur", "hat-fur"],
    artifactIds: ["buckle-alan", "arrows", "spear", "stirrup", "knife"],
    hotspots: [
      { id: "h-hat", label: "Головной убор", x: 48, y: 10, target: { kind: "clothing", id: "hat-fur" } },
      { id: "h-kaftan", label: "Кафтан", x: 52, y: 36, target: { kind: "clothing", id: "kaftan" } },
      { id: "h-belt", label: "Пояс", x: 51, y: 48, target: { kind: "clothing", id: "belt" } },
      { id: "h-bow", label: "Лук", x: 22, y: 42, target: { kind: "artifact", id: "arrows" } },
      { id: "h-spear", label: "Копьё", x: 78, y: 38, target: { kind: "artifact", id: "spear" } },
      { id: "h-boots", label: "Сапоги", x: 48, y: 88, target: { kind: "clothing", id: "boots-steppe" } },
    ],
    tabs: {
      image: {
        title: "Образ",
        body: "Перед вами не портрет конкретного человека, а визуальная реконструкция типа: аланский всадник лесостепного варианта салтово-маяцкой культуры около 800 года. Лицо, рост и детали кроя — допущение.",
        facts: [
          { text: "Аланская языковая традиция относится к восточноиранской группе.", certainty: "known" },
          { text: "Связь части алан Подонья с поздней осетинской линией — научная гипотеза, не прямое тождество.", certainty: "inferred" },
          { text: "Внешность конкретного воина VIII века неизвестна.", certainty: "unknown" },
        ],
      },
      clothing: {
        title: "Одежда",
        body: "Кафтан, штаны, кожаная обувь, наборный пояс, меховая отделка и головной убор. Это рабочий костюм всадника, а не парадный «костюм варвара». Точный фасон неизвестен — на экране реконструкция по аналогиям.",
        facts: [
          { text: "Поясные наборы документированы массово.", certainty: "known" },
          { text: "Крой кафтана восстановлен по аналогиям.", certainty: "reconstruction" },
        ],
      },
      gear: {
        title: "Оружие",
        body: "Сложносоставной лук, стрелы с трёхлопастными наконечниками, копьё, нож. Сабля/меч встречаются в воинских комплексах, но не у каждого всадника. Конское снаряжение включает стремена.",
        facts: [
          { text: "Трёхлопастные наконечники и стремена — устойчивые типы эпохи.", certainty: "known" },
          { text: "Наличие меча у «типичного» воина не доказано для каждого погребения.", certainty: "inferred" },
        ],
      },
      life: {
        title: "Быт",
        body: "Аланские группы лесостепи сочетали подвижность всадника с оседлостью: рядом с катакомбными могильниками стоят поселения, следы земледелия и ремесла. «Чисто кочевой» образ — упрощение.",
        facts: [
          { text: "Салтово-маяцкие поселения включают дома, ямы-хранилища, ремесленные зоны.", certainty: "known" },
          { text: "Доля скотоводства и земледелия в каждом микрорегионе разная.", certainty: "inferred" },
        ],
      },
      language: {
        title: "Язык",
        body: "Аланская речь — восточноиранская. Прямых записей речи VIII века с берегов Донца нет. Современный осетинский — ближайшая живая линия, но не «запись» того языка.",
        facts: [
          { text: "Письменных аланских текстов с Северского Донца не найдено.", certainty: "unknown" },
          { text: "Восточноиранская атрибуция алан — консенсус.", certainty: "known" },
        ],
      },
      archaeology: {
        title: "Археология",
        body: "Опорные памятники — катакомбные могильники вроде Верхнего Салтова и городища вроде Маяцкого. Реконструкция поселения у Донца собрана по типу этих памятников, а не по одному раскопанному двору.",
        facts: [
          { text: "Катакомбный обряд — характерный признак лесостепного варианта.", certainty: "known" },
          { text: "Связь конкретного двора на экране с одним памятником — нет, это тип.", certainty: "reconstruction" },
        ],
      },
    },
  },
  {
    id: "turkic-rider",
    name: "Тюркский всадник",
    role: "Степной союз",
    cultureId: "turkic",
    yearLabel: "~800 н.э.",
    summary:
      "Тюркоязычные группы, входившие в сферу влияния Хазарского каганата. Контролировали степные маршруты. Одежда практична для верховой езды.",
    portrait: "/images/person-turkic-rider.jpg",
    clothingIds: ["kaftan", "trousers", "belt", "boots-steppe", "hat-felt", "hat-fur"],
    artifactIds: ["buckle-saltovo", "arrows", "stirrup", "knife"],
    hotspots: [
      { id: "t-hat", label: "Шапка", x: 50, y: 9, target: { kind: "clothing", id: "hat-felt" } },
      { id: "t-kaftan", label: "Кафтан", x: 51, y: 34, target: { kind: "clothing", id: "kaftan" } },
      { id: "t-belt", label: "Пояс", x: 50, y: 46, target: { kind: "clothing", id: "belt" } },
      { id: "t-bow", label: "Лук и колчан", x: 18, y: 48, target: { kind: "artifact", id: "arrows" } },
      { id: "t-boots", label: "Сапоги", x: 49, y: 88, target: { kind: "clothing", id: "boots-steppe" } },
    ],
    tabs: {
      image: {
        title: "Образ",
        body: "Степной всадник хазарского круга. Это не «хазарин как этнический портрет» — хазарский каганат был политическим пространством многих групп. На экране тип степного варианта салтово-маяцких памятников.",
        facts: [
          { text: "Ямные погребения связывают со степным, тюркским компонентом.", certainty: "inferred" },
          { text: "Самоназвание конкретного человека неизвестно.", certainty: "unknown" },
        ],
      },
      clothing: {
        title: "Одежда",
        body: "Кафтан, штаны, сапоги, пояс, головной убор. Всё подчинено езде: разрез, длина, обувь. Декор пояса мог нести статус, но повседневный костюм был рабочим.",
        facts: [{ text: "Поясная гарнитура степного варианта документирована.", certainty: "known" }],
      },
      gear: {
        title: "Оружие",
        body: "Лук и колчан — главное оружие степного всадника. Стремена дают устойчивость. Копьё и сабля возможны, но не обязательны в каждом комплексе.",
        facts: [{ text: "Колчанные наборы — массовый тип.", certainty: "known" }],
      },
      life: {
        title: "Быт",
        body: "Подвижность по степным маршрутам сочеталась с сезонными стойбищами и связью с укреплёнными пунктами. Полностью «вечный кочевник без поселений» — упрощение источников.",
        facts: [
          { text: "Степные и лесостепные варианты культуры сосуществовали.", certainty: "known" },
        ],
      },
      language: {
        title: "Язык",
        body: "Тюркские языки степи и каганата. Хазарский язык почти не сохранился: несколько слов и спорных надписей. Реконструкция речи VIII века здесь невозможна как точная запись.",
        facts: [{ text: "Связных хазарских текстов с Донца нет.", certainty: "unknown" }],
      },
      archaeology: {
        title: "Археология",
        body: "Степной вариант салтово-маяцкой культуры: ямные погребения, всадническое снаряжение, поясные наборы. Этнические ярлыки на каждый курган ставить нельзя.",
        facts: [{ text: "Археологический тип ≠ одно племя.", certainty: "inferred" }],
      },
    },
  },
  {
    id: "slavic-farmer",
    name: "Раннеславянский земледелец",
    role: "Земледелец",
    cultureId: "slavic",
    yearLabel: "~800 н.э.",
    summary:
      "Раннеславянские племена лесостепи. Занимались земледелием, скотоводством, ремеслом. Жили в лесостепной зоне и соприкасались с салтово-маяцким миром.",
    portrait: "/images/person-slavic-farmer.jpg",
    clothingIds: ["tunic", "trousers", "belt", "shoes-soft", "cloak"],
    artifactIds: ["fibula", "knife"],
    hotspots: [
      { id: "s-tunic", label: "Рубаха", x: 50, y: 32, target: { kind: "clothing", id: "tunic" } },
      { id: "s-cloak", label: "Накидка", x: 62, y: 30, target: { kind: "clothing", id: "cloak" } },
      { id: "s-belt", label: "Пояс", x: 49, y: 48, target: { kind: "clothing", id: "belt" } },
      { id: "s-staff", label: "Посох", x: 38, y: 58, target: { kind: "note", id: "staff" } },
      { id: "s-shoes", label: "Обувь", x: 49, y: 90, target: { kind: "clothing", id: "shoes-soft" } },
    ],
    tabs: {
      image: {
        title: "Образ",
        body: "Земледелец лесостепи около 800 года. Для региона релевантен круг волынцевской традиции и соседство с салтово-маяцкими памятниками. Это не «крестьянин Киевской Руси» — той государственности ещё нет.",
        facts: [
          { text: "Волынцевские памятники датируются примерно VIII–IX вв.", certainty: "known" },
          { text: "Прямое этническое имя конкретной общины у Донца неизвестно.", certainty: "unknown" },
        ],
      },
      clothing: {
        title: "Одежда",
        body: "Льняная рубаха, штаны, пояс, простая обувь, шерстяная накидка. Вышивка — осторожная реконструкция. Никакого карнавального «славянского костюма» XVIII века.",
        facts: [{ text: "Лён и шерсть — основные ткани земледельческой среды.", certainty: "inferred" }],
      },
      gear: {
        title: "Оружие",
        body: "У земледельца главное — орудия: серп, мотыга, нож, топор. Оружие как воинский набор встречается реже, чем у степного всадника. Посох на реконструкции — бытовой, не церемониальный.",
        facts: [{ text: "Массовые находки — ножи и орудия, не мечи.", certainty: "known" }],
      },
      life: {
        title: "Быт",
        body: "Пашня, огород, скот, лесной промысел. Жилища — часто углублённые срубы (полуземлянки) с очагом. Рядом — салтово-маяцкие укреплённые пункты и степь.",
        facts: [
          { text: "Углублённые жилища характерны для раннеславянских поселений.", certainty: "known" },
        ],
      },
      language: {
        title: "Язык",
        body: "Поздний праславянский / ранняя восточнославянская речь. Это предки будущих восточнославянских языков, а не современный русский, украинский или белорусский.",
        facts: [{ text: "Диалектная карта VIII века не восстанавливается построчно.", certainty: "unknown" }],
      },
      archaeology: {
        title: "Археология",
        body: "Лепная керамика, полуземлянки, земледельческие орудия, редкие украшения. Контакты с салтово-маяцким миром видны по импорту и смешанным комплексам.",
        facts: [{ text: "Контакты лесостепных славян и салтово-маяцкой культуры фиксируются.", certainty: "known" }],
      },
    },
  },
  {
    id: "alan-woman",
    name: "Аланка",
    role: "Женщина",
    cultureId: "alan",
    yearLabel: "~800 н.э.",
    summary:
      "Женщины аланской знати носили богатые украшения, часто с иранскими и степными мотивами. Показывали семейный статус и достаток.",
    portrait: "/images/person-alan-woman.jpg",
    clothingIds: ["dress-alan", "belt", "beads", "jewelry", "headscarf", "silk"],
    artifactIds: ["beads", "buckle-alan", "knife"],
    hotspots: [
      { id: "a-head", label: "Убор", x: 52, y: 10, target: { kind: "clothing", id: "headscarf" } },
      { id: "a-beads", label: "Бусы", x: 51, y: 22, target: { kind: "clothing", id: "beads" } },
      { id: "a-dress", label: "Платье", x: 50, y: 48, target: { kind: "clothing", id: "dress-alan" } },
      { id: "a-belt", label: "Пояс", x: 50, y: 46, target: { kind: "clothing", id: "belt" } },
      { id: "a-jewelry", label: "Подвески", x: 51, y: 28, target: { kind: "clothing", id: "jewelry" } },
    ],
    tabs: {
      image: {
        title: "Образ",
        body: "Женский костюм аланской среды восстанавливается прежде всего по погребальным наборам: бусы, подвески, детали пояса. Цвет платья и причёска — реконструкция, не портрет.",
        facts: [
          { text: "Женские украшения в катакомбах — массовый источник.", certainty: "known" },
          { text: "Социальный статус «знать» для конкретной реконструкции предполагается по богатству набора.", certainty: "inferred" },
        ],
      },
      clothing: {
        title: "Одежда",
        body: "Длинная одежда, пояс, бусы, металлические подвески, головной убор. Шёлк мог быть только в отделке и только у части семей — через торговлю.",
        facts: [{ text: "Крой платья не сохранился.", certainty: "unknown" }],
      },
      gear: {
        title: "Снаряжение",
        body: "Воинский набор в женских погребениях редок. Личный нож — бытовой. Статус читается по украшениям и поясу, а не по мечу.",
        facts: [{ text: "Оружие не является типичным маркером женских комплексов.", certainty: "known" }],
      },
      life: {
        title: "Быт",
        body: "Дом, ткачество, участие в хозяйстве, семейные обряды. Точное разделение труда по полу для каждой общины не известно — мы избегаем этнографических клише XIX века.",
        facts: [{ text: "Пряслица и ткацкие детали встречаются на поселениях.", certainty: "known" }],
      },
      language: {
        title: "Язык",
        body: "Та же аланская (восточноиранская) традиция. Бытовая речь женщин отдельно не задокументирована.",
        facts: [{ text: "Гендерных «разных языков» в источниках нет.", certainty: "unknown" }],
      },
      archaeology: {
        title: "Археология",
        body: "Катакомбные женские погребения дают лучший набор украшений, чем поселения: стекло, металл, иногда шёлк. Поселенческий костюм был, вероятно, скромнее.",
        facts: [{ text: "Погребальный костюм ≠ повседневный.", certainty: "inferred" }],
      },
    },
  },
  {
    id: "slavic-woman",
    name: "Славянка",
    role: "Женщина",
    cultureId: "slavic",
    yearLabel: "~800 н.э.",
    summary:
      "Одежда из льна и шерсти, украшения из бронзы, стекла и камня. Показывали семейный статус и достаток без степной поясной роскоши всадника.",
    portrait: "/images/person-slavic-woman.jpg",
    clothingIds: ["dress-slavic", "tunic", "belt", "beads", "headscarf", "shoes-soft"],
    artifactIds: ["beads", "fibula", "knife"],
    hotspots: [
      { id: "w-head", label: "Платок", x: 50, y: 8, target: { kind: "clothing", id: "headscarf" } },
      { id: "w-beads", label: "Бусы", x: 50, y: 20, target: { kind: "clothing", id: "beads" } },
      { id: "w-dress", label: "Одежда", x: 50, y: 48, target: { kind: "clothing", id: "dress-slavic" } },
      { id: "w-belt", label: "Пояс", x: 50, y: 44, target: { kind: "clothing", id: "belt" } },
      { id: "w-shoes", label: "Обувь", x: 50, y: 90, target: { kind: "clothing", id: "shoes-soft" } },
    ],
    tabs: {
      image: {
        title: "Образ",
        body: "Женщина земледельческой лесостепи. Реконструкция скромнее аланского парадного набора — так лучше соответствует поселенческим находкам, а не музейному «костюму».",
        facts: [{ text: "Вышивка подола — аналогия, не находка VIII века.", certainty: "reconstruction" }],
      },
      clothing: {
        title: "Одежда",
        body: "Лён, шерсть, пояс, бусы. Фибула могла держать накидку. Цвета — натуральные: лён, коричневая шерсть, редкий крашеный акцент.",
        facts: [{ text: "Яркий красный как обязательный цвет не доказан.", certainty: "unknown" }],
      },
      gear: {
        title: "Снаряжение",
        body: "Нож, веретено, сосуды. Воинское снаряжение не является частью этого образа.",
        facts: [{ text: "Пряслица — частая находка на поселениях.", certainty: "known" }],
      },
      life: {
        title: "Быт",
        body: "Дом, огород, скот, ткачество, забота о детях. Дети с раннего возраста участвовали в хозяйстве — это общее место земледельческих обществ, не уникальная «черта Донбасса».",
        facts: [{ text: "Конкретный распорядок дня не записан.", certainty: "unknown" }],
      },
      language: {
        title: "Язык",
        body: "Раннеславянская речь. В смешанном поселении на границе степи человек мог слышать и иранскую, и тюркскую речь — это предположение о контактах, не словарь.",
        facts: [{ text: "Многоязычие пограничья правдоподобно, но не измерено.", certainty: "inferred" }],
      },
      archaeology: {
        title: "Археология",
        body: "Украшения скромнее элитных аланских наборов. Стеклянные бусы и бронза есть, но «клад княгини» для этого образа был бы фальшью.",
        facts: [{ text: "Социальная дифференциация видна, но шкала статусов неполная.", certainty: "inferred" }],
      },
    },
  },
];

export const buildings: Building[] = [
  {
    id: "houses",
    name: "Жилища",
    summary: "Срубы и углублённые дома с очагом.",
    body: "На лесостепных поселениях встречаются углублённые жилища и наземные постройки. Крыша — дерево и камыш/солома. Внутренний вид на реконструкции собран по ямам, очагам и аналогиям, а не по стоящим стенам.",
    facts: [
      { text: "Планировка конкретных домов у Донца известна фрагментарно.", certainty: "inferred" },
      { text: "Очаг в центре или у стены — обычная схема.", certainty: "known" },
    ],
    image: "/images/house.jpg",
    x: 44,
    y: 42,
  },
  {
    id: "smithy",
    name: "Кузница",
    summary: "Здесь могли работать кузнецы.",
    body: "Металл шёл на инструменты, оружие, детали конского снаряжения и бытовые предметы. Шлак и горны фиксируются на поселениях салтово-маяцкого круга. Расположение «кузницы» на панораме — схема, не раскопанный цех.",
    facts: [{ text: "Чёрная металлургия на поселениях засвидетельствована.", certainty: "known" }],
    image: "/images/smithy.jpg",
    x: 28,
    y: 46,
  },
  {
    id: "stable",
    name: "Конюшня",
    summary: "Лошадь — основа степной подвижности.",
    body: "Отдельная конюшня в европейском смысле необязательна: загон, привязь, открытый двор. Породный состав лошадей восстанавливается по костям, не по масти на картинке.",
    facts: [{ text: "Кости лошади обычны в материале эпохи.", certainty: "known" }],
    image: "/images/horses.jpg",
    x: 18,
    y: 52,
  },
  {
    id: "field",
    name: "Поле",
    summary: "Просо, ячмень, пшеница — по находкам зёрен.",
    body: "Земледелие в лесостепи засвидетельствовано палеоботаникой. Набор культур и доля пашни на каждом участке реки различались. Серп и зернотёрки — обычный инвентарь.",
    facts: [{ text: "Зёрна проса и ячменя известны по поселениям региона.", certainty: "known" }],
    image: "/images/field.jpg",
    x: 74,
    y: 54,
  },
  {
    id: "river",
    name: "Река",
    summary: "Северский Донец — дорога, вода, рыба.",
    body: "Река связывала лес и степь. Лодка-долблёнка на реконструкции — тип, не находка с этой точки берега. Брод и причал показаны условно.",
    facts: [{ text: "Точное место пристани неизвестно.", certainty: "unknown" }],
    image: "/images/river.jpg",
    x: 58,
    y: 78,
  },
  {
    id: "wall",
    name: "Укрепление",
    summary: "Плетень, частокол, иногда ров.",
    body: "Городища салтово-маяцкого круга имеют линии обороны. Не каждое поселение было крепостью. Башня на реконструкции — возможный, не обязательный элемент.",
    facts: [{ text: "Маяцкое и ряд городищ имеют валы и рвы.", certainty: "known" }],
    image: "/images/world.jpg",
    x: 36,
    y: 22,
  },
  {
    id: "workshop",
    name: "Мастерская",
    summary: "Кость, кожа, дерево, глина.",
    body: "Кроме кузницы на поселении работали с керамикой, костью, кожей. «Мастерская» как отдельное здание — удобная схема для экрана; в реальности работа могла идти во дворе.",
    facts: [{ text: "Ремесленные отходы фиксируются, планировка цехов — редко.", certainty: "inferred" }],
    image: "/images/house.jpg",
    x: 50,
    y: 48,
  },
  {
    id: "trade",
    name: "Торговая зона",
    summary: "Бусы, шёлк, амфорное вино — дальние вещи.",
    body: "Открытой «ярмарочной площади» мы не картировали. Импорт фиксируется в погребениях и на поселениях: стекло, иногда шёлк, амфорная тара. Пути шли рекой и степью.",
    facts: [{ text: "Импорт есть; регулярный базар в этой точке не доказан.", certainty: "inferred" }],
    image: "/images/artifact-beads.jpg",
    x: 54,
    y: 40,
  },
];

export const worldHotspots = [
  { id: "people", label: "Люди", x: 48, y: 58, to: "/people" },
  { id: "houses", label: "Жилища", x: 44, y: 42, to: "/world?spot=houses" },
  { id: "smithy", label: "Ремесла", x: 28, y: 46, to: "/world?spot=smithy" },
  { id: "stable", label: "Лошади", x: 18, y: 52, to: "/world?spot=stable" },
  { id: "gear", label: "Оружие", x: 33, y: 36, to: "/artifacts" },
  { id: "cloth", label: "Одежда", x: 62, y: 46, to: "/clothing" },
  { id: "field", label: "Земледелие", x: 74, y: 54, to: "/world?spot=field" },
  { id: "wall", label: "Поселение", x: 36, y: 22, to: "/world?spot=wall" },
];

export const timeline: TimelineEra[] = [
  { id: "paleo", label: "10 000 до н.э.", year: "ок. 10 000 до н.э.", available: false, cultures: ["охотники лесостепи"], note: "Эпизод готовится." },
  { id: "neo", label: "5 000 до н.э.", year: "ок. 5 000 до н.э.", available: false, cultures: ["неолит"], note: "Эпизод готовится." },
  { id: "bronze", label: "2 000 до н.э.", year: "ок. 2 000 до н.э.", available: false, cultures: ["срубная общность"], note: "Эпизод готовится." },
  { id: "iron", label: "800 до н.э.", year: "ок. 800 до н.э.", available: false, cultures: ["скифский круг"], note: "Эпизод готовится." },
  { id: "late-ant", label: "500 н.э.", year: "ок. 500 н.э.", available: false, cultures: ["постгуннское время"], note: "Эпизод готовится." },
  {
    id: "era-800",
    label: "800 н.э.",
    year: "~800 н.э.",
    available: true,
    cultures: ["аланы", "тюркские группы", "ранние славяне", "хазарская сфера"],
    note: "Салтово-маяцкая культура. Лесостепь и степь Северского Донца.",
  },
  { id: "mongol", label: "1200", year: "ок. 1200", available: false, cultures: ["половцы / Русь"], note: "Эпизод готовится." },
  { id: "late-med", label: "1500", year: "ок. 1500", available: false, cultures: ["Дикое поле"], note: "Эпизод готовится." },
  { id: "early-mod", label: "1700", year: "ок. 1700", available: false, cultures: ["заселение края"], note: "Эпизод готовится." },
  { id: "ind", label: "1800", year: "ок. 1800", available: false, cultures: ["индустриальный порог"], note: "Эпизод готовится." },
  { id: "xx", label: "1900", year: "ок. 1900", available: false, cultures: ["XX век"], note: "Эпизод готовится." },
  { id: "now", label: "сегодня", year: "сегодня", available: false, cultures: ["современность"], note: "Эпизод готовится." },
];

export const dayPhases: DayPhase[] = [
  {
    id: "dawn",
    name: "Рассвет",
    image: "/images/dawn.jpg",
    title: "Первый дым",
    beats: ["Очаги раздувают", "Животных поднимают", "Туман на реке", "Тишина до работы"],
  },
  {
    id: "morning",
    name: "Утро",
    image: "/images/morning.jpg",
    title: "Двор просыпается",
    beats: ["Готовят пищу", "Выводят скот", "Кузнечный горн разжигают", "Дети у хозяйства"],
  },
  {
    id: "day",
    name: "День",
    image: "/images/world.jpg",
    title: "Работа",
    beats: ["Кузнец у горна", "Земледелец в поле", "Всадники уходят в путь", "У реки чинят лодку"],
  },
  {
    id: "evening",
    name: "Вечер",
    image: "/images/evening.jpg",
    title: "Сход у домов",
    beats: ["Готовят пищу", "Сгоняют животных", "Общаются во дворе", "Дым над крышами"],
  },
  {
    id: "night",
    name: "Ночь",
    image: "/images/night.jpg",
    title: "Костры и караул",
    beats: ["Очаги в домах", "Караул у частокола", "Река и ветер", "Степь темнеет"],
  },
];

export const languages: LanguageGroup[] = [
  {
    id: "iranian",
    name: "Иранские языки",
    lineage: ["аланская языковая традиция", "современная осетинская языковая линия"],
    sample: {
      script: "цур / ӕфсӕддон",
      meaning: "иллюстрация современной осетинской лексики («войско / воин») — не речь VIII века",
      note: "Показана живая линия, а не реконструированная фонетика салтовского времени.",
    },
    certainty: "inferred",
  },
  {
    id: "turkic",
    name: "Тюркские языки",
    lineage: ["языки степи и Хазарского каганата", "плохо засвидетельствованный хазарский"],
    sample: {
      script: "at · qïlïč",
      meaning: "общетюркские корни «конь», «меч» — типовая иллюстрация, не хазарская фраза",
      note: "Хазарский язык почти не сохранился.",
    },
    certainty: "unknown",
  },
  {
    id: "slavic",
    name: "Раннеславянская речь",
    lineage: ["поздний праславянский", "предки восточнославянских языков"],
    sample: {
      script: "*gordъ · *živeti",
      meaning: "реконструкция корней «укреплённое поселение», «жить»",
      note: "Звёздочка означает научную реконструкцию, не запись VIII века.",
    },
    certainty: "reconstruction",
  },
];

export const LANGUAGE_DISCLAIMER =
  "Реконструкция древней речи содержит значительную степень неопределённости. Современные аудиоверсии являются научно-популярной реконструкцией, а не записью реального произношения VIII века.";

export const mapPins: MapPin[] = [
  { id: "donets", name: "Северский Донец", x: 52, y: 64, kind: "river", note: "Ось лесостепи и путь на Дон." },
  { id: "settlement", name: "Поселение (тип)", x: 44, y: 46, kind: "settlement", note: "Реконструкция по памятникам салтово-маяцкого круга, не привязка к одному двору." },
  { id: "foreststeppe", name: "Лесостепь", x: 32, y: 26, kind: "forest", note: "Зона смешанного хозяйства." },
  { id: "steppe", name: "Степь", x: 74, y: 76, kind: "steppe", note: "Маршруты всадников и сезонных перегонов." },
  { id: "route-e", name: "Степной путь", x: 82, y: 48, kind: "route", note: "Условная трасса обмена. Точный коридор неизвестен." },
  { id: "route-n", name: "Речной путь", x: 48, y: 16, kind: "route", note: "Условное направление вдоль долины." },
];

export const quote =
  "Донбасс всегда был местом встреч — степи и леса, кочевников и земледельцев, востока и запада. Здесь не было одного народа, но была общая история.";

export const materials = [
  { id: "linen", name: "Лён", note: "Основная ткань земледельческой среды.", image: "/images/materials.jpg" },
  { id: "leather", name: "Кожа", note: "Обувь, пояса, колчаны, сбруя.", image: "/images/materials.jpg" },
  { id: "fur", name: "Мех", note: "Зима и отделка. Почти не сохраняется.", image: "/images/materials.jpg" },
  { id: "silk", name: "Шёлк", note: "У знати, через торговлю. Не местное ткачество.", image: "/images/materials.jpg" },
];

export function personById(id: string) {
  return people.find((p) => p.id === id);
}
export function artifactById(id: string) {
  return artifacts.find((a) => a.id === id);
}
export function clothingById(id: string) {
  return clothing.find((c) => c.id === id);
}
export function buildingById(id: string) {
  return buildings.find((b) => b.id === id);
}
