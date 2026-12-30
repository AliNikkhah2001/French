# Sources and licenses

The class path (units 0–23 and the sticky-spot drills) comes from Ali’s own study guide, version 3, written for his Français A1-1 course. Class photos are the teacher’s slides, used for personal study; rights stay with their authors. Diagrams in that guide were drawn for it (Python, Pillow, DejaVu, Twemoji icons). Twemoji is © Twitter, Inc. and contributors, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The suite **A1–A2** (100 lessons) is original text written for this app. The list of topics follows the public CEFR can-do descriptors (Council of Europe). No sentence is copied from Édito or from any other copyrighted textbook.

Not copied, but useful if you want to read further under an open license:

- Français interactif, University of Texas at Austin, Creative Commons (open textbook).
- Tatoeba example sentences, CC BY 2.0 FR. This version of the app does not embed a Tatoeba export.
- Wiktionary definitions, CC BY-SA.
- Lexique frequency data is already used only as the optional practice word bank under its own terms in `data/`.

## Visual lessons (Step 5)

- **Fluent Emoji** Color SVGs, MIT, bundled under `assets/media/emoji/`.
- **flag-icons**, MIT, bundled under `assets/media/flags/` for country pictures (Fluent Emoji has no national flags).
- **Lingua Libre** word recordings from Wikimedia Commons, stored under `assets/media/audio/` for offline playback on the word sheet.
- **Unsplash / Pexels photos:** optional. Set `UNSPLASH_ACCESS_KEY` or `PEXELS_API_KEY` in the environment, then run `npm run build:media`. The script downloads, crops to WebP, and writes credits into `assets/media/map.json`. Without keys, the app uses the bundled emoji and flags. Never put those API keys in client code.
- **GIFs:** not included. Add a curated, pre-downloaded GIPHY set later only if wanted, with “Powered by GIPHY” attribution.

The in-app page is `#view=credits`.

## Open CEFR vocabulary (Step 10)

A1–B2 packs come from [natema/wordhoard](https://github.com/natema/wordhoard) v0.1.0, CC BY-SA 4.0. The build script `scripts/build-cefr-packs.mjs` orders words by frequency and groups them into original topic packs. The derivative file `assets/data/cefr-packs.json` stays under CC BY-SA 4.0 (share-alike). English glosses are added only from the existing Wiktionary dictionary. `the-only-french-deck` is not used.

## TEF Canada / NCLC 7 (Step 11)

Objectif NCLC 7 uses the IRCC score table from Ali’s study report, including TEF writing and speaking 310–348 for NCLC 7. Timed reading and listening sets are built from existing licensed Écouter and Lire content. TCF speaking and writing reuse the MIT TCF tracker prompts; TEF-style tasks are original. Official samples stay as links: Le français des affaires, France Éducation international, TV5MONDE, RFI and Mocko.

## Class and book sync (Step 12)

The Édito unit setting stores only a level and unit number. Suggestions point at existing lessons in this app. No Édito sentence is copied. Mes livres lists the report’s buying phases and book names, without prices. Optional Persian glosses appear only from Ali’s imported decks. Imported Anki decks can be linked to those books on the device; the decks themselves are never committed, shipped or fetched. Reels add official IFrame series for innerFrench, Easy French, Alice Ayel, Français avec Pierre and Le français des affaires TEF workshops, with our own short glossaries and no copied captions.

## Anki import (Step 9)

Mots can import an Anki `.apkg` or a CSV/TSV on the device, using sql.js (MIT) and fflate (MIT). Imported cards stay in local storage. They are not uploaded or committed.

## Reels

- Easy French, innerFrench, Alice Ayel, Français avec Pierre and Le français des affaires YouTube clips are embedded with the official IFrame player. The catalogue is `assets/data/reels.json`. Caption text is never copied.
- Audio reels reuse Tatoeba human recordings from `assets/audio/tatoeba/` with the same licence rules as Écouter.
- Open the Reels tab, or `#reels`, to use the feed.
- Step 8 adds three Commons videos with human-written French TimedText, series progress, listen-first mode, and `#tcf` practice from the MIT TCF tracker.
- Poster art: YouTube clips use the official `https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg` thumbnail only. Audio-reel posters are Wikimedia Commons photos, credited in `assets/data/reels-posters.json`. Open-video posters are frames from the bundled Commons files.
- Extra VTT files can be generated later on Kaggle: [docs/KAGGLE-VTT.md](KAGGLE-VTT.md).
