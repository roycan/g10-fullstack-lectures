# Q3 Core Concept Lectures — Alignment Map

One record per lecture. Every **deeper-study slide reference was verified** against the
actual slide titles of the decks on disk. **K-UPP** entries are concept-level
recommendations for owner review — no quiz identifiers exist in this repository, and
none were invented. Gates are named as relationships only; no gate was modified.

**Granularity decision [R]:** 17 lectures, strictly 1:1 with the 17 workshops. All 17
facilitator guides specify a distinct "Post-workshop mini-lecture bridge" (a different
concept list each), so no two workshops share a conceptual foundation. The nearest
merge candidate (W14.1 + W14.2) would combine 10 + 12 minutes of workshop content into
one deck — over the 15-minute ceiling — so both stay separate.

| # | Workshop | Core Concept deck | Est. |
|---|---|---|---|
| 1 | W13.1 — *The Server Comes Alive* | `CC13.1-clients-servers-routes.html` — *Clients, Servers & Routes* | 7 min |
| 2 | W13.2 — *Templates That Breathe* | `CC13.2-templates-and-rendering.html` — *Templates & Rendering* | 7 min |
| 3 | W13.3 — *Forms Reach the Server* | `CC13.3-forms-and-post.html` — *Forms, POST & req.body* | 8 min |
| 4 | W13.4 — *Data On, Data Out* | `CC13.4-data-files.html` — *Data Files & the Source of Truth* | 7 min |
| 5 | W13.5 — *Routes with Parameters* | `CC13.5-dynamic-routes.html` — *Dynamic Routes & URL Parameters* | 6 min |
| 6 | W14.1 — *From Story to Tables* | `CC14.1-entities-and-tables.html` — *Entities, Tables & Designing First* | 6 min |
| 7 | W14.2 — *PK, FK, and the One-to-Many Rule* | `CC14.2-keys-and-one-to-many.html` — *Keys & the One-to-Many Rule* | 8 min |
| 8 | W15.1 — *Ask the Database a Question* | `CC15.1-queries.html` — *Queries: Asking the Database* | 7 min |
| 9 | W15.2 — *Create and Read with Prepared Statements* | `CC15.2-crud-create-read.html` — *CRUD: Create & Read* | 8 min |
| 10 | W15.3 — *Update, Delete, Validate* | `CC15.3-update-delete-validate.html` — *Update, Delete & Server-Side Validation* | 8 min |
| 11 | W15.4 — *Relate Two Tables (FK + JOIN)* | `CC15.4-relationships-and-join.html` — *Relationships & JOIN* | 8 min |
| 12 | W16.1 — *CSV In, CSV Out* | `CC16.1-csv-structured-data.html` — *CSV: Structured Data in Motion* | 7 min |
| 13 | W17.1 — *Your First JSON Endpoint* | `CC17.1-json-endpoints.html` — *JSON Endpoints & fetch()* | 7 min |
| 14 | W18.1 — *Watch the Network Tab* | `CC18.1-network-and-status-codes.html` — *The Network Tab & Status Codes* | 6 min |
| 15 | W18.2 — *Bug Hunt: Status Codes* | `CC18.2-bug-reports.html` — *Bug Reports & the Debug Loop* | 7 min |
| 16 | W19.1 — *Rename Rescue* | `CC19.1-naming-and-small-functions.html` — *Naming & Small Functions* | 7 min |
| 17 | W19.2 — *Split the Spaghetti* | `CC19.2-separation-of-concerns.html` — *Separation of Concerns (MVC-lite)* | 9 min |

## CC13.1 — Clients, Servers & Routes

| Alignment item | Record |
|---|---|
| **Workshop** | W13.1 — *The Server Comes Alive* (`workshops/q3/W13.1-the-server-comes-alive.md`) |
| **Deck** | `CC13.1-clients-servers-routes.html` (7 slides, ~7 min) |
| **Core concepts** | client vs server · HTTP request-response cycle · routes and matching · port and localhost · Node.js vs browser runtime |
| **Key vocabulary** | **Client** — The program that asks for a page — here, the browser. &nbsp;·&nbsp; **Server** — The program that listens for asks and answers them. &nbsp;·&nbsp; **Request** — What the client sends: a method and a URL, like GET /about. &nbsp;·&nbsp; **Response** — What the server sends back: a status code and HTML. &nbsp;·&nbsp; **Route** — One pattern the server watches for, plus the code that answers it. &nbsp;·&nbsp; **Port** — The numbered door a server listens on — 3000 in your app. &nbsp;·&nbsp; **Express** — The Node.js framework that lets you write routes in a few lines. |
| **Learning outcomes** | Define client, server, request, response, route, port; Trace a GET round trip from address bar to page; Explain the restart rule (app.js read once) |
| **K-UPP quiz alignment (proposed)** | Identify client and server in a screenshot of a page load; Order the steps of a request-response cycle; Match app.get('/x') to the URL it answers; Explain why the server must be running before the browser can connect |
| **Deeper study** | `13-express-basics.html` slides 6 (*Section 1: Command Line Basics*) and 8 (*Section 3: Node.js & Express Basics*) |
| **Supplementary materials** | workshop `workshops/q3/W13.1-the-server-comes-alive.md`; facilitator guide; runnable `assets/13-express-basics/01-hello-express/` |
| **Mastery gate** | G4 (Request → Response) — this lecture is pre-G4 concept preparation; the gate itself is not rehearsed here |
| **Secret mission readiness** | Describe, from scratch, what happens when a URL is typed — naming every actor and message — then predict the effect of stopping the server mid-session. |

## CC13.2 — Templates & Rendering

| Alignment item | Record |
|---|---|
| **Workshop** | W13.2 — *Templates That Breathe* (`workshops/q3/W13.2-templates-that-breathe.md`) |
| **Deck** | `CC13.2-templates-and-rendering.html` (7 slides, ~7 min) |
| **Core concepts** | templates (views) · view engines · res.render and data objects · output vs code tags · which file is read when |
| **Key vocabulary** | **Template (view)** — An HTML file with blanks, kept in <code>views/</code> — like <code>home.ejs</code>. &nbsp;·&nbsp; **View engine** — The tool Express uses to fill templates — EJS in this course. &nbsp;·&nbsp; **res.render** — The Express call that finds a template, fills it, and sends the page. &nbsp;·&nbsp; **Data object** — The <code>{ key: value }</code> values a route hands to the template. &nbsp;·&nbsp; **Output tag** — <code>&lt;%= value %&gt;</code> prints a value into the page. &nbsp;·&nbsp; **Code tag** — <code>&lt;% … %&gt;</code> runs logic (loops, ifs) without printing. |
| **Learning outcomes** | Explain what res.render does, step by step; Say which file to edit for a given change; Explain why templates refresh without a restart but app.js does not |
| **K-UPP quiz alignment (proposed)** | Match a <%= %> blank to the data-object key that fills it; Identify the view engine and where templates live; Order: route → data object → template → HTML; Classify an edit as app.js (restart) or .ejs (refresh) |
| **Deeper study** | `13-express-basics.html` slide 10 (*Section 5: Introduction to EJS Templates*) |
| **Supplementary materials** | workshop `workshops/q3/W13.2-templates-that-breathe.md`; runnable `assets/13-express-basics/03-ejs-basic/` |
| **Mastery gate** | G4 (Request → Response) — G4 requires rendering an EJS view with a POST handler and validation; this lecture covers the GET-only render half |
| **Secret mission readiness** | Given a route that passes a new key and a template that prints nothing, locate both missing lines and explain the two-file contract. |

## CC13.3 — Forms, POST & req.body

| Alignment item | Record |
|---|---|
| **Workshop** | W13.3 — *Forms Reach the Server* (`workshops/q3/W13.3-forms-reach-the-server.md`) |
| **Deck** | `CC13.3-forms-and-post.html` (7 slides, ~8 min) |
| **Core concepts** | form action and method · GET vs POST · request body and urlencoded · middleware (express.urlencoded) · req.body · redirect after POST |
| **Key vocabulary** | **Action / method** — Form attributes that say <em>where</em> (URL) and <em>how</em> (GET or POST) data travels. &nbsp;·&nbsp; **Request body** — The part of a POST that carries the fields — they are not in the URL. &nbsp;·&nbsp; **urlencoded** — The browser's format for form data: <code>name=value&amp;…</code>. &nbsp;·&nbsp; **Middleware** — A function Express runs before your route — here, to parse the body. &nbsp;·&nbsp; **req.body** — The parsed fields as an object — your typing lives here. &nbsp;·&nbsp; **Redirect** — The server’s “go there instead” answer (status 302) after saving. |
| **Learning outcomes** | Trace a form submission from the HTML tag to the file on disk; Explain what express.urlencoded() adds and why it comes first; Say why the app redirects after saving |
| **K-UPP quiz alignment (proposed)** | Identify the method a form uses and where its values arrive on the server; Order: form → POST → middleware → req.body → save → redirect; Explain why req.body.name is empty if name= is missing; Distinguish the URL shown from the data received |
| **Deeper study** | `13-express-basics.html` slide 13 (*Section 8: Adding Data with Forms*) |
| **Supplementary materials** | workshop `workshops/q3/W13.3-forms-reach-the-server.md`; runnable `assets/13-express-basics/06-json-add/` |
| **Mastery gate** | G4 (Request → Response) — G4's assessed half is server-side validation with error re-render, which this lecture only previews |
| **Secret mission readiness** | Given a form whose submitted value never reaches req.body, inspect action, method, input name and middleware, and fix the broken link. |

## CC13.4 — Data Files & the Source of Truth

| Alignment item | Record |
|---|---|
| **Workshop** | W13.4 — *Data On, Data Out* (`workshops/q3/W13.4-data-on-data-out.md`) |
| **Deck** | `CC13.4-data-files.html` (7 slides, ~7 min) |
| **Core concepts** | data file vs database · reading JSON per request (fs + JSON.parse) · rendering a list from data · source of truth · limits of JSON files |
| **Key vocabulary** | **Data file** — A plain file on disk that holds your records — <code>students.json</code> here. &nbsp;·&nbsp; **Source of truth** — The one place the app treats as real — the file, re-read on every request. &nbsp;·&nbsp; **fs.readFileSync** — Node's command to read a whole file into a string. &nbsp;·&nbsp; **JSON.parse** — Turns that string into JavaScript objects the app can use. &nbsp;·&nbsp; **Per-request read** — The route re-reads the file each time — disk edits appear on refresh. &nbsp;·&nbsp; **Database** — The next step: rules, relationships and safe concurrent writes (W15). |
| **Learning outcomes** | Explain why editing the JSON changes the page with no restart; Read the read-parse-render chain in app.js; Name two real limits of JSON files |
| **K-UPP quiz alignment (proposed)** | Order: readFileSync → JSON.parse → render; Explain what 'source of truth' means in this app; Predict what two simultaneous writers can do to a JSON file; Say why status flipped when the grade went below 75 |
| **Deeper study** | `13-express-basics.html` slide 12 (*Section 7: Working with JSON Files*) and slide 16 (*Section 11: Limitations of JSON Files*) |
| **Supplementary materials** | workshop `workshops/q3/W13.4-data-on-data-out.md`; runnable `assets/13-express-basics/05-json-read/` |
| **Mastery gate** | G4/G5 — pre-gate practice; reading a JSON file becomes 'database' in W15, and G5 assesses SQLite CRUD instead |
| **Secret mission readiness** | Given a list page showing stale data, trace where the app reads from and explain what a second simultaneous writer could destroy. |

## CC13.5 — Dynamic Routes & URL Parameters

| Alignment item | Record |
|---|---|
| **Workshop** | W13.5 — *Routes with Parameters* (`workshops/q3/W13.5-routes-with-parameters.md`) |
| **Deck** | `CC13.5-dynamic-routes.html` (7 slides, ~6 min) |
| **Core concepts** | URL/route parameters · req.params · dynamic routes · route matching order · why patterns beat literal URLs |
| **Key vocabulary** | **Route parameter** — A placeholder in a route path — <code>:name</code> in <code>/student/:name</code>. &nbsp;·&nbsp; **Dynamic route** — One route that answers many URLs, because the URL carries the value. &nbsp;·&nbsp; **req.params** — The object of matched values — <code>req.params.name</code> is what arrived. &nbsp;·&nbsp; **Route matching** — Express tries your routes in order; the first match answers. &nbsp;·&nbsp; **404** — No route matched — Express's 'I have no answer for that URL'. |
| **Learning outcomes** | Read /student/Maria and name the value in req.params; Explain why one route beats a route per name; Say where a new route must live and when it needs a restart |
| **K-UPP quiz alignment (proposed)** | Given /student/Juan, fill in req.params; Order: URL → pattern match → params → response; Predict the result of a typo in req.params.name; Explain why /student/1 and /student/2 need only one route |
| **Deeper study** | `13-express-basics.html` slide 8 (route basics); parameters used later in `16-csv-datatables-qr.html` (slides 6, 8, 10) and `17-json-api-audit.html` (slide 5) |
| **Supplementary materials** | workshop `workshops/q3/W13.5-routes-with-parameters.md`; builds on the W13.1 server |
| **Mastery gate** | G4 (Request → Response) — pre-G4 practice; parameters are outside G4's assessed TODOs |
| **Secret mission readiness** | Given a route /item/:id that prints 'Hello, !', diagnose the params typo and add a second route that must not shadow the first. |

## CC14.1 — Entities, Tables & Designing First

| Alignment item | Record |
|---|---|
| **Workshop** | W14.1 — *From Story to Tables* (`workshops/q3/W14.1-from-story-to-tables.md`) |
| **Deck** | `CC14.1-entities-and-tables.html` (7 slides, ~6 min) |
| **Core concepts** | entities and tables · attributes/columns · schema · data-first vs code-first · what is NOT a table |
| **Key vocabulary** | **Entity** — A thing your app cares about — a noun from your user stories; each becomes a table. &nbsp;·&nbsp; **Table** — One kind of thing, stored in rows — <code>residents</code>, <code>clearances</code>. &nbsp;·&nbsp; **Column (attribute)** — One property of that thing — <code>name</code>, <code>date</code>, <code>purpose</code>. &nbsp;·&nbsp; **Schema** — The list of your tables and columns — the design before any code. &nbsp;·&nbsp; **Data modeling** — Deciding what the app stores and how, <em>before</em> writing routes. &nbsp;·&nbsp; **Data-first** — Plan the shape of information first; code-first is the beginner trap. |
| **Learning outcomes** | Turn a one-sentence feature into tables with columns; Mark one primary key per table (preview); Say why designing before coding prevents rewrites |
| **K-UPP quiz alignment (proposed)** | Classify words from a story as table, column, or neither; Explain why 'requests' (an action) is not a table; Match an entity to its table name convention; State one consequence of code-first design |
| **Deeper study** | `14-data-modeling.html` slide 5 (*Section 2: Entities and Tables*), slide 4 (*Code-First vs Data-First*), and slide 13 (*Mini-Projects*) |
| **Supplementary materials** | workshop `workshops/q3/W14.1-from-story-to-tables.md`; worksheet `assets/14-data-modeling/schema-worksheet.html` (offline) |
| **Mastery gate** | G5 (Data Model + SQLite CRUD) — pre-G5 design practice; no design output is paste-able into the gate |
| **Secret mission readiness** | Given a new one-sentence feature, produce its tables, columns and single PK per table — and defend why each action verb was not a table. |

## CC14.2 — Keys & the One-to-Many Rule

| Alignment item | Record |
|---|---|
| **Workshop** | W14.2 — *PK, FK, and the One-to-Many Rule* (`workshops/q3/W14.2-pk-fk-one-to-many.md`) |
| **Deck** | `CC14.2-keys-and-one-to-many.html` (7 slides, ~8 min) |
| **Core concepts** | primary key · foreign key · one-to-many · REFERENCES clause · referential integrity · schema diagrams |
| **Key vocabulary** | **Primary key (PK)** — The column that uniquely identifies each row — always unique, never null. &nbsp;·&nbsp; **Foreign key (FK)** — A column in one table that points at a row in another table. &nbsp;·&nbsp; **One-to-many** — One parent row appears in many child rows — the common relationship. &nbsp;·&nbsp; **REFERENCES** — The SQL line naming which table/column a foreign key points to. &nbsp;·&nbsp; **Referential integrity** — A FK must point at a row that exists — broken links are refused. &nbsp;·&nbsp; **Schema diagram** — A picture of tables and connections; drawn before CREATE TABLE. |
| **Learning outcomes** | Place the FK on the many side and say why; Write a CREATE TABLE with FOREIGN KEY … REFERENCES; Read a schema diagram's 1-and-many labels |
| **K-UPP quiz alignment (proposed)** | Given 'one section has many students', locate the FK column; Explain what breaks if the FK sits on the one side; Match a diagram arrow to its REFERENCES line; State the memory trick and apply it to a new pair of tables |
| **Deeper study** | `14-data-modeling.html` slides 7–10 (*Sections 4–7: Primary Keys, Foreign Keys, One-to-Many Relationships, Schema Diagrams*) |
| **Supplementary materials** | workshop `workshops/q3/W14.2-pk-fk-one-to-many.md`; worksheet `assets/14-data-modeling/schema-worksheet.html` |
| **Mastery gate** | G5 (Data Model + SQLite CRUD) — pre-G5 design practice; the gate assesses route + prepared-statement code, not paper schemas |
| **Secret mission readiness** | Given a reversed design with the FK on the one side, diagnose why one parent can then have only one child, and rewrite the pair of CREATE TABLE blocks correctly. |

## CC15.1 — Queries: Asking the Database

| Alignment item | Record |
|---|---|
| **Workshop** | W15.1 — *Ask the Database a Question* (`workshops/q3/W15.1-ask-the-database.md`) |
| **Deck** | `CC15.1-queries.html` (7 slides, ~7 min) |
| **Core concepts** | database as file · SELECT queries · result sets · better-sqlite3 in Node · three questions, three queries · JSON file vs database |
| **Key vocabulary** | **Database** — One file that stores related data with rules — <code>students.db</code>. &nbsp;·&nbsp; **Query** — A question written in SQL that the database answers. &nbsp;·&nbsp; **SELECT** — The SQL verb that reads rows — <code>SELECT * FROM students</code>. &nbsp;·&nbsp; **Result set** — The rows a query returns — an array of records in Node. &nbsp;·&nbsp; **better-sqlite3** — The Node library that opens the file and runs queries. &nbsp;·&nbsp; **.all() / .get()** — Run a prepared query for all rows / one row (or one value). |
| **Learning outcomes** | Run a SELECT from Node and change the page by changing the query; Explain what .all() returns; Say why a database beats a JSON file for this app |
| **K-UPP quiz alignment (proposed)** | Match a question in words to its SELECT; Order: route → prepare → query → rows → render; Explain why changing ORDER BY needs a restart; Name two guarantees a database gives that a JSON file does not |
| **Deeper study** | `15-database-sqlite.html` slide 7 (*Section 2: SQLite Basics*, Try It) and slide 6 (*Databases vs JSON Files*) |
| **Supplementary materials** | workshop `workshops/q3/W15.1-ask-the-database.md`; runnable `assets/15-database-sqlite/07-sqlite-basics/` |
| **Mastery gate** | G5 (Data Model + SQLite CRUD) — pre-G5 practice; this workshop only changes query text, the gate writes routes from TODO comments |
| **Secret mission readiness** | Given three questions in words (list, average, count-with-condition), write the three SELECTs and say which returns one row. |

## CC15.2 — CRUD: Create & Read

| Alignment item | Record |
|---|---|
| **Workshop** | W15.2 — *Create and Read with Prepared Statements* (`workshops/q3/W15.2-create-and-read.md`) |
| **Deck** | `CC15.2-crud-create-read.html` (7 slides, ~8 min) |
| **Core concepts** | CRUD overview · INSERT · prepared statements and ? placeholders · .run() vs .all() · persistence across restart |
| **Key vocabulary** | **CRUD** — The four database jobs: Create, Read, Update, Delete. &nbsp;·&nbsp; **INSERT** — The SQL verb that adds a row. &nbsp;·&nbsp; **Prepared statement** — SQL with <code>?</code> placeholders, compiled once and run with data. &nbsp;·&nbsp; **Placeholder <code>?</code>** — Marks where a value goes — SQLite treats it as data, never as SQL. &nbsp;·&nbsp; **.run()** — Executes a statement that changes rows (INSERT/UPDATE/DELETE). &nbsp;·&nbsp; **Persistence** — Rows live in the file — restart the server, they are still there. |
| **Learning outcomes** | Explain what a prepared statement is and why ? exists; Trace a form submit into an INSERT; Say what survives a restart and what does not |
| **K-UPP quiz alignment (proposed)** | Order: form → POST → prepare(INSERT … ?) → run → redirect; Explain why values are passed separately from the SQL text; Identify C and R in the workshop's code; Predict what a non-number price does |
| **Deeper study** | `15-database-sqlite.html` slide 8 (*Section 3: SQL Fundamentals — CRUD Operations*, Try It) and slide 11 (*Security — Prepared Statements*) |
| **Supplementary materials** | workshop `workshops/q3/W15.2-create-and-read.md`; runnable `assets/15-database-sqlite/08-crud-simple/` |
| **Mastery gate** | G5 (Data Model + SQLite CRUD) — direct pre-G5 practice: students run and observe the INSERT pattern here; the gate still requires writing it unaided |
| **Secret mission readiness** | Given a form that submits a string into a numeric column, name the failure point and write the prepared INSERT that fixes it. |

## CC15.3 — Update, Delete & Server-Side Validation

| Alignment item | Record |
|---|---|
| **Workshop** | W15.3 — *Update, Delete, Validate* (`workshops/q3/W15.3-update-delete-validate.md`) |
| **Deck** | `CC15.3-update-delete-validate.html` (7 slides, ~8 min) |
| **Core concepts** | UPDATE and DELETE with WHERE · server-side validation · error re-render · constraints (NOT NULL, UNIQUE) · why WHERE matters |
| **Key vocabulary** | **UPDATE** — Changes rows: <code>UPDATE books SET … WHERE id = ?</code>. &nbsp;·&nbsp; **DELETE** — Removes rows: <code>DELETE FROM books WHERE id = ?</code>. &nbsp;·&nbsp; **WHERE** — Selects which rows — without it, <em>every</em> row changes. &nbsp;·&nbsp; **Server-side validation** — Rules checked on the server before any write — the browser cannot bypass them. &nbsp;·&nbsp; **Error re-render** — Show the form again with the error, keeping what the user typed. &nbsp;·&nbsp; **Constraint** — A database rule — <code>NOT NULL</code>, <code>UNIQUE</code> — enforced even if your code forgets. |
| **Learning outcomes** | Explain where WHERE id = ? is required and what happens without it; Describe the validate → update-or-re-render flow; Say why server-side validation cannot be bypassed |
| **K-UPP quiz alignment (proposed)** | Predict the effect of an UPDATE with no WHERE; Order: POST → validate → (fail) re-render / (pass) UPDATE → redirect; Explain why the browser's required attribute is not enough; Match an error message to the constraint or rule that produced it |
| **Deeper study** | `15-database-sqlite.html` slide 8 (*Section 3: CRUD Operations*) and slide 11 (*Section 6: Security — Prepared Statements*, Try It) |
| **Supplementary materials** | workshop `workshops/q3/W15.3-update-delete-validate.md`; runnable `assets/15-database-sqlite/09-crud-validation/` |
| **Mastery gate** | G4 + G5 — reinforces G4's validation concept inside G5's data world; the gates still assess writing both from scratch with no hints |
| **Secret mission readiness** | Given an edit route that corrupts every row on one submit, locate the missing WHERE — then add a validation rule that rejects empty input and re-renders with the error. |

## CC15.4 — Relationships & JOIN

| Alignment item | Record |
|---|---|
| **Workshop** | W15.4 — *Relate Two Tables (FK + JOIN)* (`workshops/q3/W15.4-relate-two-tables.md`) |
| **Deck** | `CC15.4-relationships-and-join.html` (7 slides, ~8 min) |
| **Core concepts** | foreign key in practice · JOIN (inner) · GROUP BY counts · dropdown stores the id · referential integrity in action |
| **Key vocabulary** | **JOIN** — Combines rows from two tables where a FK matches a PK. &nbsp;·&nbsp; **ON condition** — The rule of the match: <code>students.section_id = sections.id</code>. &nbsp;·&nbsp; **GROUP BY** — Groups rows (by section) so aggregates can count each group. &nbsp;·&nbsp; **Referential integrity** — Why the dropdown can't save a section id that doesn't exist. &nbsp;·&nbsp; **One query per question** — Each thing the page shows comes from its own query. |
| **Learning outcomes** | Read a JOIN and say which columns come from which table; Explain what the dropdown actually stores; Say why a student without a section shows a blank name |
| **K-UPP quiz alignment (proposed)** | Match a page element to its query (list, counts, dropdown); Fill in the ON condition for a given pair of tables; Predict what INNER JOIN hides and LEFT JOIN keeps; Explain why the dropdown stores an id, not a name |
| **Deeper study** | `15-database-sqlite.html` slide 10 (*Section 5: Table Relationships*, Try It) and slide 9 (*Aggregate Queries & Reports*) |
| **Supplementary materials** | workshop `workshops/q3/W15.4-relate-two-tables.md`; runnable `assets/15-database-sqlite/10-crud-relationships/` |
| **Mastery gate** | G5 (Data Model + SQLite CRUD) — pre-G5 practice; the gate's TODOs stay SELECT/INSERT in its own app |
| **Secret mission readiness** | Given a page showing students without section names, diagnose the query (missing JOIN) and write the JOIN plus a per-section count. |

## CC16.1 — CSV: Structured Data in Motion

| Alignment item | Record |
|---|---|
| **Workshop** | W16.1 — *CSV In, CSV Out* (`workshops/q3/W16.1-csv-in-csv-out.md`) |
| **Deck** | `CC16.1-csv-structured-data.html` (7 slides, ~7 min) |
| **Core concepts** | CSV as a text format · delimiter and header row · import (parse) vs export · quoted fields · when a file stops being enough |
| **Key vocabulary** | **CSV** — Comma-Separated Values — one record per line, values split by commas. &nbsp;·&nbsp; **Delimiter** — The separator between values — a comma in this course. &nbsp;·&nbsp; **Header row** — The first line: column names every record follows. &nbsp;·&nbsp; **Import** — Reading a file into the app: split lines → objects → table. &nbsp;·&nbsp; **Export** — Writing the app's data back out as a downloadable file. &nbsp;·&nbsp; **Flat file** — One table in one file — no relationships, no queries (unlike a database). |
| **Learning outcomes** | Explain how a CSV line becomes an object in app.js; Say what the header row is used for; Describe the export route's two headers |
| **K-UPP quiz alignment (proposed)** | Order: read file → split lines → split commas → map with header → table; Explain what breaks when one line has a different column count; Predict where Content-Disposition must appear for a download; Name one job CSV is good at and one it is not |
| **Deeper study** | `16-csv-datatables-qr.html` slide 7 (*Section 3: CSV Export & Import*) and slide 5 (*Search, Filter & DataTables.js*) |
| **Supplementary materials** | workshop `workshops/q3/W16.1-csv-in-csv-out.md`; starter `workshops/starter/W16.1-csv-starter/` (app.js + data/heroes.csv) |
| **Mastery gate** | None — no gate covers CSV (G5 is database CRUD); it reuses G4-era route skills as practice |
| **Secret mission readiness** | Given a CSV whose rows land in the wrong columns, diagnose the header/line mismatch and write the export route that makes the browser download instead of display. |

## CC17.1 — JSON Endpoints & fetch()

| Alignment item | Record |
|---|---|
| **Workshop** | W17.1 — *Your First JSON Endpoint* (`workshops/q3/W17.1-json-endpoint.md`) |
| **Deck** | `CC17.1-json-endpoints.html` (7 slides, ~7 min) |
| **Core concepts** | endpoint · res.json and content type · JSON for programs vs HTML for pages · fetch from your own server · two routes, one app |
| **Key vocabulary** | **Endpoint** — A URL that returns data instead of a page — <code>/api/students</code>. &nbsp;·&nbsp; **res.json** — Sends the object as JSON and sets <code>Content-Type: application/json</code>. &nbsp;·&nbsp; **Content type** — The label on a response saying what kind of thing it is. &nbsp;·&nbsp; **API** — A defined way for programs to ask your app for data. &nbsp;·&nbsp; **fetch()** — The browser's way to ask — here, your own page asking your own server. &nbsp;·&nbsp; **JSON vs HTML** — Data for programs versus a page for people. |
| **Learning outcomes** | Explain what an endpoint returns and how the browser knows; Trace fetch('/api/students') through res.json to the page; Say when a JSON API is the right tool |
| **K-UPP quiz alignment (proposed)** | Identify which route returns HTML and which returns data; Order: fetch → GET /api/… → res.json → .then → DOM update; Explain what sets Content-Type; Pick the right tool (form vs API) for three scenarios |
| **Deeper study** | `17-json-api-audit.html` slide 3 (*Section 7: JSON Backup & Restore*) and slide 5 (*When to Use JSON APIs*) |
| **Supplementary materials** | workshop `workshops/q3/W17.1-json-endpoint.md`; runnable `assets/13-express-basics/05-json-read/` (the app you extended) |
| **Mastery gate** | None directly — it bridges G4 (routes) and G5 (data); no gate TODO asks for a JSON endpoint |
| **Secret mission readiness** | Given a page stuck on 'Loading…', trace the fetch path against the server's route and fix whichever side disagrees — then add a second endpoint the page can consume. |

## CC18.1 — The Network Tab & Status Codes

| Alignment item | Record |
|---|---|
| **Workshop** | W18.1 — *Watch the Network Tab* (`workshops/q3/W18.1-watch-the-network-tab.md`) |
| **Deck** | `CC18.1-network-and-status-codes.html` (7 slides, ~6 min) |
| **Core concepts** | DevTools Network tab · HTTP methods in the log · status codes (2xx/4xx/5xx) · 302 redirects · reading a request line |
| **Key vocabulary** | **Network tab** — DevTools' list of every request the page made, with method and status. &nbsp;·&nbsp; **Method** — What kind of ask it was — GET reads, POST submits. &nbsp;·&nbsp; **Status code** — The server's one-number verdict: 200, 302, 404, 500… &nbsp;·&nbsp; **302 Found** — A redirect — “go to this other URL instead”; not an error. &nbsp;·&nbsp; **404 Not Found** — No route matched that URL. &nbsp;·&nbsp; **500 Internal Server Error** — Your handler threw — the server crashed answering. |
| **Learning outcomes** | Open the Network tab and find one request's method and status; Interpret 2xx / 4xx / 5xx families; Explain what a 302 means in your form's submit |
| **K-UPP quiz alignment (proposed)** | Read a request row: method, URL, status — say what happened; Classify 201/404/401/500 into green/yellow/red families; Explain why two entries appear after one form submit; Say what to check when the Network list is empty |
| **Deeper study** | `18-api-testing.html` slides 5 (*Network Tab Quick Guide*), 6 (*Test 1: Watch a Form Submission*), 7 (*Test 2: Trigger an Error*), and 4 (*HTTP Status Codes*) |
| **Supplementary materials** | workshop `workshops/q3/W18.1-watch-the-network-tab.md`; observation only — no starter needed (any running app) |
| **Mastery gate** | None — an observation skill; it feeds Q4's testing workshops and the debugging deck (12) |
| **Secret mission readiness** | With only the Network tab visible, reconstruct what a student did (which form, which route, what happened) from the request list alone. |

## CC18.2 — Bug Reports & the Debug Loop

| Alignment item | Record |
|---|---|
| **Workshop** | W18.2 — *Bug Hunt: Status Codes* (`workshops/q3/W18.2-bug-hunt-status-codes.md`) |
| **Deck** | `CC18.2-bug-reports.html` (7 slides, ~7 min) |
| **Core concepts** | bug report anatomy (steps/expected/actual/status) · 404 vs 500 as clues · reproduce → isolate → fix → verify · where bugs live (route/view/middleware) |
| **Key vocabulary** | **Bug report** — Four lines: steps, expected, actual, status — written so another person can act. &nbsp;·&nbsp; **Reproduce** — Make the bug happen again, on purpose, the same way. &nbsp;·&nbsp; **Isolate** — Narrow it down: which route, which file, which line. &nbsp;·&nbsp; **Verify** — Prove the fix: same action, correct result, nothing else broke. &nbsp;·&nbsp; **404 vs 500** — Wrong address versus a crashed handler — two different hunting grounds. |
| **Learning outcomes** | Write a bug report another person could act on; Use the status code to decide where to look first; Describe the four-step debug loop |
| **K-UPP quiz alignment (proposed)** | Given a symptom, pick the first status code to check and say why; Order: reproduce → isolate → fix → verify; Rewrite a vague report ('it's broken') into four actionable lines; Say where a 500 points (route/handler) vs a 404 (route missing) |
| **Deeper study** | `18-api-testing.html` slide 8 (*Classroom Activity Ideas*: Bug Hunt & Pair Testing); feeds deck 22 (*Testing & QA*) in Q4 |
| **Supplementary materials** | workshop `workshops/q3/W18.2-bug-hunt-status-codes.md` (instructor plants 3 bugs before class) |
| **Mastery gate** | None — no gate assesses bug reporting; it feeds Q4's testing workshops and deck 22 |
| **Secret mission readiness** | Given a fresh planted bug, produce a four-line report whose status code alone points the next pair to the right file. |

## CC19.1 — Naming & Small Functions

| Alignment item | Record |
|---|---|
| **Workshop** | W19.1 — *Rename Rescue* (`workshops/q3/W19.1-rename-rescue.md`) |
| **Deck** | `CC19.1-naming-and-small-functions.html` (7 slides, ~7 min) |
| **Core concepts** | naming conventions (noun/verb/boolean) · single-responsibility functions · behavior-preserving refactor · read-it-out-loud test |
| **Key vocabulary** | **Refactor** — Improving the structure of code <em>without</em> changing what it does. &nbsp;·&nbsp; **Behavior-preserving** — The output must be identical — same ₱159.00 / ₱19.08 / ₱178.08. &nbsp;·&nbsp; **Naming convention** — Agreed patterns: nouns for variables, verbs for functions, is/has for booleans. &nbsp;·&nbsp; **Single responsibility** — One function, one job — if you need “and”, split it. &nbsp;·&nbsp; **Self-documenting code** — Clear enough that the name explains it — fewer comments needed. |
| **Learning outcomes** | Rename identifiers without changing output; Split one big function into four small ones; State the rule for naming a variable vs a function |
| **K-UPP quiz alignment (proposed)** | Classify a name as good/bad and say which rule it breaks; Explain what makes a change a refactor vs a rewrite; Predict what breaks when a declaration is renamed but a use is not; Apply the read-it-out-loud test to a short expression |
| **Deeper study** | `19-code-organization.html` slide 8 (*Section 5: Naming*), slide 9 (*Small Functions, One Job Each*), and slide 12 (*Mini-Project 1: Rename Rescue*) |
| **Supplementary materials** | workshop `workshops/q3/W19.1-rename-rescue.md`; worksheet `assets/19-code-organization/refactor-exercise.html` (offline, receipt app) |
| **Mastery gate** | None — no gate assesses refactoring; it feeds the Q4 capstone maintainability audit (deck 19 slide 13) |
| **Secret mission readiness** | Given a receipt whose totals changed after a rename, find the identifier whose rename missed a use — and prove the fix by the three numbers returning. |

## CC19.2 — Separation of Concerns (MVC-lite)

| Alignment item | Record |
|---|---|
| **Workshop** | W19.2 — *Split the Spaghetti* (`workshops/q3/W19.2-split-the-spaghetti.md`) |
| **Deck** | `CC19.2-separation-of-concerns.html` (7 slides, ~9 min) |
| **Core concepts** | separation of concerns · MVC-lite (routes/views/data) · modules (require/module.exports) · open the database once · README as deliverable |
| **Key vocabulary** | **Separation of concerns** — Each part of the code is responsible for exactly one thing. &nbsp;·&nbsp; **MVC-lite** — The course's simple version: routes (controller), views, data (model). &nbsp;·&nbsp; **Module** — A file that exports functions (<code>module.exports</code>) and requires others. &nbsp;·&nbsp; **Router** — An Express file that owns a group of routes (<code>express.Router()</code>). &nbsp;·&nbsp; **Wiring** — What's left in <code>app.js</code>: set, use, require, listen — no logic. &nbsp;·&nbsp; **README** — The front door: what the app is and the exact commands to run it. |
| **Learning outcomes** | Say which concern each folder owns; Explain the one-move-at-a-time rule; Describe why the database is opened once |
| **K-UPP quiz alignment (proposed)** | Map each folder (routes/, views/, data/) to its concern; Explain why app.js shrinks to wiring; Order the safe split: move one file → run → next file; Say why the database is opened once, in data/db.js |
| **Deeper study** | `19-code-organization.html` slide 6 (*Section 3: MVC-Lite*), slide 7 (*A Project Structure That Scales*), and slide 12 (*Mini-Projects*) |
| **Supplementary materials** | workshop `workshops/q3/W19.2-split-the-spaghetti.md`; your own `my-json-app` from W13.4; reference `assets/13-express-basics/mini-project-students/` |
| **Mastery gate** | None — no gate assesses project structure; it feeds the Q4 capstone maintainability audit (deck 19 slide 13) |
| **Secret mission readiness** | Given a working single-file app and a target folder layout, perform the split one file at a time — running after each move — and explain what broke if a require path is wrong. |

---

## Notes

- **Gate durations:** the mission text states gates run 40–90 minutes; the repository's
  own `assets/_shared/gates/README.md` states "30-minute, no-AI, individual". This map
  deliberately states no gate duration — owner should reconcile the two figures.
- **Assets referenced above** (`assets/…`) exist on disk but `assets/` is gitignored in
  this repository — they are local/authoring resources, not published to GitHub Pages.
- **Quiz content:** no K-UPP quiz files or identifiers were found in the repository
  (verified by search) — all quiz rows above are proposed concept-level alignments.
