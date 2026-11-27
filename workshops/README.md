# Grade 10 Full-Stack — Workshops

Short, hands-on **experience-first workshops** that students do *before* the formal
mini-lecture on the same topic.

> **Students experience the concept first. The mini-lecture afterwards gives it a name.**
> Example: students build an Express route and watch the browser talk to the server —
> *then* the lecture formally introduces clients, servers, requests, responses and routes.

## Workshop structure

Every workshop follows the same four phases:

| Phase | Students… |
|---|---|
| **ME** | watch the instructor demonstrate — observe only, no typing |
| **WE** | build the same thing together, step by step, with checkpoints |
| **YOU** | solve a new, closely related problem on their own — no step-by-step |
| **REFLECTION** | write short answers to consolidate what they learned |

Each workshop is **5–25 minutes**. One concept per workshop — workshops are split
when that produces a better learning experience, never merged to save documents.

## How a workshop fits the course

```
WORKSHOP (experience)  →  MINI-LECTURE (formal terms)  →  DECK TRY IT (practice)
                                                              ↓
                                            AI GATE (independent, no AI)  →  AI unlock
```

- Workshops **never assess**. The AI mastery gates (G0–G6, see
  `assets/_shared/gates/README.md`) assess — and are not modified by this initiative.
- Workshops are written for **Grades 10–12 mixed classes, no prior programming assumed.**
- Stack stays locked: HTML/CSS/Bulma, vanilla JS, Node/Express/EJS, better-sqlite3,
  fetch/JSON, Git. Nothing new is introduced for workshop convenience.
- Everything runs **offline/local** apart from the one-time `npm install` per project.

## AI rule (default)

Workshops are *Apprentice phase*: **students type everything themselves — no AI during
WE or YOU.** The only exception is workshops explicitly about AI use (`W23.x`), and even
then only inside the student's unlocked stack.

## Layout

```
workshops/
├── README.md                    ← you are here
├── TEMPLATE.md                  ← student worksheet template (authoring source)
├── q3/                          ← Quarter 3 workshops (server, data, CRUD)
│   ├── W13.1-the-server-comes-alive.md
│   ├── W13.2-templates-that-breathe.md
│   ├── W13.3-forms-reach-the-server.md
│   ├── W13.4-data-on-data-out.md
│   ├── W13.5-routes-with-parameters.md
│   ├── W14.1-from-story-to-tables.md
│   ├── W14.2-pk-fk-one-to-many.md
│   ├── W15.1-ask-the-database.md
│   ├── W15.2-create-and-read.md
│   ├── W15.3-update-delete-validate.md
│   ├── W15.4-relate-two-tables.md
│   ├── W16.1-csv-in-csv-out.md
│   ├── W17.1-json-endpoint.md
│   ├── W18.1-watch-the-network-tab.md
│   ├── W18.2-bug-hunt-status-codes.md
│   ├── W19.1-rename-rescue.md
│   └── W19.2-split-the-spaghetti.md
├── starter/                      ← new code scaffolds (only where assets were absent)
│   └── W16.1-csv-starter/        (package.json, app.js, data/heroes.csv)
└── facilitator/
    ├── README.md                 ← guide format + global facilitator rules
    └── W13.1-facilitator.md … W19.2-facilitator.md  (one per workshop)
```

Workshop IDs are stable: `W<deck>.<n>` (e.g. `W13.1` = first workshop for lecture deck 13).

## Images

Workshop illustrations and character cards live under `images/`, generated locally with
ComfyUI (512×512 PNG) and referenced from worksheets with relative paths only:

```
workshops/images/
├── characters/     ← canonical cards, generated ONCE and reused everywhere
│   ├── mika.png    (the careful one)
│   ├── jomar.png   (the eager one)
│   └── dito.png    (tiny dragon mascot)
└── q3/             ← one scene per workshop (W18.1 has no scene image yet)
    └── W13.1.png … W19.2.png
```

Worksheets embed their scene near the title plus only the character cards that fit the
activity (see `../images/...` references). Character cards are never regenerated per
workshop — the same files are reused, so replacing an image later is a drop-in swap with
no worksheet edits. Facilitator pilot tracking: `facilitator/PILOT-FEEDBACK.md`.

## Workshop index — Q3 collection (complete)

| ID | Title | Duration | Assets reused |
|---|---|---:|---|
| W13.1 | The Server Comes Alive | 15 min | `assets/13-express-basics/01-hello-express/` |
| W13.2 | Templates That Breathe | 12 min | `03-ejs-basic/` |
| W13.3 | Forms Reach the Server | 15 min | `06-json-add/` |
| W13.4 | Data On, Data Out (JSON Files) | 12 min | `05-json-read/` |
| W13.5 | Routes with Parameters | 12 min | W13.1 student server |
| W14.1 | From Story to Tables | 10 min | `assets/14-data-modeling/schema-worksheet.html` |
| W14.2 | PK, FK, and the One-to-Many Rule | 12 min | same worksheet |
| W15.1 | Ask the Database a Question | 12 min | `assets/15-database-sqlite/07-sqlite-basics/` |
| W15.2 | Create and Read with Prepared Statements | 15 min | `08-crud-simple/` |
| W15.3 | Update, Delete, Validate | 15 min | `09-crud-validation/` |
| W15.4 | Relate Two Tables (FK + JOIN) | 15 min | `10-crud-relationships/` |
| W16.1 | CSV In, CSV Out | 15 min | **new** `starter/W16.1-csv-starter/` |
| W17.1 | Your First JSON Endpoint | 12 min | `assets/13-express-basics/05-json-read/` |
| W18.1 | Watch the Network Tab | 10 min | `assets/13-express-basics/06-json-add/` |
| W18.2 | Bug Hunt: Status Codes *(pairs)* | 15 min | instructor-built class copy |
| W19.1 | Rename Rescue | 15 min | `assets/19-code-organization/refactor-exercise.html` |
| W19.2 | Split the Spaghetti | 20 min | their W13.4 app + `mini-project-students/` |

Every workshop has a companion guide in `facilitator/`. Q4 workshops are **not** part of
this collection yet.

## Viewing

Markdown renders in the GitHub file view. (GitHub Pages serves this repo with
`.nojekyll`, so `.md` files appear there as plain text — point students at GitHub.)

## Ownership

Worksheets and guides are new files added by the workshop initiative. Lecture decks,
`index.html`, `assets/`, and the AI gates are owned elsewhere and are **not** modified
here. All Git staging and committing is the owner's.
