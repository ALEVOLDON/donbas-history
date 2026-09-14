# Живая история / Living History

Interactive time machine of the Seversky Donets — Donbas from the Late Palaeolithic to today. People, clothing, settlements, artefacts, map, one day, voices. **Russian is the default language; English is a full second locale** (`/ru/…`, `/en/…`).

Live site stack: TanStack Start + Vite + React 19 + Tailwind.

---

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default port **8080**).

```bash
npm run typecheck
npm run build
```

No database and no accounts are required. Era, language, and sound preferences live in `localStorage`.

---

## What is in this repository

| Path | Role |
|---|---|
| `src/` | App source (routes, UI, era data, RU/EN i18n) |
| `public/images/` | Runtime reconstructions (~83 MB) |
| `public/audio/` | Runtime era music, MP3 (~54 MB) — **this is the soundtrack** |
| `public/__grok/`, `og.jpg`, `favicon.svg` | Icons / PWA chrome |
| `scripts/`, `server/`, `vite.config.ts` | Dev / build tooling |

A fresh clone of this repo is enough to install, develop, and build the site.

---

## What is *not* in GitHub (kept locally)

These stay on the working machine. They are listed in `.gitignore` so ZIP/GitHub exports stay under GitHub’s size limits.

| Local path | Approx. size | Needed to run the site? |
|---|---|---|
| `audio-masters/` (WAV candidates + masters) | **1.7 GB** | No. Runtime files are `public/audio/*.mp3` |
| `node_modules/` | ~390 MB | No — `npm install` restores them |
| `.vercel/` build output | ~141 MB | No — `npm run build` recreates it |
| `screenshots/` | ~75 MB | No — QA stills |
| `attachments/donbass_history_assets_for_grok.zip` | ~37 MB | No — original incoming art pack |
| `.git` history of those binaries | was ~1.4 GB | — |

Largest local files (not published): fourteen `audio-masters/wav/era-*.wav` at **~30.8 MB** each, plus matching `audio-masters/candidates/*-cand-a.wav` / `*-cand-b.wav`.

There are **no 3D models** (`.glb` / `.gltf`) in the project.

If you only have this GitHub clone, you do **not** need to copy the WAV masters. Music already plays from `public/audio/*.mp3`.

---

## Language

- Default: **Russian** (`/ru`)
- English: `/en` — same era, person, artefact, and section
- Switcher `RU / EN` in the header; choice is stored as `zh-lang`

---

## Music

The in-app player reads `public/audio/era-*.mp3`. That folder **is** in git.

`audio-masters/` is the offline workshop (ACE-Step seeds, WAV sculptures). Regenerating a cue is optional and documented in `audio-masters/README.md`.
