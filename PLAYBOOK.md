# Playbook: "24 hours with ___" (human body & health)

What is proven **on this account**. `report.mjs` appends to this file weekly and `scout.mjs` reads it.
The full format spec is in `FORMAT.md`. Lessons from The Why Way are in `reference/`: hints only until proven here.

## Proven (on the inspiration account, @legal_ou_pas, French, 14.9k followers, scraped 2026-11-27)
- Its first ~23 videos ("what happens to your body if…") got 1k–34k views. On 2026-11-19 it switched to "a day with disease X", and all 17 videos since got **15k–382k**, about 10× more. The format is the driver, not the account.
- Best topics: stroke 382k · migraine 316k (2.1k shares) · scoliosis 221k · mononucleosis 215k (2.7k shares) · eczema 206k · type 1 diabetes 147k · epilepsy 131k · asthma 115k · Alzheimer's 110k. Weakest: hemorrhoids 15k, endometriosis 26k, sickle cell 34k.
- Common conditions that young people have or know someone with get the most **shares** ("send this to your friend with migraines").
- Every one of them is 62 s. The fixed CTA "what should the roulette land on next?" brings 100–350 comments per video, and those comments are the topic backlog.

## Proven on this account
- 001 stroke (posted 2026-11-27, brand-new account): ~500 views on day 1. Normal for a first post; judge the format after 3–5 posts.
- Analytics 2026-11-29 (screenshots in Drive `Body Roulette/Analytics/`):
  - 001 stroke: 549 views, 9.3 s avg, 13% watched, 3.2% full, 97.7% For You, 73% female, 81% UK.
  - 002 migraine: 509 views, 9.1 s avg, 13% watched, 2.45% full, 3 saves, 91% female, 78% UK.
  - 003 mono (posted 7 h after 002, same day): 107 views, **12.6 s avg, 18% watched (best)**, 3.3% full, 0 shares/comments, 26.7% from Search, 85% female, 63% aged 18–24, 48% UK / 46% US.
  - All three: "most viewers stopped at 0:01". The first frame (grey roulette + "WHICH DISEASE TODAY?") loses about half the viewers before the hook is heard. This is the #1 problem.
  - 003's low views came from a small first test batch (peaked ~84 views/h, then stopped), not worse retention. Likely causes: the 2nd post in 7 h, 0 shares/comments, and data only 11 h old.

- Analytics 2026-11-30, 004 scoliosis (posted 11-29 9:09 AM): **2,992 views** (5x the others), 10.5 s avg, 17% watched, **4.33% full (best)**, 47 likes (1.6%, no better than 001/002), 3 shares, 0 comments, 97.9% For You, 89% female, 40% 18-24, **93.4% UK / 1.3% US**. Search queries: "scoliosis brace" 58%, "night brace scoliosis" 17%.
  - Verdict: retention was only slightly better, not a breakthrough. It still lost most viewers at 0:01 with the same slow roulette opener as 001-003 (frame 0 = tiny grey icons on empty blue). It got a 2nd test batch because it was the shortest (61.7 s → best completion %), it got 3 shares, and the topic is visual + searchable (brace). Treat as a hint, not proof.
  - All 4 videos: 73-91% female, 18-34 heavy, **UK 48-93%, US tiny**. The account is being served to the UK, which conflicts with US stats (911, "Americans"). Probably the posting device/SIM/IP location; ask the user.
  - 0 comments on 3 of 4 videos: the "what should the roulette land on next?" CTA isn't pulling comments on this account yet.

## Testing
- **From 005 on (user decision 2026-11-29), test all of these together:**
  - **Hook:** the first frame shows the character mid-symptom with big "24 HOURS WITH ___" text. The roulette is fast and lands by ~1.5 s, not ~7 s. Goal: fix the 0:01 drop.
  - **Length:** ~62 s, ~170 words for Liam.
  - **Cadence:** max 1 post per day.
  - **Engagement:** pin the "which disease next?" comment right after posting, and reply to every comment.
  - **Audience:** topics and hooks for women 18–24 (UK + US), e.g. "Did YOU have this in college?".
  - **Measure against 001–003:** views, average watch time (baseline 9–12.6 s), % watched (13–18%), and the 0:01 drop.
- 001 stroke: the US version of their best video, with BE FAST in place of V.I.T.E.
- Length: testing 62 s (format standard, user decision 2026-11-27) instead of the old "under 60 s until viral" rule. Review after 3–5 posts.
- Voice: Liam vs Jessica vs Chris. No music.
- 002 migraine: Liam voice. Liam reads ~182 wpm (not 205), so a 216-word script runs ~72 s even after pause trimming. For a ~62 s video with Liam, write ~185–190 words.
- 002 hook test: work setting (18–35 audience) instead of school; added the "women nearly 2x" stat and the "only 1 in 3 get an aura" correction-bait line.
- 003 mono (2026-11-28): frame-by-frame English remake of the user's own French viral video (@legal_ou_pas, 215k). 192 words with Liam came to 70.6 s after pause trimming (the French runs 62.5 s): Liam is slower than the French voice, so for a strict 62 s remake aim for ~170 words. First use of the Drive SFX (bell, wrong, correct, boom, drop).
- 008 Alzheimer's (2026-12-03): user's own script + own PVC voice (not Liam). First judj review (6.0/10) → fix pass r1, 52.7 s: lines cut ("that lie…", the women stat), an original song added under the 9 PM beat, end card + "COMMENT A DISEASE" restored, sync bug fixed. New variable vs 005–007: the voice. Compare retention, and log its 0:03 hold against the judj prediction in `judj-calibration.md`.
- 005 sleep apnea (2026-11-29): first video of the 005 test. Rebuilt from the user's own French video, but improved, not copied 1:1 (user decision). Hook = "Could you survive 24 hours with sleep apnea?" over the choking mascot + an oxygen gauge draining from frame 0; the slot reel lands at 1.4 s (French: 7.3 s). Voice ≤50 s (user request): 158 words with Liam v4 = 49.7 s after pause trimming at 0.18/0.13. NOTE: under 60 s = not eligible for Creator Rewards; we're testing retention.
- 009 epilepsy (2026-12-04): user's own script + PVC voice "Jack John" (2nd time), 61.1 s of voice + 1.8 s card = 62.9 s (Creator Rewards OK). judj v1 7.0 → fix pass v2 (~7.5, unverified). Topic lands at 4.35 s (later than 005's 1.4 s): compare the 0:03 hold against 008. First video built for a US audience on purpose (user 2026-12-04): log the US % in analytics.
- 011 cold myth (2026-12-06): first video OUTSIDE the "24 hours with" format (myth-bust, 31.3 s, user PVC voice, no roulette line). Comment-war ending "Team Mom or Team You?" bookended with the same set at 3.3 s. Variable to compare vs 008–010: format (myth vs 24 h) and comment count. judj v1 7.0 → v2 ~7.5 (unverified).

## Competitor: @krhny_70 "Disease Wheel" (found 2026-12-10, user tip)
- English "A day with ___" account, started 2026-12-04, 2 posts/day, 23k followers in 6 days. 14 videos, **33k–1.6M views each**: sleep apnea 1.6M, flu 831k, appendicitis 703k, diabetes 665k, cold sores 626k, mono 615k, ADHD 569k, insomnia 397k, cancer 322k, asthma 155k, acne 116k, heart attack 105k, eczema 73k, migraine 33k (6 h old). Region tag FR, UK English ("motorway", "GP", "flatmate").
- What it does (measured on the 1.6M sleep apnea video, judj extract in the session scratchpad): EXACTLY the old 001–004 template: light-blue roulette with "WHAT DISEASE TODAY?" on frame 0, the spoken roulette line from 0.0 s, topic lands at **7 s**, 62.5 s, plain pastel backgrounds, small mascot + one prop + one tag, clock ticking every few seconds, no detailed environments, no cold open, no comment-war line. Voice **202 wpm**, a new fact every ~2 s, 13 numbers. CTA "what should the wheel land on next time?".
- Lesson (hint, n=1 account): the slow roulette opener is NOT what killed 001–004. Same template, 1,000× the views. Candidates: fast dense voice, UK wording for the UK pool we also get, 2 posts/day, acute common illnesses (flu, cold sores, food poisoning, appendicitis), account/distribution luck. Our hook/scene upgrades since 005 aren't proven by this; don't over-credit them.
