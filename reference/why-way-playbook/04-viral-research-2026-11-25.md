# Viral research (2026-11-25): how TikTok works, what competitors do, and which topics to make

Data:
- Apify datasets `1R87Ti7oLOfUqfyCf`, `7HfvnUol1flhnrFHB`, `Q1tWbuUfuQFAF9nfA` and `UbBCqd8hRRxqHfF9e`: 55 topic searches, about 725 videos.
- `4gP3o13IYoiPFZYSP`: the most popular videos and transcripts of 6 competitors.

Reference skill pack (read, not installed): github.com/vyralcontent/content-skills (MIT), built from 200K+ viral short videos.

## 1. How TikTok distributes a video (what is known)

- The For You page is built from what people are interested in, not from who they follow. Every video is tested on its own: a small first batch of viewers (often said to be ~200–500, starting with your followers), then bigger batches if the signals are strong. If they're weak, distribution stops. That's why our videos stopped at ~50–577 views.
- **Ranked by weight:** completion and watch time, then rewatches, shares, saves, comments that start reply threads, and profile visits. Likes count least.
- **Completion targets by length** (estimates, not official numbers): under 15s needs over 100% (people replay it); 15–30s needs ~70%; 30–60s needs ~50%; 60s+ needs ~40%. **Our 80–110s videos had 8–13% completion**, far below the target.
- **The first 3 seconds:** holding 85%+ of viewers past second 3 brings several times more views. Under 60% rarely leaves the first test batch. We held 17–43%.
- **Old videos can be tested again later**, so don't delete flops.
- **Captions and the spoken words tell TikTok who to test the video on.** Say the topic out loud in the first sentence, and use 3–5 specific hashtags.
- **Pinning your own comment isn't really available on TikTok.** What works instead: post the first comment yourself (a real question) and **reply to comments with a video**. The reply-video gets its own distribution and doubles as our part 2.

## 2. What the competitors actually do (top videos)

| Account | Best videos | Length | Formula |
|---|---|---|---|
| @zackdfilms92 (8M) | 44M, 37M, 34M, 33M… | **26–42s, ~90–110 words** | Opens in the middle of the action ("She shot a gun at the president but missed…"). One short story, a twist at the end, no intro, no question. |
| @1hidden_by_design | 10.9M storm drains, 5.1M roof, 4.8M landfill | 64–87s | A chain of **"If you… / But… / So you…"**: each fix creates the next problem, and the viewer can't leave until it's solved. An everyday hidden system. |
| @wscevl | 12.5M, 11.6M, 11.4M | 61–77s | "Did you know…" + an amazing place, then "And here's the wildest part," then it **ends on a question: "Would you live there?"** |
| @justrichit | 4.9M overbooking | 66s | Money system. A flat claim ("Airlines sell more tickets than seats, and they do it on purpose"), then "Imagine a flight with 200 seats." |
| @freshlyclips | 21.9M | 60s | Absurd fake-fact memes, 5–10% shares. **Not for us.** |
| @swoosh.mov | 1.9M | 80–108s | Our original model, but much smaller than the others. |

**Lessons:**
1. The biggest account (Zack) wins at **30–40s**. Short isn't a weakness.
2. Explainer channels get few comments (0.01–0.05% of viewers). Their views come from **completion and shares**. Comments come from **debate topics**, not from explainers, so we need both: a debate topic told in an explainer format.
3. Every top hook is **a concrete scene or a flat surprising claim in the first sentence**. None of them open with a definition.

## 3. Topic ranking (TikTok search)

"Avg views of top 3" = the average of the 3 most-viewed results. "≥1M" = how many videos passed 1M. "Recent" = ≥1M since May 2026. Comment and share rates are medians for videos with ≥20K views. Noisy searches were removed (airplane mode = song lyrics; self-checkout = deal-hunting).

| Topic | Avg views of top 3 | ≥1M | Recent | Comment % | Share % | Animated explainer exists? |
|---|---|---|---|---|---|---|
| **Reclining your plane seat** | 7.5M | **13** | **9** | 0.15 | 0.08 | **No**: rants and news clips |
| **Tipping** | 6.4–8.3M | 9 | 6 | **0.27** | 0.18 | **No**: talking heads |
| Splitting the bill | 6.5M | 2 | 1 | 0.16 | 0.31 | No |
| Jaywalking | 5.7M | 8 | 0 | 0.02 | 0.13 | Some (old) |
| **Zipper merge** | 5.0M | 8 | 2 | 0.14 | 0.10 | Weak: dashcams |
| Four-way stop | 5.0M | 4 | 3 | 0.04 | 0.16 | Yes: @holestory3d 1.5M (Oct 2026) |
| Overbooked flights | 3.8M | 4 | 1 | 0.07 | 0.58 | **Yes: @justrichit 4.9M (Nov 2026)** |
| Daylight saving time | 3.7M | 5 | 3 | 0.10 | 0.65 | Some |
| Metric system in the US | 3.6M | 4 | 0 | 0.13–0.18 | 0.62 | Some |
| Eggs refrigerated in the US | 3.6M | 2 | 1 | 0.08 | 0.50 | Some |
| Shrinkflation | 3.0M | 2 | 2 | 0.14 | 0.41 | Few |
| American houses made of wood | 2.8M | 2 | 1 | 0.05 | 0.14 | Some |
| Boarding groups | 2.1M | 2 | 0 | 0.07 | **0.96** | Few |
| Credit score | 1.0M | 1 | 1 | 0.08 | 0.68 | Many |
| College cost | 1.0M | 2 | 1 | 0.16 | 0.24 | Some |
| Bathroom stall gaps | 0.9M | 2 | 0 | 0.03 | 0.05 | Some |
| High-speed rail | 0.3M | 0 | 0 | 0.58 | 0.24 | Some |
| Ambulance bills | 0.2–1.7M | 0–1 | 0 | 0.08–0.58 | 0.31–0.76 | Few |
| Penny rounding | 0.1M | 0 | 0 | 0.37 | **2.42** | Few |
| Gas prices ending in 9 | 0.03M | 0 | 0 | 0.04 | 0.17 | — |

## 4. Shortlist for video 4 (each fits under 50s, 2D, debate + hidden system)

1. **Reclining your seat.** Strongest demand (13 videos over 1M, 9 recent), the argument is already happening in the comments, and nobody has explained it. Hidden system: airlines kept adding rows. US domestic seat pitch is now ~31", Delta cut recline from 4" to 2" (2019), and recline fights have diverted flights (Knee Defender, 2014). Ending question: "Do you recline? Yes or no."
2. **Tipping**: the highest comment rate. The script is written but must be cut to ~45s.
3. **Zipper merge.** Contrarian ("the driver who 'cuts' is doing it right"). MnDOT: late merging cuts the backup by up to ~40%. Fits our road brand.

## 5. Rules that change

- **Length: under 60s, ideally 30–45s (~100–140 words)** until the account breaks out (user, 2026-11-25).
- **Hooks are three layers:** the first frame (in motion, already showing the conflict), the spoken line (5–10 words, a stake or a flat claim), and the text on screen (3–7 words that sharpen the spoken line rather than repeat it). Use specific numbers.
- **Structure for 30–45s:** hook (0–3s) → a specific fact (3–8s) → escalation joined with "but/so", never "and then" → one re-hook around 15–20s → payoff you can see → ending question or loop.
- **Comments:** a debate topic plus a two-sided question at the end. Post the first comment ourselves (a real question). Reply to comments with a video. Never write "comment YES".
