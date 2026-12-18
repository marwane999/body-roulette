---
name: whyway-2d-explainer
description: Production bible for The Why Way's 2D motion-graphics explainers (style A, like video 001 "Why is there no I-50?": maps, diagrams, road-sign brand, shields, karaoke captions, CTA stickers, rendered by code with our Canvas engine + headless Chrome + ffmpeg, Swoosh-style script structure). Use when the user wants a 2D / map / diagram / "like video 1" video - topic, script, hook, storyboard, scene.js, SFX, render, QA, posting or review. This is the channel's current main style (realistic Blender 3D was tried and paused on 2026-11-23).
---

# The Why Way: 2D motion-graphics explainer (style A), production bible

> This skill is a copy of `swoosh-explainer` (2026-11-22), narrowed to the **2D style of video 001**. The original skill stays untouched.
> The shared video log is `playbook/video-log.md`. A realistic Blender 3D style was tried for video 002 and **paused by the user (2026-11-23)**. Its skill was deleted, but the research is kept in `playbook/03-realistic-3d-style-research-2026-11-22.md`.

## 0. Project status and rules (read first)

**Goal:** a US-audience TikTok account that reaches the Creator Rewards thresholds: **10K followers and 100K views in the last 30 days**. Creator Rewards only pays on videos **over 60s**, but **until the account breaks out we post 30–40s videos** (section 0b): reach first, monetized length later. Every video is **100% original**.

**Working rules the user has set:**
- **Quality over quantity.** We make **one topic at a time and one great video per day at most.** Never batch 10 ideas or 3 rushed videos.
- **Copy Swoosh's structure exactly** (section 3). We copy the *format*, never his videos, assets or topics word for word.
- **This skill = 2D only** (maps, diagrams, icons, signs, charts, simple top-down sims drawn in Canvas). Video 001 is the reference: approved by the user after the hook + SFX fixes.
- Video 002 (the three.js X-ray version) is **final as it is**. The user calls it "the 2D you made before" and doesn't want it recreated. Don't mix three.js 3D into new videos unless asked.
- **Sound (lesson from 2026-11-23):** only the clean synthesized SFX from `tools/sfx.mjs`. **Never use the `bed*` noise ambience**: the user heard it as a loud hiss.
- Next videos: **003 = checked-bag journey**, **004 = why waiters make $2.13/hour (tipping)**.
- **Voice:** ElevenLabs. The user records the narration on the website (section 6).

**UPDATE 2026-11-25 (overrides the length rules in sections 0 and 3):** until the account breaks out, every video is **under 60s, ideally 30–45s (~100–140 words)**. Every video must also be built for comments (a debate topic + a two-sided question at the end). Read `playbook/04-viral-research-2026-11-25.md` before picking a topic or writing a script. It covers algorithm signals, completion targets, competitor formulas (Zack D Films 30–40s cold-open stories; @1hidden_by_design "If you… / But… / So you…" chains; @wscevl ending on "Would you…?"), the three-layer hook, and the ranked topic table.

## 0b. ANALYTICS LESSONS FROM VIDEOS 1–3 (2026-11-26, overrides everything below)

Screenshots: `G:\My Drive\The Why Way\Analytic\Video 1..3`. Every future video must fix all of these.

| | 001 I-50 | 002 Knuckles (made private) | 003 Yellow light |
|---|---|---|---|
| Length | 1:32 | 1:22 | 1:24 |
| Views | 588 (died after day 1) | 59 (never left the first batch) | 1,134 in 19h, still climbing (~150/h) |
| Avg watch | 26.9s (29%) | 20.7s (25%) | 25.2s (30%) |
| Full watch | 13.3% | 8.3% | **2.5%** |
| Kept at 1–3s | 83% at 0:01 | 57% at 0:03 | 61% at 0:03 |
| Likes / comments / shares / saves | 30 / 0 / 5 / 2 | 3 / 0 / 0 / 0 | 33 / 0 / 0 / 2 |
| Country | **US 82%** | – | **UK 57%, US 30%** |
| For You traffic | 96% | – | 99% |
| New followers | 1 | 0 | 0 |

**Problem → fix (mandatory):**
1. **Too long. Viewers give us ~25s no matter what.** 25s of an 85s video = 30% and ~3% finish. → **Every video 30–40s (~95–125 words at ~190 wpm). Hard cap 45s.** If a script runs longer, cut a step; never speed the voice past ~1.2× to fit. Target completion ≥40%, avg watch ≥70%.
2. **The first 3s leak 17–43% of viewers.** 001's bright title + already-moving map held best (83%). → Frame 0 is bright, high-contrast and **already in motion**; the spoken line is a stake or flat surprising claim (5–10 words); the on-screen text sharpens it, never repeats it. Something visibly happens in the first second (no static backdrop behind a text slab, which was 003's weak point).
3. **Wrong country (003 = UK).** → (a) Pick **US-only** topics where possible (US laws, $ amounts, US brands/places, US-only habits), so the non-US test batch doesn't connect. (b) Say a US marker in the first sentence or on frame 0 ("in America", a state, "$", "the IRS", "the DMV"). (c) Use US words (yellow light, gas, check, restroom, freeway). (d) **Post 7–10 PM US Eastern = 00:00–03:00 UTC** (use TikTok's schedule feature). 003 was posted at ~9am ET / 2pm UK, so it was seeded to the UK.
4. **Zero comments on all three.** → A debate topic, one easy mid-video question (e.g. "Which state are you in?"), a two-sided yes/no ending, and our own first comment straight after posting. Reply to the best comment with a video (= our part 2).
5. **Shares only came on 001 (map + hidden system).** → Every video needs one "send this to…" payoff: a fact people repeat or a rule they can use.
6. **Topic novelty.** 002's myth was already known and posted by others → the hook must promise something the viewer does not already know (freshness check in section 2 stays mandatory).
7. **Don't delete or re-upload a video that is still growing** (003). TikTok can retest old videos later.
9. **Motion must feel "expensive", not template (outside review of 005, 2026-11-26).** Reuse the helpers in `videos/005-tipping-wage/scene.js`: living characters (`person()` with breathing, blinks, eye tracking, reactions), `spring()` fills that overshoot and settle, `IMPACTS` + `shake()` on every slam/stamp, coins that bounce (`coin()` with spin), bills with flutter + motion trail, `liftState()` (map states pop up with a shadow), slow camera push/drift on flat shots, and whip transitions with a motion smear (offscreen-canvas copies) instead of hard cuts. Hook pattern that the user designed: tight top-down action on frame 0 (hand slaps cash on the receipt's TIP line) → fast whip-tilt to the front view exactly on the spoken subject word → a mini story (waiter grabs one bill, the rest fly past him to the boss) → freeze-frame on the punch word.
10. **Flat top-down maps with tiny objects read as "not clear / boring" (user, video 006 v1, 2026-11-27).** For anything physical (cars, roads, queues) use the canvas 3D drone-camera renderer in `videos/006-zipper-merge/scene.js` (`setView`, `poly` with near-plane clipping, `obox` oriented boxes, `drawCar` with brake lights/blinkers, `drawWorld` with sky/trees/haze, `mixCam` for one smooth continuous camera move). Frame 0 = a chase cam right behind the viewer's own object, labeled YOU, with a call-out text ("YOU'RE MERGING WRONG.").
10. **Stickers covered the key moment in 3 videos in a row (outside reviews of 004/005/007).** → "follow for more" goes on the end card only (after the yes/no, ~T.end+0.45s, centered at y≈1420). "double tap" stays at ~80% (user rule) but sits small in the top-left corner (x≈205, y≈250), never over the action. Captions at size 70 (`E.captions(t, { size: 70, y: 1420 })`); the old 50px was called too small. Spring-animated numbers must be clamped (`Math.min(value, target)`), because the overshoot showed "65%" before "55%".
8. **0 new followers from 1.7K views.** → End card + a series name so a viewer has a reason to follow (e.g. "Why Way #5"), and keep the profile/display name as "The Why Way".

**Review routine after every post:** at 24h and 7d ask the user for the same 4 screenshots (Overview key metrics, retention, traffic sources, Viewers age/country) in `G:\My Drive\The Why Way\Analytic\Video N`, fill the table above and the video log, and write one new problem → fix line here if a new problem shows up.

**Reminders:**
- ✅ ffmpeg 9.1 installed (2026-11-22) via winget. If `ffmpeg` isn't on PATH in the shell, use the full path: `C:\Users\HP\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin\ffmpeg.exe`

**Reference files:**
- `playbook/01-swoosh-viral-breakdown.md`: per-video stats and a frame-by-frame breakdown of 13 hits
- `inspire/`: the 13 Swoosh source videos (reference only, never reuse their footage)
- Apify data (2026-11-22): dataset `9RDk290f7g7Lfz1V9` (43 videos and stats), key-value store `2aAqT7Sul1cMm17Sx` (subtitle .vtt files = full scripts)

- `playbook/02-topic-research-2026-11-22.md`: competitor landscape + topic demand (tipping, knuckles, sneezing, luggage)
- Reference render: `videos/001-interstate-numbers/` (scene.js = the best example of a finished 2D scene)

**Video log:** `playbook/video-log.md` (shared with the 3D skill). Add a row for every video, then after posting pull stats at 24h/7d with Apify and write one lesson there.

---

## 1. What we learned from @swoosh.mov

- The account was about 5 weeks old with 43 videos, ~7.3M views and only ~6.1K followers. **His first 13 videos all flopped** (under 27K). Then the UK roads video hit 1.9M. Expect a slow start and keep going.
- About 1 in 3 videos after the breakout passed 100K views.
- **Winning topics:**
  1. The hidden system behind something people see every day (road numbers, time zones, Pac-Man ghost AI, lane switching)
  2. Survival or practical skills (CPR, choking), which earn the most saves and shares
  3. Situations the viewer has been in (flying, traffic, fruit flies in the kitchen)
  4. Nostalgia or gaming
- **Losing topics:** textbook science (sky blue, water cycle, mitochondria, rain forecasts), brand-specific tech (Whoop), abstract algorithms (Google Maps), and timely trivia with no personal payoff (GTA VI, 37K).
- **His weakness, our opportunity:** very poor follower conversion (7.3M views, 6.1K followers). He has no named series and no "part 2" teasers. We fix that.

## 2. Topic filter (every topic must pass before we script it)

Score each line out of 2. **We need 8 or more out of 10.**
1. **Everyday and personal:** the viewer has seen or lived it, ideally in the US.
2. **Hidden system or myth-bust:** there's a "wait, what?" reveal, not just a definition.
3. **Payoff they can use or repeat:** a rule, a skill, or a fact they'll tell friends.
4. **Visualizable in 2D:** a map, a diagram, a top-down simulation, signs, numbers. (If a topic only works with realistic people or objects, it's a poor fit for now.)
5. **Real specifics exist:** a study, a year, a place, a named person, a number.

Reject anything that sounds like a school chapter title.

**Freshness check (mandatory since 2026-11-24, before scripting).** Video 001 (interstate numbers) turned out to be a near-copy of an existing hit: @wscevl (843K followers) posted "How to read the US highway Interstate Secret Code" on 2026-10-02 → 1.8M views, 10% likes, 3.3% shares; same rules, same I-50 gap, same 3-digit loops. Video 002's exact hook ("the doctor who cracked ONE hand for 50 years") had also been posted by small accounts days earlier. So for every candidate topic:
1. Search TikTok with Apify (`clockworks~tiktok-scraper`, `searchQueries` = 2–3 phrasings, `searchSection: "/video"`, ~15 results) and list the top videos: views, date, account size, angle/hook.
2. **Reject** if a similar explainer did >500K in the last ~6 months with the same angle. **Proceed** only if: no recent hit, OR we have a clearly different angle/payoff (and say what it is).
3. Show the user this table when proposing the topic.

## 3. The exact Swoosh structure (script template)

Target: **200–300 words, 75–105 seconds**, at about 160–185 words per minute.

```
[0–3s]   HOOK LINE: one of the 5 hook types below
         + a DIFFERENT on-screen text hook (double hook)
[3–8s]   THE QUESTION: "So what stopped you?" / "So how does it know?" / "So what do you do?"
[8–15s]  CREDIBILITY: a specific experiment or fact with a year, place and number
         "In 2008, researchers in Japan put 22 cars on a circular track..."
[15–60s] MECHANISM in 3–5 tiny steps. Each step ENDS with a NEW mini-question,
         one every 8–15s: "But why start in London?" "But why so many?"
[~45–70%] PATTERN INTERRUPT: "And here's the weird part..." / "Here's the strangest part..."
         + switch the visuals to dark mode
[60–90%] BONUS NUGGET: a person, a culture reference, or a myth-bust
         (the Romans, "Stayin' Alive", the designer's own quote)
[END]    PAYOFF: one of the 4 endings below
         + a short closing CTA: "Follow for part two." or "Follow for more."
           Keep it short and generic. Don't name the next topic in the voice-over (the user's preference).
```

**The 5 hook types:**
1. **"You" scenario:** "You're on the highway and everything stops."
2. **Counter-intuitive claim:** "Britain numbers its roads like a clock." / "Only the red ghost is hunting you."
3. **Everyday mystery:** "Fruit flies seem to appear out of thin air, even inside a sealed container."
4. **Advice reversal:** "The advice for choking changed recently."
5. **Timely event:** use with care. The GTA video was his weakest.

**The 4 endings:**
1. **Reframe punchline:** "So as far as the numbers go, the Midlands counts as London."
2. **Actionable rule:** "So pick a lane and stay in it."
3. **Cliffhanger cut:** end mid-sentence ("And when they do,"), which makes the video loop.
4. **Stakes callback:** return to the opening threat or timer and resolve it.

**Writing micro-rules:**
- Sentences of 4–12 words. Say "you" constantly. No intro and no "hey guys".
- Use concrete comparisons: "the aisle is about as wide as your shoulders", "to an ant, your house is miles".
- Use myth-bust lines: "CPR doesn't restart the heart. You become the heart."
- Put "~" on approximate numbers and only use facts we can source. **Fact-check everything.**
- Refer back to earlier videos ("remember the phantom jam?") to build a series.

## 4. Visual and overlay system

**Format:** 1080×1920 (9:16), 30fps. Leave the TikTok UI safe zones clear: about 150px at the top, about 420px at the bottom, and about 140px on the right side.

**Overlays (use them in every video):**
1. **Frame-0 title:** 2 lines, white extra-bold sans with a soft shadow, at the top third. One or two keywords are colored: **red/orange = danger or negation**, **yellow = curiosity**. Fade out at 2.5s. **First cut at 3.0s.** This frame also works as the cover.
2. **Karaoke captions:** a small dark translucent rounded box at about 72–78% of the frame height, 2–5 words per chunk. Spoken words are white, upcoming words grey, keywords yellow.
3. **Big number callouts:** bold numerals with a small unit and a tiny label underneath ("~19 mph", "379", "~25%").
4. **Date cards and flags** for studies ("In 2008" with a 🇯🇵 flag).
5. **Leader-line labels** on objects, including a **"you"** label on the viewer's avatar.
6. **Chapter progress bar** at the top: 5–6 dots, with the final payoff chapter highlighted yellow.
7. **Tension timer** when there are stakes (a countdown or count-up).
8. ~~Watermark~~ **No @handle watermark** (user's rule, 2026-11-25; `E.watermark()` is a no-op).
9. **Cinematic hook (2026-11-25):** open inside the scene with fast motion. Video 003 has a reusable pseudo-3D first-person road view in `videos/003-yellow-light-trap/scene.js` (`pj`, `gq`, `fpWorld`, `interior`, `slab`, `brackets` for freeze-frame). Every spoken line gets its own literal visual.

**CTA stickers (animated, every video):**
| CTA | Timing |
|---|---|
| "double tap ❤️" | **~80% of the video** (user's rule, 2026-11-25) |
| "tap here" + arrow pointing at an object | 21–30s |
| "follow for more" + cursor click | 55–65% through the video |
| End card: "Part 2 tomorrow" | Last 2s (our addition) |

**Pace:** a visual change about **every 2.5–3.5s** (a new shot, zoom, label or number). The camera is always moving: slow push-ins, orbits, pans.

**Act colors:** a light setup → **dark navy** for the twist, history or danger → light again for the payoff. The final shot should mirror the opening shot so the loop feels seamless.

**Our brand: "Road Sign" (chosen 2026-11-22). Never copy Swoosh's assets.**
Preview: https://claude.ai/artifact/EqcMrs6YcgEvsE7sVHd9E4
- **Font:** **Overpass** (Google Fonts, open-source, based on Highway Gothic, the US road-sign lettering). Titles in Overpass 900, numbers in 800, captions in 700.
- **Palette:**
  | Token | Hex | Use |
  |---|---|---|
  | Paper | `#EEEDE6` | Light-mode background |
  | Land | `#DCDACD` (edge `#C3C0B0`) | Map land |
  | Asphalt | `#171A1F` (land `#232830`, edge `#343B45`) | Dark mode for the twist/history act |
  | Sign green | `#0B6E4F` | North–south routes, positive |
  | Shield blue | `#1F4E9C` | East–west routes, interstate shield body |
  | Shield red | `#C8102E` | Interstate shield top band |
  | Curiosity yellow | `#FFC72C` | Keywords, CTAs, curiosity |
  | Danger red | `#EF4B4B` | Negation, warnings, crossed-out items |
  | Ink | `#2A2D33` | Dark text on light |
- **Signature elements:** interstate-style shields, green road-sign cards for labels, mile-marker ticks, and asphalt dark mode.
- **Channel name:** **The Why Way**. **Handle:** `@thewhyway` (chosen 2026-11-22). Use it in the watermark on every video, in Overpass 800 at small size and 75% opacity.
- **Logo idea:** a top-down road that curves into a question mark, with a yellow road-reflector dot, on sign green.
- **Profile image (made 2026-11-23):** `brand/avatar-green.png` (1080×1080, main). Alternates: `avatar-night.png` and `avatar-yellow.png`. Source `brand/avatar.html`; re-render with `node brand/render-avatar.mjs`, which also writes `avatar-preview.png` showing the circle crop at real TikTok sizes.
- ⚠️ Don't use the official red/blue Interstate shield in the **logo**: it's an AASHTO trademark. Using it inside videos to explain roads is fine.

## 5. Visual style of this skill

| Style | Look | Status |
|---|---|---|
| **A: 2D map/diagram motion graphics** | Muted light-grey/cream paper, colored route lines, road shields, sign-green cards, asphalt dark mode for the twist | ✅ Built and approved (video 001). Code: Canvas engine → frames → ffmpeg |

Not in this skill:
- Realistic Blender 3D: paused (see the note at the top).
- three.js X-ray / low-poly 3D (video 002) → the user disliked the look (2026-11-22). The code still exists (`render/gl.js`) but don't use it unless the user asks.

## 6. Audio

- **One calm, clear US narrator.** The voice starts at 0.0s.
- **No music.** Swoosh's newest videos are completely silent between sentences. If we ever add a music bed, keep it at least 25 dB under the voice.
- **Sound effects: YES, on every video (the user's call, 2026-11-22: "no sound effects is bad").** This is a deliberate edge over Swoosh, who has none. All SFX are synthesized in code by `tools/sfx.mjs` (whoosh, whooshBig, swish, down, up, pop, tick, ding, thud, stamp, bell, click, drive, crack, bloop, fizz, hum), so they're 100% original. Put them on **visual beats, not every word**: camera moves = whoosh, shields/signs/stickers = pop, label sweeps = tick, reveals/numbers = ding, date cards = thud, dark-mode switch = down + thud, back to light = up, red X = stamp, cursor = click. Scenes register them with `E.sfx(name, t, { gain, pitch })` tied to `cue()` times. Video 001 has ~100 events. Audition all sounds: `node tools/sfx.mjs --demo out.wav`.
- **Loudness:** the render normalizes voice + SFX toward **-14 LUFS** (TikTok level). The user's raw ElevenLabs export was -22.4 LUFS, which is too quiet. Normalizing is not "editing the user's audio"; pauses and timing stay untouched.
- Use ElevenLabs. Pick one voice and **never change it**, because a consistent voice is part of the brand. Voice ID: in `.env` (`ELEVENLABS_VOICE_ID`). The API key is restricted to Text to Speech + Speech to Text.
- **User's preference (video 001):** the user generates the narration themselves on the ElevenLabs website and drops it in `videos/<id>/audio/narration_user.mp3`. Then run `node tools/stt.mjs <mp3> <audio-dir>` to get the word timestamps (`words.json`). **Don't tighten pauses or edit the user's audio unless asked.** The user disliked the auto-tightened version.
- **Pace (lesson from video 001, 2026-11-24):** the user found our native pace (~158 wpm) too slow next to competitors and sped the final video 1.2× in CapCut before posting (110s → 92s). **Target ~185–195 wpm.** Ask the user to set the ElevenLabs speed slider higher (~1.1–1.2), or speed up the whole final video ~1.15–1.2× in our ffmpeg render (`setpts` + `atempo`, which keeps the voice pitch) so captions and SFX stay in sync. Check the final length is still over 60s.
- `tools/tts.mjs` (API generation with timestamps) and `tools/tighten-pauses.mjs` exist but are optional.
- In TikTok, post with "original sound".

## 7. Daily workflow (one video at a time)

1. **Topic:** propose a few candidates, score them with the section 2 filter, and the user picks **one**.
2. **Research:** find 3–5 sourced facts, one experiment or named person, and one bonus nugget. Write down the sources.
3. **Script:** follow the section 3 template exactly. Write 2–3 alternative hooks and pick the strongest.
4. **Storyboard:** one scene per caption chunk, a change every ~3s, each scene noting its overlay and act color.
5. **Voice:** generate it in ElevenLabs, then get word timestamps for the karaoke captions.
6. **Animate and render:** write `scene.js` (2D Canvas) → frames → ffmpeg, plus captions, CTA stickers and SFX.
7. **QA:** run the section 8 checklist and fix anything that fails before posting.
7b. **Deliver:** copy `out/<id>.mp4` to `G:\My Drive\The Why Way\renders\` AND write `<id>.txt` next to it with the post time, the caption + hashtags (one copy-paste line) and the first comment to pin (user's rule, 2026-11-26).
8. **Post:** **7–10 PM US Eastern = 00:00–03:00 UTC** (section 0b; schedule it in TikTok). Post our own first comment (a real question) right away. Caption = a title-case question or claim plus 4–5 hashtags ending in `#Explained`.
9. **Review:** log stats at 24h and 7 days in `playbook/video-log.md` and write down one lesson.

## 7b. Production pipeline (built for video 001, reuse for every video)

```
videos/<id>/
  script.md         script, timings, sources
  storyboard.md     shot list
  narration.txt     spoken text (only used if generating through the API)
  audio/narration_user.mp3   the user's ElevenLabs export (preferred)
  audio/words.json  word timestamps <- node tools/stt.mjs <mp3> <audio-dir>
  scene.js          the video's timeline (cues off spoken words)
  preview/          test frames;  out/<id>.mp4 final render
render/engine.html + engine.js   brand engine: map, roads, shields, sign cards, date cards, callouts,
                                 karaoke captions, CTA stickers, chapter bar, watermark, light/dark acts
data/map-world.json  lower-48 states + all interstates + US routes, Albers-projected
                     (built by tools/build-roads.mjs + tools/build-map.mjs from US Census TIGER 2024)
                     "US-1~", "US-101~", "US-50~" = continuous versions (TIGER only has their freeway pieces)
```

**Commands:**
- Preview frames: `node tools/render.mjs videos/<id> --preview 0.6,20,66`, then build a contact sheet with ffmpeg `tile=6x3` and review it.
- Full render: `node tools/render.mjs videos/<id>` writes `out/<id>.mp4` (H.264 CRF 17, AAC 192k, 30fps). It takes a few minutes. The MP4 has its private metadata stripped automatically (no global tags, creation time, encoder/ffmpeg version, chapters or x264 settings block). If you edit a final MP4 in another tool afterwards, re-strip it: `ffmpeg -i in.mp4 -map 0 -c copy -map_metadata -1 -map_chapters -1 -fflags +bitexact -bsf:v filter_units=remove_types=6 -metadata:s encoder= out.mp4`.
- Partial render: add `--from 60 --to 75`.
- Audio only (seconds, for checking SFX timing/levels): `--audio-only` writes `out/<id>_mix.wav`. Voice only: `--no-sfx`.

- If no `words.json` exists yet, render.mjs still renders (no cues), which is useful for look-dev.
- To build a cue-driven scene BEFORE the voice exists: `node tools/est-words.mjs videos/<id>` writes estimated timings (~190 wpm) from `narration.txt`. `tools/stt.mjs` overwrites them once the real mp3 arrives. Cue on words, never on numbers (STT may write "1960s" or "nineteen sixties"; norm("7.7") = "77").
- When handing the script to the user for recording, point to `narration.txt` only and never show an abbreviated script in chat (video 003: the user recorded the chat summary → 50s take, unusable).
- (The engine also has an optional three.js layer, `E.gl3d()`, from video 002. It's not used in this style.)
- Cue gotcha: `cue("until")` finds the FIRST "until" in the whole script. Always pass an `after` time for common words.

**Hook data from video 001 analytics (2026-11-24):** 81.9% US + 96.6% For You (distribution fine), but ~2 in 3 viewers swiped away in the first 2–5s; after that the curve was flat. The first 3 seconds decide everything. Opening must have: a personal stake or a promise to the viewer ("your mom said…", "you'll never…"), a spoken line that creates a question rather than states a fact, and a bright, high-contrast moving image (the muted paper map read as dull at swipe speed; the competitor's bright satellite map + yellow sticker title held better).

**Hook rule (learned on video 001, 2026-11-22):** the first 3s must never be a static wide shot. The user called the original "a frozen image, boring". Open **tight on the mystery itself** (for 001: the empty slot between I-70 and I-40, with a pulsing red dashed ghost "50" shield, traffic on the real roads and none on the ghost lane), with **constant motion** (drift + push-in, moving cars, things popping in), everything **already in color on frame 0** (it's also the cover), and a paper wash behind the title. Then at **3.0s, cut with a fast pull-out + whoosh** into the wide context.
- Renders use the system Chrome (`playwright-core`); no browser download is needed.

**Scene authoring tips:**
- Use `cue("word", afterTime)` to tie every shot to a spoken word. Never hardcode seconds.
- Use `win(t, a, b)` for fade in/out windows and `ramp()` for progress.
- On light paper, title text uses Ink, with keywords in red (negation) or amber. On asphalt, it's white with yellow keywords.
- Always render previews, check the contact sheet, and fix overlaps before doing the full render.

## 8. Quality checklist (run before every post)

- [ ] **30–40s (hard cap 45s)**, 1080×1920, nothing important inside the UI safe zones
- [ ] US-only topic or a US marker in the first sentence/frame 0; US wording throughout
- [ ] Mid-video question + two-sided yes/no ending + our first comment written and ready
- [ ] One shareable payoff ("send this to someone who…" or a rule they can use)
- [ ] Scheduled for 7–10 PM ET (00:00–03:00 UTC)
- [ ] Hook is spoken at 0.0s, a different text hook is on frame 0, and the first cut is at 3.0s
- [ ] The first 3s are in motion and in color (tight on the mystery, never a static wide shot)
- [ ] SFX on the visual beats (whooshes on camera moves, pops on shields/stickers, dark-mode thud); final mix ≈ -14/-15 LUFS
- [ ] A new mini-question roughly every 8–15s, plus a "weird part" interrupt
- [ ] A specific year, place, number or person, and every fact is source-checked
- [ ] Something changes on screen every ~3s and the camera is never static
- [ ] Karaoke captions are in sync, readable and not covering the action
- [ ] All three CTA stickers are in place, plus the series teaser at the end
- [ ] Dark-mode twist and a closing shot that mirrors the opening
- [ ] Our own visuals, voice and script (original content)
- [ ] Watched once on a phone with the sound off and once with the sound on
