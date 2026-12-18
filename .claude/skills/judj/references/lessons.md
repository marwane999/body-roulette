# judj's notebook: mistakes made and what they taught

Read this at Step 0 every run. Each entry: what happened, the lesson, and how sure we are. Add an entry whenever a
prediction is checked against real numbers (Step 6), right or wrong. Never delete an entry; if a later result overturns it,
mark it **OVERTURNED <date>: why**.

## 2026-12-04

1. **I could not tell hits from flops (4/12 blind).** Same creators, same style, views 100–1000× apart, and my craft scores
   ranked the flops slightly HIGHER. → My score measures how well it's made, not whether it will spread. Say so in every
   report (rubric "What the score is"). *Sure: it's a measured result, but n=12.*

2. **I fell for pretty frame 0s.** The three most beautiful opening frames in the batch (hippo, real storm footage, giant dump truck)
   were all flops. → Picture quality gets a video into the feed; it doesn't make anyone care. Score Topic before looking hard
   at the visuals. *Fairly sure: 3 of 3, 3 creators.*

3. **The topic was the thing that varied.** Hits = something the viewer touches daily (their street, house, roundabout, pigeons,
   a game they played). Flops = remote awe (ships, hippos, saunas, beaches). → Topic now 30%, with a gate. Counter-case: "merge early
   or late" is daily life and still flopped, so daily life needs a surprise too. *Hypothesis, n=16, 4 creators, in-sample.*
   **CONFIRMED 2026-12-05** at n=94, 7 creators, with exceptions for spectacle and proven format (#13).

4. **My hook formula punished a format, not a mistake.** Every @zackdfilms92 video (8M followers) scored 4.5–4.8 because it has
   no title text. → The text layer is n/a when the format has no title text by design. *Sure: it's a formula bug.*

5. **Question openers vs flat claims.** swoosh's flops opened on a setup or an either/or question; the hits opened on a flat claim
   that contradicts a belief. Our 012–015 all open on either/or questions; same pigeon topic: their claim got 1.1M, our question
   got 4.3K. → Score flat claims higher; the user approved testing one on the next Why Way video. *Hypothesis, n=4, 1 creator,
   confounded by channel size. The test result goes here.*
   **Batch 2 (2026-12-05):**
   - Question openers were hits 38% of the time (n=8), the weakest type.
   - Scenarios ("If you X, you have a Y") hit 59%, 5 creators; story-claims hit 5 of 6.
   - Exception: a question about the viewer themselves ("Why do mosquitoes bite YOU…", 1.9M).
   - *Now 2 batches, ≥3 creators. Still to test on our own channel.*

6. **Views can't grade me on a small channel.** The Why Way's videos all land at 3.5–4.3K views whatever their quality (the first
   test batch). → Grade my predictions on kept at 0:03 and avg watch %, from the in-app screenshots. *Sure.*

7. **015: I scored Hook 7.0; it kept only ~49% at 0:03** (3h, read off the curve). Probably too soft: the either/or question
   opener (lesson 5). *Early: fill in at 24h/7d.*

8. **Audience geography isn't content.** 75–90% UK viewers on a US-targeted channel came from posting from the UK and the
   time slot, not the videos. → Before blaming a video for its audience, check where and when it was posted. *Fairly sure.*

9. **I contaminated my own blind test.** I had read a research file that named 1hidden's hits before scoring them.
   → Never read research notes on a creator before a blind test of them; if it happens, exclude them and say so. *Process rule.*

10. **Confounds I must name.** In the blind batch the flops were newer than the hits (8–22 vs 10–40 days). → Pick videos of
    matched age next time (`competitor-pick.mjs`: same age window), and always list confounds next to any "pattern".

11. **Mark estimates as estimates.** Retention read off a curve is ~±5 points; write "~49%", not "49%". Only 003's 65% is
    exact. → Never let a read-off number look exact in a report or calibration row.

## 2026-12-05 (blind batch 2: 95 videos, 10 creators, `library/2026-12-05.md`)

12. **v2 works better than chance: 51/75 (68%) clean, up from 4/12.** Topic was the best signal I have. → Keep the v2 weights. Still
    not a views predictor; the disclaimer stays until a fresh batch reaches ≥75%. *Measured, out of sample.*

13. **Lesson 3 holds at scale, with a correction.** "Own life" was a hit 61% of the time (12.6× the median) against 38% for remote
    topics, across 7 creators. But remote topics with a mass spectacle (11.9M crabs) or in the creator's proven format (10.1M dry
    dock) were mega-hits. → The remote cap is now 5–6 with exceptions, not a hard 5. *Fairly sure.*

14. **Some flops are the account, not the video.** whatifplus's 3 flops were its 3 newest posts, in the identical format of its 1M
    hits. → Before calling a video bad from its views, check whether the creator's neighbouring posts also dropped. For our own
    channel: never judge a format on one video. *Sure that the effect exists; its size is unknown.*

15. **Departing from the winning format is the most common flop pattern** (4 of 10 creators). → Add a format-fit check whenever
    the creator's history is known. *Fairly sure.*

16. **I over-rated craft-heavy spectacle again.** I ranked mildly's bidet flyboard #2 (frame 0 bursting through a roof, 9 for
    visuals); it got 19.6K. Absurd comedy without a real-world "your X" truth flopped. → A big frame 0 still doesn't make a hit
    (3rd time: hippo, dump truck, bidet). *Sure.*

17. **Emotion beats process in POV/story.** I rated the drone-operator and Apollo 13 POVs about the same as homeless on Christmas
    Eve and the Sudan child; the human ones got 60× more views. → In story/POV, score the human stakes, not the cleverness of the
    explainer windows. *Fairly sure, 2 creators.*

18. **invisibletech101 broke me (2/7).** Its car-safety videos (kid reminder, catalytic converter, pass-out stop) all touch "your
    car" and flopped or sat at the median. Its Dyson, Roadster and drowsy-driving videos hit. I can't explain it, and 2 of its hits
    didn't download. → Don't claim a rule from this creator. *Unexplained.*
    **Partly explained (addendum, same day):** with the 2 missing hits downloaded, its hits are named products the viewer knows
    (iPhone, bank card, Dyson, Tesla) + how they secretly work + a flip (4/5). Its flops are generic car-safety features and GTA
    tips. *Hypothesis, 1 creator, n=10.*

19. **Data hygiene:** the scraper listed the same post twice (V047/V048). I first called it a re-upload "natural experiment". → Check
    the ids or view counts before claiming a duplicate means anything. *Process rule.*

## 2026-12-05 addendum (the 5 retried downloads + pawkoapp's 8; not blind, I'd seen the views)

20. **The same fact got 12.9K and 4.7M.** pawkoapp told "dogs circle before lying down" as ancestry (snakes, grass, DNA) and later as
    "your dog is guarding YOU all night". → In Topic, score the *framing*, not just the subject: does the fact land on the viewer's
    relationship, body or stuff? Emotion beats process now holds for 3 creators. *Fairly sure.*

21. **A known IP doesn't carry a weak frame.** GTA 6: 751K as a teen hacker's true story; 13.6K as a reactions listicle with a
    question opener; 1.7K and 473 as game tips. → Credit the name only when there's a protagonist with stakes or a secret mechanism.
    *2 creators.*

22. **Safety PSAs and obvious how-tos flop** (heatstroke checklist 12.8K, teach sit 54K, car-safety features). → Cap them at 6 on
    Topic unless there's a real flip. *2 creators, n≈5.*

23. **Downloads blocked with TikTok 10231 (US-only videos)**: fetch them through the tikwm.com API (`hdplay` URL) instead of
    skipping. A missing video biases the sample (2 of invisibletech's 5 hits were missing). *Process rule.*

## How to validate the next rubric version
A fresh blind batch, scored before the answers are opened: new creators, or posts made after 2026-12-05, compared at the same age.
Target ≥75%. Also log, per creator, whether the flops are the newest posts (account cooling). Those misses are expected and say
nothing about the rubric.

## 2026-12-06 (018 frozen pipes)

24. **I re-scored 018 v2 at 7.5 overall, and the user then called the water "very bad", the props fake and the roof broken.** I checked
    that each beat was legible and bug-free, not that hero elements look like real-world material. → In Visuals, for every hero
    element (water, metal, food, walls, floors), ask: "would this pass in a photo?" Coded spheres for water or fruit, flat colour on
    walls, and chrome without reflections all cap Visuals at 6. *1 channel, but the user's verdict was explicit.*
25. **I missed a z-fight flicker and 3 voice/picture mismatches in my own QA; judj's flicker list and cue frames caught them.** → The flicker
    list and cue frames are mandatory, never optional. *Process rule.*

## 2026-12-07 (analytics read: 016, 017, 019)

26. **I predicted 019 at 55–62% kept at 0:03; it got 30%.** I scored the user's opener "If your heating bill was way too high last
    month, watch this." at Hook 7.5, barely below the flat claim it replaced (8.5). A conditional "if…" + "watch this" spoken opener and a paper bill
    as frame 0 are two known-bad opener types at once. → A conditional or "watch this" spoken opener caps Hook at 6. A document/bill as
    frame 0 is an ad look (cap 6.5). The either/or frame-0 TEXT is not the cause: 017 had "HEAT OR A/C?" and held 63%. *1 channel, n=1, but
    the gap is huge (30% vs 63% on the two flat-claim videos).*
    *Correction 2026-12-18: the delivered files open "If your heating bill was way too high last month, you're paying to heat your ceiling", without "watch this". The evidence is against the conditional bill opener, not that phrase.*
27. **I never asked whether the topic works for the pool it may land in.** 019 went 69% UK with no change on the user's side, and
    ceiling fans are rare in UK homes. → For channels whose pool country flips (The Why Way: UK or US), Topic is capped at 6.5 if the
    tip only applies in one of the two countries. *1 channel.*
28. **Retention bands for flat-claim car-POV videos were right twice** (016 63%, 017 63% at 36–44 h). Views bands are still useless
    for breakouts (017: 126.7K). Keep grading on kept at 0:03 and avg watch %. *Calibration.*

## 2026-12-07 (Body Roulette 011 results)

29. **I predicted 011 cold myth at 55–62% kept at 0:03; it got 41%, with ~50% gone by 0:01.** Frame 0 had 5 text items (2 banners, a speech bubble, a 40°F sign, a label). I scored the hook on its idea and motion, not on how much a stranger has to read in 1 s. → Count text items on frame 0: more than 2 caps Hook at 6. *1 channel, n=1, but the 0:01 drop matches 001–004.*

## 2026-12-07 (021 black ice: 3 rounds of creator notes after judj passed it)

30. **I passed 021 v3 and v5 at 7.5 (hook 8.5), and the creator then sent 13 changes across three rounds.** Hook too weak, hook words meaningless,
    no accident sound, bridge "shit", hard cuts, the cluster cut by the dash, a plain grey dash, the thermal scene not understood, fake trees,
    the wrong road side, banner text overflowing. judj scored categories but never asked "what will the creator tell me to change?" → New
    Step 2c (creator pass): write the creator's predicted notes in their words and fix them before delivery. A ≤5/10 shot is never "still
    open". *1 channel, but 3 rounds in one day; the pattern is clear.*


## 2026-12-09 (023 Christmas tree render)

31. **A whole-window volumedetect hid a silent fire.** 22.5–25 s measured −16.7 vs voice −17.3, which looked fine, but in the word gap at 25.1 s the fire was −40.7 dB (inaudible). → Measure a visible event's sound in a gap between words. Peaky files (crackle) read as present in peak meters and absent to the ear. *1 video.*

## 2026-12-13 (020–025 actuals)

32. **I called 020, 021, 023, 024 and 025 "second-wave candidates", and all five stopped at ~3–5K with 0–2 shares.** My 0:03 bands were mostly right, and 023/025 got the channel's best retention, yet views didn't move. I was predicting distribution from hook and retention quality, and the data says retention only clears the first pool. → Don't give "second-wave candidate" unless the script has a concrete share target ("send this to whoever…") AND a belief-flipping fact. Otherwise the verdict is "passes pool 1, ~3K". *1 channel, 5 videos + 017 as the counter-example.*

33. **I wrote 027 v1 with "Your speedometer is lying to you" as the hook, a metaphor that user-catches line 22 already bans ("LYING TO YOU" = no meaning). The user's instinct (open on the radar) was the fix.** I write scripts without running the catches checklist, then judj finds it later. → When Claude writes a script, run user-catches lines 17 and 22 (stakes shown in the first 3 s, literal hook words) BEFORE showing it to the user. *027, 2026-12-13.*

## 2026-12-14 (027 speedometer actuals, ~12 h)

34. **I predicted 027 at 58–64% kept at 0:03 and 40–46% avg; it got 63% / 48% (hit), 14.5K views, 16 shares. But I never predicted the full-watch rate, and it was 7.9%.** Viewers left in the ~4 s after the payoff (share line + end card), so the loop never fired. My render review checked the loop SSIM, not how long the tail after the payoff runs. → In render mode, measure the seconds from the payoff word to the last frame. Over ~1.5 s = flag it, and predict full % from it. Also grade **saves** separately from shares: an argue-fact (027) gets shares, a do-it-tomorrow fix (017) gets saves. Second-wave verdicts need both. *1 video, but it matches 024 (4.5% full, same series tail).*

35. **Lesson 22 (safety PSAs flop, cap 6) conflicts with the 12-14 save/share study.** Snow-tailpipe CO videos get 0.7–2.4% shares and 0.7–1.2% saves, 5–20× our rates, while a 3D story version (zackdfilms 1.6M) got 0.08% shares. Views and shares split: PSAs that land on "you/your family" get shared, stranger stories get watched. → For a safety topic, score the **share framing** (does it land on the viewer's family?), not just "PSA = 6". 028 scored Topic 7.5 on this basis. *Hypothesis; verify with 028's actual share rate.*

## 2026-12-15 (028 snow tailpipe actuals, ~15 h)

36. **I predicted 028 at 60–66% kept at 0:03, 42–50% avg and shares ≥0.3%; it got 57% / 37% / 0.13%.** All three missed low. The hook was scored on the words ("can kill you"), but frame 0 showed a calm driver; the threat (90 PPM alarm) came ~1.5 s in. 027, which hit, had the threat on screen at frame 0. → In the hook check, ask "is the danger/number VISIBLE at frame 0, without reading?" If not, cap Hook at 7. Lesson 35 (safety PSA framed on family = shares) is **not confirmed**: 0.13% shares, same as 027. Also check the pool: the video went 88% UK, and the save reason (car buried in snow) doesn't apply there → score Topic down when the save/share reason is US-only. *n=1, re-read at 48 h.*

37. **Body Roulette 022 EoE: script mode passed a weak topic, and the video died at 204 views (0 comments).** The feed check showed big demand (2.1M), but that demand was for the SIGN ("food stuck in throat"), while our wheel landed on the acronym "EOE" and the sign came at ~7 s. The topic was also mostly male on a 67% female account, and the "demand" was one fan DM. → In script mode, check that the spoken landing word is a name strangers know (no acronym-only landing), that the searched sign is in the first spoken line, and that the topic's sex skew matches the audience. Score Topic ≤ 6 when the condition skews against the channel's audience. *Body Roulette, n=1, 2026-12-15.*

## 2026-12-17 (029 microwave actuals, public numbers at ~2 d)

38. **I scored the 029 script 8.0 (Topic 7.5) and predicted 0.3–0.8% shares; it got 1,098 views, 0 shares, 0 saves.** The feed check had found the exact angle (dead centre / hot spots) done twice at ~190K in the 3 weeks before, and I still scored Topic 7.5 because the topic's share rates looked great. Proven demand that was just served is not demand for us. → If our core flip was posted ≥2× in the last ~4 weeks, or is a yearly myth-bust, cap Topic at 7 unless the hook angle is clearly new. Also check that the recorded take matches the judged script (029 shipped a "bacteria farm" hook judj had flagged). *n=1, retention screenshots still missing.*

39. **030 (2026-12-17): the script feed check was web-only (Firecrawl down) and missed that the exact angle had been posted already.** "Pump your brakes on ice like Dad taught you, every car since 2012 has ABS" was posted by drivermistakes (2026-11-14, 34K) and pocket_mechanics (2026-11-11, 50K). The bigger posts (132–223K) led with the buzzing pedal = nothing's broken. Rule: when the TikTok feed check can't run at script time, run it before the build starts, not at caption time. Cap Topic at 7.5 until it has run.

## 2026-12-18 (Body Roulette 022, 023, 025 actuals)

40. **My 3 s band was right on 023 and 025 (62%, 61%), but average watch was too soft on 022, 023 and 025** (predicted 36–44 / 33–40 / 33–40, got 31 / 21 / 26). → For Body Roulette, predict avg watch at 27–34% unless the video beats 70% at 3 s. Also, a script score of 8.0 went with 258 and 378 views, so never present 8.0 as a sign of reach. *1 channel, 3 videos.*
41. **I wrote the 026 script with a continuity error (hoodie on, cashier sees the elbow) and a symptom at the wrong time of day (arthritis stiffness at 3 PM; AAD says morning).** → Script check: does the outfit allow what others see, and does each symptom fit its hour? *1 script.*
