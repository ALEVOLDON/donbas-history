import { answerGuideEn } from "@/i18n/guide-en";
import { getUi, type Locale } from "@/i18n";
import type { Era } from "./types";

export type GuideMessage = { role: "user" | "guide"; text: string };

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
