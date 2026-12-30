# Transcribe open Reels on Kaggle

Use this only for openly licensed clips that do not already have timed French text. Tatoeba audio reels already ship our own sentence tracks. YouTube reels keep captions inside the official player; do not upload those videos or their captions.

Do not run Whisper, training, or any long GPU job on a laptop, a cloud VM, or a coding agent.

## What to run

1. Open [scripts/kaggle/transcribe-reels.ipynb](../scripts/kaggle/transcribe-reels.ipynb) on Ali's or Wade's Kaggle account.
2. Turn on a GPU accelerator.
3. Upload only the openly licensed video or audio files, after checking the licence on the source page.
4. Set `REEL_ID` and `MEDIA_PATH` in the notebook.
5. Run all cells and download the JSON file.
6. Import it with `node scripts/import-reel-transcript.mjs path/to/file.json`.
7. Run `node scripts/validate-reels.mjs`.

The notebook asks Whisper for word timestamps. The import script writes those timings into `assets/data/reels.json` and clears the pending flag.

Until that JSON exists, a reel without timed text stays `pending` and the validator skips the synced-track check for that reel only.
