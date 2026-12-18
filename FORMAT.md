# FORMAT: "24 hours with ___"

A roulette picks a disease or condition, and **you** live one day with it, hour by hour. Flat 2D cartoon, second-person voice-over, word-by-word captions, about 62 s. It's an English, US-focused take on the French account @legal_ou_pas (videos, transcripts and contact sheets are in `inspiration/`).

Why this format: see `PLAYBOOK.md`. In short, it took that account from about 3k to 100k–380k views per video within a week.

---

## 1. Script template (narration.txt)

**Length:** 205–215 words. The voice runs at **normal speed (1.0)**, about 205 wpm, which gives ~61–63 s. Never speed it up: it sounds robotic (expert note, 2026-11-27). Every reference video is 62 s, which also clears the 1-minute bar for Creator Rewards.

> **026 TEST: back to the 019/020 opener (user yes, 2026-12-18; overrides the wheel-first / hidden-name rules for 026 only).** Frame 0 = "POV: YOU HAVE" + the red disease-name stamp + a dismissal or visible-sign scene, with that line spoken at 0.0 s. Wheel at ~3 s, two decoys, landing at ~8 s. Then story scenes; no diagram before the wheel has landed. Keep 62-65 s, the share/save beat and the silent follow ending. Post ~4 PM LA. Judge at 48 h: ~8-11k = opener was the likely problem, under ~700 = look at topic/account reach next. One video is a test, not proof.

| # | Beat | Time | What it does | Example (001 stroke) |
|---|---|---|---|---|
| 1 | **Wheel** (template since 2026-12-12) | 0–8 s | The wheel is already spinning on frame 0 and the voice starts at 0.0 s. Fixed opener, then 3 decoys picked to start comment arguments, then the landing. **The disease is never shown or named before it lands.** No cold open, no "POV: YOU HAVE X" title. | "The disease wheel spins, and whatever it lands on, you live with for 24 hours. Lupus, ADHD, Crohn's... and it lands on sleep apnea." |
| 2 | **"Here's the setup."** | 8–17 s | Say "Here's the setup." out loud. Give the origin in "you" form: how you got it, or what's already going on inside. Give the viewer something to blame (a kiss at a party, a sneeze on the bus, your genes). A dismissal quote or visible sign fits here too. | "Here's the setup. When you fall asleep, the muscles in your throat relax a little too much." |
| 3 | **Morning** | | Clock + a normal, relatable action. | "7 AM. You get up, grab your coffee…" |
| 4 | **Symptom hits** | | Physical and sensory, in "you" form. | "7:10. Out of nowhere, your mug hits the floor…" |
| 5 | **Inside your body** | | The mechanism, explained with ONE everyday metaphor (a key, a brick wall, a straw, an electrical storm). | "Inside your brain, a blood clot just blocked an artery…" |
| 6 | **Useful beat = share/save moment (required)** | | A checklist of signs, "the thing doctors miss", or "send this to the friend who…", with a checklist/stamp visual. This is what gets saved and shared. | "Remember BE FAST…" |
| 7 | **Turn** | | "But the hardest part comes at noon", a treatment, or a social moment (school, work, a date). | |
| 8 | **Evening** | | Consequence, or a "crazy fact" (9 in 10 adults already carry it…). | |
| 9 | **Hopeful or twist ending** | | Treatment that works, or one last thought. | "…thank God someone called fast." |
| 9b | **Punchline** | ~58–60 s | A funny line or twist, planned in the script. | "You're finally focused. On the wrong thing." / "And the bill? $___ (sourced)." |
| 10 | **Ending (since 2026-12-15, every video)** | last ~3 s, silent | The punchline/callback line ends the voice. Then a SILENT follow CTA: "FOLLOW FOR MORE" + a phone showing our real profile (Body Wheel pfp, @bodyroulette), a hand taps + FOLLOW → FOLLOWING ✓, then the loop back to frame 0. No spoken ask, no ask card. The comment ask moves to the pinned comment. Spec: skill §"Silent follow CTA". | (no voice) |

**Template beats said out loud (2026-12-12, from @krhny_70's 10 best videos):** "Here's the setup." · hour stamps (each one = a feeling + one body mechanism + one funny comparison) · **"Fun fact,"** at ~36–45 s (one sourced US stat; it re-hooks people mid-video) · **"Scary bit,"** or **"Rule,"** at ~45–50 s (the danger sign / when to call 911: this is also the save moment) · diagnosis + treatment in plain words · punchline · ending. **Tone:** light and funny, set in everyday US life (high school, the SAT, college, a first job, a date, mom, the ER bill; whatever fits the disease), ending on recovery or good news. **Length: always 62–65 s** (Creator Rewards + watch time). Word count depends on the voice (see the skill). **Wording:** "wheel" / "disease wheel", never "roulette". Full teardown: `data/research/competitors-2026-12-12/krhny_70-report.md`.

Rules:
- **Second person, present tense**, short sentences. Times as "7 AM.", "7:10.", "Noon.", "Tonight," so the clock badge can anchor to them.
- **US-specific:** call **911**, US stats (CDC/NIH), US settings (high school, the ER, a pharmacy, a co-pay).
- **One metaphor per mechanism**, not jargon. Name the medical term once if it helps ("it's called an aura").
- **Myth-bust line** whenever there's a common misconception ("And no, you can't swallow your tongue").
- The roulette decoys can tease future topics.
- Write the **full narration**. Never hand over a condensed version.

## 2. Medical accuracy (non-negotiable)

Health content gets more scrutiny than any other niche (TikTok's medical misinformation policy, and comments from doctors).
- Every number and claim must come from **CDC, NIH/NIDDK/NINDS, Mayo Clinic, Cleveland Clinic, NHS, AHA/ASA, or a peer-reviewed paper**. Save the sources in `videos/<id>/sources.md`.
- **No dosages and no treatment advice** beyond standard first aid and "see a doctor / call 911". Describe what doctors do, not what the viewer should take.
- Check the French reference against sources before reusing a fact. It contains slips (e.g. a thrombectomy catheter goes in through the groin artery, not the nose).
- **Sensitive topics** (depression, self-harm, eating disorders, cancer in kids): hopeful framing, no method details, and put **988** in the caption for mental health. Leave eating disorders out entirely.
- No disclaimer in the caption (user decision 2026-12-01: the caption file holds only the phrase + 5 hashtags, see §6). Safety lines (911/988) stay in the video itself.

## 3. Visual style (built into `editor/src/day/`)

- 1080×1920, 30 fps. Pastel gradient background per beat (`theme.ts → BG`), with sparkles drifting.
- **Font:** Poppins 900, uppercase. **Ink** `#1E2033` for outlines and pills. **Yellow** `#FFD23F` for the spoken word and clock digits.
- **Captions:** a dark pill at 74 % height with at most 3 words, and the current word in yellow. The bottom 25 % stays empty for TikTok's UI.
- **Clock badge** at the top + **sun→moon day bar** (they appear from the first clock).
- **The mascot = the account owner's personal brand.** It's the same character as the profile picture (`brand/profile-image.png`, moods in `brand/mascot-moods.png`): curly brown hair, thick brows, big shiny eyes, royal-blue tee. He is "you" in **every** video. Never swap him for another character, and never change his look per video.
- **Stage** at 43 % height: the mascot (10 moods), a big icon, a row of icons, or a grid of people.
- **Stickers:** rotated tags. White = info, red = danger/stat, green = good news/tip, yellow = key term, dark = title. `big` = stamp-size.
- **Icons:** Microsoft Fluent Emoji Flat (MIT licence, no credit needed) with the dark outline added in code. Fetch with `node tools/icon.mjs <name>` and search with `--search <word>`.
- **SFX** (`editor/public/sfx`, made with earshot): tick (roulette), ding + stamp (landing), whoosh (each beat), pop (each sticker), plus extras: boing, alert, heartbeat, zap, clock, success.
- **SFX always sit under the voice**, never at the same loudness (expert note, 2026-11-27). `SFX_MASTER` in `DayWith.tsx` (0.4) scales every sound. Keep per-sound `gain` ≤ 0.45, and if a render sounds busy, lower `SFX_MASTER`, not the voice.
- **Vitality:** every beat has a punch-in, a slide from alternating sides, a slow push-in and a gentle sway (`Live` in `DayWith.tsx`), so the frame is never still.
- **Music: none** (user decision, 2026-11-27). Voice + SFX only. Don't add a TikTok sound either.

## 4. scenes.json (one per video)

Every `at` is a word or phrase from the narration. The beat or sticker starts when that phrase is spoken, so timings follow the voice automatically. Phrases are matched in order (each beat searches after the previous one).

```jsonc
{
  "condition": "STROKE",                         // red stamp when the roulette lands
  "roulette": {
    "items": [{"label": "FLU", "icon": "microbe"}, ...],  // 7–9 items
    "pick": "STROKE",                            // label it lands on
    "landOn": "stroke",                          // spoken word where it lands
    "badgeOn": "24"                              // "24 HOURS" badge appears on this word
  },
  "beats": [
    {
      "at": "7:10",                              // start phrase
      "clock": "7:10 AM",                        // optional clock badge (moves the sun)
      "bg": "pink",                              // blue yellow pink mint lavender peach sky lime
      "visual": {"type": "char", "mood": "shocked", "anim": "shake", "sweat": true,
                 "props": [{"icon": "hot-beverage", "x": 0.2, "y": 0.56, "size": 140, "cross": true, "at": "mug"}]},
      //  or {"type": "icon", "icon": "brain", "size": 400, "anim": "pulse|beat|shake|float|spin", "cross": false, "props": [...]}
      //  or {"type": "icons", "items": [{"icon": "leg"}, {"icon": "brain", "at": "brain"}], "size": 260}
      //  or {"type": "people", "n": 10, "hit": 1, "cols": 5}      // "1 in 10" stats
      //  or {"type": "none"}
      "gauge": {"label": "brain cells", "icon": "brain", "from": 1, "to": 0.25, "color": "#EF4452"},
      "stickers": [{"at": "right arm", "text": "arm frozen", "style": "red", "big": true, "x": 0.5, "y": 0.25, "rot": -4}],
      "sfx": [{"name": "alert", "at": "right arm", "gain": 0.3}]
    }
  ],
  "outro": {"at": "So, what", "title": "NEXT ONE?"}
}
```
Moods: neutral, happy, worried, shocked, pain, sleepy, sick, sad, tired, confused.
Safe sticker heights: y 0.20–0.30 (above the stage) and y 0.60–0.68 (below it). The gauge sits at 0.62, so don't put a sticker there in the same beat.
**A new scene every 2.5–3 s** (expert note, 2026-11-27): a ~62 s video needs **20–24 beats**. A beat is roughly one short sentence (8–10 words). `sync-video.mjs` prints the average and flags any beat over 3.5 s, so split those. A new scene means **new content** (the next step of a diagram, a new action), never a new background colour.
**Background is fixed blue** (`BG_FIXED` in `theme.ts`, user decision 2026-11-27).
**Explain through animation**: the main beats of the mechanism use `{"type": "explain", "kind": ...}` diagrams from `editor/src/day/Explain.tsx` (every, drop, scramble, vessel, brain, cells, befast, body, window, months; the list and cues are at the top of that file). Add new kinds for new topics. At most one sticker per scene.
**Roulette follows the voice**: any roulette item the narrator names before the landing ("Flu, asthma, migraine…") is shown at the moment it's spoken. Put those items next to each other in `items`. The wheel spins fast, brakes visibly onto the first name, steps ONE slot to each next name, then spins a lap and lands (user feedback 2026-11-28). Use icons that explain the disease at a glance (eczema = hand with `"rash": true`, mono = kiss mark, insomnia = owl).
**Stickers never repeat the caption word for word**: they add a label, a stat or the takeaway ("emergency", "timing matters").
**A visual for every spoken line**: if a sentence has no new visual, add a prop or a sticker on its key word.

## 5. Workflow (one video at a time)

```bash
# 0. pick a topic (backlog below + comments + `node scout.mjs`), check it isn't already done in English on TikTok
mkdir videos/002-<slug>
# 1. write videos/002-<slug>/narration.txt (+ sources.md)
# 2. preview with estimated timings, before paying for a voice
node tools/est-words.mjs videos/002-<slug> --wpm 205
#    write videos/002-<slug>/scenes.json, then:
node tools/sync-video.mjs videos/002-<slug>        # copies into the editor, warns about missing icons
cd editor && npx remotion studio                    # live preview, composition v002-<slug>
# 3. real voice, once the script is final. The user generates it on the ElevenLabs website (see §8) and saves the mp3, then:
node tools/voice.mjs videos/002-<slug> --file <path-to-mp3>   # timings by speech-to-text, tight pauses, -14 LUFS, synced
#    (without --file it generates the voice through the API instead)
# 4. render (delivery settings are in editor/remotion.config.ts)
cd editor && npx remotion render v002-<slug> ../videos/002-<slug>/out/002-<slug>.mp4
node tools/master.mjs videos/002-<slug>/out/002-<slug>.mp4   # ALWAYS: mix -> -14 LUFS, peaks < -1.5 dB (raw render peaks at 0 dB)
# 5. copy the mp4 + caption.txt to G:\My Drive\Body Roulette\Videos\<NNN-slug>\n```
If the voice ends past ~62 s, cut words from the script. Never speed the voice up.

## 6. Posting

- **Caption (user decision 2026-12-12, copied from @krhny_70; replaces the rules below):** `A day with <disease> 😬` ⏎⏎ `#humanbody #disease #<condition> #<common misspelling>`. That's 2 fixed series tags + the condition + its most common misspelling (user, 2026-12-12: endometriosis got ~30% of its search traffic from misspellings). With no common misspelling, use 3 tags. No hook phrase, no question, no #fyp, no #dayinmylife or #learnontiktok. Why: all 17 of their videos use exactly this format, and the two fixed tags make every video look like one series.
- **Posting volume:** they post 2 a day (17 videos in 8 days). Our target is as many as quality allows. Every video still has to pass the medical-accuracy check.
- **Old caption rules (2026-11-29, replaced):**
  - **One phrase only.** Short enough for TikTok/Reels/Shorts. No second sentence, no explanation, no share line.
  - **Curiosity first.** It makes people want to watch. It never explains the video.
  - **No clickbait that lies.** The phrase must be true for what the video shows.
  - **Rotate the tone** across videos: sometimes shocking, sometimes mysterious, sometimes simple and clean.
  - **Rotate emojis:** some captions get one or two, some get none.
  - After the phrase: **exactly 5 hashtags**, nothing else (user decision 2026-12-01). Formula from US data (2026-12-01: our 100-video scrape + TikTok US health board): `#<condition> #<condition community/symptom tag> #dayinmylife #learnontiktok #fyp`. Swap `#learnontiktok` for a tag on the current US health trending board when one really fits (e.g. `#medicalemergency` for stroke). Mental-health topics: still add 988 (say it in the video). **Since 2026-12-12:** if the condition has a common misspelling (endometriosis → "endometrosis"), it takes the `#learnontiktok` slot, so there are still exactly 5.
  - Examples: `Your brain has 4.5 hours. ⏱️` (shocking) · `Hour 3 is where it gets weird` (mysterious) · `24 hours with a migraine` (simple) · `You've probably met someone with this 👀` (mysterious).
  - Format: `<phrase>` ⏎⏎ `#tag1 #tag2 #tag3 #tag4 #tag5`. The Drive `-caption.txt` contains only that. Cover/pin notes go in `videos/<id>/posting-notes.txt`.
- **Cover:** the roulette landing frame (big red condition stamp).
- **Pin our own comment:** "Comment the next disease 👇 the most liked one is next", and then actually do it. The comments are the backlog.
- **Mid-video engagement:** the "would you know what to do?" beat (BE FAST, seizure first aid…) invites "I didn't know that" replies.

## 7. Topic backlog (US-ranked)

Proven on @legal_ou_pas (views), adapt first:
1. ~~Stroke (382k)~~ → **001**
2. Migraine (316k, 2.1k shares)
3. Scoliosis (221k)
4. Mono, "the kissing disease" (215k, 2.7k shares)
5. Eczema (206k)
6. Type 1 diabetes (147k)
7. Epilepsy (131k): seizure first aid
8. Asthma (115k)
9. Alzheimer's (110k)
10. Heart attack (87k): women's symptoms are different
11. ADHD (63k)

New ideas with a strong US angle (check TikTok freshness first): food allergy / anaphylaxis (EpiPen), appendicitis, kidney stones, concussion, Lyme disease, celiac, type 2 diabetes, sleep apnea, narcolepsy, POTS, tinnitus, strep throat, shingles, gout, color blindness, IBS, sickle cell (US awareness), COVID/long COVID (careful with claims).

## 8. Voice (ElevenLabs website)

The user generates it on elevenlabs.io: paste narration.txt (without # lines), model **Multilingual v2**, speed **1.0 (normal)**, stability ~0.45, similarity ~0.8, style ~0.3. Download the mp3 and run `tools/voice.mjs --file`.
Voices being tested (all premade, in the account): **Liam** (TX3LPaxmHKxFdv7VOQHJ, young energetic creator, closest to the reference), **Jessica** (cgSgspJ2msm6clMCkdW9, bright and playful), **Chris** (iP95p4xoKVk53GoZ742B, warm and down-to-earth). Brian is the fallback. Once one wins, it becomes the channel voice.
