# BACKLOG

## Strategische Produktziele
- Duolingo-aehnliche Lernreise fuer Mathe und Physik, aber im Second-Order-Resonance-Stil statt als Kopie
- Eigene SOR-Accounts auf Website und spaeter in iOS/Android-App
- Zunaechst kostenloses Kernprodukt, spaeter optional kleine Premium-Stufe bei genug Nachfrage

## Archiv Zielbild
- 5.000 Aufgaben pro Level (L1-L6)
- 30.000 Aufgaben insgesamt im Archiv
- 30-Fragen-Einstufungstest fuer Level- und Sublevel-Einstieg
- Strategischer Hinweis: Die aktuelle Umsetzung ist ein fruehes, skalierbares Fundament und nicht das finale Archiv.

## Aktueller Meilenstein
- 5.000 Aufgaben pro Level in dieser Iteration
- 30.000 Aufgaben insgesamt aktuell verfuegbar
- L1-L3 Schulabdeckung erweitert bis T-1-042 / T-2-052 / T-3-046
- L4-L6 Ausbau-Batches aktuell erweitert bis T-4-027 / T-5-027 / T-6-027
- Zielstruktur 30.000 Aufgaben insgesamt ist in der skalierbaren Archivgenerierung erreicht

## P1
- [x] v3.9.0: teacher feedback: number range grades 1 to 4, halbschriftlich rechnen, grade 13 (G9, LehrplanPLUS Bayern), less text in grades 1 and 2, practice page split into Grundschule / Klasse 5–13 / Studium, broken tile in the course plan
- [x] v4.1.0: history section with 48 chapters, 235 quiz questions, six games and timeline
- [x] v4.2.0: start without email, classes across devices, German, English, own study lists, overlap fixes
- [ ] Owner: run `supabase/klassen.sql` (docs/supabase-setup.md, step 8) before v4.2.0 goes live
- [ ] Final test per topic with a trophy (ten mixed tasks, no hints)
- [ ] Have a German and an English teacher review `app/data/deutsch.js` and `app/data/englisch.js`
- [ ] Have a history teacher review the 48 chapters (start with grade 9 and Israel/Palestine)
- [ ] Close the three older CodeQL alerts in `pruefung.html` (checked for v4.2.0: typed answers are escaped before output, so they look like false positives) and the one in `lernpfad.html`
- [x] v4.0.0: subjects geography, chemistry and history with 14 games, audit of all pages, menu button on small phones
- [x] Correct outdated statements on `schulen.html` and `lehrer.html` ("no server", data processing agreement not needed yet): online accounts run on Supabase since v3.6.0
- [x] v3.8.0: account required for solving tasks, 3-task trial without account, exams only with account, previews stay visible
- [x] v3.7.0: header CTA no longer cut off, level topic chips link to practice, optional working and sketch pad with model-solution compare and self-assessment on all exercise pages
- [x] v3.2.0: ten courses along the mechanical engineering study plan incl. chemistry and HM 1–3, exam trainer Bavaria (Quali, Mittlere Reife, Abitur), installable offline web app, LinkedIn link
- [x] v3.1.0: stacked integral limits, six foundation courses with 36 lessons (TM 1, TM 2, transformation matrices, PID, thermodynamics, statistics), Physics & Engineering practice area, English version with DE/EN switcher
- [x] v3.0.0: exercise engine with 93 verified generators for all 84 topics, practice player, accounts with roles, rewards, teacher dashboard, 3D lab, self-hosted assets, school and privacy pages
- [ ] Owner: add postal address to the Impressum and have `datenschutz.html` legally reviewed before offering the site to schools
- [x] Class sync so join codes work across devices (v4.2.0, `sor-class.js` and `supabase/klassen.sql`)
- [x] Make the Lernpfad archive-driven with 6 stages, sections, lessons, and 80%-completion unlock feedback
- [x] Make the public homepage open with the Lernstrasse as the primary first-viewport entry
- [x] Constrain Lernstrasse lessons to exact archive level/sublevel/topic tasks and add section tests
- [x] Build a curriculum coverage matrix for Klasse 1-12 and map every topic to L1-L3 archive sections (v2.6.0: `app/data/coverage-matrix.js`, `tools/coverage-qa.js`, `docs/coverage-matrix.md`)
- [x] Build an engineering mathematics coverage matrix through Master level and map it to L4-L5 sections (v2.6.0, gleiche Dateien)
- [ ] Expand L6 research topics with number theory, Riemann-Hypothese, modern simulation, optimization, and open-problem context
- [ ] Fill L4-L5 sections that exist in the taxonomy but have no directly assigned tasks (23 of 34 engineering topics are "ohne Aufgaben" in `docs/coverage-matrix.md`; L4/L5 tasks currently sit on only a few sublevels such as 4.1.1.a, 4.1.1.b, 5.1.1.a, 5.1.1.b)
- [x] Add an Archiv section to the website
- [x] Add first archive entries for:
  - Exponentielles Verhalten
  - Gleichungen loesen und umstellen
- [x] Introduce scalable archive data model (`id`, `title`, `level`, `sublevel`, `topic`, `tags`, `difficulty`, `question`, `answer`, `explanation`, `type`, `estimatedTime`)
- [x] Add level taxonomy for all 6 levels with hierarchical sublevels
- [x] Add archive UI with level/sublevel/topic filters, search, and task detail view
- [x] Add 30-question placement test (single-question flow, progress, scoring, level+sublevel estimate)
- [x] Show transparent archive progress (current task count vs 5.000/level and 30.000 total)
- [x] Expand archive content to 100 tasks per level (600 total) using scalable generation architecture
- [x] Ensure TikTok link is visible in the social/media area
- [x] Add a clean video section linking existing YouTube videos
- [x] Clean up the homepage YouTube section so it shows only the two live videos
- [x] Check whether any old 5-level structure still exists and migrate it consistently to the 6-level system

## P2
- [ ] Study plan "Mathematik" next to "Maschinenbau": Analysis 1–3, Lineare Algebra 1–2, Stochastik, Numerik, with proofs. HM 1–3 covers the calculation part only (teacher feedback, waits for owner decision)
- [x] Read-aloud button for grades 1 and 2 (v4.0.0)
- [ ] Own grade order for Realschule and Mittelschule (LehrplanPLUS)
- [ ] Own archive sections for number range / place value (L1) and rational functions (L3); quotient rule generator for grade 12
- [ ] Serve tasks and solutions only to signed-in users from the backend (Supabase), if the browser-side gate is not enough
- [x] Self-assessment follow-up: "Zum Wiederholen" list on the account page (v4.0.0)
- [ ] Merge or retire the old pages `app/index.html`, `profil.html` and `lernpfad.html`: they repeat newer pages and are German only
- [ ] Geography part 2: rivers, mountains, seas, climate zones, European Union
- [ ] History part 2: picture and map sources, longer texts for grades 11 to 13, exam questions with operators
- [ ] More subjects on `SOR_ROUND`: biology (body, cells), Sachunterricht for grades 1 to 4 (body, animals, traffic, weather)
- [ ] More small lessons for grades 1 to 4, German reading texts with questions, reading aloud for all primary school tasks
- [ ] German as a second language: picture words, simple instructions, hints in further languages
- [ ] English: more topics up to 500 words, recorded or reviewed audio for listening tasks
- [ ] Yearly update of the World Bank figures (`docs/geografie-daten.md`)
- [ ] Add a dedicated FEM topic with generators so the L6 "FEM" chip no longer points to the weak-formulation topic (CM-E-34)
- [ ] Store apps: Trusted Web Activity for the Play Store and a Capacitor shell for iOS (needs developer accounts and signing keys)
- [ ] Courses for the remaining study plan modules: CAD and technical drawing, information technology
- [x] Age-group design (kid, teen, uni), click wave, mascot, maths wonders and map of mathematics (v3.5.0)
- [x] Permanent accounts with Supabase (EU): code, database script and guide (v3.6.0). Activation waits for the owner's project URL and publishable key
- [x] Hover animations for buttons, cards and links, per age group (v3.6.1)
- [ ] Daily challenge, learning journeys on the map, region badges, optional sound, printable worksheets
- [x] Globe of users with voluntary city (v3.6.0)
- [x] School explorables: fractions with pizza and Pythagoras (v3.5.1)
- [ ] More school explorables: derivative as slope, integral as area, probability with dice, linear functions
- [ ] Map of mathematics: add physics places and a guided tour per level
- [ ] Physics 1 to 4: second generator per section (ray constructions, multi-step tasks) and an owner review of the 56 lesson texts
- [x] Higher Mathematics 1 to 3 in textbook order: one lesson and one generator per book chapter (91 chapters, v3.3.0)
- [ ] Higher Mathematics: second generator per chapter for further workbook task types, and an owner review of the 91 lesson texts
- [ ] Exam trainer: Mathematik II/III for the Realschule, open-answer tasks with self-assessment, physics for the Abitur
- [ ] Translate the archive (`app/lernarchiv.html`, `app/data/archive-content.js`), the Lernstraße and the classic app into English, or hide them for English visitors
- [ ] Second batch of physics and engineering courses: electrical engineering basics, fluid mechanics, mechanical vibrations, dynamics (TM 3 kinetics)
- [ ] Course certificates or a course completion badge when all lessons of a course have 2 stars
- [ ] Add 2–3 further generators per school topic (word problems, graph reading) and interactive answer types (drag on number line, plot a point)
- [ ] Printable worksheets with solutions from a seed (`ueben.html` already generates deterministic tasks per seed)
- [ ] Bring the shared header (`sor-nav.js`) and `sor-ui.css` to `app/index.html`, `app/lernpfad.html`, `app/lernarchiv.html`, `app/profil.html`
- [x] Physics topics for the engine: four physics courses along a classic engineering physics syllabus with 56 generators (v3.4.0)
- [ ] Raise distinct base tasks to at least 5 per L1–L3 sublevel (several sublevels such as 3.1.3.b have only one base task repeated as variants), so class-page lessons are varied
- [ ] Improve multiple-choice distractors for non-numeric archive answers (same answer type as the correct option)
- [ ] Add an "Achsen-/Punktsymmetrie" sublevel under L1 (Klasse 6 gap identified in curriculum coverage matrix)
- [ ] Add a dedicated "Dreieckskongruenz" sublevel under L1/L2 (Klasse 7 gap identified in curriculum coverage matrix)
- [ ] Add a dedicated "Zinsrechnung" sublevel under L1 (Klasse 7 gap identified in curriculum coverage matrix)
- [x] Curriculum expansion workstream: raise content depth from 600 to 3.000+ curated tasks while preserving pedagogical quality
- [x] Task generation workstream: add authoring templates + QA pipeline for safe growth toward 5.000 tasks per level
- [x] Expand scalable archive generation to 5.000 tasks per level (30.000 total) with detailed answer variants
- [x] Deep sublevel workstream: expand hierarchical taxonomy (e.g. 1.1.1 -> 1.1.1.a tracks) where pedagogically meaningful
- [x] Connect archive content more clearly with app exercises
- [x] Add level/sublevel deep links and saved filter state in the archive UI
- [x] Improve mobile layout of archive and placement sections after real-device pass
- [x] Add placement result handoff to recommended archive filter preset
- [x] Expand L1-L3 school curriculum coverage batch with broader topics (Arithmetik, Geometrie, Funktionen, Stochastik, Trigonometrie)
- [x] Expand L4-L6 archive slices with textbook-style explanations aligned to a higher mathematics textbook and workbook (small reviewable batches) – Batch 1 (T-4/5/6-007) + Batch 2 (T-4-008/009/010, T-5-008/009/010, T-6-008/009/010)
- [x] Continue L1-L3 school curriculum expansion in small mapped batches – alle Sublevel-Luecken L1/L2/L3 geschlossen (v2.3.0 + v2.4.0)

- [ ] Close content gaps flagged in `docs/coverage-matrix.md`: Muster/Zahlenfolgen (L1), Zinsrechnung (L1/L2), Pyramide/Kegel/Kugel (L2), Hypothesentests (L3), Rechnen in C (L4), Integralsätze Gauß/Stokes (L4), Beobachter/LQR, SVD/Krylov, Optimierung und Variationsrechnung (L5)
- [ ] Add seed tasks for 2.5.2.b Sehnen und Tangenten (section exists, 0 tasks)

## P3
- [x] Add local account creation/login with per-account local progress storage (local-first foundation)
- [x] Prepare local progress architecture for future XP and streak systems
- [x] Add daily streak system to archive and placement journey (local first, backend-ready later)
- [x] Add achievement placeholder architecture without overbuilding
- [x] Define content QA workflow and authoring guidelines for scaling to 30.000 tasks
- [x] Add first interactive visual module for "Satz des Pythagoras" in website + archive context
- [x] Add global search function across website and archive themes
- [x] Add external quick-submit suggestion form for new task ideas with level categorization
- [x] Fix account init bug (loadAccountStore + bindAccountEvents not called on page load)
- [x] Add hearts/lives system (5 hearts, lose on wrong answer, auto-refill every 30 min)
- [x] Overhaul account panel UI (two-state: logged-in card with avatar vs. tabbed login/register form)
- [x] Extend account data model with avatarColor, createdAt, hearts, heartsLastRefill
- [x] Add daily mission widget (progress bar toward 5 Aufgaben/day)
- [x] Activate daily_goal and precision_3 achievements (were placeholders)
- [x] Create profile page (app/profil.html) with stats, heatmap, weekly XP chart, level progress
- [x] Add first interactive visual module for "Komplexe Zahlen" (Argand-Ebene) in website + archive context
- [x] Add lesson session flow to app (5-question lessons, lesson-complete modal with XP/stats, Nächste Lektion button)
- [x] Migrate local account registration/login to email-based identity with per-email progress storage
- [x] Replace ae/oe/ue/ss transliterations and double-encoded UTF-8 with correct German spelling across site and archive (v2.6.0)
- [x] Add homepage Labor: interactive 3D solids of revolution (Kegel, Paraboloid, Vase, Gabriels Horn) with live volume/surface values (v2.6.0)
- [x] Add homepage Lehrplan-Kompass (Klasse 1-12 and study phases -> topics -> archive deep links) driven by the coverage matrix (v2.6.0)
- [x] Add mobile navigation menu, scroll progress, active-section nav state, and fix footer contact link (v2.6.0)
- [x] Add class pages (`app/klasse.html`) with topic overview, animated illustration, core formula and direct 5-question practice per topic (v2.7.0)
- [x] Declutter the archive: hide generated variants by default, clean variant noise from task texts, fold taxonomy and level progress (v2.7.0)
- [ ] Embed the solids-of-revolution module in `app/lernarchiv.html` next to Pythagoras and Argand (reuse `app/modules/solids-lab.js`)
- [ ] Bring the v2.6 navigation (mobile menu, focus styles) and editorial accents to the app pages for a consistent look
- [ ] Confirm the canonical domain: `CNAME` says secondorderresonance.de, older meta tags used second-order-resonance.de

## P4
- [x] Define Duolingo-ähnliche guided learning journey and mission-map UX for web/app while preserving SOR identity
- [x] Create visual Lernpfad page (app/lernpfad.html) with skill map, level chapters, topic nodes, XP progress
- [x] Rebuild Lernpfad as full Duolingo-style gamified skill map: 72 nodes (12/level), winding path, on-page account modal, XP-gated progression, guest hero
- [x] Expand exercise pool to 12 questions per level (72 total) to prevent in-lesson repetition
- [x] Add 1-3 star rating to lesson complete modal based on accuracy (5/5=3★, 4/5=2★, ≤3/5=1★)
- [ ] Cloud-Sync für SOR-Accounts (Firebase Auth + Firestore, backend-ready architecture exists; storage adapter in `app/modules/sor-core.js` is the integration point)
- [x] Define free-first monetization path with optional small premium tier later
- [x] Define SOR account and sync architecture for future iOS/Android app login
- [x] Plan mobile app MVP (iOS/Android) with daily Mathe- und Physikaufgaben linked to SOR account
- [x] Add backend/moderation pipeline for external task suggestions after validating demand
- [x] Add backend admin registration visibility foundation for registered account emails
- [x] Weekly leaderboard (ISO week XP ranking, local-first display, ready for backend sync)

