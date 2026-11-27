# Facilitator guides — format and rules

One **companion guide** per workshop, in this folder:

```
workshops/facilitator/
├── README.md                 ← you are here
└── W13.1-facilitator.md
```

Guides are **never handed to students** — student worksheets live in `workshops/q3/`,
`workshops/q4/`. Keep facilitator instructions out of the student document.

## Guide format (copy for each new workshop)

```markdown
# Facilitator guide — <ID> <Title>

## At a glance
Duration | Prereqs (gates passed, prior workshops, folders prepared) | Room/setup | Materials

## Prep before class (≈5 min)
- [ ] Environment verified (node -v, npm -v, port free, install tested)
- [ ] Demo files opened and pre-tested
- [ ] Last session's known issues noted

## Timing plan
| Phase | Min | What you do | What students do |
|---|---|---|---|
| ME | … | … | watch, take N notes |
| WE | … | drive the steps | type, hit checkpoints |
| YOU | … | circulate | build, show evidence |
| REFLECTION | … | spot-read | write |

## Demo script (exact)
Commands + expected terminal output + expected browser output (paste-ready).

## Checkpoint answers / expected outputs
For each WE checkpoint: what "good" looks like.

## Common errors & fixes
| Symptom (exact message) | Cause | Fix |

## Gate & policy notes
- Gate relationship: <pre-GX practice / none / analysis-only>
- What NOT to assess here (it belongs to the gate)
- AI rule for this workshop

## Differentiation (Grades 10–12 mixed)
- Support: …
- Stretch: …

## Evidence to collect
What counts as completion, and where it goes.
```

## Guide index — Q3 collection (complete)

One guide per workshop; filenames join on the `W<deck>.<n>` key.

| Workshop | Guide | Duration |
|---|---|---:|
| W13.1 The Server Comes Alive | `W13.1-facilitator.md` | 15 min |
| W13.2 Templates That Breathe | `W13.2-facilitator.md` | 12 min |
| W13.3 Forms Reach the Server | `W13.3-facilitator.md` | 15 min |
| W13.4 Data On, Data Out | `W13.4-facilitator.md` | 12 min |
| W13.5 Routes with Parameters | `W13.5-facilitator.md` | 12 min |
| W14.1 From Story to Tables | `W14.1-facilitator.md` | 10 min |
| W14.2 PK, FK, One-to-Many | `W14.2-facilitator.md` | 12 min |
| W15.1 Ask the Database a Question | `W15.1-facilitator.md` | 12 min |
| W15.2 Create and Read with Prepared Statements | `W15.2-facilitator.md` | 15 min |
| W15.3 Update, Delete, Validate | `W15.3-facilitator.md` | 15 min |
| W15.4 Relate Two Tables (FK + JOIN) | `W15.4-facilitator.md` | 15 min |
| W16.1 CSV In, CSV Out | `W16.1-facilitator.md` | 15 min |
| W17.1 Your First JSON Endpoint | `W17.1-facilitator.md` | 12 min |
| W18.1 Watch the Network Tab | `W18.1-facilitator.md` | 10 min |
| W18.2 Bug Hunt: Status Codes | `W18.2-facilitator.md` | 15 min |
| W19.1 Rename Rescue | `W19.1-facilitator.md` | 15 min |
| W19.2 Split the Spaghetti | `W19.2-facilitator.md` | 20 min |

Timing plans in every guide sum to the workshop's stated duration.

## Global rules

1. **Workshop ≠ gate.** Workshops create the experience; gates (G0–G6) assess it,
   independently and with no AI. Never hand students gate code to copy, never change a
   gate, and say out loud when asked: *"No — the gate comes after the lecture, and you
   will build it without hints."*
2. **No AI during WE/YOU** (Apprentice phase) unless the workshop is explicitly a `W23.x`
   AI workshop — and then only inside the student's unlocked stack.
3. **Checkpoints pace the class**, they don't grade. If more than a third of students miss
   a checkpoint, stop and re-demo before moving on.
4. **ME is demo-only.** Students type nothing until WE. Resist explaining theory during
   ME/WE — that belongs to the mini-lecture that follows the workshop.
5. **YOU must be new-but-related.** Never let the YOU task become a copy of WE; verify
   the acceptance criteria, collect the evidence.
6. **Mixed grades 10–12:** every guide carries a *Support* line (scaffold for slower
   students) and a *Stretch* line (extension for faster ones) — pair a Grade 10 with a
   Grade 12 where possible.
7. **Pre-flight beats rescue:** verify `node -v`, `npm -v`, and a trial `npm install`
   before class; every minute of install trouble comes out of the 15.
8. **Ownership:** guides and worksheets are new files only. Lecture decks, `index.html`,
   `assets/`, and the gates are not modified by this initiative.
