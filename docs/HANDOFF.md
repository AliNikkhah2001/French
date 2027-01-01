# Handoff: Le Petit Français (French learning app)

Written 17 Dec 2026 (Asia/Tehran) so another agent can continue this work. Ali asked for one file with every plan, rule, lesson detail, drill plan, to-do and skill (Dec 17).

**State at writing:** PRs #10 and #11 are both merged into main. #11 was merged on 13 Dec 2026 at 10:35 Tehran time. This doc was written from main at d589080, the merge of #11, so it matches the current code.

**Honesty rule for this file:** every fact comes from the repo, the plan Page or earlier build runs. Anything not checked is marked **unverified**.

Plan Page (sections 1–17): https://cursor.com/canvas/store-a738d6cc-6a76-4187-be3e-f64709920e7b/8f39f6d1-8835-43e4-99b7-457cc72f4a84

---

## Contents
1. Project overview
2. Architecture, folder map, build, test and CI
3. Standing rules
4. Decisions and rejected options, with dates
5. Full course plan: Units 1–30, concept tags, Learn chapters
6. Story, listening sets and reading texts
7. Drill and game modes, built and planned; listening/reading question types
8. Current state and test status
9. Prioritized backlog
10. Skills and workflows for the next agent
11. Sources and licensing
12. PR history

---

## 1. Project overview

- **What it is:** « Le Petit Français », a static, offline-capable PWA for learning French at A1–A2. It is built for Ali's phone, at 390×844. Ali is taking Français A1-1 and wrote his own class guide (guide v3).
- **Live site:** https://alinikkhah2001.github.io/French/. GitHub Pages deploys **only from main**, through .github/workflows/deploy-pages.yml. Pull requests run the build job only; the deploy job is skipped on pull_request.
- **Repo:** https://github.com/AliNikkhah2001/French.git, checked out on Ali's Mac at /Users/alinikkhah/Documents/05 Projects/Personal/French.
- **Current UI (since v7, merged in #11):** seven bottom tabs plus ⚙️ Réglages in the header.

| Tab | Module | What it holds |
|---|---|---|
| 🧭 Parcours | assets/course/engine.js | The Duolingo-style path: units, lessons, sprints, stories, checkpoints/Boss, daily sprint and streak |
| 🎓 Apprendre | assets/v6/learn.js | The class guide taught step by step, one chapter per unit, with ungraded practice after each part |
| 🎧 Écouter | assets/v7/ecouter.js | Listening: the shared story card, then « Pratique libre » sets, the segment player, and a Duolingo link card |
| 📖 Lire | assets/v7/lire.js | Reading: the shared story card, then « Lecture libre » texts, read paragraph by paragraph |
| 🔤 Mots | assets/v6/mots.js | Dictionary (dict.json) and the flashcard deck (lpf-deck-v1) |
| ⚡ Défis | assets/course/challenges.js | Match Madness, Mistake Blitz, Combo Run, Corrige l'erreur, daily sprint, Mes points faibles / Mini-leçons |
| 📈 Progrès | assets/v6/progres.js | Real stats: lessons, memory states, deck, concepts, accuracy, frequency coverage, and Écouter/Lire stats |
| ⚙️ Réglages | assets/app.js | Theme, slow speech, speaking on/off, export/import of progress, and « Crédits et licences » (openCredits in assets/v7/common.js) |

---

## 2. Architecture, folder map, build, test and CI

### Folder map
- index.html: the app shell with the seven views and the tab bar (class "v6-tabbar tabs-7").
- assets/app.js: router and tab mounting (TABS lists the seven tabs), and Réglages.
- assets/speech.js: French speech. It never falls back to an English voice.
- assets/sw.js: the service worker, cache atelier-francais-v22. It precaches the app, the v7 files, listen.json, read.json and textdict.json. **Story audio (assets/audio/story/) is not precached.**
- assets/course/: the v4/v5 lesson engine.
  - content.js: Units 1–4 and the combined COURSE export.
  - content-5-8.js: Units 5–8.
  - generator.js: builds exercises.
  - composer.js: mixes new items, mistakes and known items.
  - srs.js: memory, lpf-srs-v2.
  - concepts.js: concept tags, teaching cards, FIXES sentences and the §21.2 seeds.
  - challenges.js: Défis modes and Boss.
  - errors.js: error log.
  - conjugation.js, fr-numbers.js, fr-time.js: rule generators.
  - text.js: normalisation and tokens.
  - course.css.
- assets/v6/: learn.js, mots.js, progres.js, util.js, v6.css.
- assets/v7/: common.js (word taps, word sheet, question renderer, credits, story card), ecouter.js, lire.js, v7.css.
- assets/data/:
  - dict.json: Mots, 1,197 words.
  - learn.json: 17 Learn chapters.
  - listen.json: 20 listening sets, 158 segments.
  - read.json: 5 reading texts and the stories list.
  - textdict.json: extra forms so every Écouter/Lire word is tappable offline.
- assets/audio/: tatoeba/ (6.3 MB), librivox/ (712 KB), story/ (1.7 MB).
- content/: Markdown lessons used by the older library build: classe (24), suite (30), edito-* files, paths.json. See the backlog note on the old pipeline.
- data/: fr_50k.txt (frequency list), vocab/, cahier-a1/, edito-a1/.
- scripts/:
  - build-content.mjs: builds dist/.
  - generate-cahier-lessons.mjs and build-v3-lessons.py: lesson generators.
  - build-dictionary.mjs and build-learn.mjs.
  - validate-course.mjs, test-course.mjs, test-progress.mjs.
  - e2e-course.mjs, e2e-contrast.mjs, contrast-lib.mjs.
  - serve.mjs: serves dist/ on port 8000.
  - make-icons.py.
- scripts/v7/:
  - build_listen.py: Tatoeba; --nc builds the CC BY-NC sets.
  - build_librivox.py: fables.
  - build_story.py: the Chaperon story.
  - assemble_listen.py: merges the caches into listen.json.
  - build-textdict.mjs.
  - validate-v7.mjs.
- .v4-logs/: local build caches and logs. Gitignored.
- legacy-content/: an archive of old files from git history, committed and kept out of dist. **Leave it alone** (see rules).
- docs/: SOURCES.md, content-format.md, user-test-report.md, semester-a1/.
- THIRD_PARTY_NOTICES.md and SOURCES.md: credits.

### Browser storage keys (localStorage / sessionStorage)
- lpf-course-v4: path progress.
- lpf-srs-v2: memory. seg:<id> and read:<id> keys are listening and reading misses.
- lpf-deck-v1: flashcard deck.
- lpf-listen-v1: listening and reading log, with sets, texts, answers, right and secs.
- lpf-taps-v1: word tap counts. The second tap adds the word to the deck.
- lpf-listen-tier and lpf-listen-rate: player preferences.
- lpf-best-v1: challenge bests.
- lpf-errors-v1 and lpf-patterns-v1: mistakes and patterns.
- lpf-sessions-v1, lpf-learn-v1, lpf-wikt-cache-v1: sessions, Learn progress, Wiktionary cache.
- sessionStorage lpf-open: hands a story chapter from one tab to the other.
- Older keys still present: lpf-srs-v1, atelier-wordlist-v1, atelier-activity-v1.

### Commands (run on Ali's Mac, in the repo root)
| Command | Purpose |
|---|---|
| npm run build | generate-cahier-lessons → build-v3-lessons.py → build-content.mjs, which writes dist/. build-v3-lessons.py looks for the guide at ~/Documents/01 Education/Languages/French/guide-francais-a1-1-v3.tex, or sources/guide-francais-a1-1-v3.tex, or $GUIDE_V3_TEX. If none exists it keeps the committed lessons, so CI passes. Before this fix it pointed at a /home/ubuntu path. |
| node scripts/build-content.mjs | Rebuild dist/ only |
| npm run dev | Serve dist/ (scripts/serve.mjs) |
| node scripts/validate-course.mjs | Course validator, rules R1–R8 |
| npm run validate:v7 | validate-v7.mjs plus build-textdict.mjs --check |
| node scripts/test-progress.mjs | Unlock, mistakes, French voice |
| node --test scripts/test-course.mjs | Numbers, verbs, SRS, generator |
| PLAYWRIGHT_BROWSERS_PATH=0 node scripts/e2e-course.mjs "../French-shots/v7" | End-to-end run at 390×844. It serves dist/ on port 8765, so build first. It falls back to the installed Google Chrome. |
| PLAYWRIGHT_BROWSERS_PATH=0 node scripts/e2e-contrast.mjs "../French-shots/v7" | WCAG AA scan in 4 theme scenarios, port 8766 |
| git -c http.postBuffer=524288000 push | Needed for large pushes; plain pushes failed with HTTP 400 |

### CI (.github/workflows/deploy-pages.yml)
Runs on pushes to main and on pull requests to main, in this order:
1. test-progress
2. test-course
3. validate-course
4. validate-v7 and textdict --check
5. build-content.mjs (BUILD_COPY_LIBRARY=1)
6. build-content.mjs --check

On main only, it then uploads and deploys dist/ to Pages. The e2e and contrast checks are **not** in CI; run them locally.

### Content pipeline
- **Course:** hand-written data in assets/course/content*.js. Exercises are generated at run time by generator.js and composer.js.
- **Learn:** scripts/build-learn.mjs reads guide v3 .tex and writes learn.json. It drops Édito boxes, class photos and source lines.
- **Dictionary:** scripts/build-dictionary.mjs writes dict.json from Lexique 3.83, fr/en Wiktionary and course glosses.
- **Listening:**
  - build_listen.py (Tatoeba, and --nc) writes .v4-logs/cache/tatoeba/listen_tatoeba*.json.
  - build_librivox.py and build_story.py write their caches.
  - assemble_listen.py merges everything into listen.json.
  - build-textdict.mjs writes textdict.json.
- **Reading:** read.json is written and edited by hand, with adapted texts.

### Validators
- **validate-course.mjs:**
  - R1 no meta questions; R2 French content; R3 allowed types only, no free typing; R4 clean tiles, no speaker labels.
  - R5 exactly one right answer, unique options, no distractor tile that is also accepted; R6 only introduced material; R7 sound glosses; R8 alternates accepted.
  - Lesson shape: 12–20 exercises, at most 10 new items, listening present, coverage.
  - It also checks the composer, challenges, concepts and SRS.
- **validate-v7.mjs:**
  - Segment length: A1 4–8 s, A2 6–12 s, B1 6–15 s, hard cap 15 s with 0.35 s slack. The audio file must exist.
  - Only French segments carry questions.
  - Every credit has an allowed licence: public domain, CC0, CC BY, CC BY-SA, and CC BY-NC (allowed since Ali approved it on 13 Dec).
  - Questions are tap-only and of a known type, with one right answer and distinct options. The evidence must be in the transcript. A1 questions need an English hint.
  - Lire paragraphs have tap-only questions, and texts carry a credit and licence.
- **build-textdict.mjs --check:** every word form in Écouter/Lire resolves offline.

---

## 3. Standing rules

### Content and pedagogy
1. **Tap-only answers.** No free typing judged by exact string match. No meta questions about lesson titles, unit names, headings or app sections. Tiles are words only: no speaker labels, colons or punctuation as tiles. Exactly one correct option, and alternates are accepted.
2. **Real fr-FR pronunciation.** Speech uses French voices only and never falls back to English (assets/speech.js).
3. **Human recordings only for listening (Écouter). No TTS.** Ali decided this on 13 Dec.
4. **Open licences with credits.**
   - Every source is credited in the app's credits screen and in THIRD_PARTY_NOTICES.md.
   - **Tatoeba CC BY-NC audio is OK because the app is personal.** Ali approved this on 13 Dec at 09:24.
   - **Never copy Édito text.** Édito may appear only as chapter references.
5. **Glosses are in English:** short English meanings, never the French repeated and never a reply.
6. **WCAG AA in light and dark mode,** checked by scripts/e2e-contrast.mjs. New styles use only the existing colour tokens.
7. **Hearts only in Combo Run and Boss.** Lessons have no lives.
8. **Strict unlocking, with a checkpoint skip at 80%.** Speaking exercises are **on by default**, with a « Pas maintenant » skip.
9. **Leave legacy-content/ alone.** Don't edit, move, audit or delete it. Ali handles the legal side himself. Don't rewrite git history or delete branches.
10. **No shaming the beginner level.** Encouraging tone; rest is never shamed.

### Process
11. **Work locally on Ali's Mac only** (machineId 64ffec25-fa28-4043-b81f-1ecc59f1e8de). Never run code or repo work on the box or a cloud agent (Ali, 12 Dec).
12. **Research and plan first, and get Ali's approval** before implementing.
13. **Branch, then open a PR. Ali merges.** Never merge, never push to main directly.
14. **Finish fast, in small chunks.** Commit and push after each chunk, because agent runs are cut at about 45 minutes.
15. Never touch the leaked token file in ~/agent-tools, and never touch Ali's personal files outside the repo. Never send messages on Ali's behalf.

---

## 4. Decisions and rejected options, with dates

| Date | Decision | Notes / rejected alternatives |
|---|---|---|
| 12 Dec 2026 | **v4 fresh start** (PR #6): new lesson engine, path, sessions, sprints, checkpoints, Units 1–4, tap-only practice | The old Suite lessons 31–100 were dropped as duplicates. Free typing, meta grammar questions and punctuation tiles were removed (plan §1). |
| 12 Dec 2026 | Work only on Ali's Mac; plan first and get approval | Box runs and cloud agents rejected (Ali, 12 Dec). |
| 12–13 Dec 2026 | Phase 2 (PR #7): SRS v2, composer, concept tags, teaching cards, challenges, Units 5–8 | |
| 13 Dec 2026 | Theme contrast fix (PR #8): one colour token set, WCAG AA check | |
| 13 Dec 2026 | **v6 restructure** (PR #9, shipped to main by PR #10): tabs Parcours / Apprendre / Mots / Défis / Progrès, plus Réglages | The old Accueil, Bibliothèque, PDF reader, old Progrès dashboard and old practice views were removed (plan §16). PR #9 had been merged only into fix-theme-contrast, so PR #10 brought v6 to main. |
| 13 Dec 2026 | **Seven tabs:** Parcours · Apprendre · Écouter · Lire · Mots · Défis · Progrès, plus ⚙️ Réglages (option B) | Options A (five tabs, Défis inside Parcours, Progrès in the header) and C (Pratique grouping Écouter, Lire and Défis) were rejected. |
| 13 Dec 2026 | **Listening uses real human recordings only, no TTS** | **Piper TTS rejected** by Ali, even though plan §17 had proposed it for A1/A2 dialogues. |
| 13 Dec 2026 | Sources: Tatoeba (per-clip licence), LibriVox | Common Voice is CC0 but gated (about 28 GB, sign-in), so not used. Lingua Libre has single words only, so not used. |
| 13 Dec 2026 | **Clip tiers:** A1 4–8 s, A2 6–12 s, hard cap 15 s. The story clips are B1, 6–15 s. | A single standard length for everything was not chosen. |
| 13 Dec 2026 | **A1 questions in French with a short English hint** | French-only at A1 not chosen. |
| 13 Dec 2026 | **Duolingo podcast: a link card only** (https://podcast.duolingo.com/french) | No open licence, so no embedding, copying or hosting. The personal local import was not built. |
| 13 Dec 2026 | **Le Petit Prince rejected for copyright** | Still protected in France (about 2033) and the USA (about 2039). |
| 13 Dec 2026 | Lire: adapted Perrault and La Fontaine tales plus Vikidia/Wikimini passages, credited, read paragraph by paragraph | |
| 13 Dec 2026 | Legacy content gathered into legacy-content/ (commit 11e33f6). Then Ali said: zero more time on legacy content. | **History rewrite rejected.** Leave the old Duolingo transcripts and branch alone; no song audit. |
| 13 Dec 2026, 08:06 | **One continuous story across Lire and Écouter**, chapter by chapter, with a real LibriVox recording and Wikisource text, and shared progress | Chosen story: Perrault, *Le Petit Chaperon rouge*. |
| 13 Dec 2026, 09:24 | **Tatoeba CC BY-NC clips approved** for this personal app | Added as 9 extra A1/A2 sets. NC-ND clips are not used. |
| 1 Jan 2027 | **YouTube reels off by default, with a blocked-clip fallback** (PR #46) | YouTube showed "Sign in to confirm you're not a bot" and sign-in loops in the iPhone Home Screen PWA (VPN and Iran IP, isolated PWA cookies, iOS third-party cookie blocking). Google's check cannot be fixed from app code, and YouTube video cannot be re-hosted. If an embed is blocked or never plays, the app hides its overlays and shows a glass card with Next reel, Open in YouTube and Retry, and prefers local reels for the rest of the session. Réglages has a "Show YouTube reels" toggle, off by default. Rejected: a fix that depends on cookies or youtube-nocookie.com. |

---

## 5. Full course plan: Units 1–30, concept tags, Learn chapters

### 5.1 Built path (assets/course/content.js and content-5-8.js): Units 1–8, A1

**Unit 1 · Premiers contacts.** Can do: greet, introduce myself, spell my name, manage in class.
- u1.l1 Saluer et partir
- u1.l2 Demander des nouvelles
- u1.l3 Se présenter
- u1.d1 Sprint : saluer
- u1.l4 Épeler son nom
- u1.l5 En classe
- u1.l6 Histoire : le premier cours
- u1.d2 Sprint : alphabet
- u1.cp Checkpoint : premiers contacts

**Unit 2 · Pays et nationalités.**
- u2.l1 Les pays
- u2.l2 Où vivez-vous ?
- u2.l3 Les nationalités
- u2.d1 Sprint : en, au, aux, à
- u2.l4 D'où et quelles langues
- u2.l5 L'âge
- u2.l6 Histoire : au café des langues
- u2.d2 Sprint : nationalités
- u2.cp Checkpoint

**Unit 3 · Les nombres partout.**
- u3.l1 De 0 à 10
- u3.l2 De 11 à 20
- u3.d1 Sprint : 0–20
- u3.l3 De 21 à 69
- u3.l4 De 70 à 99
- u3.l5 Cent, mille et les années
- u3.d2 Sprint : 21–99
- u3.l6 Histoire : un numéro à noter
- u3.l7 Les prix
- u3.d3 Sprint : téléphone et prix
- u3.cp Checkpoint

**Unit 4 · Mes verbes de base.**
- u4.l1 Le verbe être
- u4.l2 Le verbe avoir
- u4.l3 Le verbe aller
- u4.d1 Sprint : être et avoir
- u4.l4 Le verbe faire
- u4.l5 Prendre et mettre (story node)
- u4.l6 Les verbes en -ER (story node)
- u4.d2 Sprint : verbes en -ER
- u4.l7 Dire non : ne… pas
- u4.d3 Sprint : aller, faire, prendre
- u4.cp Checkpoint

**Unit 5 · Le travail.**
- u5.l1 Les métiers
- u5.l2 Dire sa profession
- u5.d1 Sprint : les métiers
- u5.l3 Les lieux de travail
- u5.l4 Questions sur le travail
- u5.l5 Dire non au travail
- u5.l6 Histoire : au travail
- u5.d2 Sprint : à, dans, chez
- u5.cp Boss : le monde du travail

**Unit 6 · L'heure.**
- u6.l1 Demander l'heure
- u6.l2 Et quart, et demie
- u6.l3 Moins le quart, midi, minuit
- u6.d1 Sprint : l'horloge
- u6.l4 L'heure officielle
- u6.l5 Les moments de la journée
- u6.l6 Histoire : le bus de sept heures
- u6.d2 Sprint : heure officielle
- u6.cp Boss : dire l'heure

**Unit 7 · Jours, mois et dates.**
- u7.l1 Les jours
- u7.l2 Janvier à juin
- u7.l3 Les saisons
- u7.d1 Sprint : jours et mois
- u7.l4 Les dates
- u7.l5 Fêtes et anniversaires
- u7.l6 Histoire : un anniversaire au printemps
- u7.d2 Sprint : les dates
- u7.cp Boss : jours et dates

**Unit 8 · Rendez-vous et sorties.**
- u8.l1 Au secrétariat
- u8.l2 Disponible ?
- u8.l3 Changer un rendez-vous
- u8.d1 Sprint : répondre poliment
- u8.l4 Allô ?
- u8.l5 On sort ?
- u8.l6 Histoire : chez le dentiste
- u8.d2 Sprint : dates et heures
- u8.cp Boss : rendez-vous

Path sprints (drills): greet, letters, class, places, countries, nat, questions, num20, num99, num1000, phone, etreavoir, verbs, er, neg, jobs, workprep, clock, time24, calwords, dates, rdv, datetime.

### 5.2 Gaps in the built units (plan §15, "Units 1–8 as built, and gaps worth filling")
- **U1:** guide §2.3 sounds only partly used. Add a minimal-pair strand (u/ou, le/les). §1.5 picture vocabulary could feed Picture → word.
- **U2:** §3.4 habiter: add a Conjugation wheel round.
- **U3:** complete. Keep 70–99 in the review pool.
- **U4:**
  - §5.7 vouloir/venir forms are missing.
  - §6.5 spelling-change verbs are missing (manger → mangeons, appeler → appelle).
  - §6.6 class questions are missing.
  - Add a lesson « Vouloir, venir et les verbes qui changent ».
- **U5:** §7.5 picture vocabulary not used. « c'est un médecin / il est médecin » needs a teaching card (job-no-article).
- **U6:**
  - 24-hour official time exists; the validator notes « u6.arrive practised in 2 formats ».
  - §8.5 « transformer en question » is thin.
  - The plan listed « L'heure officielle » as missing, but the repo now has u6.l4 L'heure officielle, so this gap looks closed (check before acting).
- **U7:**
  - The lesson title says « Janvier à juin »; check that juillet–décembre are taught.
  - §9.5 Blank 12 (oral) should become speak-it prompts.
  - Date ordinals stay out of questions while guide §23.2 marks them « à vérifier ».
- **U8:** §10.5 Blank 14 (dispo / je ne suis pas disponible) is not used; fold it into « Disponible ? ». §10.6 picture vocabulary unused.

### 5.3 Planned units (plan §15): Units 9–30, not built
Each planned lesson in the plan lists its can-do, new deck words, grammar, situation, guide sections, the question mix for 20 exercises, the review mix, concept tags, story scene, sprint, and a model phrase. Each unit also has its challenges, Boss, Learn chapter and pronunciation focus. Open the plan Page for the full detail.

**Unit 9 · Ma journée (A1).** Guide §11.
- Les actions de la journée
- Je me lève
- Je ne me lève pas tôt
- Faire du sport
- Toujours, souvent, jamais
- Histoire : ma journée typique

**Unit 10 · Famille et objets (A1).** Guide §12.
- Les objets
- C'est à qui ?
- Mon, ma, mes
- Son, sa, ses · notre, votre, leur
- La famille
- Histoire : la photo de famille

**Unit 11 · Projets (A1).** Guide §13, 5.8, 21.1.
- Je vais voyager
- Je ne vais pas…
- Tu vas faire quoi ?
- Ce soir, demain
- Reconnaître le futur
- Histoire : le week-end prochain

**Unit 12 · La météo (A1).** Guide §14, 9.1.
- Quel temps fait-il ?
- Il fait beau
- Il y a du soleil
- Il pleut, il neige
- J'aime l'hiver
- Histoire : quel temps fait-il ?

**Unit 13 · Chez moi (A1).** Guide §15–16.
- Les pièces
- Les meubles
- Il y a / il n'y a pas de
- Où est le chat ?
- Les couleurs
- Où se trouve… ?
- Les tâches ménagères
- Histoires : mon appartement · qui fait quoi ?

**Unit 14 · Transports et voyage (A1).** Guide §17.
- Les transports
- En bus, à pied
- Comment tu vas au travail ?
- À la gare, à l'aéroport
- Au, à la, aux
- Tout droit, à gauche
- Histoire : à la gare

**Unit 15 · Comparer (A1).** Guide §18.
- Plus, moins, aussi … que
- L'accord
- Meilleur, pire, mieux
- Villes et marques
- Plus de, moins de + nom
- Histoire : Téhéran ou Paris ?

**Unit 16 · Au marché et au café (A1).** Guide §19, 4.3, 5.4.
- Fruits et légumes
- Laitiers, féculents, protéines
- Les boissons
- Du, de la, des, pas de
- Un kilo de…
- C'est combien ?
- Histoire : au marché

**Unit 17 · Grande révision A1 (A1).** Guide §20–21.
- Les verbes vus
- La négation
- Les questions
- Articles et contractions
- L'accord
- Prépositions de lieu et de temps
- Politesse et registres
- Corrige l'erreur

**Unit 18 · Au restaurant (A2).**
- La carte
- Je vais prendre…
- L'addition
- Réserver une table
- J'adore, je déteste
- Histoire : au restaurant

**Unit 19 · Vêtements et courses (A2).**
- Les vêtements
- Tailles et pointures
- Ce, cet, cette, ces
- Je peux l'essayer ?
- Trop cher, assez grand
- Histoire : les soldes

**Unit 20 · Corps et santé (A2).**
- Le corps
- J'ai mal à…
- Chez le médecin
- À la pharmacie
- Il faut…
- Histoire : chez le médecin

**Unit 21 · En ville et à l'hôtel (A2).**
- La ville
- Pour aller à… ?
- Tournez à gauche
- Réserver une chambre
- Il y a un problème
- Histoire : à l'hôtel

**Unit 22 · Hier (A2).**
- J'ai parlé
- J'ai fait, j'ai pris
- Je n'ai pas…
- Hier, la semaine dernière
- Tu as fait quoi ?
- Histoire : mon week-end

**Unit 23 · Je suis allé(e) (A2).**
- Je suis allé(e)
- L'accord
- Je me suis levé(e)
- Avoir ou être ?
- Je suis né(e)
- Histoire : le voyage de Léa

**Unit 24 · Souvenirs (A2).**
- Quand j'étais petit(e)
- C'était, il y avait
- Avant, maintenant
- Imparfait ou passé composé ?
- Il faisait froid…
- Histoire : mon enfance à Chiraz

**Unit 25 · Projets et conseils (A2).**
- Je parlerai
- Je serai, j'aurai, j'irai
- Si…, je…
- Fais-le, ne fais pas ça
- Futur proche ou futur simple ?
- Histoire : l'année prochaine

**Unit 26 · Les petits mots (A2).**
- Le, la, les
- Lui, leur
- J'y vais
- J'en veux
- Où va le pronom ?
- Histoire : le cadeau

**Unit 27 · Logement et travail (A2).**
- Les annonces
- Le plus grand
- Depuis, pendant, il y a
- Chercher un travail
- L'entretien
- Histoire : un nouvel appartement

**Unit 28 · Raconter (A2).**
- D'abord, ensuite, enfin
- Parce que, mais, donc
- Qui, que, où
- Ne … jamais, rien, personne, plus
- Raconter un voyage
- Histoire : le voyage raté

**Unit 29 · Communication pratique (A2).**
- Messages et e-mails
- Pourriez-vous… ?
- Inviter, refuser
- À mon avis
- Une réclamation
- Histoire : le groupe de classe

**Unit 30 · Grande révision A2 (A2).**
- Les temps du passé
- Le futur et les conseils
- Les pronoms
- Comparer et décrire
- Corrige l'erreur A2
- Examen blanc DELF A2

Plan totals: Units 9–30 are planned, not built. The plan counts 49 lesson nodes in the built Units 1–8.

Review mix (plan §9 and §15):
- Units 9–16: 40 / 20 / 40.
- A2: 35 / 20 / 45.
- Stories: 25 / 20 / 55.
- Review units: 10 / 40 / 50.

### 5.4 Concept tags
**In assets/course/concepts.js (28):**
- etre-avoir, contraction-a, prep-country, neg-ne-pas, neg-pas-de
- elision, accents-cedilla, tu-vous, num-70-99, num-phone-price
- er-endings, verb-forms, gender-agreement, job-no-article, work-prep
- question-forms, question-words, time-telling, dates, seasons
- presence, rdv-pour, sounds, spelling
- poss-gender, poss-son-sa, comparatif, prep-transport



**Missing (plan §15): 7 tags to add with the Unit 9 build,** each with a teaching card from the guide section listed in plan §11:
- pronominal
- futur-proche
- meteo
- partitive
- prep-place
- adj-colour-agreement
- er-spelling

Plan §11 lists 30 tags in total, including prep-transport, poss-gender, poss-son-sa and comparatif.

### 5.5 Learn chapters (assets/data/learn.json, 17 chapters from guide v3)
1. Premiers contacts (guide Unités 0–2)
2. Pays et nationalités (§3)
3. Les nombres partout (§4)
4. Mes verbes de base (§5–6)
5. Le travail (§7)
6. L'heure (§8)
7. Jours, mois et dates (§9)
8. Rendez-vous et sorties (§10)
9. La routine quotidienne et les verbes pronominaux (§11)
10. Objets, possession, famille (§12)
11. Le futur proche (§13)
12. La météo (§14)
13. La maison, les meubles, les lieux, les couleurs (§15–16)
14. Transports et voyage (§17)
15. Les comparatifs (§18)
16. Les aliments et les partitifs (§19)
17. Grammaire transversale : le résumé des points qui reviennent (§20–21)

Chapters 9–17 teach guide content whose path units (Units 9–17) are not built yet. There are **no A2 Learn chapters** yet.

Learn design (plan §16): a teaching card, then 1–3 practice questions with instant feedback and no score or hearts. It has a top progress bar, resume, and marks the chapter read in the Parcours unit header.

---

## 6. Story, listening sets and reading texts

### 6.1 The shared story: Perrault, « Le Petit Chaperon rouge » (1697)
- **Original text:** Wikisource, « Contes de Perrault (éd. 1902)/Le petit Chaperon rouge », revision 16249393, public domain.
- **Audio:** LibriVox, « Histoires ou Contes du temps passé », section 02, read by **Ezwa**, public domain. Source: https://librivox.org/contes-du-temps-passe-avec-des-moralites-by-charles-perrault/
- **Alignment:** faster-whisper (small model, local) gives word times. The Wikisource text is aligned onto them with difflib and cut at sentence, dash or semicolon boundaries. 651 of 703 words aligned.
- **Chapters:**
  - Chapter 1 « Le loup dans le bois »: original paragraphs 1–4; Lire chaperon-1 has 5 adapted paragraphs and 10 questions; Écouter story-chaperon-1 has 9 clips (91 s).
  - Chapter 2 « Chez la mère-grand »: original paragraphs 5–7; Lire chaperon-2 has 3 adapted paragraphs and 5 questions; Écouter story-chaperon-2 has 12 clips (129 s).
- **Lire flow:** each paragraph is shown with no dictionary, then its questions, then the same paragraph with tappable words, then the next paragraph.
- **Écouter flow:** play a clip (auto-pause at the end, replay, 0.5×/1×/2×), answer one tap question, then see the transcript with tappable words.
- **Shared progress:** the story card (storyCard in assets/v7/common.js, [data-story-card="lire"] and [data-story-card="ecouter"]) shows both tabs' progress per chapter. « Puis l'écouter → » and « ← Le lire d'abord » open the same chapter in the other tab.
- The tale has only enough text for **2 chapters**.

### 6.2 Listening sets (assets/data/listen.json): 20 sets, 158 segments, 1,082 s

| Set ids | Level | Segments | Seconds | Source / voice / licence |
|---|---|---|---|---|
| story-chaperon-1, story-chaperon-2 | B1 | 21 | 220 | LibriVox, Ezwa, public domain |
| tat-a1-1 … tat-a1-4 | A1 | 32 | 153 | Tatoeba, vlecomte, CC BY-SA 4.0 |
| tat-a2-1 … tat-a2-3 | A2 | 24 | 173 | Tatoeba, vlecomte, CC BY-SA 4.0 |
| tat-nc-a1-1 … tat-nc-a1-5 | A1 | 40 | 213 | Tatoeba, Phoenix, CC BY-NC 4.0 (personal use) |
| tat-nc-a2-1 … tat-nc-a2-4 | A2 | 32 | 236 | Tatoeba, Aiji, CC BY-NC 4.0 (personal use) |
| lv-cigale, lv-corbeau | B1 | 9 | 87 | LibriVox, La Fontaine fables, Ezwa, public domain |

- Totals by level: A1 72 segments / 366 s; A2 56 / 409 s; B1 30 / 307 s.
- The NC sets use 216 source clips.
- Tatoeba sentences are CC BY 2.0 FR, and so are their English translations.
- Difficulty tiers in the player pick the question tier (lpf-listen-tier).

### 6.3 Reading texts (assets/data/read.json): 5 texts, 20 paragraphs, 39 questions

| id | Title | Level | Paragraphs | Questions | Credit / licence |
|---|---|---|---|---|---|
| chaperon-1 | Chapitre 1 · Le loup dans le bois | A1–A2 | 5 | 10 | Adaptation of Perrault; original public domain |
| chaperon-2 | Chapitre 2 · Chez la mère-grand | A1–A2 | 3 | 5 | Adaptation of Perrault; original public domain |
| cigale | La Cigale et la Fourmi | A1–A2 | 5 | 10 | Adaptation of La Fontaine; public domain |
| corbeau | Le Corbeau et le Renard | A2 | 4 | 8 | Adaptation of La Fontaine; public domain |
| eiffel | La tour Eiffel | A2 | 3 | 6 | Vikidia revision 2566903, CC BY-SA 3.0 |

---

## 7. Drill and game modes, and question types

### 7.1 Built modes (assets/course/challenges.js MODES, and the path)
| Mode | Mechanics (plan §10 and code) |
|---|---|
| Path sprints (drill nodes) | Timed sprint inside a unit, about 60 s, on the unit's topic |
| Match Madness | 5 pairs on screen, a new pair refills each match. 90 s; a mismatch costs 2 s. Score ×2 after 5 in a row, ×3 after 10. Unlocks after u1.l3. |
| Mistake Blitz | Only items from the mistake queue. 10 items, 8 s each. Offered when the queue has 5 or more items. |
| Combo Run | Endless questions until 3 misses; **3 hearts**. Difficulty rises every 5 right answers. Unlocks at Unit 2. |
| Corrige l'erreur | A sentence with one mistake: tap the wrong word, then tap the fix. 8 sentences, untimed. Unlocks at u4.l7. |
| Boss checkpoint | 25 items; **3 hearts**; pass at 80%. Mixes this unit, its mistakes and older units (plan: 40/30/30). |
| Mini-leçon | A teaching card for a slipped concept tag, then targeted practice |
| Daily sprint | Lives in Défis (v6) |

Checkpoints in Units 1–4 also allow test-out. The e2e checks that passing a checkpoint skips the rest of the unit.

### 7.2 Planned, not built (plan §5 and §10)
| Mode | Mechanics |
|---|---|
| **Ear Sprint** | Audio only. Answer within 3 s after the audio ends. 60 s. 1 point each, bonus for answers under 1.5 s. Starts at Unit 3 (numbers) and grows with every unit. Formats: listen & pick, minimal pairs, keypad, clock. |
| **Speed Sort** | Words drop in one at a time; tap their bucket: le/la, en/au/aux/à, être/avoir, tu/vous, il fait/il y a, du/de la. 45 s. A miss shows the rule line. Per tag, once its lesson is done. |
| **Conjugation Race** | Subject and verb shown, tap the form. Verbs are interleaved once each is stable. 60 s. Separate best per verb set. Planned from Unit 4, lesson 3. |
| **Weekly Grand Quiz** | 30 items from the week's mistakes and due reviews, untimed. Report by tag: what got better, what to watch. After the first full week. |
| **Boss lightning round** | A 30 s timed lightning part inside the Boss. The Boss itself has no overall clock. Whether any lightning part exists in the current Boss code is **unverified**. |
| Clock & Calendar Rush | Hear a time or date, set the clock or tap the day. 60 s. Units 6–7. Clock and calendar exercise types exist; a separate rush mode is not in MODES. |

### 7.3 Lesson question types (plan §4, all tap-based)
Listen & pick, picture → word, match pairs, build the sentence (tiles), listen & build, gap-fill chips, best reply, story/dialogue, sort into buckets, letter tiles, number keypad, clock & calendar, minimal pairs, conjugation wheel, speak it, shadowing, true/false.

### 7.4 Listening and reading question types (IELTS / TOEFL / DELF, tap-only; plan §17)
Rendered by renderQuestion in assets/v7/common.js.
1. **Choose the answer** (choose): DELF style, also IELTS multiple choice. The main format.
2. **Vrai / Faux / On ne sait pas** (tfng): IELTS True/False/Not Given.
3. **Match** (match): IELTS matching.
4. **Fill from a word bank** (gap): IELTS completion, with chips instead of typing.
5. **Label the picture:** IELTS map/diagram labelling, only on our own diagrams. **Not built** (no such type in the renderer).
6. **Put the events in order** (order): sequencing, common in DELF A2.
7. **What would you say back?** (reply): TOEFL « Listen and choose a response ».
8. **Why does the speaker say this? / inference:** TOEFL, tier 3 only. Implementation as a distinct type is **unverified**.
9. **Word in context** (meaning): IELTS/DELF vocabulary.

Other renderer types: heard (which sentence did you hear) and gist.

Tiers: tier 1 uses the easy types, tier 2 match/gap, tier 3 order or exact-sentence variants. English or mixed segments are never quizzed.

---

## 8. Current state and test status (main d589080, checked 17 Dec)
- validate-course: 0 errors. It prints one note: « u6.arrive practised in 2 formats ».
- validate-v7: 0 errors. 20 sets, 158 segments, 1,082 s; 5 texts, 20 paragraphs, 39 questions.
- textdict: 910 word forms, all tappable offline (last check on 13 Dec).
- test-progress: 13 checks passed. test-course: 15 passed, 0 failed.
- Contrast: 274 screens, 8,032 text elements, 4 theme scenarios, all WCAG AA (13 Dec, after the NC sets).
- e2e-course: last full run 77/78. The only failure was « drill ends on time with a score »: 4 answers in 60 s, and the check wants at least 5. It passed in an earlier run, so it looks like a timing flake. **Not confirmed fixed.**
- GitHub CI on the latest v7 commits: build passed.
- The PR #11 description was written before the final test fixes, so it may be out of date.

---

## 9. Prioritized backlog

Priority is a suggestion for Ali to confirm. Plan first and get approval before building.

**P0: correctness and verification**
1. **e2e flake « drill ends on time with a score »** (scripts/e2e-course.mjs, around line 215; the drill node is u1.d1). Find out whether the drill really yields fewer answers when the machine is busy, for example when audio playback is slow, or whether the threshold of 5 is too strict. Don't loosen the check without evidence. Then get a clean 78/78 and record it.
2. Update the PR #11 description if Ali wants the record accurate. Optional.

**P1: listening and reading story**
3. **A longer book after Chaperon.** Chaperon has only 2 chapters. Pick a public-domain French story with a real human LibriVox recording and Wikisource text. Candidates named in plan §17 are classics (Perrault, La Fontaine, Daudet at B1; Verne at B2). Check each one's recording and level; not researched yet.
4. **Offline caching for story audio.** assets/audio/story is not in the service worker precache. Plan §17 suggests caching played audio with a size cap.
5. **Check the YouGlish terms** for linking from the word sheet. Not checked yet.
6. More A1/A2 human audio variety. NC added two voices (Phoenix, Aiji). Common Voice stays gated.

**P2: cleanup and polish**
7. **Old pipeline cleanup.** content/ still holds classe (24), suite (30) and edito-* Markdown, and the build still runs generate-cahier-lessons and build-v3-lessons. Check what the current app still uses before removing anything. Whether the edito-* files contain Édito text is **unverified**; the rule is never to copy Édito text.
8. **Learn polish:** the stepper, resume and chapter-read marks, as designed in plan §16. Specific gaps are **unverified**.
9. **9 dictionary words with no English meaning** in dict.json: table, septembre, nouvel, oeil, coeur, soeur, mme, club, foi. The word sheet offers the Wiktionnaire fallback for these.
10. **Literary synonyms:** synonyms in Mots should be real and level-appropriate (v6 commit: « synonyms keep the headword's part of speech », « A1-safe synonyms »). Check literary synonyms from Wiktionary for the story texts. Scope **unverified**.

**P3: course growth**
11. **Units 9–30** from plan §15, starting with Unit 9 · Ma journée.
12. **7 missing concept tags:** pronominal, futur-proche, meteo, partitive, prep-place, adj-colour-agreement, er-spelling. Add them with Unit 9.
13. **Gaps in U4, U6, U7, U8** (and U1, U2, U5), listed in section 5.2.
14. **A2 Learn chapters** (Units 18–30).
15. **Unbuilt drill modes:** Ear Sprint, Speed Sort, Conjugation Race, Weekly Grand Quiz, Boss lightning round, Clock & Calendar Rush (section 7.2).
16. **Label the picture** question type for Lire/Écouter, only on our own diagrams.

---

## 10. Skills and workflows for the next agent

### Start of any task
1. Work on Ali's Mac in the repo. Run git fetch, then check git status and the open PRs.
2. Read this file and the plan Page sections that apply.
3. Write a short plan and get Ali's approval.
4. Branch from the newest main, for example git checkout -b <name> origin/main.
5. Build in small chunks. After each chunk: validate, test, commit, push.
6. Open a PR and leave it for Ali to merge.

### Add a unit (for example Unit 9)
1. Take the unit's lessons from plan §15: can-do, words, grammar, tags, question mix.
2. Add the unit to a new assets/course/content-9-plus.js, following the shape of content-5-8.js: items, lessons, story node, sprints, checkpoint/Boss. Add it to COURSE in content.js.
3. Add any missing concept tags to concepts.js, each with a teaching card (title, guide §, English explanation, ✗/✓ rows, examples, practice).
4. Every item needs French, an English gloss, gender for nouns, tags, an introduced-in lesson, a source and fr-FR audio text.
5. Run node scripts/validate-course.mjs, node --test scripts/test-course.mjs and node scripts/test-progress.mjs.
6. Add a Learn chapter if the guide covers it: scripts/build-learn.mjs.
7. Build, then run e2e and contrast.

### Add a story chapter (Lire + Écouter)
1. Choose a public-domain story with a LibriVox human recording and Wikisource text. Check the licences. Never use Le Petit Prince.
2. Cache the Wikisource text and the LibriVox MP3 under .v4-logs/cache/. Follow scripts/v7/build_story.py: transcribe with faster-whisper, align with difflib, cut at sentence, dash or semicolon boundaries into 6–15 s clips, and write assets/audio/story/*.mp3 and .v4-logs/cache/listen_story.json.
3. Write the A1/A2 adaptation chapter by chapter in read.json. Each paragraph gets tap-only questions, a credit and a licence. Split chapters the same way in both tabs.
4. Add the chapter to read.json stories[].chapters with read and listen ids.
5. Run python3 scripts/v7/assemble_listen.py, then node scripts/v7/build-textdict.mjs, then npm run validate:v7.

### Add a listening set
1. Tatoeba: python3 scripts/v7/build_listen.py builds the CC BY-SA sets. Add --nc for the CC BY-NC sets, which Ali approved for personal use. It filters to known vocabulary (A1: all words known; A2: at least 85%), filters tenses with Lexique, chains 3–8 sentences from one voice, and writes credited segments.
2. LibriVox: python3 scripts/v7/build_librivox.py.
3. Then run assemble_listen.py, build-textdict.mjs and validate:v7. Keep the clip windows: A1 4–8 s, A2 6–12 s, cap 15 s.
4. Never add TTS audio.

### Align audio
- Human recordings are aligned locally with faster-whisper (model Systran/faster-whisper-small) and difflib against the known text. See build_librivox.py and build_story.py.
- Tatoeba clips are single sentences, so they are only trimmed of edge silence with ffmpeg and chained.
- Listen to a sample of the cuts and check the boundaries.

### Add a dictionary entry
- dict.json is built by scripts/build-dictionary.mjs from Lexique 3.83, Wiktionary and course glosses. Prefer fixing the builder or its sources over hand edits, so rebuilds don't lose changes.
- For Écouter/Lire words, run node scripts/v7/build-textdict.mjs.
- Glosses must be English. Never invent IPA.

### Run e2e and contrast
1. npm run build
2. mkdir -p "../French-shots/v7"
3. PLAYWRIGHT_BROWSERS_PATH=0 node scripts/e2e-course.mjs "../French-shots/v7"
4. PLAYWRIGHT_BROWSERS_PATH=0 node scripts/e2e-contrast.mjs "../French-shots/v7"

Notes:
- Both serve dist/, so rebuild after every change.
- Run them one at a time; they take about 10 minutes each.
- Screenshots go to **../French-shots/** (that is, /Users/alinikkhah/Documents/05 Projects/Personal/French-shots/), in a subfolder per version such as v7/. The repo's own shots/ folder is gitignored.

---

## 11. Sources and licensing

| Source | Licence | Used for | Notes |
|---|---|---|---|
| Ali's guide v3 | Ali's own | Course, Learn chapters, Classe lessons | Class photos are the teacher's slides, for personal study |
| Édito | Copyrighted textbook | Not used | Never copy Édito text; chapter references only |
| Tatoeba sentences and translations | CC BY 2.0 FR | Transcripts and meanings | |
| Tatoeba audio, vlecomte | CC BY-SA 4.0 | A1/A2 sets tat-a1-*, tat-a2-* | |
| Tatoeba audio, Phoenix and Aiji | CC BY-NC 4.0 | NC sets tat-nc-* | Approved by Ali for this personal app, 13 Dec. Not for commercial use. |
| Tatoeba audio, CC BY-NC-ND | NC-ND | Not used | |
| LibriVox | Public domain | Story and fables, read by Ezwa | |
| Wikisource | Public domain texts | Original story text | Check each edition |
| Vikidia | CC BY-SA 3.0 | La tour Eiffel (adapted) | Adaptation shared under the same licence |
| Wikimini | CC BY-SA 3.0 | Planned reading source | Not used yet |
| Lexique 3.83 | CC BY-SA 4.0 | Dictionary, vocabulary filter | |
| Wiktionary (fr/en) | CC BY-SA | IPA, synonyms, glosses, fallback | |
| FrequencyWords fr_50k | CC BY-SA 4.0 | Frequency data | |
| Twemoji | CC BY 4.0 | Logo and icons | |
| Duolingo French Podcast | No open licence found | Link card only | |
| Le Petit Prince | Copyrighted | Rejected | |
| Common Voice | CC0 | Not used (gated) | |
| Lingua Libre | CC BY-SA 4.0 | Not used (single words) | |
| Piper TTS | Voice datasets CC BY / CC BY-SA | Rejected by Ali (human recordings only) | |
| YouGlish | Terms not checked | Link in the word sheet | Backlog item |
| legacy-content/ | Not reviewed | Archive only | Leave alone |

---

## 12. PR history (#6–#11)

| PR | Title | Branch | Merged (UTC) |
|---|---|---|---|
| #6 | Phase 1: new lesson engine + Units 1-4 | v4-lesson-engine | 2026-12-12 18:44 |
| #7 | Phase 2: review engine, challenges and Units 5–8 | v5-review-engine | 2026-12-12 22:39 |
| #8 | Fix unreadable theme: one colour token set, WCAG AA contrast check | fix-theme-contrast | 2026-12-13 02:27 |
| #9 | v6: restructure — Parcours / Apprendre / Mots / Défis / Progrès + Réglages | v6-restructure → fix-theme-contrast | 2026-12-13 02:28 |
| #10 | Ship v6 to main (PR #9 only merged into fix-theme-contrast) | fix-theme-contrast → main | 2026-12-13 02:48 |
| #11 | v7: Écouter and Lire tabs | v7-ecouter-lire → main | 2026-12-13 07:05 |
| #46 | Reels: handle blocked YouTube clips, opt-in YouTube, local-first feed | cursor/reels-youtube-blocked-fae4 → main | 1 Jan 2027 (this PR) |

Tehran time is UTC+3:30, so #11 was merged at 10:35 on 13 Dec.
