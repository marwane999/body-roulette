# Body Wheel (@bodyroulette; display name changed from "Body Roulette" in Dec 2026): "24 hours with ___" human body & health TikTok account

Current profile (checked on TikTok 2026-12-15): name **Body Wheel**, handle still **@bodyroulette**, bio "1 spin 1 disease. 24 hours 🎡 / Comment where it lands next 👇", profile picture = 3D him + her in blue hoodies and glasses in front of the disease wheel (`brand/profile-image-tiktok-2026-12-15.png`; the 400 px copy in `editor/public/brand/pfp.png` is used by the follow CTA). Folder and Drive names stay "Body Roulette".

Second TikTok account. It started on 2026-11-27 as a movie-clips test, and on **2026-11-27 it switched niche** to animated "a day with a disease" explainers: a roulette picks a disease or condition and the viewer lives 24 hours with it, hour by hour. English, US audience. Inspired by the French account @legal_ou_pas (videos, transcripts and contact sheets are in `inspiration/`).
The first channel, The Why Way (faceless explainers), lives in `C:\Users\HP\Desktop\us-tiktok` and keeps running separately. Don't mix the two.

**Use the `body-roulette-video` skill (`.claude/skills/body-roulette-video/`) for every video**: the working order and lessons learned. **Read `FORMAT.md` before writing any script or scene.** It has the script template, the medical-accuracy rules, the scenes.json spec, the workflow and the topic backlog. `PLAYBOOK.md` holds what is proven.

## Folder layout
- `videos/<NNN-slug>/`: one folder per video: `narration.txt`, `sources.md`, `scenes.json`, `audio/`, `out/`.
- `editor/`: Remotion. `src/day/` is the format template (DayWith composition, character, roulette, stickers, captions, day bar, gauge). Each video is a composition `v<NNN-slug>`, listed in `src/videos.json`. Assets: `public/icons/` (Fluent Emoji, MIT), `public/sfx/` (earshot), `public/videos/<id>/` (synced copies, don't edit them there).
- `tools/`:
  - `voice.mjs`: the full voice pipeline (Brian normal speed 1.0 → tight pauses → -14 LUFS → sync). It uses `tts.mjs`, `tighten-pauses.mjs` and `sync-video.mjs`.
  - `est-words.mjs --wpm 205`: estimated timings to preview before a voice exists. `stt.mjs`: timings from a recorded voice.
  - `sync-video.mjs`: copies a video's scenes/words/voice into the editor and warns about missing icons.
  - `icon.mjs`: fetches Fluent Emoji Flat icons (`--search <word>`).
  - `earshot/`: SFX CLI, installed in `.venv` (`.venv/Scripts/earshot make "<words>" -o x.wav`). `sfx.mjs`: older procedural SFX.
  - `apify-run.mjs`: runs any Apify actor through REST. `render.mjs` + `render/`: the old Why Way canvas renderer (not used by this format).
- `scout.mjs` / `report.mjs` + `SCOUT.md` / `REPORT.md`: viral scouting and the weekly report. Both read `niche.json` and `PLAYBOOK.md`.
- `data/research/`: scraped competitor and search data (2026-11-27).
- `brand/`: profile image + mascot mood sheet, both rendered from code (`profile-pic`, `mood-sheet` compositions). Mascot v2 (fade + hoodie) since 2026-12-05. The mascot (`editor/src/day/Character.tsx`) is the owner's avatar and personal brand, the same in every video.
- `inspiration/`: @legal_ou_pas reference videos, French transcripts and contact sheets.
- `reference/`: the old channel's playbook and skills (hints only).
- `archive/movie-clips/`: everything from the abandoned movie-clips niche (source films in `clips/` ~6.7 GB, video 001-force-field, its editor code and music). Safe to delete if the user says so.

## Video toolkit
- Global skills in `~/.claude/skills`: Remotion (14), HyperFrames (6 core), `ffmpeg-skill`, `video-tool-router` (free and local renders, laptop memory rules).
- Remotion in `editor/` is the editor for this format. `editor/remotion.config.ts` has the tested delivery settings (BT.709 yuv420p, CRF 16) and the low-memory x264 cap. Keep them.
- Preview: `cd editor && npx remotion studio`. Quick check: `npx remotion render v<id> ../videos/<id>/out/preview.mp4 --scale=0.5` (~1 min).
- If a render dies with `x264 malloc failed`/`EPIPE`, it's memory: close apps and lower concurrency.
- Free only: no HyperFrames cloud/Pro/HeyGen features unless the user asks.

## Keys and services
- `.env`: ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID, APIFY_TOKEN, SKETCHFAB_API_TOKEN. Never print or share it.
- MCPs are global and work here too: playwright, context7, firecrawl, Apify (claude.ai connector + plugin), Claude in Chrome.
- ffmpeg: `C:/Users/HP/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/`
- Google Drive: every finished video goes to `G:\My Drive\Body Roulette\Videos\<NNN-slug>\` as `<NNN-slug>.mp4` + `<NNN-slug>-caption.txt` (one subfolder per video; user decision 2026-11-28). Do this after every final render. Also create an empty `G:\My Drive\Body Roulette\Analytics\<NNN-slug>\` for every video (user puts TikTok analytics screenshots there after posting; user rule 2026-12-07). **Before making any new video, read the screenshots in the Analytics folders of the last 2 videos** and give a short readout (see the skill). The profile image is kept in `brand/`.

## Niche-specific caution
- **Medical accuracy is the main risk.** Source every fact (CDC/NIH/Mayo/peer-reviewed) in `sources.md`. No dosages or treatment advice. 911 for emergencies, 988 for mental health. See FORMAT.md §2.
- Everything is original animation and voice, so there's no reused-content or copyright problem. Check Creator Rewards eligibility honestly (videos need to be over 1 minute; ours are ~62 s).
- @legal_ou_pas is the user's OWN French channel (stated 2026-11-28). A viral French video can be remade in English frame by frame (same decoys, beats, props, timing), with our mascot, Liam's voice and sourced US facts.

## Review notes (Preview Studio app, since 2026-12-17)
The user reviews videos in the "Preview Studio" desktop app (C:\Users\HP\preview-studio, config `.preview.json` here). It opens Remotion Studio and lets them draw and comment on frames.
- Notes are in `videos/<id>/notes/notes.json` plus `note_NNN_<t>s.jpg`. When the user says "check notes", read the open and "reopened" notes, look at each image, and fix it.
- Then set that note's `status` to "fixed" and add a one-line `reply`. A "reopened" note means the last fix didn't work.
- `notes/approved.json` means the user approved the video for the final render.

## Two places, one project: laptop and cloud (phone)
GitHub holds the shared copy. A session is in the cloud when `CLAUDE_CODE_REMOTE=true`.
- **Read first in the cloud:** `memory/global-rules.md` (the user's global rules) and `memory/MEMORY.md` (memory index; open the files that fit the task). On the laptop these load by themselves.
- **Laptop, start:** `git pull`, then `node tools/cloud-sync.mjs`. **Laptop, end:** `node tools/cloud-sync.mjs`, commit, push. Never work on the same video in both places at once.
- **Cloud, end:** commit and push, and tell the user which branch. New lessons go straight into `memory/`, `.claude/skills/` or the docs in the repo (never `~/.claude`, it is wiped). A branch must be merged into `main` before the laptop sees it.
- **Cloud paths:** skills are in `.claude/skills/` (judj = `.claude/skills/judj/scripts/extract.py`), ffmpeg is on PATH, use `python3`. `tools/cloud-setup.sh` runs at session start; if it printed FAILED, say so before rendering.
- **Not in the cloud:** `G:\My Drive`, `.env` keys, old renders, `archive/`, earshot. Ask the user to attach analytics screenshots and the voice mp3. `voice.mjs --file` uses free local speech-to-text when there is no ElevenLabs key.
- **Render length:** start full renders in the background. The mp4 is not committed (`out/` is ignored): hand it to the user another way and say where it is.
