# User test — Le Petit Atelier Français

Retested 4 December 2026 on the v3 build (guide images, class-only library, grading and phone fixes). The 3 December notes below are the before baseline. PR #2 was already merged; this retest is https://github.com/AliNikkhah2001/French/pull/3.

## Follow-up: speech, suite A1–A2, unlock

4 December, later the same day. Branch `cursor/iphone-practice-a2-8eb2`.

- French speech refuses an English voice and explains how to add Thomas, Amélie, Audrey, or Google français. A **Lent** button slows every speaker button. Dialogue lines still have a speaker button (2 on the articles lesson).
- The next lesson in a path stays locked until the previous exam is at least 50%. `node scripts/test-progress.mjs` covers that, plus mistake mastery and the streak freeze rule.
- Wrong exam answers go to **Mes erreurs** and leave after two correct retries.
- Home shows a daily goal (10 actions), a streak-freeze button, and a reminder button. iPhone web push needs iOS 16.4+ and the installed app; otherwise the in-app streak is the reminder.
- 100 original A1–A2 lessons were added (path **Suite A1–A2**). Sources: `docs/SOURCES.md`. No Édito text.
- Smoke test: the articles lesson opened, the phone bar was visible, no page errors. Screenshots: `suite-home.png`, `suite-dialogue.png`, `suite-phone.png`.

GitHub Pages still deploys only from `main` (`.github/workflows/deploy-pages.yml`). The live site updates when this pull request is merged. Expected URL: https://alinikkhah2001.github.io/French/

## Retest after guide v3

### What changed in the lessons

30 class lessons, generated from guide v3: units 0–23 plus six sticky-spot ateliers. 527 of the guide’s answer-key items are in the unit exams (the two extra rows are a “type OK” continue step on units 22 and 23, which have no written exercise). Six ateliers repeat the questions tagged au / à la, negation, mon / ma / mes, moins, être / avoir, and apostrophes.

| | 3 Dec (v2 hand lessons) | 4 Dec (v3) |
|---|---|---|
| Class lessons | 28 | 30 |
| Exam rows in class lessons, including drills | 369 | 652 (fill 627, write 24, order 1) |
| Images | emoji only | 267 WebP (class photos, diagrams, Twemoji), 3.3 MB |

Images sit in the lesson text. Captions that say the figure was added by the guide, or is “hors diapositive”, are marked **Hors cours**. Credits are on `#view=credits` (class photos, Twemoji CC BY 4.0, original diagrams).

![Home after the library cleanup](user-test-screenshots/after-home.png)

![A class photo inside the lesson](user-test-screenshots/after-lesson-images.png)

### UI fixes, before and after

| Problem | Before | After |
|---|---|---|
| Passed exam crashed | `textContent` of a missing home node | Guarded. Sidebar updates. |
| Any score unlocked the next lesson | `quizAttempted` was enough | Needs 50%. |
| Locked URL opened the exam | Food lesson opened from the hash | Toast, stay on home. |
| `a` and `à` graded the same | Accents stripped | `a` is wrong for *Nous habitons ___ Chiraz*; `à` is right. Checked in the browser. |
| Open writing accepted any four words | Every write question | Only when the key is marked Exemple / libre / personnelle. A closed answer must match. |
| Review empty after a new word | “New” was not “due”, and the empty screen had no filters | A new word (`la pluie`) appears under Due now. |
| Phone hid the exam tab | Horizontal tab strip, no bottom bar | Tabs wrap. Exam is on screen at 390px. The bottom bar shows. |
| Feedback | Short label, sometimes `&#39;` | Shows what you wrote, the answer, and the guide’s note, with a green or red panel. |

![Exam feedback: the wrong letter is marked, and the answer is shown](user-test-screenshots/after-exam-feedback.png)

![Review shows a word just added](user-test-screenshots/after-review.png)

![Phone: exam tab and bottom bar](user-test-screenshots/after-phone-exam.png)

### PWA

Lighthouse 11.7.1, category PWA, against `http://localhost:8000/`: **score 100**. Installable manifest and a maskable icon both passed. Viewport audits in Lighthouse 12 also passed.

Checked in Chrome headless, not only by the score:

- Manifest: `display: standalone`, icons 192 and 512 for `any` and `maskable`, `start_url` `/French/` (the dev server accepts that prefix).
- Service worker registered at `http://localhost:8000/sw.js`, scope `/`.
- After one online load, the network was turned off and the page reloaded. *Unité 0* still opened, and its diagram painted (`naturalWidth` 1100, same as online).

![Lesson image still painted with the network off](user-test-screenshots/after-offline.png)

A new deploy changes `CACHE_NAME`. The new worker calls `skipWaiting()`, and the page reloads once when the controller changes, so the next visit is not stuck on the old shell.

Install on a phone: Chrome or Safari → Add to Home Screen. The manifest and the 192/512 icons are what that sheet uses. This environment has no phone to tap that sheet; the installability audit is the Lighthouse check above.

### Still open

- Personal answers (`Exemple` / libre) still pass if the text is at least four words. That is the open prompt, not a closed key.
- Practice can still ask you to type a grammar-card title.
- There are no Persian glosses. Word-list cells use `dir="auto"`.
- The progress page is still the corpus dashboard.
- The class path is still one lock chain: unit 23 waits on the exams before it.
- `etes` does not match `êtes`. Accents count now, which is what the *à* drill needed.

### How to run and install

```bash
npm install
npm test
npm run build
npm run dev
```

Open http://localhost:8000/ . The first path is **Classe Français A1-1**. Crédits: http://localhost:8000/#view=credits . To install, use the browser’s Add to Home Screen / Install app once the service worker is active.

---

## 3 December baseline

Pull request for that pass: https://github.com/AliNikkhah2001/French/pull/2

Tested 3 December 2026, after the Classe A1-1 lessons were added. The tester used a fresh browser profile, then came back after a reload, on desktop (1280×900) and a phone width (390×844). The app was the local build at `http://localhost:8000/`.

Ali’s situation: a Persian speaker, about three months into Français A1-1 (Édito A1, 13 September–1 December 2026). He needs to practise what the class actually did, including the sticky spots (au / à la, negation, mon / ma / mes, moins, être / avoir, apostrophes).

## How to run

```bash
npm install
npm test          # regenerates lessons and checks the content build
npm run build     # writes dist/
npm run dev       # serves dist/ at http://localhost:8000/
```

On the home screen, open **Classe Français A1-1**. Lessons unlock in order. A lesson counts as done when the exam score is at least 50%.

## What was added

28 lessons in the path **Classe Français A1-1**, in class order, then six extra drills. Source: the class topic outline, the A1-1 study guide (explanations, tables, exercises, answer key), and the unit dialogues. Nothing was copied from Édito itself; the lessons only name the matching Édito unit the way the guide does.

| | |
|---|---|
| Lessons | 28 (units 0–21, then 6 ateliers) |
| Exam questions | 369 (114 multiple choice, 185 fill-in, 42 word order, 28 short writing) |
| Vocabulary rows | 318 |
| Flashcards | 179 |
| Dialogue / model lines | 226 (the transcript tab, with French speech) |

Order: classroom phrases → greetings → alphabet → nationalities and *habiter* → numbers → être / avoir / aller / prendre / mettre / faire → -ER verbs → jobs and negation → time → calendar → appointments → routine → family → near future → weather → house and colours → chores → transport → comparatives → food and partitives → review → Ali’s own chat messages → ateliers for au/à la, negation, possessives, *moins*, être/avoir, apostrophes.

Pictures are emoji in the lesson text (👋 🕐 🏠 🍎 …). The app has no per-lesson image field, and no copyrighted textbook or class photos were added.

## Journey

There is no onboarding. First launch is the home screen: *Bonsoir.*, streak 0, 178 lessons, and the path chips. The active path is still **Cahier de classe**, not the new class path.

![Home on first launch](user-test-screenshots/01-home-first-launch.png)

The class path is one chip away. Home shows the next three lessons, not the whole timeline. The full list of 28 is in the library. Only the first lesson starts unlocked.

![Class path on the home screen](user-test-screenshots/02-path-classe-a1-1.png)

![Library list, later lessons locked](user-test-screenshots/05-classe-path-locked-list.png)

A class lesson opens on **Overview** (after the fix below; before it, every lesson opened on the transcript). Tabs that work: overview, transcript with “Reveal English” and a French 🔊 button, grammar with “mark learned”, vocabulary search, flashcards, notes, exam.

![First class lesson](user-test-screenshots/06-lesson-hero-en-classe.png)

![Transcript with the English revealed](user-test-screenshots/08-tab-transcript-revealed.png)

The exam accepts multiple choice, a typed blank, word-order chips, and a short written answer. Feedback appears under each question. A score of at least 50% shows “Lesson complete” and unlocks the next lesson. Progress, the streak, and the word list survive a reload.

![Exam before checking](user-test-screenshots/17-exam-initial.png)

Practice, the word list, review, the progress page, dark mode, and search all open. Search for *météo* finds the weather lessons. Search for سلام finds nothing, because search looks at lesson titles, not Persian.

![Practice question rendered below the fold](user-test-screenshots/31b-practice-below-fold.png)

![Dashboard](user-test-screenshots/40-dashboard-top.png)

![Dark mode](user-test-screenshots/42-dark-dashboard.png)

![Phone home](user-test-screenshots/50-mobile-home.png)

## Bugs

Severity: **P0** blocks use, **P1** wrong or painful for a normal study session, **P2** confusing or ugly, **P3** polish.

### Fixed in this branch

**P1 — Checking a passed exam crashed.** Scoring 50% or more called `renderHomeLibrary()`, which writes `#home-count`. That node exists only on the old home layout. With learning paths on screen it is null, so `textContent` threw. The sidebar locks did not refresh, and the “add these words” step never ran on a pass (it did run on a fail, because the crash was inside the pass branch).

- Repro: open *En classe*, score at least 5/10, click **Check my answers**. Console: `TypeError: Cannot set properties of null (setting 'textContent')`.
- Now: the home refresh is skipped when those nodes are absent, the sidebar updates, and the word-list toast runs. Re-checked: 6/10, no page error, toast “Added 8 new words…”.

![Exam after the fix: accent and punctuation accepted, apostrophes readable](user-test-screenshots/fix-exam-pass.png)

**P1 — Any exam attempt unlocked the next lesson.** The toast uses 50%, but “completed” was `quizAttempted === true`. A 4/13 on *Salutations* unlocked the alphabet lesson after reload.

- Now: completion is `quizScore / examCount >= 0.5`. A stored 1/10 leaves the next card locked (`disabled`, class `locked`).

**P1 — A locked lesson opened from the URL.** `#lesson=classe-19-aliments&tab=exam` loaded the December food exam while the library still showed a lock.

- Now: `loadLesson` refuses a locked lesson, shows a toast, and returns home.

![Deep link used to open a locked exam](user-test-screenshots/60-locked-lesson-deeplink.png)

![Same link after the fix: home, with a toast](user-test-screenshots/fix-deeplink-blocked.png)

**P1 — Correct French was marked wrong.** The grader lowercased and stripped accents, and then compared the rest exactly.

- `De rien` failed because the key was `De rien.`
- A trailing space failed.
- `Où êtes-vous?` failed against `Où êtes-vous ?`
- `m’appelle` (typographic apostrophe) failed against `m'appelle` in the apostrophe lesson.

- Now: fill-in and short writing ignore a final `.?!…`, the space before it, and curly apostrophes. `De rien` and `Allumez la caméra` (no exclamation mark) are accepted. Re-checked in the browser.

**P1 — Feedback showed HTML entities.** Answers were escaped, then escaped again by the markdown renderer: `S&#39;il vous plaît`, and the same in practice (“What does Je m&#39;appelle mean?”).

- Now: the renderer escapes once. The screenshot above shows `S'il vous plaît`.

**P2, fixed because it was a few lines and it blocked the new lessons’ first screen**

- Guide lessons opened on the transcript. They now open on Overview.
- **Start** in Practice drew the question ~650px down and did not scroll. The question now scrolls into view.
- The word-list form overflowed at 1280px (inputs refuse to shrink in a grid). Inputs use `min-width: 0`, and the table scrolls inside its card.
- On a 390px width the top bar was wider than the screen. The actions row can scroll.
- Persian typed into the word list ran the question mark to the wrong end. French and English cells use `dir="auto"`.
- Home path cards glued the title to the meta line (`saisonsGuide · A1`). The meta line is now its own block.
- The vocab note `correction de « Ur wlc »` was a chat leftover. It now says the phrase answers *merci*.

### Still open

**P2 — Short writing accepts any four words.** *En classe* question 10 marked `chat chien maison voiture banane pomme` correct. The grader soft-passes a write answer of 12+ characters and 4+ words, on purpose for open cahier prompts. A greeting-and-please task should not. Recommendation: soft-pass only when the answer key is marked as an example, and otherwise require the key (still ignoring punctuation).

**P2 — Accents are ignored, so *a* and *à* are the same answer.** `etes` matches `êtes`, which is kind at A1, but the au / à la atelier cannot tell *à* from *a*. `au` and `à` stay different (`au` ≠ `a`). Recommendation: a “strict accents” toggle on the six ateliers only, default off everywhere else.

**P2 — Explanations are too short to teach the mistake.** Many keys are labels (`être`, `dialogue`, `unité 0`) rather than a reason. One correct answer is followed by “1er décembre”, which is a date, not an explanation. Unanswered questions say “Not quite” with no “you left this blank”. Recommendation: one sentence per question, in the generator, stating the rule (*après une heure, on écrit demie*).

**P2 — Practice grammar questions ask for a heading.** “What is the concept from Salutations…?” expects the grammar card title (`Comment ça va ?`). That is not a French task. The same card can repeat in a five-question round. Recommendation: drop this mode, or ask a real form (*tu ___ française ?*).

**P2 — A wrong practice answer has Try again and Skip, and no Next.** Feedback is a red border and “The answer: …”. Recommendation: always show Next, and one line of why.

**P2 — Review stays empty after words are added.** New words are “New”, and the review screen said the queue was empty (“try another filter”) with no filter on that screen. A learner who just finished a lesson cannot start review. Recommendation: treat “New” as due, and put the same filter chips on Review.

**P2 — Phone layout.** At 390px the bottom tab bar never appears (it is only for installed-app mode). The lesson tab strip hides Exam until you scroll sideways. The sticky tabs overlap the progress card. **Install app** covers content. Recommendation: show the tab bar under 760px in the browser, and give the exam tab a real wrap.

![Phone exam](user-test-screenshots/54-mobile-exam.png)

**P2 — Persian is not a learning language in the UI.** The page is `lang="en"` and left-to-right. There are no Persian glosses, even though the class keeps the last five minutes for Persian questions. Library search does not index Persian. `dir="auto"` on the word list is only a start. Recommendation: optional Persian gloss column on class vocabulary, and `lang="fa"` on those strings.

![Persian meaning in the word list, before dir=auto](user-test-screenshots/49-wordlist-persian-meaning.png)

**P3 — The dashboard is a corpus report.** Token counts and a 5,000-word benchmark are not “my progress” for A1. The “178 lessons” figure counts archived podcasts; the library, with the archive off, says 51. Recommendation: a class view — lessons done, exam scores, words due.

**P3 — Locked rows don’t say why.** They are disabled buttons. Search for *météo* returns locked lessons with no “finish the previous exam” hint. A nonsense hash (`#view=nonsense`, unknown slug) silently shows home.

**P3 — Duplicate word-list entries.** Adding *la météo* twice created two rows.

**P3 — Same poster on every lesson.** The hero art says RÉVISEZ! and headphones, including for greetings and food. Emoji in the title is the only picture.

**P3 — Dark mode.** Text is readable. Scrollbars and radio buttons stay white, and locked rows are faint.

![Search for météo](user-test-screenshots/45-search-meteo.png)

## Learning content

French in the new lessons was checked against the guide’s answer key (nationalities, *en / au / aux / à*, *soixante-dix*, *quatre-vingts* with the s, *et demie*, *ne… pas*, *pas de*, possessives, *moins*, partitives). Slide slips are taught in the correct form and named in Notes: *vous vous appelez* (not *appellez*), *et demie* (not *demi*), *promenade*, *moins*, *je n'ai pas de frère*.

The ramp follows the class: greetings before verbs, verbs before the near future, partitives last. Dialogues are the guide’s unit dialogues, with a comprehension question in the exam. Sticky rules are both inside the unit and again in an atelier.

Weak spots, not wrong French:

- Repetition inside one lesson is short (about 10–16 questions). The ateliers add a second pass for the six hard points only.
- Several explanations do not say the rule (see P2 above).
- Speech is the browser’s French voice (fr-FR, slower rate). It worked in this test. There are no class recordings.
- Writing tasks cannot be graded tightly until the soft-pass changes.

## UI, UX, visual design

What works: the home greeting follows the clock, the path chips are clear, cards have a lock and a progress bar, exam choices are large enough to tap, dark mode keeps the cream and blue palette, and the transcript “reveal English” pattern is the right listening step for A1.

What gets in the way:

- No first-run explanation of Overview → Exam, or that 50% unlocks the next lesson.
- Twenty-eight lessons in one lock chain means December food waits on twenty-one exams. That matches the app’s other paths, and it is harsh for a learner who already sat the class. Recommendation: a “practise any class lesson” switch, or one path per month so September and December both start open.
- The progress page and the word-list empty state talk to a developer or a corpus user (“Add one Markdown file”, frequency bands), not to Ali.
- Spacing and type are consistent (Georgia titles, blue pills). The failure is density: tab labels clip, path titles used to collide with metadata, and the install button floats over the page.

## Recommendations, in order

1. Grade open writing against the key, and keep the soft pass only for prompts marked as examples.
2. One real explanation sentence on every class question.
3. Let a new word appear in Review immediately.
4. Replace the practice “name this grammar card” question.
5. On a phone, show the tab bar and stop the install button covering the exam.
6. Optional Persian glosses on the class vocabulary.
7. A class progress view instead of the corpus dashboard.
8. A way to open any class lesson without finishing every earlier exam.
