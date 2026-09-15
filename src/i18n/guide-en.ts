import type { Era } from "@/data/types";
import { getUi } from "./ui";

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

export function answerGuideEn(question: string, era?: Era): string {
  const q = question.toLowerCase().trim();
  const date = era?.date ?? "~800 CE";
  const title = era?.title ?? "Seversky Donets";
  const t = getUi("en");

  // 0. About project questions
  if (includesAny(q, ["about", "how this museum works", "digital museum", "mission", "purpose", "manifesto"])) {
    return "The Living History digital museum covers 12,000 years of continuous regional history across 14 chronological eras (from Late Palaeolithic hunters to industrial transformation and the 21st century). It is built upon strict academic methodology with 4 levels of scientific certainty, an interactive acoustic soundscape (the descending D Dorian Donets theme), and verified archaeological sites. You can explore the full manifesto, era timeline, and scholarship on the dedicated “About” page (/about).";
  }

  // 1. Music & Sound questions
  if (includesAny(q, ["music", "song", "sound", "track", "soundtrack", "melody", "tune", "instrument", "score"])) {
    if (era?.music) {
      return `Now playing “${era.music.title}”. ${era.music.description} Mood: ${era.music.mood}. Timbres: ${era.music.instruments.join(", ")}. No surviving musical scores from ${date} exist — this is a research-informed acoustic reconstruction of the soundscape based on the descending Donets motif (D–C–A–G–D) in D Dorian, shifting instruments, tempo, and sonic density for each of the 14 historical eras.`;
    }
    return "The music here is an artistic interpretation of the era, not a surviving ancient recording. Turn sound on and move the timeline: each episode sounds different.";
  }

  // 2. Certainty & Scientific Method questions
  if (includesAny(q, ["known", "reconstruct", "true", "certain", "unknown", "sure", "evidence", "science", "badge"])) {
    return "We rigorously distinguish 4 levels of certainty: «Known» (stratified archaeological finds, museum objects, contemporaneous written sources), «Inferred» (scientific extrapolation, economic proportions, climate models), «Reconstruction» (tailoring of garments from fragments, human likenesses, musical textures), «Unknown» (personal names, exact colloquial speech, lost everyday details). Badges on the cards clearly mark the boundary between artifact and hypothesis.";
  }

  // 3. Specific Person lookup
  if (era && era.people && era.people.length > 0) {
    const matchedPerson = era.people.find((p) => {
      const cleanId = p.id.replace(/^[a-z0-9]+-/, "").toLowerCase();
      return (
        matchesWord(q, p.name) ||
        matchesWord(q, p.role) ||
        (cleanId.length >= 3 && q.includes(cleanId))
      );
    });
    if (matchedPerson) {
      const clothes = matchedPerson.clothingIds
        .map((cid) => era.clothing.find((c) => c.id === cid)?.name)
        .filter(Boolean);
      const items = matchedPerson.artifactIds
        .map((aid) => era.artifacts.find((a) => a.id === aid)?.name)
        .filter(Boolean);
      return `Figure “${matchedPerson.name}” (${matchedPerson.role}, ${matchedPerson.yearLabel}): ${matchedPerson.summary} Attire: ${clothes.length ? clothes.join(", ") : "typical for the era"}. Handheld tools / gear: ${items.length ? items.join(", ") : "displayed in the vitrine"}.`;
    }
  }

  // 4. Specific Artifact lookup
  if (era && era.artifacts && era.artifacts.length > 0) {
    const matchedArtifact = era.artifacts.find((a) => {
      const cleanId = a.id.replace(/^[a-z0-9]+-/, "").toLowerCase();
      return (
        matchesWord(q, a.name) ||
        matchesWord(q, a.function) ||
        matchesWord(q, a.material) ||
        (cleanId.length >= 3 && q.includes(cleanId))
      );
    });
    if (matchedArtifact) {
      return `Artifact “${matchedArtifact.name}” (${matchedArtifact.period}): material — ${matchedArtifact.material}. Purpose: ${matchedArtifact.function}. Context: ${matchedArtifact.context} Archaeological analogue: ${matchedArtifact.analogue}. Scientific certainty: ${matchedArtifact.certainty === "known" ? "verified find" : matchedArtifact.certainty === "inferred" ? "inferred by analogy" : "scientific reconstruction"}.`;
    }
  }

  // 5. Specific Site / Landmark lookup
  if (era && era.sites && era.sites.length > 0) {
    const matchedSite = era.sites.find((s) => matchesWord(q, s.name));
    if (matchedSite) {
      return `Archaeological site “${matchedSite.name}”: ${matchedSite.note}. A key reference landmark of the “${title}” era. Sources: ${era.sources.map((src) => src.title).join("; ")}.`;
    }
  }

  // 6. Specific Culture lookup
  if (era && era.cultures) {
    const cultEntries = Object.values(era.cultures);
    const matchedCult = cultEntries.find(
      (c) => matchesWord(q, c.name) || matchesWord(q, c.short),
    );
    if (matchedCult) {
      return `Cultural tradition “${matchedCult.name}” (${matchedCult.short}): ${matchedCult.summary}`;
    }
  }

  // 7. Specific Building / Structure lookup
  if (era && era.buildings && era.buildings.length > 0) {
    const matchedBuilding = era.buildings.find((b) => matchesWord(q, b.name));
    if (matchedBuilding) {
      return `Structure “${matchedBuilding.name}”: ${matchedBuilding.summary} ${matchedBuilding.body} ${matchedBuilding.facts.map((f) => f.text).join(" ")}`;
    }
  }

  // 8. Specific Clothing item lookup
  if (era && era.clothing && era.clothing.length > 0) {
    const matchedClothing = era.clothing.find((c) => matchesWord(q, c.name));
    if (matchedClothing) {
      return `Garment “${matchedClothing.name}”: material — ${matchedClothing.material}. Purpose: ${matchedClothing.purpose}. Context: ${matchedClothing.context} Analogue: ${matchedClothing.analogue}.`;
    }
  }

  // 9. Language & Speech questions
  if (includesAny(q, ["language", "speak", "spoke", "alan", "turk", "slavic", "tongue", "script", "word", "dialect"])) {
    if (era) {
      return `${era.languageDisclaimer} Languages of this era: ${era.languages
        .map(
          (l) =>
            `${l.name} (${l.certainty === "unknown" ? t.certainty.unknown : l.certainty === "known" ? t.certainty.known : "reconstruction / hypothesis"})` +
            (l.sample?.script ? ` [sample: “${l.sample.script}” — ${l.sample.meaning}]` : ""),
        )
        .join("; ")}.`;
    }
    return "There are no direct audio recordings of ancient speech. For each era we document scientific language status, known inscriptions (if any), and phonetic reconstruction.";
  }

  // 10. Daily Routine & Food questions
  if (includesAny(q, ["day", "life", "morning", "night", "eat", "food", "diet", "meal", "bread", "meat", "routine"])) {
    if (era) {
      const routine = era.dayPhases.map((p) => `${p.name}: ${p.beats.join(", ")}`).join(" → ");
      const eco = era.economy.map((e) => e.text).join(" ");
      return `An ordinary day in “${title}” (${date}) is reconstructed from the archaeological record: ${routine}. Economy and diet: ${eco}`;
    }
  }

  // 11. Clothing general questions
  if (includesAny(q, ["cloth", "kaftan", "shirt", "sew", "textile", "linen", "fur", "dress", "wear", "costume", "boots", "hat"])) {
    if (era) {
      return `Costume of “${title}” (${era.clothingLead}): ${era.clothing
        .map((c) => `${c.name.toLowerCase()} (${c.material})`)
        .join(", ")}.`;
    }
  }

  // 12. Trade, Imports, Silk, Metals, Salt
  if (includesAny(q, ["silk", "glass", "trade", "bead", "import", "salt", "exchange", "coin", "money", "market"])) {
    if (era && era.id !== "era-800") {
      return `For “${title}” (${date}), trade and exchange followed specific regional patterns. ${era.economy.map((e) => e.text).join(" ")} The area's natural wealth (flint, salt, ores, coal) periodically shaped inter-regional routes.`;
    }
    return "Glass and beads of the Saltovo era are both local and Byzantine/Eastern imports. Silk reached the nobility via branches of the Great Silk Road. Amphorae confirm the import of wine and oil from the Black Sea coast.";
  }

  // 13. Archaeology, Sites, Sources general
  if (includesAny(q, ["site", "excav", "archaeolog", "monument", "mound", "kurgan", "grave", "expedition"])) {
    if (era) {
      return `Key archaeological sites of “${title}”: ${era.sites.map((s) => `${s.name} — ${s.note}`).join(". ")}. Primary sources: ${era.sources.map((s) => (s.note ? `${s.title} (${s.note})` : s.title)).join("; ")}.`;
    }
  }

  // 14. Geography, Landscape, Donets river
  if (includesAny(q, ["donbas", "donbass", "donets", "here", "place", "river", "steppe", "geography", "landscape", "nature"])) {
    if (era) {
      return `“${title}” (${date}): ${era.environment} ${era.description} ${era.quote}`;
    }
    return "The Seversky Donets has served as the natural spine of the region for millennia. The forest-steppe and steppe formed a continuous frontier between settled and nomadic cultures.";
  }

  // 15. Weapons & Warfare
  if (includesAny(q, ["warrior", "weapon", "bow", "sword", "sabre", "saber", "spear", "arrow", "shield", "axe", "war"])) {
    if (era) {
      const weapons = era.artifacts.filter((a) =>
        /weapon|war|bow|sword|sabre|saber|spear|arrow|axe|shield|battle/i.test(a.function + a.name),
      );
      if (weapons.length > 0) {
        return `Weapons of the “${title}” era: ${weapons.map((w) => `${w.name} (${w.material}, ${w.function})`).join("; ")}. Archaeology provides stratified material evidence without romanticised tropes.`;
      }
      return `In the “${title}” era, warfare is documented within the broader assemblage of personal equipment. Explore the artifact vitrine and figure cards for details.`;
    }
  }

  // 16. Contextual Era Overview / Fallback
  if (era) {
    const peopleNames = era.people.map((p) => p.name).join(", ");
    const artNames = era.artifacts.map((a) => a.name).join(", ");
    return `Episode “${title} · ${date}” (${era.period}). ${era.description} Featured figures: ${peopleNames}. Key artifacts: ${artNames}. You may ask me about any figure, item, diet, clothing, or what is verified fact.`;
  }

  return "I am the historical guide for Living History. Select an era on the timeline and ask about daily life, figures, archaeological finds, languages, or attire.";
}
