# Channel profile: Body Roulette (@bodyroulette)

**Load this profile when** the video is in `c:/Users/HP/Desktop/body roulette/` (`videos/<NNN-slug>/out/`), or the user says it is a Body Roulette video. It sits ON TOP of the universal rubric and the `faceless-explainer` type. Where they disagree, this file wins.

- **Sources:** `PLAYBOOK.md` (stats + lessons, newer than this file: re-read it first), `FORMAT.md`, `.claude/skills/body-roulette-video/SKILL.md`, the video's `sources.md`, `scenes.json`, `audio/words.json`, and the project memory.
- **Calibration log:** `c:/Users/HP/Desktop/body roulette/judj-calibration.md`
- **Where reports go:** `videos/<id>/out/judj-report.md` (next to the video); evidence in `videos/<id>/judj/` (`--out videos/<id>/judj --words videos/<id>/audio/words.json`).
- **Format:** "24 hours with ___": a roulette picks a disease, the mascot lives it hour by hour. Animated 2D (Remotion, `editor/src/day/`), English, US facts, ~50–62 s. English remake of the user's own French channel @legal_ou_pas.
- **Audience (actual, updated 2026-12-12):** 53–77% female, 18–34 (~70%). **US since 015** (84–97.5% US); 001–014 were mostly UK.
- **Retention benchmarks (Studio, 012–017):** kept@0:03: dismissal-quote frame 0 (endo, sickle cell) 61%, visible-sign frame 0 (PCOS mirror) 73%, situation frame 0 (ADHD tabs) 40%. Avg watch: winners 15–24 s (38–40%). judj under-predicted kept@0:03 by 10–20 pts on all 3 (015–017): use 58–70% for those opener types. Shares + saves, not retention, separated 016 (36k: 98 shares, 233 saves) from 017 (1.8k: 3 shares): score share/save potential in Script/Topic.

## Channel evidence (tag [ch])
- **Hook:** 001–004 lost about half the viewers at 0:01 with the slow grey roulette opener (frame 0 = tiny icons on empty blue). From 005 the fix is a fast hook: the mascot **mid-symptom** in frame 0 + "24 HOURS WITH ___" + the slot landing by ~1.5 s.
- **Views:** 001 549 · 002 509 · 003 107 (2nd post in 7 h) · 004 2,992 (shortest, searchable topic, 3 shares). 005–007: not in PLAYBOOK yet.
- **Avg watch:** 9.1–12.6 s; % watched 13–18%; full watch 2.5–4.3%.
- **Comments:** 0 on 3 of 4 videos, with the "what should the roulette land on next?" CTA. The French account gets 100–350 per video with the same CTA.
- **French topic views** (the same topic's ceiling in the format): stroke 382k, migraine 316k, scoliosis 221k, mono 215k, eczema 206k, T1 diabetes 147k, epilepsy 131k, asthma 115k, Alzheimer's 110k; weakest: hemorrhoids 15k.
- **Cadence:** max 1 post a day (003's low views followed a 2nd post in 7 h).

## User's style rules (tag [user]): flag breaks, don't re-argue
- The mascot (`Character.tsx`) is the user's personal brand: the same young guy in every video, even for old-age diseases.
- Fixed blue background for every scene (`BG_FIXED`, 2026-11-27): "scene changes are new content, not new colours".
- SFX always clearly under the voice. No music bed (testing). Loudness −14 LUFS.
- Medical accuracy is the main risk: every claim sourced in `sources.md`; no dosages; 911/988. Hedges ("up to", "tends to") must survive into the script and the on-screen text.
- Scripts are often the user's own; the voice is the user's ElevenLabs take (Liam, or the PVC "Jack John" from 008). Score a script choice's cost once, tagged "user decision".
- Show the topic + script and wait for a go before voice/video (memory).

## Checks specific to this format
- Every beat's `at` anchor: a one-word anchor can match an earlier word ("By" matched "surrounded by" in 008). Check that each beat starts where intended (sheet vs words.json).
- `scramble` speech bubbles without `clear: true` show `#@!%`, the cartoon convention for swearing.
- The clock should keep moving; a stretch with a frozen clock and no new hour is a dip.
- Is there a NEXT ONE? card or another ask? (`noOutro`).

## Predicted outcome bands (PROVISIONAL: 4 data points, none judged before posting)
| Overall | Band | Examples |
|---|---|---|
| < 5.0 | Dies in batch 1 (< 300 views) | 003 (107, but cadence) |
| 5.0–6.9 | Batch 1 only, ~300–1K | 001 (549), 002 (509) |
| 7.0–8.4 | Second wave, ~3K+ | 004 (2,992) |
| 8.5+ | Breakout toward French levels (100K+). Not seen yet | — |
Replace these bands as soon as 3+ judged videos have results.
