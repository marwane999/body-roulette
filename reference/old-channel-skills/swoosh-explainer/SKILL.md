---
name: swoosh-explainer
description: Production bible for our US-targeted faceless TikTok explainer channel, modeled on @swoosh.mov. Use for anything about this channel - picking a topic, writing a script or hook, planning visuals/scenes, overlays and CTAs, voice-over, rendering, captions/hashtags, posting, or reviewing a video's performance. Contains the exact Swoosh structure we follow, the visual system, quality checklist, and the project's current status and reminders.
---

# Swoosh-style explainer channel: production bible

## 0. Project status and rules (read first)

**Goal:** a US-audience TikTok account that reaches the Creator Rewards thresholds: **10K followers and 100K views in the last 30 days**. Every video must be **over 60s** and **100% original**.

**Working rules the user has set:**
- **Quality over quantity.** We make **one topic at a time and one great video per day at most.** Never batch 10 ideas or 3 rushed videos.
- **Copy Swoosh's structure exactly** (section 3). We copy the *format*, never his videos, assets or topics word for word.
- **Visual styles: test all four.** Video 1 = A (map). Video 2 = D (X-ray hand, knuckles). Next planned: B (checked-bag journey), then C (why waiters make $2.13/hr, 3D characters; hardest, competitor @zackdfilms92 is 8.1M followers). (Updated 2026-11-22: the user wants to test A, B, C and D, and does NOT want "part 2" of video 1 next.)
- **Voice:** ElevenLabs, with the voice still to be chosen together with the user.

**Reminders to raise with the user:**
- ⏰ **Bring up styles C (stylized 3D characters) and D (X-ray / scientific 3D)** once the A/B pipeline is producing videos reliably, after the first few published videos. They drove CPR (531K, 2.25% saves), the plane shade (395K) and choking. See section 5.
- ✅ ffmpeg 9.1 installed (2026-11-22) via winget. If `ffmpeg` isn't on PATH in the shell, use the full path: `C:\Users\HP\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin\ffmpeg.exe`

**Reference files:**
- `playbook/01-swoosh-viral-breakdown.md`: per-video stats and a frame-by-frame breakdown of 13 hits
- `inspire/`: the 13 Swoosh source videos (reference only, never reuse their footage)
- Apify data (2026-11-22): dataset `9RDk290f7g7Lfz1V9` (43 videos and stats), key-value store `2aAqT7Sul1cMm17Sx` (subtitle .vtt files = full scripts)

**Video log** (add a row for every video we publish):

| # | Date | Topic | Style | Hook | Views 24h | Views 7d | Like% | Share% | Save% | Lesson |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | _post date_ | Interstate numbers / "Why is there no I-50?" | A (map) | Text: "Why is there no I-50?" + spoken: "Interstate numbers aren't random. Every one is a map." | | | | | | Rendered 2026-11-22 (`videos/001-interstate-numbers/out/001-interstate-numbers.mp4`, 110.4s). User approved, then on review flagged a boring frozen hook and no SFX. **v2 re-render (same day):** new animated hook, ~100 synthesized SFX, loudness -22.4 → ~-15 LUFS. Known nit: EXIT 80/120 signs overlap slightly at ~1:04. |
| 2 | _post date_ | Cracking your knuckles (bubble, 20-min reload, Unger one-hand experiment) | **D (X-ray 3D)** | Text: "Does cracking your knuckles cause arthritis?" + spoken: "That crack isn't your bones. It's a bubble being born inside your finger." | | | | | | Topic chosen from research (`playbook/02-topic-research-2026-11-22.md`: 2.9M median US views, no animated explainer ranking). First 3D video. ~98s. |

**After posting:** ask the user for the TikTok link, then pull public stats with Apify (`clockworks/tiktok-scraper`, `postURLs`) at 24h and 7 days. Ask the user for screenshots of the in-app analytics (average watch time, % watched the full video, retention graph drop-off point, traffic sources, % US viewers). Then compare against section 1 and write one lesson in the log.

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
4. **Visualizable in style A or B:** a map, a diagram, or a top-down simulation.
5. **Real specifics exist:** a study, a year, a place, a named person, a number.

Reject anything that sounds like a school chapter title.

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
8. **Our own small watermark** in a corner.

**CTA stickers (animated, every video):**
| CTA | Timing |
|---|---|
| "double tap ❤️" | 12–24s |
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
- ⚠️ Don't use the official red/blue Interstate shield in the **logo**: it's an AASHTO trademark. Using it inside videos to explain roads is fine.

## 5. Visual styles

| Style | Look | Status |
|---|---|---|
| **A: 2D map motion graphics** | Muted light-grey/cream map, colored route lines, road shields, dark navy for the history act | ✅ **Now**: code-generated (SVG/Canvas → frames) |
| **B: Low-poly 3D simulation** | Top-down/isometric, white low-poly cars or peg people, grey ground, dark mode for the twist | ✅ **Now**: code-generated (three.js → frames) |
| **C: Stylized 3D characters** | Toy-like peg/clay people, warm interiors, soft lighting | ⏰ **Later**: remind the user |
| **D: X-ray / scientific 3D** | Dark navy, faceless mannequins, glowing organs | ⏰ **Later**: remind the user |

## 6. Audio

- **One calm, clear US narrator.** The voice starts at 0.0s.
- **No music.** Swoosh's newest videos are completely silent between sentences. If we ever add a music bed, keep it at least 25 dB under the voice.
- **Sound effects: YES, on every video (the user's call, 2026-11-22: "no sound effects is bad").** This is a deliberate edge over Swoosh, who has none. All SFX are synthesized in code by `tools/sfx.mjs` (whoosh, whooshBig, swish, down, up, pop, tick, ding, thud, stamp, bell, click, drive), so they're 100% original. Put them on **visual beats, not every word**: camera moves = whoosh, shields/signs/stickers = pop, label sweeps = tick, reveals/numbers = ding, date cards = thud, dark-mode switch = down + thud, back to light = up, red X = stamp, cursor = click. Scenes register them with `E.sfx(name, t, { gain, pitch })` tied to `cue()` times. Video 001 has ~100 events. Audition all sounds: `node tools/sfx.mjs --demo out.wav`.
- **Loudness:** the render normalizes voice + SFX toward **-14 LUFS** (TikTok level). The user's raw ElevenLabs export was -22.4 LUFS, which is too quiet. Normalizing is not "editing the user's audio"; pauses and timing stay untouched.
- Use ElevenLabs. Pick one voice and **never change it**, because a consistent voice is part of the brand. Voice ID: in `.env` (`ELEVENLABS_VOICE_ID`). The API key is restricted to Text to Speech + Speech to Text.
- **User's preference (video 001):** the user generates the narration themselves on the ElevenLabs website and drops it in `videos/<id>/audio/narration_user.mp3`. Then run `node tools/stt.mjs <mp3> <audio-dir>` to get the word timestamps (`words.json`). **Don't tighten pauses or edit the user's audio unless asked.** The user disliked the auto-tightened version.
- `tools/tts.mjs` (API generation with timestamps) and `tools/tighten-pauses.mjs` exist but are optional.
- In TikTok, post with "original sound".

## 7. Daily workflow (one video at a time)

1. **Topic:** propose a few candidates, score them with the section 2 filter, and the user picks **one**.
2. **Research:** find 3–5 sourced facts, one experiment or named person, and one bonus nugget. Write down the sources.
3. **Script:** follow the section 3 template exactly. Write 2–3 alternative hooks and pick the strongest.
4. **Storyboard:** one scene per caption chunk, a change every ~3s, each scene noting its overlay and act color.
5. **Voice:** generate it in ElevenLabs, then get word timestamps for the karaoke captions.
6. **Animate and render:** style A/B with code → frames → ffmpeg, plus captions and CTA stickers.
7. **QA:** run the section 8 checklist and fix anything that fails before posting.
8. **Post:** 19:00 or 23:00 UTC (2pm or 6pm ET). Caption = a title-case question or claim plus 4–5 hashtags ending in `#Explained`.
9. **Review:** log stats at 24h and 7 days in the video log (section 0) and write down one lesson.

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
- Full render: `node tools/render.mjs videos/<id>` writes `out/<id>.mp4` (H.264 CRF 17, AAC 192k, 30fps). It takes a few minutes.
- Partial render: add `--from 60 --to 75`.
- Audio only (seconds, for checking SFX timing/levels): `--audio-only` writes `out/<id>_mix.wav`. Voice only: `--no-sfx`.

**3D layer (built for video 002, styles B/C/D):** `render/gl.js` (ES module, three.js 0.170 from node_modules via an importmap in `engine.html`) exposes `window.GL`. In a scene: `const G = E.gl3d({ bg, bloom })`, add meshes to `G.scene`, move `G.camera`, then `G.draw(E.ctx)` inside `draw(t)`; 2D overlays draw on top, and SFX/captions work unchanged. `render/xray-hand.js` = procedural X-ray hand (27 bones, marching-cubes skin, `pose.flex/pull`, `mirror`, `setOpacity`, `xrayMaterial` fresnel shader). Renders run headless Chrome with GPU flags. Tips: label 3D points with `Vector3.project(camera)`; put labels on dark pills (glowing X-ray kills contrast); keep the camera ≥8 cm from a joint or it blows out; bubbles = low base + rim, not solid white. If no `words.json` exists yet, render.mjs still renders (no cues) for look-dev.
- Cue gotcha: `cue("until")` finds the FIRST "until" in the whole script. Always pass an `after` time for common words.

**Hook rule (learned on video 001, 2026-11-22):** the first 3s must never be a static wide shot. The user called the original "a frozen image, boring". Open **tight on the mystery itself** (for 001: the empty slot between I-70 and I-40, with a pulsing red dashed ghost "50" shield, traffic on the real roads and none on the ghost lane), with **constant motion** (drift + push-in, moving cars, things popping in), everything **already in color on frame 0** (it's also the cover), and a paper wash behind the title. Then at **3.0s, cut with a fast pull-out + whoosh** into the wide context.
- Renders use the system Chrome (`playwright-core`); no browser download is needed.

**Scene authoring tips:**
- Use `cue("word", afterTime)` to tie every shot to a spoken word. Never hardcode seconds.
- Use `win(t, a, b)` for fade in/out windows and `ramp()` for progress.
- On light paper, title text uses Ink, with keywords in red (negation) or amber. On asphalt, it's white with yellow keywords.
- Always render previews, check the contact sheet, and fix overlaps before doing the full render.

## 8. Quality checklist (run before every post)

- [ ] Over 60s (target 75–105s), 1080×1920, nothing important inside the UI safe zones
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
