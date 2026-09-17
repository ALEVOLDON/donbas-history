import { answerGuideEn } from "@/i18n/guide-en";
import { getUi, type Locale } from "@/i18n";
import type { Era } from "./types";
import { getEra } from "./eras";
import type { GuideAction } from "@/lib/ai/gemini";

export type GuideMessage = {
  role: "user" | "guide";
  text: string;
  actions?: GuideAction[];
};

export function findEraFromQuery(query: string): string | null {
  const q = query.toLowerCase();

  // 1. Palaeolithic (~10000 BCE)
  if (
    q.includes("палеолит") ||
    q.includes("амвросиевк") ||
    q.includes("бизон") ||
    q.includes("10.000") ||
    q.includes("10 000") ||
    q.includes("10000") ||
    q.includes("10 тыс") ||
    q.includes("десять тысяч") ||
    q.includes("самую первую") ||
    q.includes("самой первой") ||
    q.includes("первую эпоху") ||
    q.includes("первая эпоха") ||
    q.includes("самая древняя") ||
    q.includes("древнейш") ||
    q.includes("каменный век") ||
    q.includes("paleo")
  ) {
    return "paleo";
  }

  // 2. Neolithic (~5000 BCE)
  if (
    q.includes("неолит") ||
    q.includes("мариупольск") ||
    q.includes("5000") ||
    q.includes("5.000") ||
    q.includes("5 000") ||
    q.includes("пять тысяч") ||
    q.includes("вторая эпоха") ||
    q.includes("вторую эпоху") ||
    q.includes("керамик") ||
    q.includes("глинян") ||
    q.includes("neo")
  ) {
    return "neo";
  }

  // 3. Bronze Age (~2000 BCE)
  if (
    q.includes("бронз") ||
    q.includes("срубн") ||
    q.includes("2000 до") ||
    q.includes("2.000 до") ||
    q.includes("2 000 до") ||
    q.includes("две тысячи") ||
    q.includes("бахмут мед") ||
    q.includes("рудник") ||
    q.includes("шахт мед") ||
    q.includes("bronze")
  ) {
    return "bronze";
  }

  // 4. Scythians (~800 BCE)
  if (
    q.includes("скиф") ||
    q.includes("scyth") ||
    q.includes("800 до") ||
    q.includes("железный век") ||
    q.includes("пекторал") ||
    q.includes("акинак") ||
    q.includes("курган")
  ) {
    return "scythian";
  }

  // 5. Great Migration (~500 CE)
  if (
    q.includes("переселен") ||
    q.includes("гунн") ||
    q.includes("пеньков") ||
    (q.includes("500") && !q.includes("5000")) ||
    q.includes("пятьсот")
  ) {
    return "migration";
  }

  // 6. Saltovo-Mayaki (~800 CE)
  if (
    q.includes("салтов") ||
    q.includes("хазар") ||
    q.includes("алан") ||
    q.includes("маяцк") ||
    q.includes("царин") ||
    (q.includes("800") && !q.includes("до") && !q.includes("bce"))
  ) {
    return "era-800";
  }

  // 7. Cumans / Polovtsians (~1200)
  if (
    q.includes("полов") ||
    q.includes("куман") ||
    q.includes("1200") ||
    q.includes("тысяча двести") ||
    q.includes("игор") ||
    q.includes("слово о полку") ||
    q.includes("каял") ||
    q.includes("баб")
  ) {
    return "cuman";
  }

  // 8. Frontier (~1500)
  if (
    q.includes("дикое поле") ||
    q.includes("сторож") ||
    q.includes("1500") ||
    q.includes("тысяча пятьсот") ||
    q.includes("погранич") ||
    q.includes("засеч") ||
    q.includes("frontier")
  ) {
    return "frontier";
  }

  // 9. Cossack Donbas (~1700)
  if (
    q.includes("казак") ||
    q.includes("солевар") ||
    q.includes("кальмиус") ||
    q.includes("1700") ||
    q.includes("тысяча семьсот")
  ) {
    return "cossack";
  }

  // 10. Geological Surveys (~1800)
  if (
    q.includes("1800") ||
    q.includes("тысяча восемьсот") ||
    q.includes("геолог") ||
    q.includes("разведк")
  ) {
    return "industry";
  }

  // 11. Yuzovka & Industry (~1900)
  if (
    q.includes("юзовк") ||
    q.includes("хьюз") ||
    (q.includes("1900") && !q.includes("1950")) ||
    q.includes("шахт") ||
    q.includes("завод") ||
    q.includes("металлург")
  ) {
    return "donbass";
  }

  // 12. Industrial Soviet Donbas (1900–1950)
  if (
    q.includes("стаханов") ||
    q.includes("советск") ||
    q.includes("ссср") ||
    q.includes("1950") ||
    q.includes("пятилетк")
  ) {
    return "industrial-xx";
  }

  // 13. Turn of Millennium (2000–2020)
  if (
    q.includes("2000") ||
    q.includes("2010") ||
    q.includes("2020") ||
    q.includes("рубеж")
  ) {
    return "xxi";
  }

  // 14. Today
  if (
    q.includes("сегодня") ||
    q.includes("сейчас") ||
    q.includes("наши дни") ||
    q.includes("современн") ||
    q.includes("последняя эпоха") ||
    q.includes("today")
  ) {
    return "today";
  }

  return null;
}

export function detectOfflineActions(question: string, locale: Locale = "ru"): GuideAction[] {
  const q = question.toLowerCase();
  const actions: GuideAction[] = [];

  // Sections
  if (q.includes("карт") || q.includes("map") || q.includes("где наход")) {
    actions.push({ type: "navigate_section", section: "map", label: locale === "en" ? "Map" : "Карта" });
  } else if (q.includes("костюм") || q.includes("одежд") || q.includes("cloth") || q.includes("наряд")) {
    actions.push({ type: "navigate_section", section: "clothing", label: locale === "en" ? "Clothing" : "Костюмы" });
  } else if (q.includes("звук") || q.includes("голос") || q.includes("язык") || q.includes("voice") || q.includes("speech")) {
    actions.push({ type: "navigate_section", section: "voices", label: locale === "en" ? "Voices" : "Голоса эпохи" });
  } else if (q.includes("артефакт") || q.includes("витрин") || q.includes("находк") || q.includes("artifact")) {
    actions.push({ type: "navigate_section", section: "artifacts", label: locale === "en" ? "Artifacts" : "Артефакты" });
  } else if (q.includes("о проекте") || q.includes("манифест") || q.includes("about")) {
    actions.push({ type: "navigate_section", section: "about", label: locale === "en" ? "About" : "О проекте" });
  }

  // Target era detection
  const targetEraId = findEraFromQuery(q);
  if (targetEraId) {
    const eraObj = getEra(targetEraId);
    actions.push({
      type: "switch_era",
      targetId: targetEraId,
      label: `${eraObj.title} (${eraObj.date})`,
    });
  }

  return actions;
}

export function guidePrompts(era: Era, locale: Locale = "ru"): string[] {
  const site = era.sites[0]?.name;
  const person = era.people[0]?.name;
  if (locale === "en") {
    return [
      "About this digital museum project?",
      "What did an ordinary day look like?",
      "What was clothing made of?",
      "What language did they speak?",
      "What did they eat?",
      "Is this known, or a reconstruction?",
      site ? `What is ${site}?` : "Which sites are known?",
      person ? `Who is the ${person.toLowerCase()}?` : "Who lived here?",
      "Where does this music come from?",
    ];
  }
  return [
    "О проекте: как устроен этот цифровой музей?",
    "Как выглядел обычный день?",
    "Из чего делали одежду?",
    "На каком языке говорили?",
    "Что ели?",
    "Это точно известно или реконструкция?",
    site ? `Что такое ${site}?` : "Какие памятники известны?",
    person ? `Кто такой ${person.toLowerCase()}?` : "Кто здесь жил?",
    "Откуда эта музыка?",
  ];
}

export const GUIDE_PROMPTS = [
  "О проекте: как устроен этот цифровой музей?",
  "Как выглядел обычный день этого человека?",
  "Из чего шили одежду?",
  "На каком языке говорили?",
  "Что ели?",
  "Это точно известно или реконструкция?",
  "Откуда шёлк и стекло?",
];

function includesAny(q: string, keys: string[]): boolean {
  return keys.some((k) => q.includes(k));
}

function matchesWord(q: string, target: string): boolean {
  const words = target.toLowerCase().split(/[\s,./—()]+/).filter((w) => w.length >= 3);
  return words.some((w) => {
    const stem = w.length > 5 ? w.slice(0, -1) : w;
    return q.includes(stem);
  });
}

export function answerGuide(question: string, era?: Era, locale: Locale = "ru"): string {
  if (locale === "en") return answerGuideEn(question, era);

  const q = question.toLowerCase().trim();
  const date = era?.date ?? "~800 н.э.";
  const title = era?.title ?? "Северский Донец";
  const t = getUi("ru");

  // 0a. Conversational / meta check
  if (includesAny(q, ["ты слыш", "слышал", "слышишь", "понимаешь", "ты тут", "почему ты", "кто ты", "ты робот", "ты человек", "ответь"])) {
    return "Да, я вас отлично слышу! Я ваш интерактивный экскурсовод. Прошу прощения, если не сразу понял вопрос: сейчас мы работаем в автономном режиме. Спросите меня о любой из 14 эпох (например: «Переключи на самую первую эпоху 10 000 до н.э.» или «Покажи скифов»), спросите про одежду, еду, рацион или нажмите на иконку ключа 🔑 вверху, чтобы подключить Gemini 2.0 Flash для живого свободного разговора!";
  }

  // 0b. Target era switch check (when user asks about another era)
  const targetEraId = findEraFromQuery(q);
  if (targetEraId && (!era || era.id !== targetEraId)) {
    const target = getEra(targetEraId);
    const sites = target.sites.map((s) => s.name).join(", ");
    const artifacts = target.artifacts.map((a) => a.name).join(", ");
    const people = target.people.map((p) => `${p.name} (${p.role})`).join(", ");
    return `Переключаю вас на эпоху «${target.title} · ${target.date}» (${target.period}). ${target.description} Ключевые памятники: ${sites}. Главные находки слоя: ${artifacts}.${people ? ` Реконструированные персонажи: ${people}.` : ""}`;
  }

  // 0. About Project questions
  if (includesAny(q, ["о проекте", "как устроен", "цифров", "музей", "мисси", "зачем этот сайт", "манифест"])) {
    return "Цифровой музей «Живая история: Северский Донец и степь» охватывает 12 000 лет непрерывной истории региона в 14 хронологических эпохах (от охотников палеолита Амвросиевки до индустриализации и XXI века). Проект построен на строгом академическом методе с разделением 4 уровней достоверности, интерактивном звуковом ландшафте (дорийский мотив Донца) и верифицированных археологических памятниках. Подробный манифест, хронологию и источниковедение вы можете изучить на странице «О проекте» (/about).";
  }

  // 1. Music & Audio questions
  if (includesAny(q, ["музык", "мелод", "песн", "звук", "трек", "саунд", "инструмент", "партитур"])) {
    if (era?.music) {
      return `Сейчас звучит тема «${era.music.title}». ${era.music.description} Настроение: ${era.music.mood}. Тембры: ${era.music.instruments.join(", ")}. Сохранившихся нотных записей эпохи (${date}) не существует — это научно-художественная реконструкция звукового ландшафта на основе нисходящего мотива Донца (D–C–A–G–D) в дорийском ладу, меняющая тембры, темп и плотность звука для каждого из 14 периодов.`;
    }
    return "Музыка здесь — художественная интерпретация эпохи, не сохранившаяся древняя запись. Включайте звук и двигайте шкалу: каждая эпоха звучит по своей партитуре.";
  }

  // 2. Certainty & Scientific Method questions
  if (includesAny(q, ["известн", "реконстр", "правд", "точно", "неизвестн", "достовер", "миф", "научн", "бейдж"])) {
    return "Мы строго разделяем 4 уровня достоверности: «Известно» (археологические находки в слое, музейные предметы, синхронные письменные источники), «Предполагается» (научные выводы, доли хозяйства, климатические реконструкции), «Реконструкция» (визуальный крой одежды по фрагментам, внешний вид людей, музыкальная фактура), «Неизвестно» (личные имена, точная разговорная речь, недошедшие детали). Если на карточке стоит бейдж «реконструкция» — это научно обоснованная гипотеза, а не музейный факт.";
  }

  // 3. Specific Person lookup
  if (era && era.people && era.people.length > 0) {
    const matchedPerson = era.people.find(
      (p) => matchesWord(q, p.name) || matchesWord(q, p.role) || q.includes(p.id),
    );
    if (matchedPerson) {
      const clothes = matchedPerson.clothingIds
        .map((cid) => era.clothing.find((c) => c.id === cid)?.name)
        .filter(Boolean);
      const items = matchedPerson.artifactIds
        .map((aid) => era.artifacts.find((a) => a.id === aid)?.name)
        .filter(Boolean);
      return `Персонаж «${matchedPerson.name}» (${matchedPerson.role}, ${matchedPerson.yearLabel}): ${matchedPerson.summary} Костюм персонажа: ${clothes.length ? clothes.join(", ") : "характерный для эпохи"}. Предметы и орудия: ${items.length ? items.join(", ") : "представлены в витрине эпохи"}.`;
    }
  }

  // 4. Specific Artifact lookup
  if (era && era.artifacts && era.artifacts.length > 0) {
    const matchedArtifact = era.artifacts.find(
      (a) => matchesWord(q, a.name) || matchesWord(q, a.function) || matchesWord(q, a.material),
    );
    if (matchedArtifact) {
      return `Артефакт «${matchedArtifact.name}» (${matchedArtifact.period}): материал — ${matchedArtifact.material}. Назначение: ${matchedArtifact.function}. Контекст: ${matchedArtifact.context} Археологический аналог: ${matchedArtifact.analogue}. Степень достоверности: ${matchedArtifact.certainty === "known" ? "известно точно" : matchedArtifact.certainty === "inferred" ? "предполагается по аналогиям" : "научная реконструкция"}.`;
    }
  }

  // 5. Specific Site / Landmark lookup
  if (era && era.sites && era.sites.length > 0) {
    const matchedSite = era.sites.find((s) => matchesWord(q, s.name));
    if (matchedSite) {
      return `Памятник «${matchedSite.name}»: ${matchedSite.note}. Это один из ключевых археологических ориентиров эпохи «${title}». Источники изучения: ${era.sources.map((src) => src.title).join("; ")}.`;
    }
  }

  // 6. Specific Culture lookup
  if (era && era.cultures) {
    const cultEntries = Object.values(era.cultures);
    const matchedCult = cultEntries.find(
      (c) => matchesWord(q, c.name) || matchesWord(q, c.short),
    );
    if (matchedCult) {
      return `Культурная традиция «${matchedCult.name}» (${matchedCult.short}): ${matchedCult.summary}`;
    }
  }

  // 7. Specific Building / Structure lookup
  if (era && era.buildings && era.buildings.length > 0) {
    const matchedBuilding = era.buildings.find((b) => matchesWord(q, b.name));
    if (matchedBuilding) {
      return `Сооружение «${matchedBuilding.name}»: ${matchedBuilding.summary} ${matchedBuilding.body} ${matchedBuilding.facts.map((f) => f.text).join(" ")}`;
    }
  }

  // 8. Specific Clothing item lookup
  if (era && era.clothing && era.clothing.length > 0) {
    const matchedClothing = era.clothing.find((c) => matchesWord(q, c.name));
    if (matchedClothing) {
      return `Элемент одежды «${matchedClothing.name}»: материал — ${matchedClothing.material}. Назначение: ${matchedClothing.purpose}. Исторический контекст: ${matchedClothing.context} Аналоги: ${matchedClothing.analogue}.`;
    }
  }

  // 9. Language & Speech questions
  if (includesAny(q, ["язык", "говор", "речь", "диалект", "как говорили", "надпис", "письм", "слово"])) {
    if (era) {
      return `${era.languageDisclaimer} Языки эпохи: ${era.languages
        .map(
          (l) =>
            `${l.name} (${l.certainty === "unknown" ? t.certainty.unknown : l.certainty === "known" ? t.certainty.known : "реконструкция / гипотеза"})` +
            (l.sample?.script ? ` [образец: «${l.sample.script}» — ${l.sample.meaning}]` : ""),
        )
        .join("; ")}.`;
    }
    return "Прямых аудиозаписей древней речи нет. Для каждой эпохи мы приводим научный статус языков, письменные памятники (если они были) и степень изученности фонетики.";
  }

  // 10. Daily Routine & Nutrition questions
  if (includesAny(q, ["день", "быт", "утром", "вечер", "ночь", "ели", "еда", "пита", "хлеб", "мясо", "пищ", "рацион", "сутки"])) {
    if (era) {
      const routine = era.dayPhases.map((p) => `${p.name}: ${p.beats.join(", ")}`).join(" → ");
      const eco = era.economy.map((e) => e.text).join(" ");
      return `Обычный день в эпоху «${title}» (${date}) восстанавливается по археологическому материалу: ${routine}. Хозяйство и рацион: ${eco}`;
    }
  }

  // 11. Clothing general questions
  if (includesAny(q, ["одежд", "костюм", "кафтан", "рубах", "плать", "обув", "шапк", "ткан", "шерст", "кожа", "шкур", "шили"])) {
    if (era) {
      return `Костюм эпохи «${title}» (${era.clothingLead}): ${era.clothing
        .map((c) => `${c.name.toLowerCase()} (${c.material})`)
        .join(", ")}.`;
    }
  }

  // 12. Trade, Imports, Silk, Metals, Salt
  if (includesAny(q, ["шёлк", "стекл", "торг", "бус", "импорт", "соль", "обмен", "монет", "деньг", "рынок"])) {
    if (era && era.id !== "era-800") {
      return `Для эпохи «${title}» (${date}) торговля и обмен имели свою специфику. ${era.economy.map((e) => e.text).join(" ")} Природные ресурсы региона (кремень, соль, руда, уголь) в разное время становились основой межрегиональных путей.`;
    }
    return "Стекло и бусы салтовского времени — как местного производства, так и византийско-восточный импорт. Шёлк доходил до знати через ответвления Великого шёлкового пути. Амфоры свидетельствуют о притоке вина и масла из Причерноморья.";
  }

  // 13. Archaeology, Sites, Sources general
  if (includesAny(q, ["памят", "раскоп", "археолог", "стоянк", "курган", "могильник", "находк", "экспедиц"])) {
    if (era) {
      return `Опорные памятники эпохи «${title}»: ${era.sites.map((s) => `${s.name} — ${s.note}`).join(". ")}. Источники: ${era.sources.map((s) => (s.note ? `${s.title} (${s.note})` : s.title)).join("; ")}.`;
    }
  }

  // 14. Geography, Donbas, Donets, Landscape
  if (includesAny(q, ["донбасс", "донец", "северский", "река", "пойма", "степь", "место", "географ", "ландшафт", "природ", "климат"])) {
    if (era) {
      return `«${title}» (${date}): ${era.environment} ${era.description} ${era.quote}`;
    }
    return "Северский Донец — природная ось региона на протяжении тысячелетий. Лесостепь и степь формировали фронтир между оседлыми и кочевыми культурами.";
  }

  // 15. Weapons & Warfare
  if (includesAny(q, ["воин", "оруж", "лук", "меч", "сабл", "топор", "копь", "стрел", "войн", "бой"])) {
    if (era) {
      const weapons = era.artifacts.filter((a) =>
        /оружи|бой|защит|наконечник|сабл|меч|лук|топор|акинак/i.test(a.function + a.name),
      );
      if (weapons.length > 0) {
        return `Вооружение эпохи «${title}»: ${weapons.map((w) => `${w.name} (${w.material}, ${w.function})`).join("; ")}. Археология показывает реальные предметы слоя, без вымышленных клише.`;
      }
      return `В эпоху «${title}» военное дело отражено в общем комплексе инвентаря. См. витрину артефактов и описания персонажей.`;
    }
  }

  // 16. Contextual Era Overview / Fallback
  if (era) {
    const peopleNames = era.people.map((p) => p.name).join(", ");
    const artNames = era.artifacts.map((a) => a.name).join(", ");
    return `Эпизод «${title} · ${date}» (${era.period}). ${era.description} В этой эпохе представлены персонажи: ${peopleNames}. Ключевые артефакты: ${artNames}. Вы можете спросить меня о любом персонаже, предмете, рационе, одежде или о том, что известно точно.`;
  }

  return "Я исторический гид проекта «Живая история». Выберите эпоху на временной шкале и задайте вопрос об обычаях, персонажах, находках, языке или одежде.";
}
