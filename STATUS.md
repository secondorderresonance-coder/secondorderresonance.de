# STATUS

## Current version
- `v4.2.0`

## Current state
The repository now includes a scalable archive foundation for a 6-level learning platform, a working 30-question placement test flow, and 30.000 archive tasks (5.000 per level) for this iteration.
The repository includes a scalable archive foundation for a 6-level learning platform, a working 30-question placement test flow, 30.000 archive tasks (5.000 per level), cleaner homepage video entry links, completed active 5-level wording migration, a first authoring/QA foundation for safer archive growth, a deeper hierarchical sublevel taxonomy in the archive data, a direct bridge from archive tasks into matching app exercises, stable deep links plus saved archive filter state in the archive UI, a cleaner mobile layout for the archive and placement sections, a direct handoff from placement results into the recommended archive preset, a first interactive Pythagoras module connected across website and archive, global search plus a low-friction external suggestion flow on the landing page, email-based local account registration/login with per-email progress storage, and a backend-ready moderation pipeline for external task suggestions.

Long-term target remains unchanged and explicitly active:
- 5.000 learning items per level
- 6 levels
- 30.000 items overall
- Duolingo-aehnliche guided learning journey for math/physics in SOR branding
- Own SOR accounts on the website first and later in iOS/Android app flows
- Free-first product direction with optional small premium tier later if demand supports it

Current implementation status:
- Full target archive volume generated through the scalable archive builder (30.000 tasks total, 5.000 per level)
- Architecture is designed for further growth without major restructuring
- Homepage YouTube cards now show only the two currently live videos, with no extra channel overview card.
- Active level framing now consistently reflects the 6-level target through Level 6 ("Forschung & Simulation")
- Archive authoring has a documented seed-task template and a runnable QA check for taxonomy/data integrity
- Taxonomy includes deeper pedagogical paths such as `1.1.2.a`, `2.1.1.a`, `3.1.1.a`, `4.1.1.a`, `5.1.1.a`, and `6.1.1.a`
- Archive task details now link into the app with matching level/topic deeplinks where supported
- Archive filters can now be restored from local state and shared via URL parameters for `level`, `sublevel`, `topic`, `search`, and `task`
- Archive and placement sections now compress more cleanly on tablet and phone widths without changing the established visual identity
- Placement results can now apply the recommended level/sublevel directly and jump into the archive browser
- The first interactive visual now exists for the Pythagorean theorem, with a homepage teaser and a live archive module that reacts to kathete sliders and can jump directly into geometry archive filters
- The landing page now includes a global search over website/archive topics and a backend-free suggestion form for external task ideas with level categorization, screenshot preview, and mail/share fallback
- Local account registration/login now uses email identity (`type="email"` + validation) with individual local progress per email account
- Archive browser result rendering now caps visible task cards for performance while keeping full search/filter counts.
- External task suggestions now have backend domain models, moderation scoring/status transitions, and relational schema support.
- The Lernpfad is now the primary product surface: it builds a 6-stage learning road from archive taxonomy and archive tasks, with sections, lessons, unlock states, and local completion tracking after 80% lesson accuracy.
- The public homepage now starts with the Lernstrasse as the primary first-viewport entry.
- Backend schema/domain now includes a registration visibility foundation for listing account emails once Cloud-Sync/Firebase writes users into `app_user`.
- Lernstrasse app launches now use exact archive level/sublevel/topic filters, so road lessons cannot fall back into unrelated general app questions.
- A documented curriculum coverage matrix now maps German Klasse 1-12 school topics onto the L1-L3 archive sublevel taxonomy, with identified taxonomy gaps tracked as follow-up P2 tasks.

## Last completed task (v4.2.0)
User request (28.12.2026): study the ANTON app, make the site much better, and fix places where text is covered (screenshot of the Pythagoras visual).

### Changes in this iteration
- Accounts without email: children start with a nickname and get a ten-character code. Teachers can create and print codes for a whole class. Only a checksum of the code is stored on the server.
- Classes online: members, assignments and progress work across devices. Needs `supabase/klassen.sql` (run once by the owner). Without it the site behaves as before.
- New subject German: ten exercises (articles, plural, spelling, flash words, tricky words, parts of speech, cases, parts of a sentence, tenses, commas) from 347 checked entries.
- New subject English: seven exercises (choose, write, listen, irregular verbs, tenses, grammar, build sentences) with 192 words in twelve topics.
- Own study lists (`app/liste.html`): type or paste, then choose, write, flashcards or find pairs. Share by link, assign to a class.
- Overlaps: Pythagoras figure redrawn with squares in true size, labels in the complex plane, map, course and truss drawings moved. Jump targets no longer hide under the header. The mascot sits at the end of the page on screens up to 1430 px and covers nothing.
- On phones the account form comes first. Topic select for assignments uses the full width.
- Privacy notice, schools page and setup guide describe child accounts and online classes. Names on the old profile page are escaped.

### Files touched
- New: `supabase/klassen.sql`, `app/modules/sor-class.js`, `app/modules/language-games.js`, `app/data/deutsch.js`, `app/data/englisch.js`, `app/deutsch.html`, `app/englisch.html`, `app/liste.html`
- Changed: `app/konto.html`, `app/lehrer.html`, `app/ueben.html`, `app/lernarchiv.html`, `index.html`, `schulen.html`, `datenschutz.html`, `app/modules/sor-core.js`, `sor-cloud.js`, `sor-gate.js`, `sor-round.js`, `sor-round.css`, `sor-speak.js`, `sor-age.css`, `sor-ui.css`, `rewards.js`, `app/data/subjects.js`, `mathmap.js`, `sw.js`, `tools/subjects-qa.js`, `docs/supabase-setup.md`; new cache versions in all pages

### Validation
- All QA scripts OK in German and English, `subjects-qa` now also checks the language data and 15,300 generated tasks.
- `klassen.sql` ran on a local Postgres (PGlite) with tests for denied access. End-to-end run with a local copy of the interface: teacher, class, codes, child on a phone, second device, join, leave, delete.
- All new exercises and list modes played to the end at 1280 and 360 px, hostile text in list links is shown as plain text only.
- Overlap scan over the Pythagoras visual, complex plane, map, wonders and 570 exercise drawings.

### Blockers
- The owner has to run `supabase/klassen.sql`. It could not be tested against the live project from here.
- Listening needs an English voice on the device. Without one the word is shown in writing.
- Legal review: child accounts, parental consent, data processing agreement for schools.

### Next logical step
- Test per topic with a trophy, then more small lessons for grades 1 to 4.

## Previous task (v4.1.0)
User request (28.12.2026): add a large history section that covers everything from school and more, with quiz questions.

### Changes in this iteration
- `app/zeitreise.html` (not published yet) became `app/geschichte.html`: chapter list with grade filter, chapter view (`?kapitel=`), six games and the timeline.
- 48 chapters in German and English: short text, key dates, key terms and an own quiz. Grades 6 to 10 follow the "Grundlegende Daten und Begriffe" of the Bavarian LehrplanPLUS (Gymnasium), plus topics of grades 11 to 13 and extra topics (Mesopotamia, Alexander, African empires, inventions).
- 235 written questions. The chapter quiz mixes them with questions on terms and dates. New games: history quiz, key terms, "Wer war's?" with 44 people. Timeline extended from 56 to 91 events, each linked to its chapter.
- Serious topics (Nazi era, war, Holocaust, resistance, Israel and Palestine) run without confetti and mascot and do not appear in the mixed games.
- Chapters count for stars and XP (`K-GES-1` to `K-GES-48`), can be assigned by teachers, new badge "Chronist".
- Review comment on PR #46: flags are now stored for offline use.
- Leaving a round no longer puts it into the browser history, so "back" does not restart it.

### Files touched
- New: `app/data/history/altertum.js`, `neuzeit.js`, `zeitgeschichte.js`, `laengsschnitte.js`, `app/modules/history-games.js`
- Changed: `app/geschichte.html`, `app/data/history.js`, `app/data/subjects.js`, `app/modules/sor-round.js`, `sor-speak.js`, `rewards.js`, `app/lehrer.html`, `index.html`, `sw.js`, `tools/subjects-qa.js`, `docs/geografie-daten.md`

### Validation
- `subjects-qa` in German and English: structure, both languages complete, four different answers, enough questions per chapter, correct answer is the longest one in fewer than half of the questions. All other QA scripts OK.
- Playwright: all 48 chapters opened at 1280 and 390 px, chapter quiz and all games played to the end, no page errors, axe without findings, offline mode checked.
- The chapter list was compared with the official list of basic dates and terms for grades 6 to 10.

### Blocker / note
- The texts were written by AI and checked for consistency, but not by a history teacher. Please have a teacher read them, first the chapters on grade 9 and on Israel and Palestine.
- CodeQL marks four places in `lernpfad.html` and `pruefung.html` ("DOM text reinterpreted as HTML"). This iteration did not change that code. Not analysed in depth yet.

### Next logical step
- Review by a history teacher, then class sync (P1).

## Previous task (v4.0.0)
User request (28.12.2026): check every part of the site and improve it, add more school subjects (start with a geography game), propose next steps.

### Changes in this iteration
- New subject overview `app/faecher.html`, linked first in the navigation and from a new homepage section.
- Geography `app/geografie.html`: own rotating globe (canvas, no library), 196 countries, 8 games (find, recognise, capitals, flags, more or less, order, detective, German states), region and difficulty filter, explorer with 5 colour maps, country profile and top 10.
- Chemistry `app/elemente.html`: periodic table with 118 elements and 3 games. History `app/zeitreise.html`: timeline with 56 events and 3 games.
- The games use the existing XP, stars, streak and access gate (3 tasks without account). Teachers can assign them. Two new badges.
- Read-aloud button for grades 1 and 2 (only voices stored on the device).
- "Zum Wiederholen" list on the account page.
- Audit fixes:
  - The menu button was cut off on phones up to 390 px (homepage) and 360 px (all pages with the shared header). Cards were wider than the screen at 320 px.
  - Wrong statements corrected: "no server", "all exercises without account" (homepage, `schulen.html`, `lehrer.html`, `datenschutz.html`).
  - The Brevo commit `1f7c578` was pushed after PR #41 had been merged and never reached `main`. The live privacy page therefore still names Resend. Now included.
  - Contrast, missing labels and keyboard focus on `schulen.html`, `lernarchiv.html`, `lernpfad.html` and `app/index.html`.
- sw cache `sor-v4.0.0`.

### Files touched
- New: `app/faecher.html`, `geografie.html`, `elemente.html`, `zeitreise.html`, `app/data/subjects.js`, `geo-data.js`, `geo-shapes.js`, `geo-germany.js`, `elements.js`, `history.js`, `app/modules/geo-globe.js`, `geo-games.js`, `sor-round.js`, `sor-round.css`, `sor-speak.js`, `app/assets/flags/`, `tools/geo/`, `tools/build-elements.py`, `tools/subjects-qa.js`, `docs/geografie-daten.md`
- Changed: navigation, rewards, `sor-ui.css`, `sor-fx.js`, account, teacher and practice page, homepage, `schulen.html`, `datenschutz.html`, `sw.js`, `manifest.webmanifest`, `supabase/setup.sql` and `docs/supabase-setup.md` (Brevo commit)

### Validation
- All `tools/*-qa.js` OK, `subjects-qa` and `exercise-qa` in German and English.
- Playwright: all 14 games played to the end in German (1280 px) and English (390 px) without page errors. All pages checked in both languages at 1280 and 390 px with axe, and at 320 and 360 px for controls outside the screen.
- Capitals compared with GeoNames, sums of the German states compared with the official total.

### Blocker / note
- Not testable from the build environment: real sign-in against Supabase and mail delivery through Brevo.
- `app/index.html`, `lernarchiv.html`, `lernpfad.html` and `profil.html` are still German only.
- World Bank figures need a yearly update, see `docs/geografie-daten.md`.

### Next logical step
- Class sync over the online account, so that teachers see progress across devices. See P1.

## Previous task (v3.9.0)
User request (23.12.2026): work in the feedback of two teachers (primary school, general review).

### Changes in this iteration
- New module `app/modules/exercises/school-4.js` with 24 generators for 7 new topics:
  - Number range (CM-S-51 to 54): numbers to 20, 100, 1000 and 1 million for grades 1 to 4, each with place value table and Stufenschrift, Geheimschrift (up to 1000), neighbouring numbers, number line and number words.
  - Halbschriftlich rechnen (CM-S-55, grades 3 and 4): plus, minus, times and divided with one input field per step.
  - Rational functions (CM-S-58, grades 11 and 12) and normal distribution (CM-S-57, grade 13).
- `exercise-engine.js`: new answer type `A.text` for number words (tolerates case, spaces, ß/ss, ü/ue, "hundert"/"einhundert"); thousands separators are accepted.
- Grade 13 (G9): added in class page, practice page, homepage compass, archive and teacher dashboard. Topics of grades 5 to 13 reassigned by the Bavarian LehrplanPLUS (Gymnasium). "Vektoren, Geraden und Ebenen" is now split into vectors (12) and lines and planes (CM-S-56, 13), "Binomial- und Normalverteilung" into binomial (12) and normal distribution (13). The Abitur trainer draws from the split topics as well.
- Grades 1 and 2: one short sentence (`short` in `coverage-matrix.js`) instead of text and formula, no working and sketch pad, no self-assessment.
- Practice page: maths is split into Grundschule, Klasse 5–13 and Studium, so school and university no longer share one bar.
- Course plan: long words such as "Wärmetransportphänomene" break inside the tile (soft hyphens in `courses-2.js`).
- Fixed on the way: the header of the class pages for grades 1 to 6 was squeezed to 14 px, because the kid look styled `.bar` (progress bar) globally.
- New visuals in `topic-visuals.js`: pv20, pv100, pv1000, pvmio, steps, dotprod, rational, sigma. sw cache `sor-v3.9.0`.

### Files touched
- `app/modules/exercises/school-4.js` (new), `school-3.js`, `exercise-engine.js`, `topic-visuals.js`, `curriculum-compass.js`, `sor-age.css`
- `app/data/coverage-matrix.js`, `courses-2.js`, `exams.js`, `docs/coverage-matrix.md`
- `app/ueben.html`, `klasse.html`, `kurs.html`, `pruefung.html`, `lehrer.html`, `lernarchiv.html`, `lernpfad.html`, `index.html`, `schulen.html`, `sw.js`, `tools/coverage-qa.js`, `tools/exercise-qa.js`

### Validation
- `tools/*-qa.js`: all OK, exercise QA with 409.200 variants each in German and English.
- Playwright: course plan at ten widths from 320 to 1920 px without text leaving a tile; nine new exercise types solved end to end on desktop and phone width; area switch, compass and class pages 1, 3 and 13; no page errors.

### Blocker / note
- The archive has no own sections for number range and rational functions yet, both are marked as gap in the matrix.
- The grade order follows Grundschule and Gymnasium. Realschule and Mittelschule have no order of their own.
- `schulen.html` and `lehrer.html` still say that there is no server. That is outdated since the online accounts (v3.6.0) and should be corrected together with the owner's legal review.

### Next logical step
- Owner decision on a study plan for a mathematics degree (Analysis, Lineare Algebra with proofs), see P2.

## Previous task (v3.8.0)
User request (19.11.2026): solving tasks should require an account, otherwise only a preview. Decisions by the owner: a short trial (3 tasks) without account, the online account (Supabase) counts, applies to practice sessions, exam trainer, Lern-App and archive solutions.

### Changes in this iteration
- New module `app/modules/sor-gate.js`: detects the online account from the stored Supabase session (`sor-cloud-session`), counts trial tasks in `sor-trial-used` (3, shared across all areas), renders the "Weiterlernen mit kostenlosem Konto" card with links to `konto.html?weiter=<page>#registrieren` and the trial badge. A local account only counts if the online accounts are switched off in `cloud-config.js`.
- `app/ueben.html`: trial badge above the task; after 3 tasks the task is replaced by the card, the topic explanation stays visible as preview, keyboard shortcuts are ignored.
- `app/pruefung.html`: overview stays visible as preview with the card below the hero; starting or resuming an exam needs an account.
- `app/index.html` (Lern-App): badge above the question; after the trial the question stays visible, the answer options are replaced by the card.
- `app/lernarchiv.html`: every newly opened solution counts as a trial task (once per task and page visit); afterwards the solution is replaced by the card.
- sw cache `sor-v3.8.0`.

### Validation
- Playwright without account: badge counts 3, 2, 1, then the card with the correct return link; Enter does nothing; Lern-App, archive and exam show the card; exam does not start.
- Playwright with a simulated online session: no badge, no card, exam starts, Lern-App shows answer options. No page errors.
- `tools/*-qa.js`: all OK.

### Blocker / note
- This is a browser-side gate. Tasks and solutions are public scripts of a static site, so a determined visitor can bypass it (for example by clearing site data). Real protection would need the content to be served by the backend only to signed-in users.

### Next logical step
- Owner decision whether the trial size (3) fits; it is the constant `FREE` in `sor-gate.js`.

## Previous task (v3.7.0)
User request (19.11.2026): three improvements. The "Jetzt üben" button in the header was cut off, the topic chips in the level cards had no link, and answering should focus on understanding: write down the working, draw a sketch, not only click or type a number.

### Changes in this iteration
- Header (`index.html`): the nav was wider than its 1180 px container, so flexbox squeezed the "Jetzt üben" button and wrapped the logo. Logo, look switcher, language switcher, menu button and CTA no longer shrink, the link gap adapts to the width, the links collapse into the menu below 1280 px, and a small script switches to the menu whenever the bar still overflows (wider fonts, display scaling).
- Level cards (`index.html`): all 24 topic chips are now links to `app/ueben.html?thema=<id>` (explanation plus practice session). Mapping: L1 CM-S-13/19/06/18, L2 CM-S-20/21/30/27, L3 CM-S-36/38/42/44, L4 CM-E-01/11/14/15, L5 CM-E-22/23, K-PI-27, CM-E-26, L6 CM-E-29/31/34/33. FEM points to CM-E-34 (weak formulation), because there is no dedicated FEM generator yet.
- New module `app/modules/sor-workpad.js` ("Rechenweg & Skizze", optional): notes field for the working plus a drawing canvas (pen, four colours, eraser, undo, clear, grid paper, bigger canvas; mouse, touch and stylus with palm rejection). After answering, the own working (text plus sketch image) sits next to the model solution, followed by a self-assessment "Hast du den Lösungsweg verstanden? Ja / Teilweise / Noch nicht", stored locally in `sor-understanding`.
- Wired into every page with exercises:
  - `app/ueben.html`: pad under the answer, cleared per task. Topics rated "Teilweise" or "Noch nicht" appear first in the hub recommendations ("Noch nicht verstanden" / "Zum Wiederholen"). Number and Enter shortcuts are ignored while typing in the notes.
  - `app/pruefung.html`: one pad per task, draft survives reload and resume, compare plus rating per task in the result review, drafts deleted after evaluation or on a new exam.
  - `app/index.html` (Lern-App and daily challenge): pad under the options, own working next to the explanation.
  - `app/lernarchiv.html`: pad between task and solution, draft kept per task, compare inside "Lösung und Erklärung anzeigen"; ratings use the matching practice topic when one exists.
- sw cache `sor-v3.7.0`.

### Validation
- Playwright, German locale: nav at 900 to 1920 px, also with artificially wider letter spacing: CTA always fully visible, logo on one line, no overflow.
- All 24 chips open a running practice session with the expected topic, no page errors.
- End to end on all four pages: write, draw, answer or reveal, compare columns, sketch image, rating, next task clears the pad, exam draft survives reload, no page errors, no horizontal overflow at 390 px.
- `tools/*-qa.js`: archive, core, coverage, exam, exercise, map and site QA all OK.

### Next logical step
- Optional: use the self-assessment in the Lern-App and the Lernpfad as well, and show a "Zum Wiederholen" list on the profile page.

## Previous task (v3.6.1)
User request: hover animations when moving the mouse over elements.

### Changes in this iteration
- Shared hover layer in `app/modules/sor-age.css`. It is active only with a mouse or trackpad and only without "reduce motion".
  - Buttons: a light streak sweeps across, plus a soft glow on primary buttons and a press effect on click.
  - Clickable cards (wonders, courses, levels, ages, exams and others): a light cone follows the mouse, and the card lifts with a golden edge.
  - Navigation and footer links: an underline grows from the left. Clickable chips and pills lift slightly.
  - Per age group: kids get a bounce and a slight tilt, university is calm (light and edge only, no lift).
- `app/modules/sor-fx.js`: sets `--mx`/`--my` for the light cone, throttled with requestAnimationFrame and only on fine pointers.
- Asset versions bumped to 3.6.1, sw cache `sor-v3.6.1`.

### Validation
- Playwright on the landing page and the wonders page for all three age groups:
  - the shine animation starts on hover
  - the light cone follows the cursor (`--mx` set, overlay visible)
  - the lift is off for university
  - the underline grows on nav links
  - no page errors
- With reduced motion, no hover pseudo element or animation is applied.
- QA: site, core and map QA all OK. Smoke test: no errors, no overflow.

### Next logical step
- Part 2 of the proposals: school explorables and the oscillation lab.

## Last completed task (v3.6.0)
User request: implement all proposed extensions and explain how to create the Supabase URL and public key. Notification mails go to secondorderresonance@gmail.com. This iteration delivers part 1: permanent accounts and the globe.

### Changes in this iteration
- Online accounts via Supabase (EU) in plain fetch, without a library (`app/modules/sor-cloud.js`, `app/data/cloud-config.js`):
  - registration with optional city and an age and privacy confirmation
  - sign-in, password reset and e-mail confirmation
  - progress sync after every exercise, and account deletion
  - Device-only accounts keep working. Registering with the same address takes the progress along. With an empty config, everything stays local.
- Database script `supabase/setup.sql`:
  - `profiles` with row level security, and a trigger that validates input
  - `delete_my_account()`, and anonymous `globe_points()` that counts confirmed accounts per city
  - an owner mail via Brevo (EU) with name, role, class, city and time (no e-mail address, no progress)
- Globe `app/welt.html`: rotating dot globe from Natural Earth land data, light beams per city, top list with fly-to. Offline only Munich is lit.
- `app/data/cities.js` (150 cities plus country-only options), a privacy policy section "Online-Konto (freiwillig)", the guide `docs/supabase-setup.md`, and the globe in the "More" menu.

### Validation
- Playwright with mocked Supabase: consent check, confirmation flow, merge of guest and cloud progress, upload after practice, sign-out, wrong password, sign-in again, deletion.
- `setup.sql` run twice on PostgreSQL 16 with auth, vault and pg_net stubs: validation, row level security isolation, globe counting, deletion cascade, and mail only when a key exists.
- QA: site, core, map, archive and exercise QA all OK. Smoke test of 9 pages at 1300 px and 390 px, DE and EN: no errors, no overflow, no external requests.

### Blockers
- Activation needs the owner to follow `docs/supabase-setup.md` and send the project URL and publishable key.

### Next logical step
- Part 2: school explorables and the oscillation lab. Part 3: daily challenge, learning journeys, region badges, sound and worksheets.

## Last completed task (v3.5.1)
User request: remove the textbook author references from the site, keep expanding the site and suggest further ideas.

### Changes in this iteration
- Removed all author and textbook references from course intros, data files and code comments (HM 1 to 3, Physik 1 to 4). The chapter numbers in the lesson list of `kurs.html` are no longer shown because they pointed to the books.
- **Two new maths wonders for school level** (`app/modules/wonders.js`):
  - "Brüche mit Pizza" (L1, uses the primary-school look automatically): tap slices of a pizza, expand fractions with an animated cut, add 1/2 + 1/3 with a common denominator animation.
  - "Der Satz des Pythagoras" (L2): squares on the sides with sliders, a rearrangement proof where four triangles move as rigid bodies, and a ladder problem.
- Map of mathematics: places with an explorable get a second button ("Zum Anfassen") next to the practice link. `tools/map-qa.js` checks these links.
- Primary-school look: Resi no longer covers navigation buttons (bottom space kept free, wonder navigation left-aligned).
- Homepage card text updated. Service worker cache bumped to `sor-v3.5.1`.

### Validation
- `map-qa`, `site-qa`, `core-qa`, `exercise-qa`: OK
- Playwright: every scene of both new wonders with all buttons and sliders, in DE and EN at 1300 px and 390 px, no errors, no overflow, no NaN
- Numerical check that the end positions of the rigid triangle motion match the target positions (error 2·10⁻¹⁶)
- Visual check of the primary-school look on the fraction scenes

### Blockers
- Accounts, e-mail notification and the globe still need the owner's Supabase project.

### Next logical step
- Further school explorables (derivative as slope, integral as area, probability with dice), then accounts once the Supabase data is available.

## Last completed task (v3.5.0)
User request: much cooler animations that invite learning, a different look per age group, a small animation with the SOR wave on every click, a map of mathematics, and explorable pages for Euler's formula, the Basel problem, the Riemann hypothesis and Gödel's theorem. Also requested: permanent accounts with e-mail notification and a globe of users. Clarified with the owner: Supabase (EU) for accounts, look by level plus free choice, voluntary city for the globe, and design and animations first.

### Changes in this iteration
- **Age-group design** (`app/modules/sor-fx.js`, `app/modules/sor-age.css`). `<html data-age="kid|teen|uni">` switches the look of all pages.
  - Automatic mode follows the page: grades 1 to 6 and L1/L2 are playful, grades 7 to 13 and L3 keep the familiar look, L4 and above are calm and dense.
  - The look can be chosen freely with the button in the header and with three animated cards on the homepage.
  - Primary look: brighter colours, rounder and larger controls, floating maths symbols and the mascot "Resi" (the resonance wave with eyes) that cheers, comforts and tells small facts.
- **Click wave**: every click draws the resonance wave of the logo at the pointer. Correct answers trigger a burst of waves, wrong answers a short shake. The strength depends on the age group.
- **Maths wonders** (`app/wunder.html`, `app/modules/wonders.js`): four explorables with four interactive canvas scenes and a closing question each.
  - Euler's formula: quarter turns, (1 + iπ/n)^n, unit circle and wave, e^(iπ) = −1.
  - Basel problem: stacking squares, convergence against the harmonic series, Euler's sine product, coprime random pairs.
  - Riemann hypothesis: sieve, prime staircase with Li(x), ζ on the critical line (Borwein algorithm, zeros verified numerically), explicit formula with up to 30 zeros.
  - Gödel: the liar, Gödel numbering with BigInt, the sentence G, and the three properties that cannot hold together.
- **Map of mathematics** (`app/karte.html`, `app/data/mathmap.js`): 50 places in nine regions with 83 paths. Drag, pinch and zoom, level filter, a panel with prerequisites and next places, links to practice, courses and wonders, visited places from the learning progress. The landscape is drawn procedurally in our own line style.
- Navigation: new entries "Karte" and "Wunder". The top bar collapses at 1240 px.
- The taste-skill (github.com/leonxlnx/taste-skill) was read and its motion rules applied where they fit: transform and opacity only, one easing family, hover only as a small step, reduced-motion support, plain copy. Its page builder and checker target new company landing pages with its own design system, so they were not run against this site, because AGENTS.md requires the existing identity to stay.

### Files touched
- New: `app/modules/sor-fx.js`, `app/modules/sor-age.css`, `app/modules/wonders.js`, `app/wunder.html`, `app/karte.html`, `app/data/mathmap.js`, `tools/map-qa.js`
- Changed: all HTML pages (two tags in the head), `app/modules/sor-nav.js`, `app/modules/sor-ui.css`, `app/ueben.html`, `app/kurs.html`, `app/klasse.html`, `index.html`, `datenschutz.html`, `sw.js`
- `BACKLOG.md`, `STATUS.md`, `VERSION.md`

### Validation
- `node tools/map-qa.js`: 50 places, all links valid, no cycles
- `exercise-qa` (DE and EN), `core-qa`, `coverage-qa`, `exam-qa`, `archive-qa`, `site-qa`: OK
- Playwright: 17 pages × 3 looks × 3 widths × 2 languages without errors, overflow or external requests
- Playwright: every wonder scene with all buttons and sliders operated, in both languages and two widths, no errors and no NaN
- Numerical check of ζ: ζ(2) = π²/6 to 15 digits, |ζ(1/2 + it)| < 2·10⁻⁶ at the first 13 known zeros

### Blockers
- Permanent accounts, e-mail notification and the globe need a Supabase project from the owner (project URL and anon key). Not started in code.

### Next logical step
- Supabase accounts with progress sync, a database webhook that mails each new registration to the owner, and the globe of users with voluntary city.

## Last completed task (v3.4.0)
User request: add many physics exercises based on an engineering physics textbook. Clarified with the owner: one lesson per book section, all chapters 1 to 10.

### Changes in this iteration
- **Four new physics courses with 56 lessons** (`app/data/courses-ph.js`). Each lesson matches one book section:
  - Physik 1: Mechanik (chapters 1 and 2, 13 lessons)
  - Physik 2: Thermodynamik und Elektrizität (chapters 3 and 4, 12 lessons)
  - Physik 3: Schwingungen, Wellen, Optik, Akustik (chapters 5 to 7, 13 lessons)
  - Physik 4: Atom-, Kern-, Festkörperphysik, Relativität (chapters 8 to 10, 18 lessons, level L5)
  - Each lesson has its own explanation and key formulas in German and English. No book text was copied.
- **56 new generators with three difficulty levels each** (`app/modules/exercises/ph-1.js` to `ph-4.js`). That gives 168 task types.
  - They follow the book's Ü exercises and examples with new random numbers. Examples are the Atwood machine, rocket equation, ballistic pendulum, Venturi and Stokes, the diesel adiabat, the heat pump, the U value of a roof, the Faraday laws, the rotating coil, RLC circuits, the Mach cone, the prism, the microscope, the photoelectric effect, Sabine, Balmer lines, the particle in a box, Moseley, the binding energy, radiocarbon dating, shielding, Bragg, doping, Debye, the laser diode and Lorentz transformations.
  - Every variant has an independent check, for example a numerical simulation, numerical integration, an alternative formula or a conservation law.
  - Answers accept 0.5 % tolerance because the inputs are rounded measured values.
- **Ten new animations** (`app/modules/course-visuals-2.js`): double slit, photoelectric effect, Bohr atom, particle in a box, Minkowski diagram, charged particle in a magnetic field, induction rod, nucleus, quarks and band model.
- The semester plan now links the module "Physik" to Physik 1.
- Numbers on the homepage and the schools page are updated: 317 exercise types, 308 topics and lessons, 20 courses. The service worker cache is bumped to `sor-v3.4.0`.

### Files touched
- New: `app/data/courses-ph.js`, `app/modules/exercises/ph-1.js`, `ph-2.js`, `ph-3.js`, `ph-4.js`
- Changed: `app/data/courses-2.js`, `app/modules/course-visuals-2.js`, `app/{ueben,kurs,konto,lehrer}.html`, `index.html`, `schulen.html`, `sw.js`, `tools/exercise-qa.js`
- `BACKLOG.md`, `STATUS.md`, `VERSION.md`

### Validation
- `node tools/exercise-qa.js 300` and `--en`:
  - 317 generators, 308 of 308 topics
  - all sample answers accepted, all falsified answers rejected
  - at least 4 distinct variants per difficulty
- Manual plausibility pass over one variant of every physics task type (magnitudes and units). This pass found and fixed three issues: the Zeeman shift, the units of the rope wave and the sound wave numbers.
- `core-qa`, `coverage-qa`, `exam-qa`, `archive-qa` and `site-qa`: OK
- Playwright on `kurs.html?k=ph1`, `ph3` and `ph4`, and on `ueben.html?thema=K-PI-34` and `K-PI-53`, in DE and EN at 1300 px and 390 px: no errors, no overflow, no external requests
- Visual check of the new animations in both languages

### Blockers
- None. A physics review of the 56 lesson texts by the owner is still useful.

### Next logical step
- Add a second generator per section for further Ü types, for example graphical tasks (constructing ray paths) and multi-step tasks with sub-questions.

## Last completed task (v3.3.0)
User request: base the Higher Mathematics 1 to 3 exercises on the exercises of a higher mathematics textbook with workbook, keep the exercise types, change the numbers, and cover every topic of the book. Clarified with the owner: chapters in book order (HM 1 = chapters 1–36, HM 2 = 37–62, HM 3 = 63–91) and one lesson per chapter.

### Changes in this iteration
- **91 lessons, one per book chapter** (`app/data/courses-hm.js`): HM 1 (36 lessons in four sections), HM 2 (26 lessons in three sections), HM 3 (29 lessons in five sections). Each lesson has its own short explanation and key formulas, written in our own words in German and English. No book text was copied. The HM entries were removed from `app/data/courses-2.js`, which now loads `courses-hm.js` in Node.
- **91 new generators** (`app/modules/exercises/hm-1.js`, `hm-2.js`, `hm-3.js`), one per chapter with three difficulty levels. The task types follow the workbook exercises of each chapter (for example LR and QR decomposition, Jordan blocks from kernel dimensions, Green and Gauss theorems, residues, Möbius transformations, heat and wave equation), always with new random numbers. Every variant carries an independent check, mostly numerical (Simpson, Runge-Kutta, finite differences).
- `kurs.html` shows section headings and the book chapter in the lesson list.
- Fix: the chemistry animation `balance` collided with an existing topic animation and is now `eqbalance`.
- Numbers on the homepage and the schools page: 261 exercise types for 252 topics and lessons. Service worker cache bumped to `sor-v3.3.0`.

### Files touched
- New: `app/data/courses-hm.js`, `app/modules/exercises/hm-1.js`, `hm-2.js`, `hm-3.js`
- Changed: `app/data/courses-2.js`, `app/modules/course-visuals-2.js`, `app/{ueben,kurs,konto,lehrer}.html`, `index.html`, `schulen.html`, `sw.js`, `tools/exercise-qa.js`
- `BACKLOG.md`, `STATUS.md`, `VERSION.md`

### Validation
- `node tools/exercise-qa.js 400` and `node tools/exercise-qa.js 400 --en`: 261 generators, 252 of 252 topics, all variants accepted, falsified answers rejected, at least 4 distinct variants per difficulty
- `core-qa`, `coverage-qa`, `exam-qa`, `archive-qa`, `site-qa`: OK
- Playwright: `kurs.html?k=hm1` and `?k=hm3` (1300 px and 390 px), `ueben.html?thema=K-HM-47` and `K-HM-83` in English: no errors, no overflow, no external requests

### Blockers
- None. The mapping of chapters to exercise types was made from the table of contents and the workbook. A maths review of the 91 lesson texts by the owner is still useful.

### Next logical step
- Add a second generator for chapters where the workbook has clearly different task types (for example proofs turned into choice tasks), starting with HM 2.

## Last completed task (v3.2.0)
User request: add the LinkedIn profile, extend the courses along the mechanical engineering bachelor study plan (TUM-style semester table), build exam trainers for Abitur, Realschulabschluss and Hauptschulabschluss, and prepare everything for a future mobile app. Clarified with the owner: Bavaria and maths only for the exams; courses for TM 3 and fluid mechanics, materials and machine elements, electrical engineering, physics and chemistry, Higher Mathematics 1 to 3; installable web app as the app foundation.

### Changes in this iteration
- **Ten new courses** (`app/data/courses-2.js`): TM 3 kinematics and kinetics, fluid mechanics, engineering materials, machine elements, electrical engineering, physics for engineers, chemistry for engineers, and Higher Mathematics 1 to 3 as ordered courses over the existing university topics (`ref: CM-E-xx`) with added explanations. 41 new generators with independent self-checks (`app/modules/exercises/courses-3.js` to `courses-5.js`), 41 animations (`app/modules/course-visuals-2.js`). `kurs.html` shows the semester plan and links every module to its course; CAD and information technology have no course yet.
- **Exam trainer Bavaria** (`app/pruefung.html`, `app/data/exams.js`): Quali (Mittelschule), Mittlere Reife (Realschule, Mathematik I) and Abitur (from 2026). Part A without aids, part B with calculator, time limit, points per task, full length or compact mode, resume after interruption, result with grade, points per part and per topic with practice links, history per account. Abitur uses the official Notenpunkte table; Quali and Realschule use guide keys because the ministry sets them every year. Structure taken from ISB/KM Bayern documents (sources listed in `exams.js`).
- **Installable web app**: `manifest.webmanifest`, `sw.js` (network first for pages, cache first for files, offline fallback `offline.html`), icons in `assets/app/`, `app/modules/pwa.js` with install card on the homepage. Chrome reports no installability errors.
- **LinkedIn** in the homepage footer, the legal notice line and on the privacy page. The privacy notice now mentions the offline cache.
- Answer fields with several inputs now render subscripts in their labels.

### Files touched
- New: `app/pruefung.html`, `app/data/exams.js`, `app/data/courses-2.js`, `app/modules/course-visuals-2.js`, `app/modules/exercises/courses-3.js`, `courses-4.js`, `courses-5.js`, `app/modules/pwa.js`, `manifest.webmanifest`, `sw.js`, `offline.html`, `assets/app/*`, `tools/exam-qa.js`
- Changed: `index.html`, `schulen.html`, `datenschutz.html`, `app/{ueben,kurs,konto,lehrer,klasse,labor3d,index,lernarchiv,lernpfad,profil}.html`, `app/data/courses.js`, `app/modules/{sor-nav,course-visuals}.js`, `tools/{exercise-qa,site-qa}.js`
- `BACKLOG.md`, `STATUS.md`, `VERSION.md`

### Validation
- `node tools/exercise-qa.js`: 170 generators, 161 of 161 topics, 76,500 variants; `SOR_LANG=en node tools/exercise-qa.js 20`
- `node tools/exam-qa.js` (all three exams can be built with enough distinct tasks), `core-qa`, `coverage-qa`, `archive-qa`, `site-qa`
- Playwright DE and EN at 1280 px and 390 px on 21 page variants: no errors, no overflow, no external requests, no German text on English pages
- Full mock exam run (Quali), offline reload of practice, course and exam pages after the service worker has installed, Chrome installability check without errors
- Visual check of the six chemistry animations in both languages

### Blockers
- None technical. Owner points from v3.0.0 remain (postal address in the Impressum, legal review of the privacy notice, backend for multi-device accounts).

### Next logical step
- Store apps: wrap the web app with a Trusted Web Activity (Play Store) or Capacitor (iOS and Android). Needs developer accounts and signing keys from the owner.

## Last completed task (v3.1.0)
User request: fix integral limits that were not readable, open a physics area next to maths, translate the website into English with a language choice, and add six foundation courses (transformation matrices, PID controller, thermodynamics and heat transfer, university statistics, engineering mechanics 1 and 2). Explicitly requested large iteration.

### Changes in this iteration
- **Integral limits**: all definite integrals use stacked limits (`<span class="int">` with `.sym` and `.lim`), in the coverage matrix, the 3D lab, the homepage lab and in generated exercises (`SOR_EX.stackInt` runs over question, hint, steps and options). CSS in `app/modules/sor-math.css`, `sor-ui.css` and the pages with their own styles.
- **Six courses with 36 lessons** (`app/data/courses.js`): TM 1 statics, TM 2 strength of materials, transformation matrices and kinematics, PID controller, thermodynamics and heat transfer, statistics. Each lesson has explanation, formula, an animated SVG (`app/modules/course-visuals.js`, registered via the new `SOR_VISUALS.register` and `kit`) and its own exercise generator (`app/modules/exercises/courses-1.js`, `courses-2.js`, 36 generators with independent self-checks).
- **Course pages** (`app/kurs.html`): catalogue grouped by subject, course view with lesson cards, progress in stars, mixed round per course, practice links back to the lesson.
- **Physics & Engineering area**: `ueben.html` has a subject switcher Maths | Physics & Engineering (`?fach=physik`). TM 1, TM 2, PID and thermodynamics are under Physics & Engineering, transformation matrices and statistics under Maths. Teacher dashboard can assign course lessons, the account page lists them, the "Hörsaal" badge counts them, share links accept `K-…` ids.
- **English version**: `app/modules/i18n.js` (`SOR_I18N`, global `$t(de, en)`, `data-en` and `data-en-<attr>` for static HTML, choice via `?lang=`, stored choice or browser language). DE/EN switcher in the shared header, on the homepage, on grade pages and in the mobile menus. Translated: homepage, practice, courses, grade pages, account, teacher dashboard, 3D lab, schools page, privacy notice, all 129 exercise generators (`E.tr`), coverage matrix (EN overlay), topic and course visuals, rewards, core messages, curriculum compass, solids lab. Numbers use the decimal point in English.
- **Homepage**: new course section, nav and footer links to courses, search entries for courses and physics practice, metrics updated to 120 topics and lessons and 129 exercise types.

### Intentionally not changed
- The archive (`app/lernarchiv.html`), the Lernstraße, the classic app (`app/index.html`) and the profile page stay German. Links to them are labelled "(DE)" in English mode.

### Files touched
- New: `app/kurs.html`, `app/data/courses.js`, `app/modules/course-visuals.js`, `app/modules/exercises/courses-1.js`, `app/modules/exercises/courses-2.js`, `app/modules/i18n.js`, `app/modules/sor-math.css`
- Changed: `index.html`, `schulen.html`, `datenschutz.html`, `app/ueben.html`, `app/klasse.html`, `app/konto.html`, `app/lehrer.html`, `app/labor3d.html`, `app/lernarchiv.html` (integral markup), `app/data/coverage-matrix.js`, `app/modules/{exercise-engine,topic-visuals,sor-nav,sor-core,rewards,curriculum-compass,solids-lab}.js`, `app/modules/sor-ui.css`, `app/modules/exercises/{school-1,school-2,school-3,uni-1,uni-2}.js`, `tools/exercise-qa.js`
- `BACKLOG.md`, `STATUS.md`, `VERSION.md`

### Validation
- `node tools/exercise-qa.js` (129 generators, 120 of 120 topics, 100 variants per difficulty) and `SOR_LANG=en node tools/exercise-qa.js 30`
- Scan of about 2,300 English exercise variants (all 129 generators, 3 difficulties) for remaining German words: none found
- `node tools/core-qa.js`, `node tools/coverage-qa.js`, `node tools/archive-qa.js`, `node tools/site-qa.js`
- Playwright in German and English at 1280 px and 390 px on 14 page variants: no script errors, no horizontal overflow, no external requests, correct `lang` attribute, no German text left on English pages
- Visual check of all 36 course animations and 50 topic animations in both languages

### Blockers
- None technical. The owner points from v3.0.0 (postal address in the Impressum, legal review of the privacy notice, backend for multi-device accounts) remain open.

### Next logical step
- Translate the archive and the Lernstraße, or link English users only to the translated areas. Then add a second batch of physics courses (electrical engineering basics, fluid mechanics, vibrations).

## Last completed task (v2.5.5)
Built the Klasse 1-12 curriculum coverage matrix and mapped it to the L1-L3 archive taxonomy.

### Changes in this iteration
- Added `docs/curriculum-coverage-klasse-1-12.md`, a generalized German school-math progression (Klasse 1-12, KMK-Bildungsstandards-oriented) mapped table-by-grade to the existing L1-L3 archive sublevel IDs.
- Marked each mapped topic as Vollstaendig (direct sublevel match), Teilweise (related sublevel exists but is broader), or Luecke (no matching sublevel yet).
- Identified three concrete taxonomy gaps (Achsen-/Punktsymmetrie, Dreieckskongruenz, Zinsrechnung) and added them as small, focused P2 follow-up tasks in `BACKLOG.md` instead of expanding scope in this run.
- Verified every sublevel ID referenced in the new document actually exists in `app/data/archive-content.js`.

### Files touched
- `docs/curriculum-coverage-klasse-1-12.md` (new)
- `BACKLOG.md`
- `STATUS.md`
- `VERSION.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=30000, 5000 per level
- Node script cross-checking all 63 sublevel IDs referenced in the new matrix against the live taxonomy in `app/data/archive-content.js` -> all resolved
- `git diff --check`

### Blockers
- None.

### Next logical step
- Build the engineering mathematics coverage matrix through Master level and map it to L4-L5 sections (next open P1 task), or close one of the three newly identified taxonomy gaps in a small batch.

## Last completed task (v3.0.0)
User request: lift the site to a level that schools could pay for, with 3D animations, account structures, a reward system and the best exercises for pupils and students. This was an explicitly requested large iteration, not a single backlog item.

### Changes in this iteration
- **Exercise engine** (`app/modules/exercise-engine.js`, `app/modules/exercises/*.js`): 93 parametrised task generators covering all 84 topics of the coverage matrix (50 school, 34 university). Every task is generated from a seed with fresh numbers, three difficulty levels, a hint, a worked solution and typical mistakes as distractors. Each generator carries an independent self-check that `tools/exercise-qa.js` enforces.
- **Practice player** (`app/ueben.html`): hub with daily goal, level, streak, stars, "continue" suggestions and topic list for Klasse 1–12 and study phases; sessions with numeric, fraction, multi-field and choice answers, adaptive difficulty, hint, solution, result screen.
- **Accounts** (`app/modules/sor-core.js`, `app/konto.html`): storage adapter (local now, server later), roles `schueler` and `lehrkraft`, salted and iterated SHA-256 password hashes with migration of old plain-text passwords, data export and account deletion. The classic app and Lernstraße use the same accounts.
- **Rewards** (`app/modules/rewards.js`): XP levels with titles, daily goal, streak, 20 badges, mastery per topic with 0–3 stars (3 stars only via hard tasks). Mirrors XP into the existing account summary.
- **Teachers** (`app/lehrer.html`): classes with join code, assignments with due date, mastery matrix per pupil and topic, "needs support" list, hardest topics, CSV export, clearly labelled demo class.
- **Sharing without a server**: pupils on their own device create a link in the account page (`SOR.share.pack`), the teacher opens it and the progress is imported into the matching class (`#lernstand=`). The link contains display name, class code and learning numbers, no e-mail and no password.
- **3D lab** (`app/labor3d.html`): WebGL scenes for solids (volume, surface, circumscribed solid), solids of revolution, function surfaces with gradient and tangent plane, and the Euler helix with sine and cosine shadows. Each scene links to matching practice.
- **School readiness**: fonts and three.js are served from `app/vendor/` (no request to Google Fonts or any CDN), new `schulen.html` and `datenschutz.html`, homepage rewritten around practice, 3D lab, accounts and schools.
- Homepage honesty fixes: the newsletter form only pretended to subscribe and was replaced by channel links; the "30.000 Archiv-Aufgaben" metric was replaced by real numbers (84 topics, 93 task types, 20 badges).
- Mobile overflow fixed on `app/lernarchiv.html` and `app/lernpfad.html`.

### Decision note: three.js
AGENTS.md asks for minimal dependencies. three.js r160 (MIT) was added on purpose for the requested 3D quality and is vendored locally (about 700 kB, loaded only on `labor3d.html`). The canvas-based rotation lab on the homepage still works without WebGL.

### Files touched
- New: `app/ueben.html`, `app/konto.html`, `app/lehrer.html`, `app/labor3d.html`, `schulen.html`, `datenschutz.html`
- New: `app/modules/exercise-engine.js`, `app/modules/exercises/{school-1,school-2,school-3,uni-1,uni-2}.js`, `app/modules/sor-core.js`, `app/modules/rewards.js`, `app/modules/sor-nav.js`, `app/modules/sor-ui.css`
- New: `app/vendor/three/*`, `app/vendor/fonts/*`
- New: `tools/exercise-qa.js`, `tools/core-qa.js`, `tools/site-qa.js`
- Changed: `index.html`, `app/index.html`, `app/klasse.html`, `app/lernpfad.html`, `app/lernarchiv.html`
- `BACKLOG.md`, `STATUS.md`, `VERSION.md`

### Validation
- `node tools/exercise-qa.js` (93 generators × 3 difficulties × 150 variants: self-check, sample solution accepted, falsified answer rejected, no NaN/undefined in text)
- `node tools/core-qa.js` (7 groups: SHA-256 against Node crypto, registration/login, legacy migration, classes, rewards, export/delete, sharing)
- `node tools/site-qa.js` (12 pages, all local links resolve, no third-party resources)
- `node tools/archive-qa.js`, `node tools/coverage-qa.js`
- Playwright, desktop 1366 px and mobile 390 px: all 13 page variants load without errors, without horizontal overflow and without any external network request; full practice session; teacher and pupil flow on one device; sharing flow between two isolated browser contexts; all four 3D scenes rendered

### Blockers
- None technical. Open points that need the owner:
  - Impressum lacks a postal address (required in Germany for a commercial offer).
  - `datenschutz.html` describes the technical facts and names GitHub Pages as host; it needs a legal review and a correction if another host or proxy is in front of the site.
  - Real multi-device accounts need a backend (Firebase, Supabase or the schema in `backend/`), credentials and a data processing agreement.

### Next logical step
- Connect the storage adapter to a real backend for class sync, then pilot with one class.

## Last completed task (v2.7.0)
User feedback on v2.6.0: clicking a school class in the archive did nothing visible (topic chips appeared far below twelve full-width buttons), there was no topic overview per year and no direct start into exercises, and the archive felt overloaded with near-identical tasks. Requested: every topic with some text, a formula, a picture and if possible an animation, without overloading the page.

### Changes in this iteration
- New page `app/klasse.html?k=1..12`: compact class bar, short intro, one card per topic with animated illustration, core idea (1–2 sentences), core formula and an "Üben starten" button that opens a 5-question lesson in the app. Optional topics (depending on the federal state) sit in a separate, smaller block. Completed topics show "✓ geschafft". The last chosen class is remembered.
- `app/modules/topic-visuals.js` (new): 50 small animated SVG illustrations (number line, fractions, balance, parabola, Pythagoras, unit circle, tangent sliding along a curve, Riemann sums, bell curve, matrix transform, …). Pure string generators, draw/pop-in once when visible, calm loops for rotations, static under `prefers-reduced-motion`.
- `app/data/coverage-matrix.js` is now the single source for school topics: refined to individual school years, 50 topics with `text`, `formula` (string or list) and `visual`; helper functions `practiceHref()` and `topicForSublevel()`. The duplicate `app/data/curriculum-matrix.js` and `docs/curriculum-coverage-klasse-1-12.md` from the parallel v2.6.0 branch were removed and their UI replaced.
- App road mode (`app/index.html`): accepts `roadSublevels` (several sections per lesson) and a safe relative `roadReturn` target, removes generator noise ("[Serie n: …]", "(Variante n: …)", "Variantenfokus …") from question, title and explanation, uses each base task only once per lesson, and offers numeric distractors with the same unit (e.g. 12/18/30 Tage instead of "15 Euro" or "5/6"). If a topic has fewer than 5 distinct base tasks, the lesson is filled with distinct tasks from the parent section. Topic lessons (`roadLesson` links from the class pages and the Lernstraße) now open even if the level is still XP-locked; free practice keeps the XP gate.
- Archive (`app/lernarchiv.html`): class row is now 12 compact links to the class pages; task list shows each base task once by default with a "Varianten zeigen" toggle and an honest count (e.g. "1 Grundaufgabe · 109 mit Varianten"); task detail shows cleaned text, hides solution and explanation behind a toggle and adds a "Thema auf einen Blick" box (animation, idea, formula, "5 Aufgaben üben", link to the class page); level progress and the full taxonomy are folded.
- Homepage Lehrplan-Kompass: school cards are slimmer (topic only, no section IDs or internal status) and open the class page; new "Klasse N öffnen und üben" button; search index and footer link to the class pages.
- `tools/coverage-qa.js` now also checks that every school topic has text, formula and a valid visual.

### Files touched
- `app/klasse.html` (new)
- `app/modules/topic-visuals.js` (new)
- `app/data/coverage-matrix.js`
- `app/index.html`
- `app/lernarchiv.html`
- `app/modules/curriculum-compass.js`
- `index.html`
- `tools/coverage-qa.js`, `docs/coverage-matrix.md` (regenerated)
- `app/data/curriculum-matrix.js`, `docs/curriculum-coverage-klasse-1-12.md` (removed, merged into coverage matrix)
- `BACKLOG.md`, `STATUS.md`, `VERSION.md`

### Validation
- `node tools/archive-qa.js` (Result: OK)
- `node tools/coverage-qa.js --write` (Result: OK, 50 school topics, all with text, formula and valid visual)
- `node --check` for all modules and the inline scripts of `index.html`, `app/index.html`, `app/lernarchiv.html`, `app/klasse.html`
- Gallery render of all 50 visuals in headless Chromium, layout overlaps fixed
- Playwright: class page for Klasse 3, 7, 12 on desktop and mobile without errors; "Üben starten" opens a lesson with cleaned questions (e.g. "5 Arbeiter benötigen 12 Tage …"); archive variant toggle and counts; archive class links and homepage compass cards open the matching class page

### Blockers
- None. Content note: 77 of 91 L1–L3 sublevels have exactly one base task; several archive sublevels contain only one base task repeated as up to 109 variants (e.g. 3.1.3.b). The archive now shows this honestly instead of hiding it.

### Next logical step
- Add more distinct base tasks per sublevel (at least 5) so lessons from the class pages are varied, starting with the L1–L3 sublevels that currently have only one base task.

## Last completed task (v2.6.0)
Requested multi-part iteration: two open P1 backlog tasks, a site-wide spelling fix, and a homepage upgrade with new interactive elements.

### Changes in this iteration
- Spelling: replaced ae/oe/ue/ss transliterations with ä/ö/ü/ß in all visible text of `index.html`, the four app pages and the archive data (about 1.000 words, tags included). Real words such as "aktuell", "neue", "Koeffizient", "Frequenz", "Quelle" and code identifiers were protected. Math notation like `y = Ae^(kt)` is unchanged.
- Encoding: repaired double-encoded UTF-8 (for example "mÃ¼ssen", "âˆ«", "Î©") in `app/index.html` and `app/data/archive-content.js`.
- P1 curriculum matrix: `app/data/coverage-matrix.js` maps 47 school topics (Klasse 1–12, KMK Leitideen as orientation) to L1–L3 sections.
- P1 engineering matrix: the same file maps 34 topics from Bachelor semester 1 to Master to L4–L5 sections; gaps are documented per topic.
- `tools/coverage-qa.js` validates every mapping against the taxonomy, checks that Klasse 1–12 are all covered, computes a status per topic and writes `docs/coverage-matrix.md`.
- Homepage Labor (`#labor`, `app/modules/solids-lab.js`): dependency-free canvas 3D renderer for solids of revolution with four chapters (Kegel, Paraboloid, Vase, Gabriels Horn), drag/keyboard rotation, sweep and slice sliders, upper limit b for the horn, live volume and surface values (Simpson) and archive deep links.
- Homepage Lehrplan-Kompass (`#kompass`, `app/modules/curriculum-compass.js`): pick Klasse 1–12 or a study phase, see levels, topics, status and task counts; the archive data is lazy-loaded only when the section approaches the viewport.
- Homepage polish: Instrument Serif italic accents, mobile menu (nav links were hidden below 860px without replacement), scroll progress bar, active nav state, focus-visible styles, metric "Interaktive Module" 2 → 4, search index entries for the new modules.
- Fixes: removed the baked-in Cloudflare email-protection link/script from the footer (broken outside Cloudflare), canonical/og:url now use the CNAME domain, removed the "Offline verfügbar (PWA)" claim because the repo has no service worker.

### Files touched
- `index.html`
- `app/index.html`, `app/lernarchiv.html`, `app/lernpfad.html`, `app/data/archive-content.js` (spelling/encoding only)
- `app/data/coverage-matrix.js` (new)
- `app/modules/solids-lab.js` (new)
- `app/modules/curriculum-compass.js` (new)
- `tools/coverage-qa.js` (new)
- `docs/coverage-matrix.md` (generated)
- `BACKLOG.md`, `STATUS.md`, `VERSION.md`

### Validation
- `node tools/archive-qa.js` (Result: OK, 5.000 tasks per level)
- `node tools/coverage-qa.js --write` (Result: OK; school 42 covered / 4 partial / 1 without tasks; engineering 1 covered / 10 partial / 23 without tasks)
- `node --check` for the archive data, both new modules and the inline scripts of all five HTML pages
- Numeric check of the lab against closed forms: cone 16π/3, paraboloid 8π, vase 0,535·π², horn π(1 − 1/b) (all match to 1e-6)
- Headless Chromium (Playwright) on desktop 1366px and mobile 390px: no page errors on all five pages, screenshots of hero, Labor (all four chapters), Kompass and mobile menu; no leftover transliterations or mojibake in rendered text
- `git diff --check`

### Blockers
- None. Note: most L4–L5 taxonomy sections have no directly assigned tasks yet, see new P1 backlog item.

### Next logical step
- Fill the L4–L5 sections without tasks, starting with 4.2.4.a Uneigentliche Integrale. The Gabriels-Horn chapter links to 3.1.3.b for now and should be switched to 4.2.4.a once that section has tasks.

## Last completed task (v2.6.0)
Built K1-12 curriculum coverage matrix and wired it into the Lernarchiv as a grade-picker UI.

### Changes in this iteration
- Created `app/data/curriculum-matrix.js` with `window.SOR_CURRICULUM_MATRIX`: 12 grade entries (Klasse 1-12), 80 topic mappings each pointing to a specific L1-L3 archive sublevel ID and topic name.
- Level-band mapping: K1-4 → L1, K5-6 → L1 (vertieft), K7-8 → L2, K9-10 → L2 (vertieft), K11-12 → L3.
- Added helper methods `getGrade(n)`, `getGradesByLevel(l)`, `getFilterLink(topic)` for programmatic use.
- Added a "Nach Schulklasse navigieren" card to `app/lernarchiv.html` with grade buttons Kl. 1–12; clicking a grade shows topic chips that apply the matching level/sublevel filter to the archive browser.
- Added CSS classes `.grade-btn`, `.topic-chip`, `.grade-level-badge` to the existing style block.
- Added `<script src="./data/curriculum-matrix.js?v=2.6.0">` and `renderCurriculumNav()` call.

### Files touched
- `app/data/curriculum-matrix.js` (new)
- `app/lernarchiv.html`
- `BACKLOG.md`
- `STATUS.md`
- `VERSION.md`

### Validation
- `node -e "..."` → 12 grades, 80 topic mappings, all sublevel IDs valid, helpers work correctly
- `node tools/archive-qa.js` → OK (30000 tasks, 5000 per level unchanged)
- HTML marker checks: `curriculumNav`, `gradeButtons`, `grade-btn`, `topic-chip`, `curriculum-matrix.js`, `renderCurriculumNav`
- `git diff --check` → no whitespace issues

### Blockers
- None.

### Next logical step
- Build the engineering mathematics coverage matrix through Master level and map it to L4-L5 archive sections (next open P1 task).

## Last completed task (v2.5.4)
Constrained Lernstrasse lessons to the exact archive scope and added section tests.

### Changes in this iteration
- Changed Lernstrasse lesson generation to prefer leaf sublevels, so L1 starts with `Kopfrechnen und Rechenstrategien` before `Schriftliches Rechnen` instead of a broad parent topic.
- Added an `Abschnittstest` node at the end of each section.
- Extended Lernstrasse links with exact `roadSection`, `roadSublevel`, `roadTopic`, and `roadMode` parameters.
- Loaded the archive data in the exercise app and added a Road mode that builds lesson questions from matching archive tasks only.
- Locked other app level buttons while a Lernstrasse lesson is active, preventing accidental jumps into Level 2/general practice.
- Changed road lesson completion flow so passed lessons return to the Lernstrasse and failed lessons can be repeated instead of continuing in generic app mode.

### Files touched
- `app/lernpfad.html`
- `app/index.html`
- `BACKLOG.md`
- `STATUS.md`
- `VERSION.md`

### Validation
- `node tools/archive-qa.js`
- HTML inline-script syntax check for `app/lernpfad.html` and `app/index.html`
- Static route/filter check confirming first L1 lessons are `1.1.1.a`, then `1.1.1.b`, followed by scoped archive pools and a section test
- `git diff --check`

### Blockers
- None.

### Next logical step
- Add a small visual label in the app header showing the exact Lernstrasse section and whether the current node is a lesson or section test.

## Last completed task (v2.5.3)
Cleaned up the homepage YouTube section so it only shows the two currently live videos.

### Changes in this iteration
- Renamed the section from "Neueste Videos" to "YouTube-Videos" to avoid implying a larger recent-upload feed.
- Removed the broken duplicate video grid and nested video-card markup.
- Removed the extra channel overview card and kept exactly two direct video cards.
- Preserved the existing card style, gradients, spacing, and SOR visual identity.

### Files touched
- `index.html`
- `BACKLOG.md`
- `STATUS.md`
- `VERSION.md`

### Validation
- HTML inline-script syntax check for `index.html`
- Static markup check for the video section links and card count
- `git diff --check`

### Blockers
- None.

### Next logical step
- If more YouTube videos are uploaded later, add them as real direct cards instead of a generic placeholder or channel overview tile.

## Last completed task (v2.5.2)
Moved the public homepage focus to the Lernstrasse and added the backend foundation for seeing registered account emails.

### Changes in this iteration
- Changed the homepage hero from a general YouTube-oriented intro to a Lernstrasse-first entry point.
- Added a first-viewport Lernstrasse preview and primary CTAs to open/register for the Lernstrasse.
- Added `Lernstrasse` to the main navigation, footer, and global search index.
- Added backend account-registration list types and helpers.
- Added SQL view `admin_registered_accounts`, which exposes email, display name, created date, last activity, streak, and total XP once users are stored server-side.
- Documented the important limitation: current local-only registrations remain visible only in the user's browser until Cloud-Sync/Firebase is connected.

### Files touched
- `index.html`
- `backend/src/domain/models.ts`
- `backend/src/domain/accountRegistrations.ts`
- `backend/db/schema.sql`
- `BACKLOG.md`
- `STATUS.md`
- `VERSION.md`

### Validation
- `node tools/archive-qa.js`
- `npm.cmd --prefix backend run typecheck`
- HTML inline-script syntax check for `index.html`
- `git diff --check`

### Blockers
- Seeing real remote registrant emails requires Cloud-Sync/Firebase/Auth writes into `app_user`; the static localStorage account system cannot expose other users' emails to the site owner.

### Next logical step
- Connect Firebase Auth/Firestore or an equivalent backend endpoint so new registrations are persisted server-side and visible through the admin registration view.

## Last completed task (v2.5.1)
Converted the Lernpfad into an archive-driven learning road and added 80%-completion feedback for road lessons.

### Changes in this iteration
- Rebuilt `app/lernpfad.html` around the archive data model:
  - 6 stages from `SOR_ARCHIVE.taxonomy`
  - sections from direct sublevels
  - lessons from archive sublevels/topics and task counts
  - staged lock/active/done states
  - links into the exercise app with a stable `roadLesson` id
- Added local road completion tracking in `app/index.html`.
- A lesson launched from the Lernpfad now records completion when accuracy is at least 80% (4/5).
- Added a green success treatment to the lesson-complete modal for passed Lernstrasse lessons.
- Added new P1 backlog items for curriculum coverage:
  - Klasse 1-12 topic matrix
  - engineering mathematics through Master level
  - L6 research topics including Riemann-Hypothese-style content

### Files touched
- `app/lernpfad.html`
- `app/index.html`
- `BACKLOG.md`
- `STATUS.md`
- `VERSION.md`

### Validation
- `node tools/archive-qa.js`
- `npm.cmd --prefix backend run typecheck`
- HTML inline-script syntax check for `app/lernpfad.html` and `app/index.html`

### Blockers
- None for this iteration.

### Next logical step
- Build the curriculum coverage matrix and start filling missing Klasse 1-12 and engineering-math seed coverage in small reviewed batches.

## Last completed task (v2.5.0)
Expanded the archive to the 30.000-task target and added the backend-ready moderation pipeline for external task suggestions.

### Changes in this iteration
- Pulled the latest `origin/main` state into this worktree before continuing.
- Increased scalable archive generation from 1.500 to 5.000 tasks per level, reaching 30.000 total tasks.
- Extended generated task variants with explicit focus modes (`Rechenweg`, `Begruendung`, `Fehleranalyse`, `Transfer`, `Schnellcheck`) so each generated archive item keeps a detailed answer/explanation path.
- Limited visible archive list rendering to 120 cards per filter result to keep the 30.000-task archive usable in the browser.
- Added backend task suggestion domain types, validation, moderation scoring, status transition helpers, and SQL tables/events for moderation.
- Marked the full archive-volume and backend/moderation backlog items as completed.

### Files touched
- `app/data/archive-content.js`
- `app/lernarchiv.html`
- `backend/src/domain/models.ts`
- `backend/src/domain/taskSuggestions.ts`
- `backend/db/schema.sql`
- `docs/mobile-app-mvp-plan.md`
- `BACKLOG.md`
- `STATUS.md`
- `VERSION.md`

### Validation
- `node tools/archive-qa.js`
- `npm --prefix backend run typecheck`
- `rg -n "5000\\)|TASK_RENDER_LIMIT|task_suggestion|createTaskSuggestion|30.000" app/data/archive-content.js app/lernarchiv.html backend BACKLOG.md STATUS.md`

### Blockers
- Cloud-sync implementation (`Firebase Auth + Firestore`) still requires real Firebase project/runtime configuration and secrets; it remains open in `BACKLOG.md`.

### Next logical step
- Provide Firebase config/runtime wiring, then implement the cloud-sync vertical slice for SOR accounts.

## Last completed task (v2.4.3)
Planned the mobile app MVP (iOS/Android) as one focused, implementation-ready blueprint linked to the existing SOR account/sync model.

### Changes in this iteration
- Added a dedicated MVP plan document for the mobile app covering:
  - scoped v1 feature set (daily lesson flow, auth, XP/streak/hearts, basic profile)
  - explicit non-goals to keep the first release small
  - user flow, technical stack, API minimum, and event-first sync integration
  - rollout milestones, release criteria, and concrete dependency blockers
- Marked the corresponding open P4 backlog task as completed.
- Confirmed the higher-priority open cloud-sync implementation task is still blocked by missing Firebase project/runtime configuration in this repository context.

### Files touched
- `docs/mobile-app-mvp-plan.md`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `rg -n "SOR Mobile App MVP Plan|Produkt-Scope v1|MVP Meilensteine|Erfolgskriterien" docs/mobile-app-mvp-plan.md`
- `rg -n "\\[x\\] Plan mobile app MVP \\(iOS/Android\\)" BACKLOG.md`

### Blockers
- Cloud-sync implementation (`Firebase Auth + Firestore`) remains blocked until Firebase project/runtime configuration and secrets are available.

### Next logical step
- Resume the highest-priority remaining open task: implement cloud-sync once Firebase configuration is available; then start mobile foundation delivery (Auth + Home + first lesson vertical slice).

## Last completed task (v2.4.2)
Defined the SOR account and sync architecture for future iOS/Android app login.

### Changes in this iteration
- Created `docs/sor-account-sync-architecture.md` with the complete account and sync architecture.
- Documents the existing local account schema (AccountRecord + ProgressEnvelope, schemaVersion 2) as the authoritative baseline.
- Defines the CloudAccountRecord extension (adds `uid`, `premiumTier`, `deviceId`, `clientUpdatedAt`, `serverUpdatedAt`).
- Specifies auth flows for Web (local migration → Firebase Auth) and iOS/Android (Firebase Auth + Google OAuth).
- Defines Last-Write-Wins sync protocol with per-field merge rules (xp=max, achievements=union, etc.).
- Lists sync triggers: login, app-start, post-lesson, app-resume.
- Specifies local-to-cloud migration steps for existing Web accounts.
- Provides a `SORSyncAdapter` TypeScript interface with a `LocalOnlySyncAdapter` null implementation so no existing code breaks.
- Documents a 6-step implementation order from Firebase setup to native app.
- Marked the corresponding P4 backlog task as completed.

### Files touched
- `docs/sor-account-sync-architecture.md` (new)
Defined the SOR account and sync architecture for future iOS/Android app login as a focused implementation blueprint.

### Changes in this iteration
- Added a dedicated cross-platform account/sync architecture document covering:
  - canonical account/progress model
  - mapping to existing backend domain + DB schema
  - guest vs authenticated sync modes
  - conflict and merge rules
  - event-first API boundaries for robust offline replay
- Marked the corresponding open P4 backlog task as completed.
- Kept scope intentionally documentation-only (no speculative runtime integration changes).

### Files touched
- `docs/sor-account-sync-architecture.md`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `grep -n "CloudAccountRecord\|SORSyncAdapter\|LocalOnlySyncAdapter\|Sync-Trigger\|Merge-Regeln" docs/sor-account-sync-architecture.md`
- `grep -n "\[x\] Define SOR account" BACKLOG.md`

### Blockers
- Cloud-sync implementation (`Firebase Auth + Firestore`) is still blocked by missing Firebase project/env/runtime configuration in this repository context.

### Next logical step
- Resume cloud-sync implementation once Firebase project config is available.
- Or proceed to: Plan mobile app MVP (iOS/Android).
- `rg -n "SOR Account and Sync Architecture|Mapping auf vorhandene Backend-Bausteine|Konfliktregeln|Event-first" docs/sor-account-sync-architecture.md`
- `rg -n "\\[x\\] Define SOR account and sync architecture for future iOS/Android app login" BACKLOG.md`

### Blockers
- Cloud-sync implementation (`Firebase Auth + Firestore`) remains blocked until Firebase project/runtime configuration is available in this repository context.

### Next logical step
- Execute the next open P4 task: plan the mobile app MVP (iOS/Android) with daily math/physics tasks linked to the SOR account model.

## Last completed task (v2.4.1)
Defined the free-first monetization path in a focused, implementation-ready product note.

### Changes in this iteration
- Added a dedicated policy and rollout document for monetization scope, guardrails, premium candidates, and activation criteria.
- Kept free-core access explicit for all 6 levels and core learning flows.
- Marked the corresponding open P4 backlog task as completed.
- Attempted the higher-priority open cloud-sync task first; blocked due missing Firebase project/runtime configuration in this repository run context.

### Files touched
- `docs/free-first-monetization-path.md`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `rg -n "Free-First Monetization Path|SOR Plus|Guardrails|Aktivierungskriterien" docs/free-first-monetization-path.md`
- `rg -n "\\[x\\] Define free-first monetization path" BACKLOG.md`

### Blockers
- Cloud-sync implementation (`Firebase Auth + Firestore`) is still blocked by missing project configuration and deployment wiring (no configured Firebase app/env/runtime endpoints in repo).

### Next logical step
- Resume the highest-priority remaining open task: implement cloud-sync with Firebase once config/runtime wiring is available.

## Last completed task (v1.2.20)
Eighteenth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-024** (Eigenraumdimension und Diagonalisierbarkeit): geometrische/algebraische Vielfachheit und defekte Eigenwerte.
- **T-5-024** (PID-Tuning und Anti-Windup): Integrator-Saettigung, Clamping/Back-Calculation und Stabilitaetswirkung.
- **T-6-024** (ADMM): augmentierte Lagrangefunktion, Blockupdates und Residuen-basiertes Tuning.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=9000, 1500 per level
- marker check: `T-4-024`, `T-5-024`, `T-6-024`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-025`, `T-5-025`, `T-6-025`) while preserving the didactic explanation template.

## Last completed task (v1.2.19)
Seventeenth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-023** (LU-Zerlegung und Pivotisierung): Stabilitaetsgrund fuer `PA=LU`, Vorwaerts-/Rueckwaertseinsetzen.
- **T-5-023** (Root-Locus und Kompensatorwirkung): Einfluss zusaetzlicher Nullstellen auf Polpfade und Daempfung.
- **T-6-023** (SQP-Grundidee): QP-Teilprobleme, linearisierte Nebenbedingungen, KKT-nahe Suchrichtung.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=9000, 1500 per level
- marker check: `T-4-023`, `T-5-023`, `T-6-023`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-024`, `T-5-024`, `T-6-024`) while preserving the didactic explanation template.

## Last completed task (v1.2.18)
Sixteenth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-022** (Gram-Schmidt und QR-Konstruktion): Orthogonalisierungsschritte, numerische Stabilitaet, Bezug zu `A=QR`.
- **T-5-022** (Nyquist-Kriterium und Umlaufzahl): Zusammenhang von `N`, `P`, `Z` und geschlossener Stabilitaet.
- **T-6-022** (Trust-Region und Cauchy-Punkt): Modellguete `rho`, adaptive Regionsgroesse, robuste Schrittwahl.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=9000, 1500 per level
- marker check: `T-4-022`, `T-5-022`, `T-6-022`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-023`, `T-5-023`, `T-6-023`) while preserving the didactic explanation template.

## Last completed task (v1.2.17)
Fifteenth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-021** (Hauptkomponentenanalyse als SVD-Anwendung): Zentrierung, Komponentenwahl und erklaerte Varianz.
- **T-5-021** (Bode-Diagramm und Stabilitaetsreserven): Phasenreserve/Amplitudenreserve und robuste Reglerintuition.
- **T-6-021** (Primal-Dual Interior-Point): Zentralpfad, KKT-Newton-Schritte und Positivitaetsbedingungen.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=9000, 1500 per level
- marker check: `T-4-021`, `T-5-021`, `T-6-021`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-022`, `T-5-022`, `T-6-022`) while preserving the didactic explanation template.

## Last completed task (v1.2.16)
Fourteenth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-020** (Singulaerwerte und numerischer Rang): SVD-basierte Rangdiagnose mit toleranzbasierter Trennung.
- **T-5-020** (Diskreter Kalman-Filter und Kovarianz-Update): Unsicherheitspropagation, Gewinnbildung, Joseph-Form-Hinweis.
- **T-6-020** (Levenberg-Marquardt): Daempfung als Trust-Region-Mechanik zwischen Gradientabstieg und Gauss-Newton.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=9000, 1500 per level
- marker check: `T-4-020`, `T-5-020`, `T-6-020`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-021`, `T-5-021`, `T-6-021`) while preserving the didactic explanation template.

## Last completed task (v1.2.15)
Thirteenth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-019** (Spektralradius und Potenziteration): Dominanter Eigenwert, Rayleigh-Quotient, Spektralabstand als Konvergenztreiber.
- **T-5-019** (Diskrete Zustandsregler und Pole Placement): Steuerbarkeit, Polwahl im Einheitskreis, Stellaufwand-Trade-off.
- **T-6-019** (Gauss-Newton fuer nichtlineare Ausgleichsprobleme): Struktur von Least-Squares, Jacobian-Schritt, Daempfungsoption.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=9000, 1500 per level
- marker check: `T-4-019`, `T-5-019`, `T-6-019`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-020`, `T-5-020`, `T-6-020`) while preserving the didactic explanation template.

## Last completed task (v1.2.14)
Twelfth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-018** (Orthogonale Projektion und QR-Zerlegung): Projektion auf Spaltenraum, stabiles Least-Squares ueber Dreieckssystem.
- **T-5-018** (Luenberger-Beobachter): Fehlerdynamik `A-LC`, Beobachtbarkeit, Pole-Placement-Trade-offs.
- **T-6-018** (Newton fuer nichtlineare Systeme): Jacobian-basierte Korrekturschritte, Daempfung, lokale quadratische Konvergenz.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=9000, 1500 per level
- marker check: `T-4-018`, `T-5-018`, `T-6-018`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-019`, `T-5-019`, `T-6-019`) while preserving the didactic explanation template.

## Last completed task (v1.2.13)
Focused L1-L3 school-coverage expansion batch + larger archive volume:

### Changes in this iteration
- Added six new L1 seed tasks (`T-1-015` to `T-1-020`) across arithmetic fluency, fractions, percentages, geometry, and unit conversions.
- Added six new L2 seed tasks (`T-2-015` to `T-2-020`) across linear systems, binomials, parabola interpretation, slope, Pythagoras, and probability.
- Added six new L3 seed tasks (`T-3-015` to `T-3-020`) across quadratic equations, exponential modeling, trigonometry, vectors, conditional probability, and tangent equations.
- Increased scalable archive generation from `1000` to `1500` tasks per level.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=9000, 1500 per level
- marker check: `T-1-020`, `T-2-020`, `T-3-020`

### Blockers
None.

### Next logical step
- Continue L1-L3 curriculum expansion with the next mapped school-topic batch while preserving small reviewable increments.

## Last completed task (v1.2.12)
Eleventh focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-017** (Konditionszahl und numerische Stabilitaet): Sensitivitaet von Ax=b, SVD-Bezug, Residuum-vs-Loesungsfehler.
- **T-5-017** (Beobachtbarkeit und Kalman-Rangbedingung): Beobachtbarkeitsmatrix, Rangkriterium, Abgrenzung zu Regelbarkeit.
- **T-6-017** (Konjugierte Gradientenmethode): Krylov-Idee, A-konjugierte Richtungen, Preconditioning-Hinweis.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=6000, 1000 per level
- marker check: `T-4-017`, `T-5-017`, `T-6-017`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-018`, `T-5-018`, `T-6-018`) while preserving the didactic explanation template.

## Last completed task (v1.2.11)
Tenth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-016** (Least-Squares und Moore-Penrose-Pseudoinverse): Normalgleichungen, QR/SVD-Hinweis, Projektionsinterpretation.
- **T-5-016** (Kalman-Filter): Vorhersage/Update-Gleichungen, Bedeutung von Q/R, Stabilitaetsintuition.
- **T-6-016** (Quasi-Newton BFGS): Hesse-Approximation, Wolfe-Line-Search, Konvergenzintuition.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=6000, 1000 per level
- marker check: `T-4-016`, `T-5-016`, `T-6-016`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-017`, `T-5-017`, `T-6-017`) while preserving the didactic explanation template.

## Last completed task (v1.2.10)
Ninth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-015** (Jordan-Normalform und algebraische Vielfachheit): Diagonalisierbarkeit, Jordan-Ketten, Blockstruktur.
- **T-5-015** (LQR-Regler und Riccati-Gleichung): Optimalregelung im Zustandsraum mit Gewichtungsmatrizen Q/R.
- **T-6-015** (Stochastischer Gradient und Mini-Batch-Optimierung): SGD-Grundlagen, Lernraten, Batch-Trade-offs.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=6000, 1000 per level
- marker check: `T-4-015`, `T-5-015`, `T-6-015`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-016`, `T-5-016`, `T-6-016`) and keep explanation template quality stable.

## Last completed task (v1.2.9)
Eighth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-014** (Singulaerwertzerlegung/SVD und Rangstruktur): Geometrische Interpretation, Rang ueber Singulaerwerte, Eckart-Young-Approximation.
- **T-5-014** (Wurzelortskurve und Reglerentwurf): Polbewegung mit K, Winkel-/Betragsbedingung, Daempfungs-/Einschwing-Faustformeln.
- **T-6-014** (Adjungierte Methode): Effiziente Gradientenberechnung fuer PDE-beschraenkte Optimierung, Lagrangefunktion und Gradient-Check.

### Files touched
- `app/data/archive-content.js`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` -> OK, tasks=6000, 1000 per level
- marker check: `T-4-014`, `T-5-014`, `T-6-014`

### Blockers
None.

### Next logical step
- Continue P2 with next small L4-L6 batch (`T-4-015`, `T-5-015`, `T-6-015`) while keeping the didactic template consistent.

## Last completed task (v1.2.8)
Seventh L4-L6 archive expansion batch + residual umlaut fixes:

### Changes in this iteration
- **T-4-013** (Lineare Abbildungen und Matrizen): Kern/Bild/Dimensionssatz, Abbildungsmatrix, Injektivitaet über dim(Kern).
- **T-5-013** (PID-Regler Entwurf und Stabilitaet): P/I/D-Anteile, Uebertragungsfunktion, Ziegler-Nichols, Rauschen und D-Anteil-Warnung.
- **T-6-013** (Finite-Elemente-Methode Steifigkeitsmatrix): Galerkin-Variationsformulierung, Elementassemblierung, Dirichlet-RB, Symmetrie-/Definitheitsprüfung.
- Residuale Umlaut-Fixes: „Inkremente ?ber" → „Inkremente über" (T-5-007 explanation), „M?nze" → „Münze" (Placement P13).

### Files touched
- `app/data/archive-content.js`
- `STATUS.md`

### Validation
- `node -e "..."` → tasks=6000, 1000 per level (L1-L6)

### Blockers
None.

### Next logical step
- P2 weiter: T-4-014, T-5-014, T-6-014 (z.B. Eigenwerte/Spektralsatz, Zustandsraumdarstellung, Variationsrechnung/Euler-Lagrange).
- Oder P3: Interaktives Visualmodul Komplexe Zahlen (Argand-Ebene).

## Last completed task (v1.2.7)
Sixth focused L4-L6 archive expansion batch:

### Changes in this iteration
- **T-4-012** (Hilberträume und L2-Skalarprodukt): Sesquilinearität, Positivität, Riesz-Fischer-Vollständigkeit, Fourier/Parseval-Schnellcheck.
- **T-5-012** (Frequenzgang und Nyquist-Diagramm): G(jω) als Betrag/Phasen-Beschreibung, Nyquist-Stabilitätskriterium, Phasen-/Amplitudenrand-Faustregeln.
- **T-6-012** (Finite-Differenzen-Methode): Zentraldifferenz O(h²), explizites CFL-Kriterium, Crank-Nicolson unbedingt stabil, Monotonie-Schnellcheck.

### Files touched
- `app/data/archive-content.js`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` → OK, tasks=6000, 1000 per level

### Blockers
None.

## Last completed task (v1.2.6)
Impressum email color fix + umlaut encoding sweep:

### Changes in this iteration
- `index.html`: Impressum `.legal-card a` changed from `color: inherit` to `color: var(--text-muted)` so the email address renders in the same color as the name instead of browser-default link blue.
- `app/data/archive-content.js`: Swept all broken umlaut `?` placeholders — fixed ~25 occurrences across questions, answers, explanations, taxonomy titles, and the buildTaskArchive template string. Affected: ä/ö/ü in words like „lösen", „Lösung", „für", „Universitätsgrundlagen", „Wärmeleitungsgleichung", „Dämpfung", „Verstärkung", „Optimalitätsbedingungen" etc.

### Files touched
- `index.html`
- `app/data/archive-content.js`
- `STATUS.md`

### Validation
- Grep confirms 0 remaining `[a-z]?[a-zA-Z]` broken-umlaut patterns in archive-content.js
- `node tools/archive-qa.js` → OK, tasks=6000, 1000 per level

### Blockers
None.

### Next logical step
- Continue archive expansion: T-4-012, T-5-012, T-6-012.
- Or P3: Interaktives Visualmodul Komplexe Zahlen (Argand-Ebene).

## Last completed task (v1.2.5)
Fifth focused L4-L6 archive expansion batch with textbook-style explanations:

### Changes in this iteration
- **T-4-011** (Metrische Raeume und Vollstaendigkeit): Metrik-Axiome, Cauchy-Folge vs. Konvergenz, Banachraum-Definition, pi-in-Q-Gegenbeispiel, Bolzano-Weierstrass-Schnellcheck.
- **T-5-011** (Zustandsraumdarstellung und Regelbarkeit): Zustandsform dx/dt=Ax+Bu, Kalman-Regelbarkeitsmatrix, Vollrang-Kriterium, Abgrenzung Regelbarkeit vs. Beobachtbarkeit, SISO Pol-Nullstellen-Schnellcheck.
- **T-6-011** (Monte-Carlo-Integration): Erwartungswert-Interpretation, Fluch der Dimensionalitaet, O(1/sqrt(N))-Fehler, Varianzreduktion, pi-Schaetz-Schnellcheck.

### Files touched
- `app/data/archive-content.js`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` → OK, tasks=6000, 1000 per level, 30 placement questions

### Blockers
None.

### Next logical step
- P2 weiter: T-4-012, T-5-012, T-6-012 (z.B. Hilbertraeume / L2-Raum, Frequenzgang und Nyquist-Diagramm, Finite-Differenzen-Methode).
- Oder Wechsel zu P3: Interaktives Visualmodul fuer Komplexe Zahlen (Argand-Ebene).

## Last completed task (v1.2.4)
Fourth focused L4-L6 archive expansion batch with textbook-style explanations:

### Changes in this iteration
- **T-4-010** (Spektralsatz fuer symmetrische Matrizen): Orthogonale Diagonalisierbarkeit, reelle Eigenwerte, Gram-Schmidt im Eigenraum, Spur/det-Schnellcheck.
- **T-5-010** (Diskrete Fourier-Transformation und FFT): DFT-Formel, Frequenzbin-Intuition, Cooley-Tukey O(N log N), Konjugiertssymmetrie, Parseval-Schnellcheck.
- **T-6-010** (KKT-Bedingungen fuer nichtlineare Optimierung): Lagrangefunktion, alle vier KKT-Bedingungen, Komplementaritaet, Vorzeichen-Schnellcheck.
- Alle drei Tasks folgen dem Kernidee/Intuition/Schritte/Haeufiger Fehler/Schnellcheck-Template.

### Files touched
- `app/data/archive-content.js`
- `STATUS.md`
- `BACKLOG.md`

### Validation
- `node tools/archive-qa.js` → OK, tasks=6000, 1000 per level, 30 placement questions

### Blockers
None.

### Next logical step
- Continue P2 with T-4-011, T-5-011, T-6-011 (z.B. Metrische Raeume / Banachraum, Zustandsraumdarstellung / Regelbarkeit, Monte-Carlo-Simulation).
- Oder wechseln zu P3: Interaktives Visualmodul fuer "Komplexe Zahlen" (Argand-Ebene).

## Last completed task (v1.2.3)
Focused expansion + account-identity update in one iteration:

### Changes in this iteration
- Increased scalable archive volume from 520 to 1.000 tasks per level (`app/data/archive-content.js`), resulting in 6.000 tasks total.
- Switched account registration/login input to email-based identity in `app/index.html`.
- Added email format validation and persisted `email` in normalized account records while preserving per-account progress envelopes.
- Updated milestone tracking in `BACKLOG.md`.

### Files touched
- `app/data/archive-content.js`
- `app/index.html`
- `BACKLOG.md`
- `STATUS.md`

### Validation
- `node tools/archive-qa.js` expected and executed after change (see current run output).
- Grep checks for account UI/input and email validation logic in `app/index.html`.

### Blockers
None.

### Next logical step
- Implement real cloud-backed email auth + progress sync (Firebase Auth + Firestore) so accounts work across devices, not just local browser storage.

## Last completed task (v1.2.2)
Third focused L4-L6 archive expansion batch with textbook-style explanations:

### Changes in this iteration
- **T-4-009** (Eigenwertprobleme und charakteristisches Polynom): Full walkthrough — det(A-lambda*I)=0 to eigenvectors via Gaussian elimination; Spur/Determinante Schnellcheck.
- **T-5-009** (Z-Transformation und zeitdiskrete Systeme): Z-transform analogy to Laplace, shift property, unit-circle stability criterion, Ito correction missing from classical calculus.
- **T-6-009** (Stochastische DGL und Ito-Kalkuel): SDE drift+diffusion model, Ito lemma with correction term, classical-calculus reduction check.
- All three tasks follow the same didactic template (Kernidee/Intuition/Schritte/Haeufiger Fehler/Schnellcheck).

### Files touched
- `app/data/archive-content.js`
- `STATUS.md`
- `BACKLOG.md`

### Validation
- `node tools/archive-qa.js` → OK, tasks=3120, 520 per level
- Marker grep confirmed all three new IDs (T-4-009, T-5-009, T-6-009) and didactic structure present

### Blockers
None.

### Next logical step
- Continue L4-L6 expansion with another small batch (T-4-010, T-5-010, T-6-010) covering further university/research topics.
- Or proceed to next open P3 task: Add first interactive visual module for "Komplexe Zahlen" (Argand-Ebene).

## Last completed task (v1.2.2)
Third focused L4-L6 archive expansion batch with textbook-style explanations:

### Changes in this iteration
- **T-4-009** (Eigenwerte und Eigenvektoren): Characteristic polynomial approach, algebraic vs. geometric multiplicity, trace/det Schnellcheck — full Kernidee/Intuition/Schritte/Haeufiger Fehler/Schnellcheck structure.
- **T-5-009** (Z-Transformation diskreter Systeme): Role of the Z-transform for discrete LTI systems, shift property, Uebertragungsfunktion H(z), frequency-response interpretation on the unit circle.
- **T-6-009** (Ito-Lemma und stochastisches Kalkuel): Quadratic variation argument, Ito vs. Stratonovich distinction, worked Schnellcheck with f(X_t)=X_t².
- All three tasks follow the same didactic template as the T-x-007 and T-x-008 batches.

### Files touched
- `app/data/archive-content.js`
- `STATUS.md`
- `BACKLOG.md`

### Validation
- `node tools/archive-qa.js` → OK, tasks=3120, 520 per level, 30 placement questions
- Grep confirmed T-4-009, T-5-009, T-6-009 IDs and all five didactic-structure markers present

### Blockers
None.

### Next logical step
- Continue L4-L6 expansion with T-4-010, T-5-010, T-6-010 (e.g. Lineare Abbildungen / Spektralsatz, Diskrete Fourier-Transformation / FFT, Optimierungsprobleme mit Nebenbedingungen / KKT-Bedingungen).
- Or proceed to next open P3 task: Add first interactive visual module for "Komplexe Zahlen" (Argand-Ebene).

## Last completed task (v1.2.1)
Second focused L4-L6 archive expansion batch with textbook-style explanations:

### Changes in this iteration
- **T-4-008** (Taylorentwicklung von e^x): Taylor series at x=0, infinite convergence radius, full Kernidee/Intuition/Schritte/Haeufiger Fehler/Schnellcheck structure.
- **T-5-008** (Partialbruchzerlegung fuer inverse Laplace-Transformation): Why and how partial fractions are used for inverse Laplace, including Mehrfachpole caution.
- **T-6-008** (Schwache Formulierung und Galerkin-FEM): Full derivation from strong PDE through weak form to Galerkin stiffness matrix.
- All three tasks follow the same didactic template as T-4-007, T-5-007, T-6-007.

### Files touched
- `app/data/archive-content.js`
- `STATUS.md`
- `BACKLOG.md`

### Validation
- `node tools/archive-qa.js` → OK, tasks=3120, 520 per level
- Marker grep confirmed all three new IDs and didactic structure keys present

### Blockers
None.

### Next logical step
- Continue L4-L6 expansion with another small batch (T-4-009, T-5-009, T-6-009) covering topics such as Eigenwertprobleme (L4), Z-Transformation (L5), stochastische DGL / Ito-Kalkuel (L6).
- Or proceed to next open P3 task: Add first interactive visual module for "Komplexe Zahlen" (Argand-Ebene).

## Last completed task (v2.1.0)
L4-L6 Archive-Erweiterung – Batch 2 (9 neue Seed-Tasks):

### Changes in this iteration
- **`app/data/archive-content.js`**: 9 neue Seed-Tasks mit vollständiger Lehrbuch-Didaktik (Kernidee, Intuition, Schritte, Haeufiger Fehler, Schnellcheck).
  - **T-4-008** (Lineare Algebra): Diagonalisierung einer Matrix – Eigenvektorbasis, P^{-1}*A*P
  - **T-4-009** (Komplexe Zahlen): Polarform – Betrag, Argument, Quadrantenkorrektur
  - **T-4-010** (DGL 2. Ordnung): Homogene lineare DGL mit charakteristischem Polynom, Anfangswerte
  - **T-5-008** (Fourier): Fourierreihe Koeffizientenberechnung – a_n, b_n, Orthogonalitaet
  - **T-5-009** (Regelungstechnik): Nyquist-Stabilitaetskriterium – Umwindungen, Z = N + P
  - **T-5-010** (Signalverarbeitung): Shannon-Nyquist Abtasttheorem – f_s >= 2*f_max, Aliasing
  - **T-6-008** (FEM): Schwache Formulierung – Galerkin, Integration by parts, Steifigkeitsmatrix
  - **T-6-009** (Numerik): Explizit vs. implizit bei Waermeleitungsgleichung – CFL-Bedingung, Stabilitaet
  - **T-6-010** (Stochastik): Ito-Lemma auf W_t^2 – stochastische Kettenregel, dt-Korrekturterm
- **Taxonomie**: Sublevel `4.1.1.c` ("Differentialgleichungen mit Anfangswerten") zur L4-Taxonomie hinzugefuegt.
- QA bestanden: 3120 Tasks, 520/Level, OK.

### Files touched
- `app/data/archive-content.js`
- `STATUS.md`, `VERSION.md`, `BACKLOG.md`

## Last completed task (v2.0.0)
Duolingo-style Lernpfad – complete rebuild:

### Changes in this iteration
- **`app/lernpfad.html`** (complete rewrite): Full Duolingo-style gamified skill map.
  - 72 skill nodes: 12 individual topics per level × 6 levels.
  - Level 1 starts at fundamentals (Einmaleins, Addition, Brüche, Dezimalzahlen, …).
  - Winding S-curve layout using `WIND = [8, 28, 50, 70, 50, 28, 8, 28, 50, 70, 50, 28]` % margin-left pattern.
  - Node states: `nd-locked` (dark/no pointer), `nd-active` (bouncing glow animation), `nd-done` (filled color + ✓ badge).
  - XP-based progression: `LVL_XP = [0, 50, 150, 300, 500, 750, 1100]` gates each level.
  - **Account system on-page**: register/login modal directly on the Lernpfad page; no redirect to app required. Writes to same `mathlevel-accounts-v1` localStorage key as the main app.
  - Guest hero shown when not logged in (dimmed map + pulsing "Jetzt starten" CTA).
  - Top bar shows live XP + streak for logged-in user, avatar links to profil.html.
  - Level banners with color-coded XP progress bars per level.

### Files touched
- `app/lernpfad.html`
- `STATUS.md`, `VERSION.md`, `BACKLOG.md`

## Last completed task (v1.9.0)
Achievement modal + Daily Challenge (Tagesaufgabe):

### Changes in this iteration
- **Achievement unlocked modal** (`app/index.html`): Replaces the plain toast for achievement unlocks with a full-screen modal showing the achievement icon (pulsing animation), name, and description. Multiple achievements earned in one session are queued via `achQueue` and shown sequentially after each "Weiter!" click.
- **Daily Challenge / Tagesaufgabe** (`app/index.html`): A highlighted purple/blue card shown above the daily mission bar. One deterministic question per day (derived from the ISO date seed across the exercise pool). Clicking "Jetzt lösen →" loads that question with `⚡ 2× XP` multiplier. On correct answer the bonus XP is awarded, localStorage key `sor-daily-challenge-v1` marks completion, and the card updates to show "✓ Heute erledigt". Resets automatically the next calendar day.

### Files touched
- `app/index.html`
- `STATUS.md`, `VERSION.md`

## Last completed task (v1.8.0)
Level-up celebration modal + perfect lesson bonus:

### Changes in this iteration
- **Level-up modal** (`app/index.html`): When XP crosses a LEVEL_XP_THRESHOLDS boundary mid-session, a full-screen modal fires after the lesson modal closes. Shows the level badge (colour-coded, pulsing animation), level name, XP requirement, and a "Weiter machen!" CTA. Multiple level-ups in one session are queued via `pendingLevelUp` and shown sequentially. `checkLevelUp(xpBefore, xpAfter)` scans thresholds at every XP gain.
- **Perfect lesson bonus** (`app/index.html`): A 5/5 lesson awards +20 bonus XP on top of the earned XP. The lesson-complete modal shows a gold gradient "⭐ PERFEKT +20 XP BONUS" badge that animates in. The bonus also feeds into level-up detection.

### Files touched
- `app/index.html`
- `STATUS.md`, `VERSION.md`

## Last completed task (v1.7.0)
Audio feedback, floating XP animation, Streak Freeze item:

### Changes in this iteration
- **Sound effects** (`app/index.html`): Web Audio API (no audio files). Ascending triad (C5-E5-G5) on correct answer, falling buzz on wrong answer. AudioContext created lazily on first interaction — no autoplay policy issues.
- **Floating +XP animation**: When answering correctly, a gold "+N XP" text spawns near the XP bar and floats upward with a fade-out CSS animation. CSS `@keyframes floatUp` added.
- **Streak Freeze item**: Costs 100 XP; shown in a widget below the daily mission bar. Stored per account as `streakFreezes` + `streakFreezeUsed`. When the streak would reset (no session yesterday), a freeze is consumed silently and a toast fires instead. Multiple freezes can be stacked. Button disabled when XP < 100.
- Account data model extended: `streakFreezes: 0`, `streakFreezeUsed: null` added to `normalizeAccountRecord()` (migration-safe).

### Files touched
- `app/index.html`
- `STATUS.md`, `BACKLOG.md`, `VERSION.md`

## Last completed task (v1.6.0)
Weekly leaderboard on profile page:

### Changes in this iteration
- **`app/profil.html`**: Added weekly leaderboard widget between the XP chart and level-progress sections.
  - Reads all accounts from `mathlevel-accounts-v1` localStorage key
  - Ranks entries by current ISO week's XP (descending), top 10 shown
  - Medals 🥇🥈🥉 for top 3, numeric rank for positions 4–10
  - Logged-in user's row has a gold border + "(du)" label
  - "Nur du" fallback message when only one account exists on the device
  - Uses existing `getIsoWeekKey()` helper and `ACCOUNT_STORE_KEY` constant — no duplication

### Files touched
- `app/profil.html`
- `STATUS.md`, `BACKLOG.md`, `VERSION.md`

## Last completed task (v1.5.0)
Exercise pool expansion + lesson star rating:

### Changes in this iteration
- **`app/index.html`**: Added 5 new questions per level (30 total, L1–L6), bringing each level from 7 to 12 questions. Prevents repeat questions within a 5-question lesson session.
  - L1 (Grundlagen): Pythagoras, Dreisatz auto speed, Bruch-Division, Prozent-Steigerung, Rechteck-Umfang
  - L2 (Aufbauwissen): cos(60°), Gleichungssystem, Parabel-Scheitelpunkt, negative Potenzen, Bruchgleichung
  - L3 (Vertiefung): Binomialverteilung, Kettenregel, Substitutionsintegral, Kreuzprodukt-Betrag, bedingte Wahrscheinlichkeit
  - L4 (Uni-Grundlagen): Taylor-Reihe, DGL 2. Ordnung, Euler-Formel, Eigenwerte Diagonalmatrix, harmonische Reihe
  - L5 (Angewandte Mathe): Parseval, Heaviside-Laplace, Gütefaktor Q, I-Anteil PID, Hermite-Symmetrie
  - L6 (Forschung): Ito-Formel, FDM zweite Ableitung, Wellengleichung, FEM-Formfunktionen, konvexe Optimierung
- **Lesson complete modal**: Added 1–3 star rating. 5/5 = 3 Sterne, 4/5 = 2 Sterne, ≤3/5 = 1 Stern. Stars render as gold filled / dimmed empty using CSS classes.

### Files touched
- `app/index.html`
- `STATUS.md`, `BACKLOG.md`, `VERSION.md`

## Last completed task (v1.4.0)
Lernpfad – Duolingo-style visual skill map:

### Changes in this iteration
- **`app/lernpfad.html`** (new): Full visual learning path page. Vertical layout with a colour-coded spine line connecting 6 level chapters. Each chapter shows: colour-coded dot + level badge, title, subtitle, XP progress bar, topic nodes (clickable when unlocked, dimmed when locked), and a "Lektion starten" CTA button. Reads XP from localStorage – locked levels shown at 55% opacity with lock icon + XP requirement. Topic nodes deep-link directly into `app/index.html?level=X&topic=Y`. Overview bar at top shows total XP, levels unlocked, and streak. Guest note shown when no account found.
- **`app/index.html`** header: Logo is now a link to lernpfad.html; added a small "🗺 Pfad" navigation button.
- **`app/profil.html`** header: Added "🗺 Lernpfad" button alongside the back button.

### Files touched
- `app/lernpfad.html` (new)
- `app/index.html`
- `app/profil.html`
- `STATUS.md`, `BACKLOG.md`, `VERSION.md`

## Last completed task (v1.3.0)
Argand-Ebene interactive visual + Lesson session flow:

### Changes in this iteration
- **Argand-Ebene visual** (`app/lernarchiv.html`): Interactive complex number plane. Two sliders (Re, Im from −5 to 5, step 0.5). SVG renders z (gold), z* conjugate (blue), |z| modulus line (red dashed), angle arc, projection dashes, and grid. Live metrics: z, z*, |z|, arg(z)°. Button to set archive filter to "Komplexe Zahlen / Level 4".
- **Argand teaser on landing page** (`index.html`): Added a second archive-note card alongside the Pythagoras teaser. Search index updated with Argand keywords.
- **Lesson session flow** (`app/index.html`): Exercises are now grouped into lessons of 5 questions. A progress bar in the exercise card header shows 1/5 → 5/5. After answering the 5th question, a modal ("Lektion abgeschlossen!") shows XP earned in this lesson, correct/5, and streak. Two buttons: "Nächste Lektion →" starts a fresh 5-question session; "Pause einlegen" closes the modal. Lesson state resets on level/topic change and on login.

### Files touched
- `app/lernarchiv.html`
- `app/index.html`
- `index.html`
- `STATUS.md`
- `BACKLOG.md`
- `VERSION.md`

## Last completed task (v1.2.0)
Account system overhaul + Duolingo-like gamification foundation:

### Changes in this iteration
- **Fixed critical init bug**: `loadAccountStore()` and `bindAccountEvents()` were never called on page load — accounts did not persist across reloads. Fixed.
- **Hearts/Lives system**: 5 hearts per account, displayed in the app header. Lose 1 heart on wrong answer, refill automatically (1 heart per 30 min). Stored per account in localStorage.
- **Account panel overhaul**: Two-state UI — when logged in shows avatar + username + Profil link + Abmelden; when logged out shows tabbed Anmelden/Registrieren form with Enter-key support.
- **Avatar system**: Each account gets an initial-based avatar with a deterministic color from the username. Shown in account panel and on the profile page.
- **Account data model extended**: `avatarColor`, `createdAt`, `hearts`, `heartsLastRefill` added to every account record. Migration-safe via `normalizeAccountRecord`.
- **Daily mission widget**: Persistent progress bar in the app showing today's answered count vs. daily goal (5 Aufgaben). Updates live after each answer.
- **Activated achievements**: `daily_goal` (5 tasks in one day) and `precision_3` (3 correct in a row) are now live — previously placeholders. Added `consecutiveCorrect` to state, resets on wrong answer.
- **Profile page** (`app/profil.html`): Standalone page showing avatar, key stats (XP, streak, accuracy, correct answers, hearts), full achievement grid, activity heatmap (last 28 days), weekly XP bar chart (last 8 weeks), and per-level XP progress bars. Reads directly from localStorage.

### Files touched
- `app/index.html`
- `app/profil.html` (new file)
- `STATUS.md`
- `BACKLOG.md`
- `VERSION.md`

## Last completed task
Completed the highest-priority open P1 item by refining the homepage video block into a clean section with direct links to existing YouTube videos:
- replaced generic channel links in the "Neueste Videos" cards with concrete video URLs where available
- kept the third card as a direct channel-videos overview entry for broader browsing
- preserved the established visual style and existing section layout

## Last validation
- `rg -n -F "https://youtu.be/4MfNDj7GfQ8" index.html`
- `rg -n -F "https://youtu.be/3n05QLJ-u4E" index.html`
- `rg -n -F "https://www.youtube.com/@Second-OrderResonance/videos" index.html`
- manual section inspection in `index.html` to verify:
  - video section structure and styling remain unchanged
  - cards now point to direct existing videos + channel videos overview
  - copy still matches the site tone and educational framing

## Files touched in last task
## Previous completed task
Worked on the next highest-priority open P2 task:
- started the first focused L4-L6 archive expansion batch with textbook-style explanations

Implementation details:
- added three new seed tasks in `app/data/archive-content.js`:
  - `T-4-007` (Analysis I: geometric series convergence and sum)
  - `T-5-007` (Laplace use in linear initial value problems)
  - `T-6-007` (consistency-stability-convergence in numerical simulation)
- each new explanation follows the didactic structure from the QA workflow:
  - `Kernidee`, `Intuition`, `Schritte`, `Haeufiger Fehler`, `Schnellcheck`
- this raises pedagogical depth for L4-L6 without changing site design or inflating scope

## Last validation
- marker checks:
  - `rg -n "id: \"T-4-007\"|id: \"T-5-007\"|id: \"T-6-007\"|Kernidee:|Haeufiger Fehler:|Schnellcheck:" app/data/archive-content.js`
- runtime seed checks:
  - Node VM check confirms `T-4-007`, `T-5-007`, `T-6-007` exist in built archive tasks and contain the didactic markers
- marker checks:
  - `rg -n "Expand L4-L6 archive slices" BACKLOG.md`
- archive data integrity check:
  - `node tools/archive-qa.js`
  - `OK: archive QA passed`
  - `tasks=3000`
  - `perLevel={"1":500,"2":500,"3":500,"4":500,"5":500,"6":500}`
  - `placementQuestions=30`

## Files touched in last task
- `app/data/archive-content.js`
Completed the user-requested landing page utility additions in `index.html`:
- Added a global quick-search hub that searches website sections, archive levels/sublevels, and archive topics from the shared archive data model.
- Added an external quick-submit suggestion form for new task ideas with title, level 1-6 categorization, topic, detailed description, optional contact address, and screenshot preview.
- Implemented a no-backend first flow: the page copies the structured suggestion text, opens a mail draft, and uses the native share sheet with attached image when browser support exists.
- Kept the implementation focused to one page (`index.html`) and aligned with the current SOR design language.

## Last validation
- `rg -n "globalSearchInput|globalSearchResults|suggestionForm|suggestScreenshot|suggestionPreview|SOR_ARCHIVE|buildSearchEntries|navigator.share|mailto:" index.html -S`
- Inline script syntax check via Node on `index.html`
- `node tools/archive-qa.js`
- QA result:
  - tasks: 3120
  - placement questions: 30
  - level distribution: 520 tasks for each level 1-6
  - overall result: OK
- Static diff review confirmed the change stays focused on one landing-page search/suggestion enhancement plus run documentation.

## Files touched in last task
- `index.html`
- `index.html`
- `BACKLOG.md`
- `STATUS.md`
- `VERSION.md`

## Blockers
None.

## Next logical step
Execute the remaining open P1 task:
- check for any residual 5-level references and migrate them consistently to the mandatory 6-level system across UI text and data structures.
Start the next highest-priority open P2 task:
- continue L4-L6 archive expansion with the next small batch of textbook-style tasks and explanations aligned to a higher mathematics textbook and workbook.
Continue with the next highest-priority open tasks now queued after this run:
1. Add first interactive visual module for "Komplexe Zahlen" (Argand-Ebene) in website + archive context.
2. Prepare local progress architecture for future XP and streak systems.
3. Add daily streak system to archive and placement journey (local first, backend-ready later).
4. Add achievement placeholder architecture without overbuilding.
5. Define content QA workflow and authoring guidelines for scaling to 30.000 tasks.
