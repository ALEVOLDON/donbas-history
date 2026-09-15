# Contributing to Living History / Участие в развитии проекта

Thank you for your interest in contributing to **Living History of Donbas**! This project is a digital museum, research portal, and interactive acoustic chronicle of the Seversky Donets basin.

---

## 📜 Guiding Principles

1. **Epistemic Honesty:**
   Every historical fact, artifact, and figure must be categorized into one of the four certainty tiers:
   - 🟢 known: Directly documented archaeological finds, museum objects, contemporary written records.
   - 🟡 inferred: Methodologically sound inferences from neighboring synchronous cultures, climate data, or material availability.
   - 🟠 econstruction: Artistic models of clothing cuts, facial appearances, or musical arrangements created for immersion.
   - ⚪ unknown: Acknowledged knowledge gaps (unrecorded spoken idioms, individual personal names, rituals without material remains).

2. **No Ideological Stereotypes or Fantasy Clichés:**
   Avoid horned helmets, leather barbarians, or politically motivated historical shortcuts. All depictions must reflect scholarly archaeological consensus.

3. **Data/UI Decoupling:**
   Historical datasets live in src/data/eras/*. UI components must consume data dynamically via useEra() or the catalog registries.

4. **Bilingual Parity:**
   All additions must be mirrored in both Russian (src/i18n/ and default text) and English (src/i18n/eras-en.ts, src/i18n/guide-en.ts, src/i18n/ui.ts).

---

## 🛠️ Development Workflow

1. **Clone & Install:**
   `ash
   git clone https://github.com/ALEVOLDON/donbas-history.git
   cd donbas-history
   npm install
   `

2. **Run Dev Server:**
   `ash
   npm run dev
   `
   Open http://localhost:8080 in your browser.

3. **Validation Gates:**
   Before submitting changes, ensure all checks pass:
   `ash
   npm run typecheck   # TypeScript type check (zero errors)
   npm test            # Unit tests (55/55 must pass)
   npm run build       # Production SSR build verification
   `

---

## 📂 Project Structure

- src/data/eras/: Datasets for all 14 historical periods.
- src/data/music.ts: Soundtrack metadata and acoustic profile.
- src/lib/audio-engine.ts: Procedural Web Audio synthesis engine.
- src/components/: Reusable UI components (vitrine, timeline, audio player, guide).
- src/routes/: TanStack Router file-based pages (/, /about, /people, /clothing, /artifacts, /map, /time, /voices).
- src/i18n/: Bilingual localization engine and dictionaries.
- public/audio/: 14 soundtrack MP3 master tracks.
- public/images/eras/: Photorealistic reconstructions and artifact photography.

---

## 📄 License

By contributing, you agree that your contributions will be licensed under the project's [MIT License](./LICENSE).
