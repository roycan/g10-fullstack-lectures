# Core Concept Lectures

Short, focused HTML slide lectures that accompany the workshops in `workshops/q3/`.
They are **not** replacements for the 25 larger lecture decks — those stay the
deeper-study resources.

## Where they fit (the course's learning cycle)

```
1. EXPERIENCE    workshop (ME–WE–YOU–REFLECTION)   ← workshops/q3/
2. UNDERSTAND    Core Concept lecture  (5–15 min)  ← you are here
3. DIAGNOSE      K-UPP LMS topic quiz
4. DEVELOP       deeper study: the larger deck, runnable assets, handouts
5. VERIFY        quiz retake (target 8+)
6. DEMONSTRATE   mastery gate (G4 / G5 …)
7. PROVE         secret mission (instructor-administered)
8. ADVANCE       next topic
```

Each lecture **names** what students just did: formal terms, definitions, a
conceptual diagram, one annotated code example, the common misconceptions, and a
short "before the quiz" consolidation.

## What's here

```
core-concepts/
├── README.md              ← you are here
└── q3/
    ├── index.html         ← navigation page (17 decks, grouped by topic)
    ├── MAPPING.md         ← workshop → lecture → quiz → deeper study → gate
    └── CC13.1-…html       ← 17 standalone lecture decks (one per workshop)
```

Naming: `CC<workshop-id>-<concept>.html` — `CC15.3-…` is the Core Concept
lecture for workshop `W15.3`. The pairing is strictly 1:1 (see the granularity
note in `MAPPING.md`).

## Presenting

1. Open the `.html` file in a browser (double-click — nothing to install).
2. Choose a playback mode:
   - **Manual navigation** — arrow keys / on-screen buttons (recommended for class);
   - **Auto-play with voice** — narrated, self-advancing (uses the browser's
     speech synthesis; voice/rate pickable at the start screen).
3. ☀️/🌙 top-right toggles light/dark; `localStorage` remembers the choice.

Estimated durations (6–9 min each) are printed on every title slide and listed in
`MAPPING.md`. A typical flow: workshop → this deck → quiz.

## Technical notes

- **Same slide player as the 25 lecture decks**, byte-identical: the player
  script, highlight.js bundle, theme CSS and start-screen/voice chrome are
  reused verbatim from `14-data-modeling.html` / `18-api-testing.html`. Only the
  `<title>`, the slides themselves, and an additive `.cc-*` identity stylesheet
  are new.
- **Fully offline, no CDN, no build step.** Every deck is one self-contained
  file. Workshop illustrations are embedded as base64 `data:` images (the same
  approach the existing decks use).
- **Mermaid** is bundled only in the two decks that use it
  (`CC13.1`, `CC13.3` — sequence diagrams); the other 15 carry the same
  "bundle omitted for size" comment the existing decks use, and their diagrams
  are HTML/CSS (theme-aware, render instantly).
- **Slides live in** the `<script id="slides-data" type="application/json">`
  block near the end of each file: a JSON array of `{"html": "…"}` objects, one
  entry per slide. Edit the HTML there; keep quotes/brackets valid.
- Diagram classes available to slides: `.cc-flow` (+ `.row`), `.cc-box`,
  `.cc-arrow`, `.cc-cols`/`.cc-col`, `table.cc-vocab`, `.cc-callout`
  (`.cc-note` / `.cc-mis` / `.cc-check`), `ul.cc-quiz`, `.cc-badge`,
  `.cc-foot` — defined in each deck's `<head>`.

## Boundaries (unchanged by this initiative)

- K-UPP quizzes: **not created or modified here** — `MAPPING.md` holds
  concept-level alignment for the owner to review against the actual quizzes.
- Mastery gates G0–G6 and their templates: **untouched**.
- The existing 25 decks, root `index.html`, workshops, assets: **untouched**.
- Q4 lectures: not started (this collection is Q3 only).
