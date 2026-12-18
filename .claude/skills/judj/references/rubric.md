# judj universal rubric

## What the score is (read first: v2.1, 2026-12-05)
**The overall score is a craft-and-topic check, not a views prediction.** Blind tests on competitors' hits vs flops:
v1 got 4/12 (33%, `library/2026-12-04.md`), v2 got **51/75 (68%, `library/2026-12-05.md`)** against a 50% coin flip.
v2 is better than chance, but a third of the calls are still wrong, mostly for reasons no video score can see (account
momentum, posting time, format fatigue). Every report must say: *"Score = how well it's made and how strong the topic
is. It is not a views prediction: in blind tests judj picks competitors' hits about 2 times in 3 (51/75, 2026-12-05)."*
Remove that line only after a fresh blind batch scores ≥75%.

This works for any video. Before scoring:
1. Pick the video's type in `types.md`. It changes the weights, what "good" means per category, and adds type-specific checks.
2. If a channel profile matches (`channels/<name>.md`), load it too. Its own evidence and rules override this file.

Score each category 0–10. Tags for evidence:

| Tag | Meaning |
|---|---|
| [measured] | from extract.py |
| [seen] | you looked at the frame |
| [ch] | the channel's own stats |
| [bm] | outside benchmark |
| [lib] | the reference library (`library/`), real hits vs flops; say n and how many creators |
| [opinion] | your judgment |

**Be honest about [bm]:** platform numbers are estimates from creators and analysts. TikTok, YouTube and Meta don't publish them, so never present them as official.

## Default weights (short vertical video; `types.md` overrides)

| # | Category | Weight (v2) | was (v1) |
|---|---|---|---|
| 1 | Hook | 25% | 25% |
| 2 | Topic, idea and angle | **30%** | 15% |
| 3 | Script / story / body | 15% | 15% |
| 4 | Visuals, animation, editing | **8%** | 15% |
| 5 | Pacing and retention design | 8% | 10% |
| 6 | Ending, CTA and loop | 6% | 8% |
| 7 | Audio | 5% | 7% |
| 8 | On-screen text, captions and safe zones | **3%** | 5% |

Why [lib]: the most polished frame 0s in the test (hippo, real storm footage, dump truck) were all flops; the hits were on topics
from the viewer's own life. Visuals still matter as a floor: broken, dark or confusing visuals cost views. They just don't
lift a weak topic.

**Gates:**
- Hook < 5 → overall capped at 6.0 (distribution is decided in the first seconds).
- **Topic < 5 → overall capped at 6.0** (v2). Remote topics with no viewer tie, no spectacle and no proven format belong here.

---

## 1. Hook (short: 0–3 s; long-form: 0–30 s, plus the title/thumbnail promise)

The hook has four layers. Check each one:
- **The picture at feed size** (`frame0_small.png`):
  - Is it clear what this is? Is the subject big?
  - Is it bright or high-contrast, and already moving?
  - Does it look finished? (No black frame, logo sting, blank title, or fade from black.)
  - At most ~2 text elements, and the key word readable at 0.0 s.
- **The first second:** something happens: an action, a reveal, an emotion, a conflict. Not a "hi guys", an intro, a logo or a slow setup.
- **The first words (the layer that matters most, v2):**
  - **Best [lib, n=4, 1 creator; matches 1hidden's "your street/house" lines]:** a flat claim that contradicts something the viewer already
    believes about a familiar thing: "This pigeon's head isn't bobbing." / "Only the red ghost is hunting you." / "If you cut a hole in
    your street…". The viewer has to stay to settle the contradiction.
  - **Weaker [lib, confirmed in batch 2: Q openers 38% hits, n=8]:** an abstract or either/or question, or a "two kinds of people" setup ("Merge early or late?" flopped at 5K; the same creator's flat
    claim on pigeons got 1.1M). A question hands the viewer the choice to not care; a claim makes them want to argue.
  - **Also strong [lib batch 2]:** "If you X, you have a Y" scenario (59% hits, 5 creators); a story-claim ("A 10-year-old girl
    leaves for school and never gets there", 5/6 hits); a question ABOUT THE VIEWER ("Why do mosquitoes bite you and not your
    mate?" 1.9M). The difference: the viewer is inside the sentence.
  - also fine: a stake, or a moment dropped in mid-action
  - says the topic out loud (platforms use speech and captions to choose the test audience [bm])
  - promises something the viewer doesn't already know
- **The text layer:** adds to the spoken line instead of repeating it. It should open a curiosity gap.
- **Red flags:**
  - looks like an ad, unless it IS an ad (people swipe ads by reflex)
  - starts with a definition, a greeting, or context before the stake
  - a dark or blurry first frame
  - the payoff is given away in second 1, so there's no reason to stay

[bm] Short-form rule of thumb: keeping fewer than ~60% of viewers past 3 s rarely gets past the first test batch; 80%+ is strong. Long-form: losing more than ~30–40% in the first 30 s is weak.

**How to score the hook (v2, weighted + weakest link):**
1. Score each layer 0–10: **first words (weight 40%)**, first second (25%), picture at feed size (25%), text layer (10%).
2. **Text layer = n/a** when the format deliberately has no title text and the captions carry the words from frame 0
   (e.g. @zackdfilms92, 8M followers: v1 scored every one of his videos ~4.5 for missing text). Drop it and re-normalise the weights.
   Score it only when there IS title text: then judge whether it adds to the spoken line.
3. Hook = 0.7 × the weighted average + 0.3 × the lowest layer used.

One dead layer still leaks viewers, so the weakest link stays in, just lighter than v1 (0.4). (Weakest-link idea:
jakeschincariol/youtube-agent-skill hookscore.py. Its author found it catches bad hooks but barely separates a creator's own hits
from their misses, and our blind test agrees. Treat a low hook score as a warning, and a high one as no promise.)

**Name the failure mode** for every hook problem (from Liamrjohnston/hook-master-skill):

| Failure | Meaning |
|---|---|
| DELAY | The point arrives late: an intro, "so…", a fade-in, an empty title. |
| CONFUSION | The viewer can't tell what this is or what the question is. |
| IRRELEVANCE | It's about the creator or someone else, not the viewer. |
| DISINTEREST | Clear, but nothing surprising, at stake or unresolved. |

**Viewer panel (optional, cheap):** in one line each, say swipe or stay, and why, for six viewers:
- a doom-scroller
- a sceptic
- a total beginner
- a niche expert
- the target viewer
- a rival creator

Mark it [opinion]. It is a way to spot blind spots, not evidence.

**Anchors:**
- **10:** all layers hit; a stranger is curious from the feed-size frame alone; an event in the first second.
- **7:** strong idea, one weak layer.
- **5:** you understand it, but there's no reason to stay.
- **2:** intro, ad look, static or dark, or confusing.

## 2. Topic, idea and angle

This is the category that matters most (30%, v2). Judge it in this order:

1. **Does it touch the viewer's OWN life? (the strongest signal [lib, 7 creators, n=94])** Is it something they own, see, use or
   do every week? Their pet, body, house, yard, toilet, car, street, phone app, food, a bird outside, a game they played. Batch 2
   measured it: "own life" videos were hits 61% of the time with median views 12.6× the creator median; remote ones 38% and 1.0×.
   Hits: "your cat thinks you're arrogant" 2.3M, "mosquitoes bite you, not your mate" 1.9M, flooded own basement 19.6M, storm drain
   under your street 11M, pigeons 1.1M. Same creators' remote versions flopped: wild penguins 2K, cargo ships 1.5K, hippo 975.
   - **Remote topics score 5–6, not higher**, unless one of these three holds:
     - (a) the script ties it to the viewer ("the reason your banana is green when it arrives")
     - (b) it is a **mass natural spectacle or wonder**: millions of red crabs crossing a road got 11.9M
     - (c) it is told in the creator's **proven format** for their audience: mildly's dry dock got 10.1M in their build loop
     [lib 2026-12-05: the old "caps at 5" was too strong.]
   - **Human emotional stakes beat technical process** (POV and story) [lib, 2 creators]: homeless on Christmas Eve 1.1M and child
     in Sudan 1.2M vs first man on the Moon 17.5K and Apollo 13 20.3K, all in the same format.
   - **Known names and IP lower the curiosity cost** [lib, 4 creators]: GTA 6, Steve Irwin, Homelander, Pac-Man, Dyson, Tesla.
     But the IP alone doesn't carry it: GTA 6 got 751K as one teen's true story and 13.6K / 1.7K / 473 as a listicle and tips
     [lib addendum, 2 creators]. Best form: **a named product the viewer owns + how it secretly works + a flip** (iPhone, bank
     card, Dyson, Tesla: invisibletech 4/5 hits).
   - **Same fact, framing decides** [lib addendum]: "dogs circle before lying down" got 12.9K as ancestry/process and 4.7M as
     "your dog is guarding YOU all night". Score the framing: does the fact land on the viewer's relationship, body or stuff,
     or on history?
   - **Safety PSAs and checklists score ≤6** [lib, 2 creators]: "would you know what to do? Save this" + numbered steps (heatstroke
     12.8K, car-safety features 2.8–14.6K). Obvious how-tos too (teach sit 54K vs high five 1.2M).
   - Being in daily life isn't enough on its own: swoosh's "merge early or late?" is daily life and flopped (5K). It had no surprise
     and opened on a debate. Points 1 and 2 must BOTH hold.
2. **Surprise about the familiar:** does it overturn something the viewer believed about that thing? ("The pigeon's head isn't
   bobbing.") A new fact about a familiar object beats a big fact about a strange one.
3. **Share or save reason:** a "send this to…" moment, a usable rule (zack's how-tos got ~3× the saves), a reference worth keeping.
   Shares and saves were 1–20K on the library's hits and 0–10 on its flops.
4. **Freshness and demand: MANDATORY feed check (SKILL.md Step 4a)**, top 10 from 2–3 search phrasings, saved as `feed-check.md`.
   Is the same angle already done big? (That proves demand; our angle or framing must differ.) Top result <20K across 3 phrasings
   = weak demand: Topic ≤6 unless our framing is new. Without the check, the Topic score is [opinion] and the report says so.
5. **Emotion and debate:** surprise, nostalgia, "that's so me", a stance worth arguing in the comments.
6. **Format fit (when the creator's history is known):** is this the creator's proven format, or a departure? Departures flopped
   in 4 of 10 creators (30 s action clips, game tips, wild-animal facts, survival stories from "your body" accounts). Say so and
   lower the confidence of the prediction. A **rerun of the creator's own hit topic** flopped (face mites v2 7.6K vs v1 1.4M) [lib, n=1].

**Anchors:**
- **10:** something the viewer touches daily + a belief about it overturned + an obvious person to send it to.
- **7:** daily-life topic with a real surprise, but no save/share reason (or the reverse).
- **5–6:** remote topic done well (6 if mass spectacle or the creator's proven format), OR daily-life topic with no surprise.
- **3:** remote and known, or of interest only to the creator.

**Topic < 5 caps the overall at 6.0** (see Gates).

## 3. Script / story / body

- The structure fits the type (`types.md`). Escalation joined with "but / so" ("If… / But… / So…"), never a flat list or "and then… and then…".
- Re-hooks: a new open question every ~8–15 s on short video, every ~45–90 s on long-form.
- A clear payoff that answers the hook. The viewer leaves with one sentence they could repeat.
- Tight writing: short sentences, concrete comparisons, "you". No filler, no repeating, no apologizing, no long context.
- Not too many numbers: about 2–3 per short video. Each needs a visual.
- **Facts are true and not overclaimed.** Check what you can (with web search if it matters). False claims cost credibility and invite pile-ons.

**Anchors:**
- **10:** every line earns the next, re-hooks on schedule, a crisp payoff, bulletproof facts.
- **6:** clear but flat or listy in the middle, or one overclaim.
- **3:** wanders, buries the point, or the payoff doesn't answer the hook.

## 4. Visuals, animation, editing

- The visuals SHOW what is said at that moment (check the sheets against the transcript times). Could someone follow it on mute?
- **Visual change rhythm:** a new beat (a cut, a zoom/punch-in, a reveal, a new element, a camera move) about every 2–4 s on short-form. Long static stretches need a strong reason, like a gripping performance.
- **Shot variety and composition:** the subject is clear and framed well, with no dead space, nothing cluttered, and a clear focal point.
- **Technical:** in focus, well exposed, stable (or shaky on purpose), color consistent, no glitches, flicker, jump-cut accidents, watermarks from other apps, or low resolution.
- **Animation:** smooth easing, objects that don't clip through each other, readable at phone size, consistent style. Premium beats template.

**Anchors:**
- **10:** followable on mute, constant purposeful change, clean and premium.
- **6:** decent, but long same-shot stretches, loose illustration, or a visible flaw.
- **3:** static, dark, cluttered, broken or amateur in a way that hurts.

## 5. Pacing and retention design

- **Length fits the content:** every second earns its place. Short-form: cut until it hurts. Retention targets [bm] (estimates): under 15 s, aim for replays (over 100% watched); 15–30 s ~70%; 30–60 s ~50%; 60 s+ ~40%.
- **Speech rate:** short-form ~160–195 wpm feels energetic. Under ~140 drags, unless it's deliberate storytelling or ASMR. Over ~210 sounds rushed.
- No dead air over ~0.5 s in a talking video unless it's for effect. No slow tail after the payoff.
- **Energy map:** find any 5 s window (short) or 30 s window (long) with no new information and no new visual. Those are the drop-off points.

**Anchors:**
- **10:** no wasted second, energy rises toward the payoff.
- **6:** one clear dip or a slack ending.
- **3:** long setup, several dips, much longer than the content needs.

## 6. Ending, CTA and loop

- The payoff lands, then the video ends fast (within ~1 s on short-form).
- **The CTA asks for one specific action with a reason:**
  - comments: something they must TYPE, such as an opinion, their pick, or a story; yes/no buttons and rhetorical questions get few comments
  - follow or subscribe: "part 2" or a series
  - save or share: "send this to someone who…"
- **Loop (short-form):** the last frame or line flows into the first, so a rewatch feels seamless.
- No "that's it for today", no summary of what was just said, no new information after the payoff.
- **One ask per video.** Stacking like + follow + share + comment weakens all of them.
- **Match the ask to the content:**

  | Content | Ask |
  |---|---|
  | Tutorial or list | Save |
  | Story or recommendation | Send ("send this to someone who…") |
  | Opinion or debate | Comment with a stance |
  | Cliffhanger | Watch the long video |

- **Engagement-bait shapes cost reach** (reported for TikTok and Meta [bm]): "comment YES", "tag a friend", "like for part 2", "follow for more". Ask for a real answer instead.
- **Place the ask before the drop-off:** about 5 s before the known drop point, otherwise around 70% of the video. An ask after most viewers have left reaches nobody.

**Anchors:**
- **10:** a strong payoff, a natural specific ask, a seamless loop or a clean exit.
- **6:** fine, but a generic ask or a slow tail.
- **3:** fizzles, a summary ending, or no ask.

## 7. Audio

- **Loudness:**
  - Short-form ~-14 LUFS, give or take 1–2 dB.
  - YouTube normalizes to about -14.
  - True peak at or below -1 dBFS.
  - Under -18 sounds weak next to other videos. A true peak above 0 means clipping.
- **The voice:** clear, intelligible over music and SFX, no room echo, no noise or hiss, no mouth clicks.
- **Music:** fits the mood, sits under the voice, isn't a distracting lyric bed. Trending audio can help reach on some platforms (that's opinion; check the platform).
- **SFX:** support the visual beats; impacts can be heard; nothing cheap or repetitive.
- You can't reliably judge from numbers alone whether a voice sounds natural or robotic. Mark it **unverified** unless the user confirms.

**Anchors:**
- **10:** clean, loud enough, every beat lands, the voice always clear.
- **6:** ok, but quiet, buried impacts, or a bit of noise.
- **3:** too quiet, clipping, echo or hiss, or the voice is buried.

## 8. On-screen text, captions and safe zones

- Captions are synced and large enough to read at phone size (about 60–80 px on a 1080 px wide frame), with high contrast, and they don't cover faces or action.
- **Platform UI** (`safezones.jpg`, red areas): nothing important under the right rail, the bottom caption area or the top bar. On long-form, avoid the bottom progress bar and the end-screen area in the last 20 s.
- No walls of text (more than ~7 words at once outside captions). No overlays covering the key moment.

**Anchors:** 10 = everything readable at a glance; 6 = one overlap or one small piece of text; 3 = text hidden or unreadable.

---

## Predicted outcome
- **Always print first (v2, required):** *"Score = how well it's made and how strong the topic is. It is not a views prediction: in blind tests judj picks competitors' hits about 2 times in 3 (51/75, 2026-12-05)."*
- Then give the prediction in retention terms (kept at 0:03, avg watch %), not just views. Retention is what the craft affects.
- **With a channel profile:** use its bands.
- **Without one:** give a relative verdict instead of view numbers. Say whether the video should:
  - "get past the first test batch"
  - "do better than this creator's average" (only if their stats are known)
  - be a "breakout candidate"

  Say plainly that without the creator's history, any view number would be a guess.

## Changelog (change weights or anchors only with calibration evidence)
- 2026-12-03: v1. Universal version, split from the first Why-Way-only rubric. Not calibrated yet.
- 2026-12-03: v1.1, after the GitHub research. Added:
  - the weakest-link hook score
  - the 4 hook failure modes and the viewer panel
  - one-ask, bait and ask-placement rules
  - black-bar detection

  Re-scoring 014 with the weakest-link hook moved it from 6.5 to 6.0 (the hook gate). Calibration will show whether that is too harsh.
- 2026-12-04: **blind competitor test FAILED** (`library/2026-12-04.md`): 4/12 hits vs flops called right on the same creators' videos. Craft scores (hook layers, visuals) didn't separate them; the hits seem to be about topic (the viewer's own street/house/commute/game) and a flat contrarian opening line. No weights changed yet; the proposed changes are waiting for the user's decision. Until then: **treat every overall score as a craft check, not a views prediction**, and say so in reports.
- 2026-12-05: **v2 validated out of sample, partly:** 51/75 (68%) on a fresh blind batch of 8 creators (`library/2026-12-05.md`).
  Topic was the best single signal (Topic ≥8 → 68% hits, <7 → 32%). v2.1 changes:
  - the remote cap softened to 5–6, with exceptions for spectacle and proven format
  - added human-stakes-over-process, known names/IP, and format-fit checks
  - the disclaimer updated to 51/75

  The weights are unchanged: the misses were account timing and format departure, not weighting.
- 2026-12-04: **v2, user approved.** Weights Topic 15→30, Visuals 15→8, Text 5→3, Pacing 10→8, Ending 8→6, Audio 7→5. Topic<5 gate.
  Hook layers weighted (first words 40%), text layer n/a for formats without text, weakest link 0.4→0.3. Topic section rewritten
  around "touches the viewer's own life". **NOT validated:** these changes come from the same 12 videos they'd be tested on
  (in-sample). Validate on a NEW blind batch (other creators or newer videos), target ≥9/12, before dropping the disclaimer.
- 2026-12-04: process change only, no weights changed. The first real stats (The Why Way, 7 videos) showed views bunch up at 3.5–4.3K whatever the quality, so calibration now grades on kept at 0:03 and avg watch %, and needs ≥6 filled rows before any weight change. First early signal: 015 scored Hook 7.0 but kept only ~49% at 0:03 (3 h). If that holds, the hook was scored too soft.

## Sources (read 2026-12-03; ideas rewritten in our own words, all MIT)
- jakeschincariol/youtube-agent-skill: hookscore.py (weakest-link scoring) and yt-retention (hook leak / cliffs / slide).
- Liamrjohnston/hook-master-skill: the 4 failure modes, the 6-viewer panel, the self-audit of the report's own claims.
- vyralcontent/content-skills: completion benchmarks, Shorts VVSA, one-ask and bait rules. NOTE: these skills tell the model to promote Vyral. We took no promotional content.
- **2026-12-05 addendum (not blind, lessons only):** 5 retried downloads + pawkoapp's 8. Added: IP alone isn't enough (named
  product + secret mechanism + flip), same fact/framing decides, safety PSAs and obvious how-tos ≤6. Weights unchanged.
- **2026-12-04 (upgrades #4 and #5):** the feed check before Topic is mandatory (`[feed]` tag); script mode is the default before
  any build, with a Hook/Topic < 6 "don't build yet" gate. Weights unchanged.
