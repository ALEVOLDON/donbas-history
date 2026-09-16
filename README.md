<div align="center">

# 🏛️ Living History of Donbas / Живая история Донбасса

**Interactive digital time machine of the Seversky Donets and Azov Sea basin: 40,000 years of continuous human history from the Upper Palaeolithic to the present day.**

[![English](https://img.shields.io/badge/Language-English-blue?style=for-the-badge)](./README.md)
[![Русский](https://img.shields.io/badge/Язык-Русский-lightgrey?style=for-the-badge)](./README.ru.md)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-success?style=for-the-badge&logo=github)](https://alevoldon.github.io/donbas-history/)

<br/>

[![Version](https://img.shields.io/badge/version-v1.0.0-blue.svg?style=flat-square)](./package.json)
[![Tests](https://img.shields.io/badge/tests-55%20passed%20%7C%20100%25-brightgreen.svg?style=flat-square)](./package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue.svg?style=flat-square)](./tsconfig.json)
[![React](https://img.shields.io/badge/React-19.0-61dafb.svg?style=flat-square)](./package.json)
[![TanStack Start](https://img.shields.io/badge/TanStack-Start%20%26%20Router-ff4154.svg?style=flat-square)](https://tanstack.com/start)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4.0-38b2ac.svg?style=flat-square)](https://tailwindcss.com/)
[![Audio Engine](https://img.shields.io/badge/Audio-Donets%20WebAudio%20%2B%2014%20OST-purple.svg?style=flat-square)](./src/lib/audio-engine.ts)
[![Locales](https://img.shields.io/badge/i18n-RU%20%7C%20EN-orange.svg?style=flat-square)](./src/i18n)

[Features](#-key-features) • [14 Historical Eras](#-14-historical-eras) • [Audio Engine](#-acoustic-landscape--audio-engine) • [Architecture](#-architecture--tech-stack) • [Quick Start](#-quick-start) • [Russian Version](./README.ru.md)

</div>

---

## 🌟 Overview

**Living History of Donbas** is a full-scale digital museum, archaeological knowledge engine, and interactive timeline that immerses users into the material culture, physical anthropology, acoustic environments, and daily lives of communities who lived in the Seversky Donets basin and Azov Sea steppe over the span of **40,000 years**.

The project merges rigorous academic archaeological research with historical reconstruction and cutting-edge web architecture:
- **No Pseudo-Historical Myths:** Every artifact is annotated with an epistemic certainty rating (*Documented Archaeological Find*, *Rigorous Reconstruction*, or *Hypothesized Context*) alongside museum provenance and stratigraphy.
- **Multi-Sensory Immersion:** Photorealistic visual reconstructions, real-time procedural Web Audio sound synthesis, 14 authentic historical musical soundtracks, and reconstructed speech in ancient ancestral languages.
- **Full Bilingual Parity:** Synchronous, first-class localization across Russian (`/ru`) and English (`/en`) for every historical figure, artifact, location, and micro-history.

---

## ⏳ 14 Historical Eras

Explore a continuous, richly documented timeline of 14 distinct periods:

| № | Era | Chronology | Archaeological Culture & Context | Key Artifacts & Exhibits |
|:---:|:---|:---|:---|:---|
| **01** | **Upper Palaeolithic** | ~40,000 – 12,000 BCE | Mousterian & Magdalenian mammoth hunter sites (Amvrosiivka, Antonivka) | Flint end-scraper, bone awl, retouched blade |
| **02** | **Neolithic** | ~6,000 – 4,000 BCE | Dnieper-Donets culture, Donets river fishermen and early pottery | Comb-stamped pointed pot, polished adze axe |
| **03** | **Bronze Age** | ~2,200 – 1,200 BCE | Catacomb and Timber-grave cultures, Bakhmut metallurgical center | Tanged bronze dagger, ritual clay wagon, smelting crucible |
| **04** | **Early Iron Age** | ~VII – III c. BCE | Scythian steppe nomads, animal style artistry, royal burial mounds (kurgans) | Akinakes iron sword, gorytos bow-case hook, golden zoomorphic plaques |
| **05** | **Great Migration** | ~IV – VII c. CE | Huns, Proto-Bulgars, Alanic clans, early Slavs (Penkovka culture) | Silver bow fibula, bone bow reinforcement, polychrome garnet inlay |
| **06** | **Saltovo-Mayaki Culture** | ~750 – 950 CE | Khazar Khaganate, white chalk hillforts along the Seversky Donets | Crescent belt buckle, burnished clay kumgan jug, battle axe |
| **07** | **Cuman Steppe** | ~XI – XIII c. CE | Desht-i Qipchaq, nomadic Khans, chronicle battles by the Kalka river | Kurgan stone statue (baba), visor helmet, bronze earpick |
| **08** | **Wild Fields & Cossacks** | ~XVI – XVII c. CE | Don and Zaporozhian Cossack frontier posts, Sviatohirsk cliff monastery | Iron fire striker (ognivo), lead bullet mold, horn powder flask |
| **09** | **Settlement & Saltworks** | ~XVIII c. CE | Tor and Bakhmut brine boiling works, Bakhmut Cossack Regiment, Ukrainian Line | Wooden brine bucket, ball-button, cast-iron cannonball |
| **10** | **Industrial Boom** | ~1870 – 1914 CE | John Hughes metallurgy works in Yuzovka, Kalmius coal mines | Wolf safety mine lamp, 1890s iron rail fragment, forged mine key |
| **11** | **Early 20th Century** | ~1917 – 1950 CE | Rapid industrialization, miners' production records, wartime defense & rebuilding | Pneumatic jackhammer, 1930s miner helmet, socialist competition badge |
| **12** | **Flourishing Industry** | ~1950 – 1991 CE | Coal flagship of the nation, City of a Million Roses, scientific institutes | Brass Miner's Glory badge, blast-proof telephone, geological core |
| **13** | **Cities of the Donets** | 2000 – 2020 CE | Turn-of-the-century urban life, mining dynasty culture, CD era, bustling market commerce | Nokia push-button phone, music album CD, football fan scarf, tram pass, Miner's Glory badge |
| **14** | **Donbas Today** | 2020s – Present | Contemporary digital pulse, Seversky Donets ecology, modern waterfront quarters, tech generation | Smartphone with GPS, high-capacity power bank, urban travel tumbler, eagle feather, flint pebble, museum coal |

---

## ✨ Key Features

### 📱 1. Mobile Touch Gestures & Era Swipe
- **Fluid Touch Navigation:** Full-screen horizontal swipe gestures allowing users on mobile and touch devices to glide smoothly between all 14 historical eras.
- **Haptic & Visual Feedback:** Native haptic vibration (`navigator.vibrate`) on era transition, floating direction HUD badge, and dedicated first-screen quick-switcher controls (`← [Previous]`, `[Next] →`).
- **Edge-Guard Protection:** Intelligent gesture filtering prevents conflict with native iOS Safari / Android Chrome edge navigation and horizontal carousels.

### 🧭 2. 12,000-Year Cinematic Auto-Journey (`12 000 лет`)
- **Automated Epoch Exploration:** Time-travels through 12 millennia at a meditative 6-second step interval, synchronizing ambient acoustics and soundtrack transitions.
- **Full Playback Deck:** Real-time golden progress bar indicator, play/pause toggle, previous/next controls, and seamless pickup from whichever era is currently active.

### 🏛️ 3. Archaeological Vitrine (`/artifacts`)
- **100% Dedicated Visuals:** Zero generic placeholders or blank silhouettes — each artifact is presented with detailed macro-photographic reconstructions.
- **Epistemic Certainty Layers:** Badges display scientific classification (*Confirmed Artifact*, *Scientific Reconstruction*, or *Contextual Hypothesis*) alongside stratigraphic layer notes.

### 👥 4. Inhabitants & Historical Attire (`/people`, `/clothing`)
- Realistic character reconstructions representing diverse social strata, ethnicities, and trades across each period (hunters, warriors, potters, salt boilers, mining engineers, modern ecologists).
- Interactive layered costume breakdown detailing ancestral materials (homespun flax, hand-forged iron, morocco leather, fulled wool, industrial canvas, modern outdoor technical wear).

### 🗺️ 5. Interactive Geography & World Viewer (`/map`, `/world`)
- Spatial positioning of archaeological monuments: from Stone Age chalk caves to 18th-century salt pits and 20th-century steelworks.
- Interactive Points of Interest (hotspots) containing micro-historical vignettes and historical records.

### 🗣️ 6. Reconstructed Ancient Phonetics (`/voices`)
- Acoustic reconstructions of the historical languages of the Donets corridor:
  - **Alanic (Northeastern Iranian)** — ancestral to Modern Ossetian;
  - **Old East Slavic** — the medieval language of Rus' chronicle warriors;
  - **Cuman-Kipchak (Turkic)** — language of the steppe nomads;
  - **Scythian** — archaic Pontic-Caspian steppe relics;
  - **Cossack dialect (Gutor)** — historic regional speech of Don Cossacks.
- Interactive audio player featuring International Phonetic Alphabet (**IPA**) transcriptions, contextual translations, and browser speech synthesis.

### 🤖 7. Contextual Archaeological Guide
- In-app intelligent companion situated in the persistent bottom drawer.
- Powered by **fuzzy phonetic matching** for error-tolerant searches (`"saltovo"`, `"scythians"`, `"bakhmut"`, `"mammoth"`, `"ognivo"`, `"strike"`), instantly answering questions and navigating to the relevant era.

### 📜 8. Editorial Manifesto & Scientific Methodology (`/about`)
- Longread manifesto: *“Do not narrate history — let the visitor enter it”* (12,000 years of regional continuity without breaks or ideological tropes).
- Four tiers of scientific certainty (🟢 *Known*, 🟡 *Inferred*, 🟠 *Reconstruction*, ⚪ *Unknown*).
- Acoustic architecture decoding the descending D Dorian Donets theme (**D–C–A–G–D**).
- Archaeological heritage sites and pioneering researchers of the Seversky Donets basin.

---

## 🎧 Acoustic Landscape & Audio Engine

The application delivers a dual-layer auditory experience:
- **`src/lib/audio-engine.ts`**: Procedural sound generator built on the **Web Audio API** (generates real-time nature soundscapes: steppe winds, river ripples, chalk cave resonance, foundry furnace hum, and mechanical resonance with zero network latency).
- **Master Soundtracks in `public/audio/era-*.mp3`**: 14 distinct musical compositions tailored to the historical scale and instrumentation of each era (palaeolithic bone flutes, throat overtone singing, archaic gusli, hurdy-gurdy, Cossack chant, industrial metallophone, and modern cinematic ambient).

---

## 🛠️ Architecture & Tech Stack

```
donbas-history/
├── src/
│   ├── components/         # UI components, vitrine, player, guide, timeline
│   ├── data/
│   │   ├── eras/           # 14 era datasets with rich historical metadata
│   │   ├── catalog.ts      # Consolidated chronological registry
│   │   ├── guide.ts        # Guide knowledge base & fuzzy search engine
│   │   └── music.ts        # Soundtrack manifest with exact durations
│   ├── i18n/               # Full localization dictionaries (RU / EN)
│   ├── lib/                # WebAudio engine, PGLite, auth, utilities
│   ├── routes/             # TanStack Router fullstack SSR pages
│   └── store/              # Reactive client-side Zustand store
├── public/
│   ├── audio/              # 14 standalone era soundtrack MP3s (~54 MB)
│   └── images/
│       └── eras/           # High-resolution visual assets (~83 MB)
├── scripts/                # Build, smoke test, and audio synthesis scripts
├── migrations/             # SQL schema migrations
├── package.json            # Project manifest (donbas-history)
└── tsconfig.json           # Modernized TypeScript 6.0 configuration
```

- **Frontend Core:** [React 19](https://react.dev/), [TanStack Start & Router](https://tanstack.com/start), [Tailwind CSS v4](https://tailwindcss.com/)
- **Language & Types:** [TypeScript 6.0.3](https://www.typescriptlang.org/)
- **State & Runtime:** [Zustand](https://github.com/pmndrs/zustand), [Lucide React](https://lucide.dev/)
- **Database & Offline Engine:** [@electric-sql/pglite](https://pglite.dev/) (in-memory/Wasm PostgreSQL)
- **Deployment & Server:** [Nitro](https://nitro.unjs.io/) / [Vercel](https://vercel.com/)
- **Testing:** Node Test Runner + Vitest, **55/55 tests passing (100%)**.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js**: `v20.x` or later
- **npm**: `v10.x` or later

### Installation & Development

```bash
# 1. Clone repository
git clone https://github.com/ALEVOLDON/donbas-history.git
cd donbas-history

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

Open your browser and navigate to: **`http://localhost:8080`**

### Verification & Production Build

```bash
# Type check with TypeScript 6 (0 errors)
npm run typecheck

# Run full automated test suite (55 tests)
npm test

# Build production client, SSR bundle, and Nitro output
npm run build

# Preview production build locally
npm run preview
```

> [!NOTE]
> Database operations use the embedded WebAssembly PostgreSQL engine (**PGLite**). No external database server or Docker container is required.

---

<div align="center">

Crafted with dedication to genuine regional archaeology and cultural heritage.  
© 2026 **Living History of Donbas** / Vladimir Rybalsky

</div>
