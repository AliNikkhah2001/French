# Third-party notices

## FrequencyWords French corpus

This project includes `data/fr_50k.txt`, copied from:

- Project: [hermitdave/FrequencyWords](https://github.com/hermitdave/FrequencyWords)
- File: [French OpenSubtitles 2018 frequency list](https://github.com/hermitdave/FrequencyWords/blob/master/content/2018/fr/fr_50k.txt)
- Content source: OpenSubtitles 2018
- Content license: [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/)
- Code license in the upstream repository: MIT

The build uses the first 5,000 ranked rows for the learner-facing comparison. Word frequency depends on the source corpus. Subtitle language overrepresents conversational dialogue and should not be treated as a universal curriculum or a definitive list of the “best” French words.

The site also links to [Lexique](https://www.lexique.org/) as an independent French lexical database and pedagogical reference. Lexique data is not redistributed in this project.

## wordhoard (CEFR vocabulary)

A1–B2 packs in `assets/data/cefr-packs.json` are derived from [natema/wordhoard](https://github.com/natema/wordhoard) release v0.1.0.

- Dataset licence: [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/)
- Share-alike: this derivative vocabulary file stays under CC BY-SA 4.0. Redistribution must keep attribution and the same licence.
- Attribution: wordhoard; Wiktionary contributors via kaikki.org / wiktextract (CC BY-SA 4.0); OpenSubtitles frequency lists via hermitdave/FrequencyWords; spaCy models.
- French CEFR labels in wordhoard are frequency-calibrated estimates, not an official CEFR list.
- English glosses are **not** taken from wordhoard. They are copied only when the lemma already has a Wiktionary gloss in `assets/data/dict.json` (CC BY-SA).
- Source extract used at build time: `data/wordhoard/fr-a1b2.csv`.
- The GitHub deck `bonorca/the-only-french-deck` is not used (no licence).

## sql.js and fflate (Anki import)

On-device `.apkg` import uses:

- [sql.js](https://github.com/sql-js/sql.js) 1.17.0, MIT, vendored as `assets/vendor/sqljs/sql-wasm.js` and `sql-wasm.wasm`.
- [fflate](https://github.com/101arrowz/fflate), MIT, vendored as `assets/vendor/fflate/browser.js`.

Imported Anki decks stay in the browser. They are never uploaded, committed or bundled. AnkiWeb decks named in study notes have no reuse licence, so they are not included.

## PDF.js

The PDF reader uses [PDF.js](https://mozilla.github.io/pdf.js/), Copyright © 2012 Mozilla Foundation and contributors.

- Vendored: `assets/vendor/pdfjs/pdf.min.js` and `assets/vendor/pdfjs/pdf.worker.min.js` from `pdfjs-dist@3.11.174` (legacy build).
- License: [Apache License 2.0](https://github.com/mozilla/pdf.js/blob/master/LICENSE)

## Fluent Emoji

Lesson picture cards use Color SVGs from [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), Copyright © Microsoft Corporation.

- Vendored: `assets/media/emoji/*.svg`
- License: [MIT](https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE)

## flag-icons

Country pictures use SVGs from [flag-icons](https://github.com/lipis/flag-icons), Copyright © 2013 Panayiotis Lipiridis. Fluent Emoji does not include national flags.

- Vendored: `assets/media/flags/*.svg`
- License: MIT

## Lingua Libre

Human word recordings on the word sheet come from [Lingua Libre](https://lingualibre.org) via Wikimedia Commons. Each clip keeps the licence chosen by its speaker (CC BY-SA 4.0, CC BY 4.0 or CC0). Per-file credits are in `assets/media/map.json`.

## Lottie

- [lottie-web](https://github.com/airbnb/lottie-web) player, MIT, vendored as `assets/vendor/lottie/lottie_light.min.js`. The correct / wrong / streak animations in `assets/media/lottie/` were drawn for this app.
- Lesson-complete confetti uses the Step 6 celebration overlay (`assets/engage/celebrate.js`).

## Unsplash and Pexels (optional photos)

`scripts/build-media.mjs` can download lesson photos at build time when `UNSPLASH_ACCESS_KEY` or `PEXELS_API_KEY` is set. Photos are resized to WebP and credited in the app. This build ships Fluent Emoji and flag-icons only, because those keys were not available. Do not hotlink the APIs from the client.

## Twemoji (croissant)

The app logo uses the croissant emoji artwork from [Twemoji](https://twemoji.twitter.com/), Copyright © 2020 Twitter, Inc.

- Vendored: `assets/vendor/twemoji/1f950.svg` and `assets/vendor/twemoji/1f950.png`.
- License: [Creative Commons Attribution 4.0 International (CC-BY 4.0)](https://creativecommons.org/licenses/by/4.0/)

The generated icon set (`assets/icons/*`, `assets/logo.svg`, favicons) is derived from this artwork.

## Vocabulary bank (`data/vocab/`)

The in-app practice vocabulary bank merges three open sources (see `scripts/build-content.mjs — buildVocab`). Each word records its source.

- **Duolingo French–English 5000** — `duolingo_vocabulary_5000.csv`, French↔English word list from [WuqianMa/french-english-word5000](https://github.com/WuqianMa/french-english-word5000).
- **UFLF fr-en** — 14 chapter vocabulary files (French↔English, phrases/sentences) from [darigovresearch/Universal-Foreign-Language-Flashcards](https://github.com/darigovresearch/Universal-Foreign-Language-Flashcards), derived from the [Français interactif](https://www.laits.utexas.edu/fi/) program.
- **popmots 10k** — `10000-most-common-words-en-fr-dict.json` (includes IPA and part-of-speech) from [claudiabdm/popmots](https://github.com/claudiabdm/popmots), MIT licensed.

Check each upstream repository for its exact license before redistribution. The Anki shared deck [893324022](https://ankiweb.net/shared/info/893324022) was reviewed but its export could not be downloaded programmatically; add its `.apkg` (or a two-column `french|english` TSV) under `data/vocab/` to include it in the merged bank.


## Écouter and Lire (v7)

- **Tatoeba** (https://tatoeba.org): French sentences and their English translations, CC BY 2.0 FR. Audio recordings keep the licence their contributor chose; the app only uses recordings whose licence field is CC BY, CC BY-SA or CC0 (all current clips: CC BY-SA 4.0, by the Tatoeba member vlecomte). Clips are trimmed and chained (3 to 8 sentences of one voice per segment). Per-clip credits are in `assets/data/listen.json` and on the in-app « Crédits et licences » screen.
- **LibriVox** (https://librivox.org): public-domain recordings of La Fontaine's *Fables*, livre 01, read by Ezwa; cut into short segments. Text from Wikisource (public domain).
- **Vikidia** (https://fr.vikidia.org): « Tour Eiffel » (revision 2566903), CC BY-SA 3.0, adapted and simplified for the app; the adaptation is shared under CC BY-SA 3.0.
- Adapted tales (Perrault, La Fontaine): written for the app from public-domain originals.

## Reels (Step 7)

- **Easy French** (https://www.youtube.com/@EasyFrench): short clips played only through the official YouTube IFrame player (`playsinline=1`, French captions requested with `cc_lang_pref=fr` and `cc_load_policy=1`). The app stores video ids, start/end times, our own glossary and our own questions. Video files and caption text are not downloaded or re-hosted.
- **Tatoeba** audio reels reuse the human recordings already bundled for Écouter (CC BY-SA 4.0 by vlecomte; CC BY-NC 4.0 by Phoenix and Aiji, approved for this personal app). Sentences and English translations are CC BY 2.0 FR. Recordings with an empty licence field are not used.
- Dreaming French videos were checked as a starter channel; the public oEmbed/embed check returned 401, so those clips are not in the catalogue.
- **Wikimedia Commons** videos used in Step 8: `WP25Goodness.webm` (CC BY-SA 4.0), `What is a browser-.webm` (CC BY 3.0, Google), `What is Bitcoin?.webm` (CC BY 3.0, WeUseCoins). French subtitles come from the existing Commons TimedText pages, converted to WebVTT. Files live in `assets/media/reels/` and `assets/reels/vtt/`.
- **Reel posters:** YouTube thumbnails are loaded only from `i.ytimg.com`. Topic posters are Wikimedia Commons files listed in `assets/data/reels-posters.json` (Café de Flore, public domain, Arnaud 25; Caillebotte, public domain; Office.jpg, public domain, DeskDriver; Turin apartment, CC BY-SA 4.0, 30DAYSINVR; Gare de Lyon, CC BY-SA 2.0 FR; Empty classroom, CC BY-SA 3.0 NL, Onderwijsgek).
- **TCF practice prompts:** [fwSara95h/tcf-practice-tracker](https://github.com/fwSara95h/tcf-practice-tracker), MIT licence. Deduplicated prompts are bundled as `assets/data/tcf.json`. The Objectif NCLC 7 track reuses that MIT bank for TCF speaking and writing, plus original TEF-style tasks and timed sets built from the app’s licensed Écouter and Lire content.
- `legacy-content/` is an archive of old files from the repository history. It is not part of the app or the build, and its licences have not been reviewed.
