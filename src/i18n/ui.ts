import type { ClothingSlot, MapPin } from "@/data/types";
import type { Locale } from "./locale";

export type UiDict = {
  appName: string;
  yearsSpan: string;
  navAria: string;
  langAria: string;
  nav: {
    world: string;
    people: string;
    clothing: string;
    artifacts: string;
    map: string;
    time: string;
    voices: string;
    about: string;
  };
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  aboutProjectTeaser: string;
  aboutBannerTitle: string;
  aboutBannerDesc: string;
  aboutBannerButton: string;
  noSeparateImage: string;
  reconstructionNote: string;
  figureNote: string;
  plateNote: string;
  evidenceAria: string;
  evidenceReconstruction: string;
  evidenceFind: string;
  evidenceUnknown: string;
  evidenceReconstructionBody: string;
  evidenceFindLead: string;
  evidenceUnknownBody: (name: string) => string;
  journey: string;
  journeyStop: string;
  journeyPause: string;
  journeyResume: string;
  journeyHint: string;
  hearModern: string;
  voicesReadLead: string;
  soundOn: string;
  soundOff: string;
  pickEra: string;
  close: string;
  send: string;
  enterWorld: string;
  allFigures: string;
  enterSettlement: string;
  oneDay: string;
  voices: string;
  voicesArrow: string;
  clothingKicker: string;
  clothingTitle: string;
  noVisual: string;
  madeOf: string;
  purpose: string;
  wornBy: string;
  culturalContext: string;
  archaeologicalAnalogues: string;
  reliability: string;
  notTiedToFigure: string;
  materialsOfEra: string;
  materialsAlt: string;
  footwear: string;
  headwear: string;
  timeKicker: string;
  timeLeadBefore: string;
  timeLeadAfter: string;
  oneDayLabel: string;
  hoursOfDay: string;
  backToSettlement: string;
  context: string;
  economy: string;
  beliefs: string;
  sites: string;
  languageWorld: string;
  today: string;
  whereNow: string;
  mapType: string;
  era: string;
  youAreHere: string;
  landmark: string;
  donetsBasin: string;
  modernMapBody: (title: string) => string;
  modernMapAlt: string;
  peopleKicker: string;
  peopleTitle: string;
  personNotFound: string;
  toPeople: string;
  hidePoints: string;
  inspect: string;
  dragZoom: string;
  otherFigures: string;
  artifactsKicker: string;
  artifactsTitle: string;
  artifactsLead: string;
  itemNotFound: string;
  toCollection: string;
  collection: string;
  period: string;
  material: string;
  function: string;
  sourceAnalogue: string;
  circle: string;
  voicesKicker: string;
  voicesTitle: string;
  hear: string;
  sounding: string;
  object: string;
  dossier: string;
  peopleOfTime: string;
  toolsAndThings: string;
  lifeAndDwelling: string;
  natureAndMap: string;
  sources: string;
  musicNote: string;
  pause: string;
  play: string;
  volume: string;
  closeMusic: string;
  eraMusic: string;
  guideTitle: string;
  guideOpen: string;
  guideClose: string;
  guidePlaceholder: string;
  guideGreeting: (title: string, date: string, period: string) => string;
  guideMicStart: string;
  guideMicStop: string;
  guideListening: string;
  guideVoiceToggle: string;
  guideApiKeyTitle: string;
  guideApiKeyDesc: string;
  guideApiKeyPlaceholder: string;
  guideApiKeySave: string;
  guideApiKeyClear: string;
  guideModeOffline: string;
  guideModeGemini: string;
  guideFreeHint: string;
  timelineAria: string;
  swipeHint: string;
  prevEra: string;
  nextEra: string;
  earliestEra: string;
  latestEra: string;
  errorTitle: string;
  errorFallback: string;
  certainty: {
    known: string;
    inferred: string;
    reconstruction: string;
    unknown: string;
  };
  certaintyExplain: {
    known: string;
    inferred: string;
    reconstruction: string;
    unknown: string;
  };
  slots: Record<ClothingSlot, string>;
  mapKind: Record<MapPin["kind"], string>;
  personTabs: {
    image: string;
    clothing: string;
    gear: string;
    life: string;
    language: string;
    archaeology: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    home: string;
    world: string;
    people: string;
    person: string;
    clothing: string;
    artifacts: string;
    artifact: string;
    map: string;
    time: string;
    voices: string;
  };
};

const ru: UiDict = {
  appName: "Живая история",
  yearsSpan: "12 000 лет",
  navAria: "Разделы",
  langAria: "Язык",
  nav: {
    world: "Мир",
    people: "Люди",
    clothing: "Одежда",
    artifacts: "Вещи",
    map: "Карта",
    time: "Время",
    voices: "Голоса",
    about: "О проекте",
  },
  aboutKicker: "О проекте · Научно-популярный портал",
  aboutTitle: "Живая история Донбасса",
  aboutLead:
    "Цифровой музей и интерактивная хроника бассейна Северского Донца: 14 эпох, 12 000 лет непрерывной жизни, подлинная археология и честная реконструкция без мифов.",
  aboutProjectTeaser: "О проекте",
  aboutBannerTitle: "Как устроен цифровой музей?",
  aboutBannerDesc:
    "Узнайте о научной методологии 4 уровней достоверности, уникальной музыкальной ДНК 14 эпох и археологических источниках проекта.",
  aboutBannerButton: "Читать манифест проекта",
  noSeparateImage: "Нет отдельного кадра",
  reconstructionNote:
    "Это визуальная реконструкция типа, не фотография конкретного музейного номера.",
  figureNote: "Это кадр фигуры, не отдельная вещь. Точный крой неизвестен.",
  plateNote: "Отдельного кадра вещи нет — только свод находок эпохи. Не шесть копий одного постера.",
  evidenceAria: "Слои достоверности",
  evidenceReconstruction: "Реконструкция",
  evidenceFind: "Находка",
  evidenceUnknown: "Неизвестно",
  evidenceReconstructionBody:
    "На экране — тип, собранный по аналогиям. Цвет, точный крой и «этот экземпляр» не доказаны.",
  evidenceFindLead: "Археологический аналог:",
  evidenceUnknownBody: (name) =>
    `Кому принадлежал предмет «${name}», как точно выглядел в быту и какой у него был цвет — неизвестно. Это не инвентарный номер музея.`,
  journey: "12 000 лет",
  journeyStop: "Остановить",
  journeyPause: "Пауза",
  journeyResume: "Продолжить",
  journeyHint: "Шкала идёт сама. Звук лучше включить заранее.",
  hearModern: "Прочитать современным голосом",
  voicesReadLead:
    "Кнопка читает современный текст. Это не запись речи эпохи и не научная фонетическая реконструкция.",
  soundOn: "Выключить звук",
  soundOff: "Включить звук",
  pickEra: "Выбрать эпоху",
  close: "Закрыть",
  send: "Отправить",
  enterWorld: "Войти в мир",
  allFigures: "Все фигуры",
  enterSettlement: "Войти в поселение",
  oneDay: "Один день",
  voices: "Голоса прошлого",
  voicesArrow: "Голоса прошлого →",
  clothingKicker: "Одежда",
  clothingTitle: "Как они выглядели",
  noVisual: "У этого предмета нет отдельной визуальной реконструкции — только описание.",
  madeOf: "Из чего",
  purpose: "Зачем",
  wornBy: "Кто мог носить",
  culturalContext: "Культурный контекст",
  archaeologicalAnalogues: "Археологические аналоги",
  reliability: "Достоверность",
  notTiedToFigure: "Не привязано к фигуре",
  materialsOfEra: "Материалы эпохи",
  materialsAlt: "Материалы и облик эпохи",
  footwear: "Обувь",
  headwear: "Головные уборы",
  timeKicker: "Время",
  timeLeadBefore: "Двигайте шкалу — мир меняется. Сейчас:",
  timeLeadAfter: "",
  oneDayLabel: "Один день",
  hoursOfDay: "Часы дня",
  backToSettlement: "Вернуться в поселение",
  context: "Контекст",
  economy: "Хозяйство",
  beliefs: "Верования",
  sites: "Памятники",
  languageWorld: "Языковая среда",
  today: "Сегодня",
  whereNow: "Где это сейчас",
  mapType: "Тип карты",
  era: "Эпоха",
  youAreHere: "Вы здесь (примерно)",
  landmark: "Ориентир",
  donetsBasin: "Бассейн Северского Донца",
  modernMapBody: (title) =>
    `Современный снимок только чтобы понять, где на сегодняшней земле стояла сцена «${title}». Политических границ эпохи на этой карте нет — и не должно быть: для большинства эпизодов они неизвестны или спорны.`,
  modernMapAlt: "Современная карта бассейна Северского Донца",
  peopleKicker: "Люди",
  peopleTitle: "Кто жил здесь",
  personNotFound: "Персонаж не найден в этой эпохе.",
  toPeople: "К людям",
  hidePoints: "Скрыть точки",
  inspect: "Осмотреть",
  dragZoom: "Перетаскивайте · колесо — масштаб",
  otherFigures: "Другие фигуры эпохи",
  artifactsKicker: "Археология",
  artifactsTitle: "Что осталось",
  artifactsLead:
    "Предметы на экране — визуальные реконструкции типов, а не фото конкретных музейных номеров. Аналоги указаны в карточке.",
  itemNotFound: "Предмет не найден.",
  toCollection: "К коллекции",
  collection: "Коллекция",
  period: "Период",
  material: "Материал",
  function: "Функция",
  sourceAnalogue: "Источник / аналог",
  circle: "Круг",
  voicesKicker: "Голоса прошлого",
  voicesTitle: "Языки пограничья",
  hear: "Прочитать современным голосом",
  sounding: "Звучит…",
  object: "Объект",
  dossier: "Досье эпохи",
  peopleOfTime: "Люди того времени",
  toolsAndThings: "Орудия и вещи",
  lifeAndDwelling: "Быт и жилище",
  natureAndMap: "Природа и карта",
  sources: "Источники",
  musicNote: "Реконструкция эпохи · без вокала",
  pause: "Пауза",
  play: "Играть",
  volume: "Громкость",
  closeMusic: "Закрыть музыку",
  eraMusic: "Музыка эпохи",
  guideTitle: "Голосовой AI-гид эпохи",
  guideOpen: "Открыть гида",
  guideClose: "Закрыть гида",
  guidePlaceholder: "Спросите голосом или текстом…",
  guideGreeting: (title, date, period) =>
    `Приветствую! Открыта эпоха «${title} · ${date}». ${period}. Вы можете спросить меня голосом о быте, одежде, памятниках или попросить переключить эпоху.`,
  guideMicStart: "Включить микрофон (голос)",
  guideMicStop: "Остановить запись",
  guideListening: "Слушаю вас… говорите",
  guideVoiceToggle: "Озвучивание ответов голосом",
  guideApiKeyTitle: "Подключение Gemini (Free)",
  guideApiKeyDesc: "Для безграничных умных ответов укажите бесплатный API-ключ Google AI Studio. Он сохраняется только в вашем браузере.",
  guideApiKeyPlaceholder: "Вставьте AIzaSy... ключ",
  guideApiKeySave: "Сохранить ключ",
  guideApiKeyClear: "Сбросить",
  guideModeOffline: "Автономный режим (локальная база)",
  guideModeGemini: "Gemini 2.0 Flash (Free Tier)",
  guideFreeHint: "Получить бесплатный ключ на aistudio.google.com",
  timelineAria: "Временная шкала",
  swipeHint: "Свайп для смены эпохи",
  prevEra: "Предыдущая эпоха",
  nextEra: "Следующая эпоха",
  earliestEra: "Это самая ранняя эпоха",
  latestEra: "Это современная эпоха",
  errorTitle: "Что-то пошло не так",
  errorFallback: "Неожиданная ошибка. Попробуйте обновить страницу.",
  certainty: {
    known: "Известно",
    inferred: "Предполагается",
    reconstruction: "Реконструкция",
    unknown: "Неизвестно",
  },
  certaintyExplain: {
    known: "Хорошо известно по находкам.",
    inferred: "Предполагается по аналогиям и контексту.",
    reconstruction: "Визуальная реконструкция: крой и цвет не сохранились целиком.",
    unknown: "Точно неизвестно.",
  },
  slots: {
    outer: "Верхняя одежда",
    dress: "Платье / рубаха",
    pants: "Штаны",
    footwear: "Обувь",
    headwear: "Головной убор",
    jewelry: "Украшения",
    weapon: "Оружие",
    accessory: "Предметы быта",
  },
  mapKind: {
    settlement: "Поселение",
    river: "Река",
    steppe: "Степь",
    forest: "Лес",
    route: "Путь",
    site: "Памятник",
    industry: "Промышленность",
    city: "Город",
  },
  personTabs: {
    image: "Образ",
    clothing: "Одежда",
    gear: "Оружие",
    life: "Быт",
    language: "Язык",
    archaeology: "Археология",
  },
  seo: {
    defaultTitle: "Живая история",
    defaultDescription:
      "Интерактивная машина времени: Донбасс от позднего палеолита до сегодня. Люди, одежда, поселения, артефакты.",
    home: "Эпизод эпохи",
    world: "Мир эпохи",
    people: "Люди эпохи",
    person: "Фигура эпохи",
    clothing: "Одежда эпохи",
    artifacts: "Артефакты эпохи",
    artifact: "Предмет эпохи",
    map: "Карта эпохи",
    time: "Время и один день",
    voices: "Языки и голоса эпохи",
  },
};

const en: UiDict = {
  appName: "Living History",
  yearsSpan: "12,000 years",
  navAria: "Sections",
  langAria: "Language",
  nav: {
    world: "World",
    people: "People",
    clothing: "Clothing",
    artifacts: "Things",
    map: "Map",
    time: "Time",
    voices: "Voices",
    about: "About",
  },
  aboutKicker: "About the Project · Educational Portal",
  aboutTitle: "Living History of Donbas",
  aboutLead:
    "A digital museum and interactive chronicle of the Seversky Donets basin: 14 eras, 12,000 years of continuous life, authentic archaeology, and research-backed reconstruction without myth.",
  aboutProjectTeaser: "About Project",
  aboutBannerTitle: "How is this digital museum built?",
  aboutBannerDesc:
    "Explore our 4-tier scientific certainty methodology, acoustic soundscapes across 14 eras, and archaeological source material.",
  aboutBannerButton: "Read the project manifesto",
  noSeparateImage: "No separate still",
  reconstructionNote:
    "This is a visual reconstruction of a type, not a photograph of a specific museum inventory number.",
  figureNote: "This is a figure still, not a separate garment. The exact cut is unknown.",
  plateNote:
    "There is no separate object still — only the era’s finds plate. Not six copies of one poster.",
  evidenceAria: "Layers of certainty",
  evidenceReconstruction: "Reconstruction",
  evidenceFind: "Evidence",
  evidenceUnknown: "Unknown",
  evidenceReconstructionBody:
    "What you see is a type assembled from analogies. Colour, exact cut, and “this specimen” are not proven.",
  evidenceFindLead: "Archaeological analogue:",
  evidenceUnknownBody: (name) =>
    `Who owned “${name}”, how it looked in daily use, and what colour it was are unknown. This is not a museum inventory number.`,
  journey: "12,000 years",
  journeyStop: "Stop",
  journeyPause: "Pause",
  journeyResume: "Resume",
  journeyHint: "The timeline walks by itself. Turn sound on first if you want the score.",
  hearModern: "Read in a modern voice",
  voicesReadLead:
    "The button reads modern text. It is not a recording of period speech and not a phonetic reconstruction.",
  soundOn: "Mute sound",
  soundOff: "Unmute sound",
  pickEra: "Choose an era",
  close: "Close",
  send: "Send",
  enterWorld: "Enter the world",
  allFigures: "All figures",
  enterSettlement: "Enter the settlement",
  oneDay: "One day",
  voices: "Voices of the past",
  voicesArrow: "Voices of the past →",
  clothingKicker: "Clothing",
  clothingTitle: "How they looked",
  noVisual: "This item has no separate visual reconstruction — only a description.",
  madeOf: "Made of",
  purpose: "Purpose",
  wornBy: "Who might have worn it",
  culturalContext: "Cultural context",
  archaeologicalAnalogues: "Archaeological analogues",
  reliability: "Reliability",
  notTiedToFigure: "Not tied to a figure",
  materialsOfEra: "Materials of the era",
  materialsAlt: "Materials and appearance of the era",
  footwear: "Footwear",
  headwear: "Headwear",
  timeKicker: "Time",
  timeLeadBefore: "Move the timeline — the world changes. Now:",
  timeLeadAfter: "",
  oneDayLabel: "One day",
  hoursOfDay: "Hours of the day",
  backToSettlement: "Back to the settlement",
  context: "Context",
  economy: "Economy",
  beliefs: "Beliefs",
  sites: "Sites",
  languageWorld: "Language world",
  today: "Today",
  whereNow: "Where this is now",
  mapType: "Map type",
  era: "Era",
  youAreHere: "You are here (approx.)",
  landmark: "Landmark",
  donetsBasin: "Seversky Donets basin",
  modernMapBody: (title) =>
    `A modern image only to show where, on today’s ground, the scene of “${title}” stood. The political borders of the era are not drawn here — and should not be: for most episodes they are unknown or contested.`,
  modernMapAlt: "Modern map of the Seversky Donets basin",
  peopleKicker: "People",
  peopleTitle: "Who lived here",
  personNotFound: "This figure is not found in this era.",
  toPeople: "Back to people",
  hidePoints: "Hide points",
  inspect: "Inspect",
  dragZoom: "Drag · scroll to zoom",
  otherFigures: "Other figures of the era",
  artifactsKicker: "Archaeology",
  artifactsTitle: "What remains",
  artifactsLead:
    "Objects on screen are visual reconstructions of types, not photographs of specific museum inventory numbers. Analogues are given on the card.",
  itemNotFound: "Item not found.",
  toCollection: "Back to the collection",
  collection: "Collection",
  period: "Period",
  material: "Material",
  function: "Function",
  sourceAnalogue: "Source / analogue",
  circle: "Circle",
  voicesKicker: "Voices of the past",
  voicesTitle: "Languages of the frontier",
  hear: "Read in a modern voice",
  sounding: "Playing…",
  object: "Place",
  dossier: "Era dossier",
  peopleOfTime: "People of the time",
  toolsAndThings: "Tools and things",
  lifeAndDwelling: "Daily life and dwelling",
  natureAndMap: "Nature and map",
  sources: "Sources",
  musicNote: "Period reconstruction · no vocals",
  pause: "Pause",
  play: "Play",
  volume: "Volume",
  closeMusic: "Close music",
  eraMusic: "Music of the era",
  guideTitle: "Voice AI Era Guide",
  guideOpen: "Open AI guide",
  guideClose: "Close AI guide",
  guidePlaceholder: "Ask by voice or text…",
  guideGreeting: (title, date, period) =>
    `Welcome! The era “${title} · ${date}” is open. ${period}. You can ask questions with your voice, explore clothing or artifacts, or command me to switch eras.`,
  guideMicStart: "Turn on microphone (voice)",
  guideMicStop: "Stop recording",
  guideListening: "Listening to you… speak now",
  guideVoiceToggle: "Spoken voice answers",
  guideApiKeyTitle: "Connect Gemini (Free)",
  guideApiKeyDesc: "For rich AI responses, enter your free Google AI Studio API key. It is kept securely in your local browser only.",
  guideApiKeyPlaceholder: "Paste AIzaSy... key",
  guideApiKeySave: "Save key",
  guideApiKeyClear: "Reset",
  guideModeOffline: "Offline mode (local database)",
  guideModeGemini: "Gemini 2.0 Flash (Free Tier)",
  guideFreeHint: "Get free key at aistudio.google.com",
  timelineAria: "Timeline",
  swipeHint: "Swipe to change era",
  prevEra: "Previous era",
  nextEra: "Next era",
  earliestEra: "This is the earliest era",
  latestEra: "This is the latest era",
  errorTitle: "Something went wrong",
  errorFallback: "An unexpected error occurred. Try reloading the page.",
  certainty: {
    known: "Known",
    inferred: "Inferred",
    reconstruction: "Reconstruction",
    unknown: "Unknown",
  },
  certaintyExplain: {
    known: "Well attested by finds.",
    inferred: "Inferred from analogies and context.",
    reconstruction: "Visual reconstruction: cut and colour do not survive as a whole.",
    unknown: "Not known with certainty.",
  },
  slots: {
    outer: "Outerwear",
    dress: "Dress / shirt",
    pants: "Trousers",
    footwear: "Footwear",
    headwear: "Headwear",
    jewelry: "Jewellery",
    weapon: "Weapon",
    accessory: "Everyday objects",
  },
  mapKind: {
    settlement: "Settlement",
    river: "River",
    steppe: "Steppe",
    forest: "Forest",
    route: "Route",
    site: "Site",
    industry: "Industry",
    city: "City",
  },
  personTabs: {
    image: "Image",
    clothing: "Clothing",
    gear: "Arms",
    life: "Daily life",
    language: "Language",
    archaeology: "Archaeology",
  },
  seo: {
    defaultTitle: "Living History",
    defaultDescription:
      "An interactive time machine: Donbas from the Late Palaeolithic to today. People, clothing, settlements, artefacts.",
    home: "Era episode",
    world: "World of the era",
    people: "People of the era",
    person: "Figure of the era",
    clothing: "Clothing of the era",
    artifacts: "Artefacts of the era",
    artifact: "Object of the era",
    map: "Map of the era",
    time: "Time and one day",
    voices: "Languages and voices of the era",
  },
};

export const UI: Record<Locale, UiDict> = { ru, en };

export function getUi(locale: Locale): UiDict {
  return UI[locale] ?? ru;
}
