# Generate more WebVTT on Kaggle

Open-licence Reels can carry French subtitles. Existing human-written Commons TimedText is preferred. When a Commons file has no TimedText, Ali can generate a VTT on Kaggle.

Do not run Whisper, training, or any long GPU job on a laptop, a cloud VM, or a coding agent.

## Steps

1. Open [scripts/kaggle/whisper_vtt.ipynb](../scripts/kaggle/whisper_vtt.ipynb) on Ali's Kaggle account.
2. Turn on a GPU accelerator.
3. Upload only openly licensed clips, with the licence checked on the source page.
4. Run the notebook and download the `.vtt` files.
5. Put those files in `assets/reels/vtt/` and point the reel at the new path.
6. Credit the video in `THIRD_PARTY_NOTICES.md` and `docs/SOURCES.md`.

Never upload YouTube videos or YouTube captions.
