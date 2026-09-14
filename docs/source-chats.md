# Source chats — memory for this project

Saved 2026-09-14 so later sessions keep the same context.

These are **not** raw dumps of every token. They are a structured memory of
the two shared conversations that created this site.

- ChatGPT: https://chatgpt.com/share/6aa8239d-c7e0-83eb-8731-6cf0d2bee8dc  
  Title in the share: «Старейший населённый пункт Донецкой области»
- Grok Build: https://grok.com/share/bGVnYWN5_3d538c0e-ef91-4a14-a101-8a2f8048b41b  
  Title: «Живая история: войдите в прошлое»  
  **Full transcript (all 10 turns, original prompts + answers):** `docs/grok-chat.md`

Roles: ChatGPT researched and wrote the briefs. Grok Build implemented them
in this repo (`donbas-history`).

---

## 1. ChatGPT — how the idea appeared

The chat did **not** start as a website brief. It started as a historical
question: what is the oldest populated place in Donetsk oblast.

Key distinctions ChatGPT insisted on:

- «Самый старый город» ≠ «самое древнее поселение».
- Among later towns: Sviatohirsk / Holy Mountains — written mention 1526
  (Herberstein), monastery documented 1624; the modern town is younger.
- Nearby Maiaky: Tsaryne hillfort, Saltovo-Mayaki circle, roughly 9th–13th c.
  Maiaky ostrog itself is 17th c. (often 1663).
- Sloviansk: the **territory** has Neolithic / Bronze / Sarmatian / Saltovo
  traces; the **town** starts much later (ostrog 1645, Tor fortress).

Around **800 CE** the present Donetsk oblast is a forest-steppe / steppe
frontier in the orbit of the Khazar Khaganate:

- north — farmers, early Slavs, Alans and mixed groups;
- south — open steppe, nomads and semi-nomads;
- Seversky Donets — trade and military corridor, fortified sites, crafts.

Languages of the oldest layers are unknown. Scythian is East Iranian.
Alanian continues an Iranian line toward Ossetic. Turkic speech belongs to
the steppe / Khazar world. Early Slavic is ancestral to East Slavic.
None of this should be stated as a tape recording of the 8th century.

Clothing ~8th–10th c. depends on **who** stands there (Alan, Slav, Turkic
rider, mixed settlement). Functional riding dress, status belts, no jeans,
no fantasy costumes.

From that historical picture ChatGPT proposed the product:

> not a longread — a mix of museum, game, and interactive map.  
> «Не рассказывай историю — дай пользователю в неё войти.»

Working title: **Живая история**. Suggested GitHub name: **`donbas-history`**.
Site titles considered: «DONBAS — A JOURNEY THROUGH TIME»,
«DONBAS: 12,000 YEARS OF HISTORY».

ChatGPT then generated the visual era posters (14 + alt for ~800 CE), packed
them as `donbass_history_assets_for_grok.zip` (~38 MB), and wrote the prompts
that were sent to Grok Build. Rule for those posters: **image = visual asset;
do not extract historical facts from text painted into the infographic.**

---

## 2. Prompts ChatGPT wrote for Grok (and Grok ran)

### 2.1 First build — «Живая история» MVP (~800 CE)

Premium dark cinematic UI. Fullscreen hero. Timeline as placeholders except
~800 CE. World with hotspots. Five people (Alan warrior, Turkic rider,
early Slavic farmer, Alan woman, Slavic woman). Clothing hotspots.
Voices of the past (with uncertainty warning). Settlement. Map with modern
borders toggle. Artefacts. One Day (dawn→night). Guide as mock UI.
Certainty labels. Ambient sound. Architecture ready for later GLB.

### 2.2 Fill the timeline — all 14 eras

Do **not** rewrite the working ~800 design. Turn the timeline into a real
time machine. Each era gets its own world, people, clothing, artefacts, map.
Keep the same visual system.

### 2.3 Attach the ZIP pack

Use the provided images. Do not generate replacements. Parse README first.
Facts stay in structured data, not in poster lettering.

### 2.4 Remove composite posters from galleries

Keep sliced assets. Delete the whole-era poster from era asset lists.
Hero background may still use the cinematic still.

### 2.5 Full design audit

Act as senior product / art / UX director. Fix hierarchy, type, spacing,
hero, timeline, cards, hotspots, motion, mobile. Remove AI-slop. Do not
ask permission for each small change. Do not add social, ratings, dashboards.

### 2.6 Music per era

Unique atmosphere per era. Crossfade with the visual world. Not one modern
film score for all centuries. Label it as reconstruction / interpretation.

### 2.7 Clothing crop bug

Era → Clothing → item: main image clipped in height (head/feet cut). Fix
the container in **all** eras. Show the reconstruction in full.

### 2.8 YuE2-3B

Research https://map-yue2.github.io/ and wire era music through it if
possible. Grok found no local GPU (needs ~24 GB VRAM). Prepared album
pipeline instead of fake generation.

### 2.9 Music production QA

Do not roll back. Check 14 era metadata, crossfade, player, silent/error
paths. Keep UI.

### 2.10 Rebuild soundtrack from scratch (ACE-Step)

User disliked procedural / cheap AI loops. ChatGPT compared generators and
preferred **ACE-Step 1.5** over YuE2 for this job (lighter VRAM, MIT,
instrumental, reference/cover). Prompt: one musical DNA from 10 000 BCE to
today; 2–5 min cues; several candidates per era; no vocals, no trailer
music, no irritating leads. Grok implemented a neural seed + honest
evolution; runtime MP3 at `/audio/era-*.mp3`; WAV masters in `audio-masters/`.

### 2.11 English i18n (prompt written; implemented in this tree)

Not a second site. `RU / EN` switcher. Default Russian. Same page/era on
switch. Quality historical English, not literal MT. Shared images/audio.
SEO `lang`, titles, hreflang if the stack allows. This repo already has
`src/i18n/` and `/ru` `/en`.

### 2.12 GitHub size / backup

Publish failed because of size, not because of a mysterious GitHub bug.
Whole working tree was ~3.8 GB (`.git` ~1.4 GB from WAVs). GitHub should
hold source + images + 14 MP3 (~139 MB). WAV masters stay local (~1.67 GB).
User still wanted a **physical backup on the PC**
(`donbas-history-full-backup.zip` or split zips). This local tree already
contains `audio-masters/`.

---

## 3. Grok Build — what was actually shipped in that chat

Full text of every user prompt and Grok answer: **`docs/grok-chat.md`**.

Ten human turns, 2026-09-14:

| # | User ask | What Grok reported |
|---|---|---|
| 1 | Build «Живая история» MVP | Portal for Seversky Donets ~800 CE: settlement, 5 people, clothing, artefacts, map, one day, guide, cautious wording |
| 2 | Fill 14 eras without breaking ~800 | Timeline from Palaeolithic to today; cinematic era change |
| 3 | ZIP assets | 14 dossiers wired; 1900 vs 1900–1950 kept distinct |
| 4 | Drop composite posters | Removed from dossiers, timeline, era menu, transitions; hero kept as background |
| 5 | Design audit | Cover of a world, not a card encyclopedia; timeline as time machine; quiet hotspots |
| 6 | Era music | Procedural loops + ~3 s crossfade (later replaced) |
| 7 | Clothing crop | Full-height vitrine, desktop sticky pane, mobile uncropped |
| 8 | YuE2 | Cannot run locally; album/score/script prepared; player stays quiet until files exist |
| 9 | Music QA | 14 metadata entries, error handler so 404 does not kill the player |
| 10 | Rebuild with best available generator | ACE-Step seed + evolution; MP3 in `public/audio`; WAV + log in `audio-masters/` |

---

## 4. Product rules that must survive new sessions

Copied into `AGENTS.project.md` as well.

- Enter the past; do not lecture.
- Dark cinematic museum, not SaaS and not fantasy.
- Certainty labels on reconstructions.
- Data separated from components.
- 14 eras, ~800 CE remains the quality bar.
- Clothing images uncropped.
- No composite posters in galleries.
- One soundtrack DNA; pleasant for long listening; labelled as reconstruction.
- RU default, EN complete.
- No auth/db.
- No unsolicited GitHub publish.

---

## 5. Ideas ChatGPT listed as the *next* level

Do not add 50 more cards. Make it feel alive:

1. Map that morphs with the timeline (rivers, steppe, routes, sites).
2. «Who lived here» per era, with certainty.
3. Era DNA meters: migration / trade / warfare / settlement / technology / culture.
4. «Enter the day» for every era (already sketched for ~800).
5. Archaeologist mode: reconstruction ↔ evidence ↔ known / unknown.
6. Artefact → see it in context.
7. Full-body clothing hotspots with reconstruction ↔ evidence.
8. Language layer (Iranian → Turkic → Slavic…), carefully, no cartoon replacement story.
9. Music already follows the timeline — keep that as a first-class experience.
10. Auto-journey «12 000 years» as a guided cinematic pass.

---

## 6. What was still open when the shares were made

- Re-verify clothing crop in the live UI.
- Keep i18n complete (already present in this checkout).
- WAV masters are local; GitHub clone does not need them to play music.
- Next features above are ideas, not a mandate to implement all at once.
