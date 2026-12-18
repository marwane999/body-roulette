# Video types: what "good" means for each

Pick the closest type, or two if the video mixes them (for example, a talking head with heavy b-roll). Use its weights instead of the defaults, and add its checks to the universal rubric. Say which type you chose in the report.

Weights are in this order: Hook / Topic / Script / Visuals / Pacing / Ending / Audio / Text.

## faceless-explainer (animated, 3D/2D motion graphics, stock + voiceover)
- Weights 25/30/15/8/8/6/5/3 (v2, 2026-12-04; was 25/15/15/15/10/8/7/5). The blind library test used this type: within a
  creator, craft was flat while views moved 100–1000× with the topic. Visuals are the floor that gets you into the feed, and the topic decides the views.
  Not validated yet (in-sample), see rubric changelog.
- **Must have:**
  - every spoken line has a literal visual
  - the camera or composition keeps moving
  - a new beat every 2.5–3 s
  - numbers on clean cutaways, at most 2–3 numbers
  - a live counter or stake on screen helps
  - the ending loops to the opening shot
- **Common failures:** one long scene; visuals that loosely decorate instead of show; text-heavy cards; a template look; a slow scene-setting opening.

## talking-head (commentary, advice, opinion, educator to camera)
- Weights 30/15/20/8/12/7/5/3. The person and the words carry it.
- **Must have:**
  - eye contact, energy and expression in frame 0, ideally mid-sentence
  - the face fills the frame well (eyes at about the top third)
  - jump cuts that remove every breath and filler word
  - a punch-in or zoom every ~3–5 s
  - b-roll or on-screen proof for claims
  - burned-in captions (most people watch muted at first)
  - clean audio with no room echo; a lav or close mic matters more than the camera
- **Common failures:** "Hey guys, so today…"; a static medium shot with no cuts; reading a script with dead eyes; a ring-light glare in the glasses; mumbling the key line.
- In this type, long static stretches in `summary.md` are normal. Judge them by the speaker's energy and the cut rhythm instead.

## storytime / narrative
- Weights 30/15/25/8/10/7/3/2.
- **Must have:**
  - open IN the moment of highest tension, then rewind ("I got fired for this text message")
  - an open loop that is closed only at the end
  - specific details, a twist or reveal near the end, and a payoff worth the wait
- **Common failures:** background first; a predictable ending; a long tail after the twist.

## tutorial / how-to / recipe / tips
- Weights 20/15/15/20/12/10/4/4.
- **Must have:**
  - show the end result first
  - steps visible in close-up, with the hands and the object big
  - an on-screen step number or text
  - no step skipped that a beginner would need
  - a reason to save ("save this for…")
  - fast, but every step readable
- **Common failures:** a long intro before step 1; a wide shot where the detail can't be seen; music so loud the instructions get lost; a final result that isn't shown or doesn't look good.

## skit / comedy / POV
- Weights 25/20/20/12/10/5/5/3.
- **Must have:**
  - the premise understood within 2 s (on-screen text like "POV: …" helps)
  - each character easy to tell apart
  - the beats escalate, and the punchline lands with no dead air before it
  - a relatable truth under the joke (that is what gets shared)
  - a rewatchable end
- **Common failures:** explaining the joke; a slow setup; acting that doesn't read; a punchline buried under music or captions; ending one beat too late.

## vlog / lifestyle / day-in-the-life
- Weights 20/10/10/25/15/5/10/5.
- **Must have:**
  - a clear thread or promise ("I tried X for 7 days"), not just footage
  - a cut every ~1–2 s for montage parts
  - good light and color
  - music synced to the cuts
  - ASMR or real sound moments
- **Common failures:** no story, so it's "a day of clips"; shaky dark clips; a 10 s shot of nothing; music that doesn't fit.

## product / UGC ad / promo
- Weights 25/10/15/15/10/15/5/5.
- **Must have:**
  - the problem or desire in 0–2 s (it should NOT look like an ad in the first second unless it's a branded placement)
  - the product shown working, with proof (before/after, a demo, a reaction)
  - one clear benefit (not five)
  - social proof
  - a single CTA (link, code, "comment X")
  - the brand or product name clearly said or shown
- **Common failures:** a logo first; a feature list; stock-looking footage; no demo; several CTAs; the price or offer unclear.

## edit / montage / music video / meme / clip compilation
- Weights 25/15/5/25/15/5/8/2.
- **Must have:**
  - the strongest clip first
  - cuts on the beat (check the cut times against the music's beat)
  - rising intensity
  - a loop
  - transitions that fit the motion
  - rights: reused footage or music can be muted or claimed
- **Common failures:** the weakest clip first; cuts off the beat; a flat energy curve; a watermark from another platform (TikTok, CapCut) shown on Reels/YT.

## podcast / interview clip
- Weights 30/20/15/8/12/5/7/3.
- **Must have:**
  - start on the hottest line of the clip, not the question before it
  - big burned-in captions
  - speaker framing switches on who is talking
  - context in one on-screen line
  - the clip ends right after the payoff line
- **Common failures:** starting on the host's long question; a static wide two-shot; tiny captions; the clip running past the punchline.

## long-form YouTube (horizontal, 3 min+)
- Weights: Hook 25 (0–30 s, plus whether the video delivers the title/thumbnail promise) / Topic 15 / Script 20 / Visuals 12 / Pacing 15 / Ending 5 / Audio 6 / Text 2.
- **Must have:**
  - the title's promise confirmed in the first 15–30 s
  - no long intro or channel sting
  - a structure with chapters
  - a re-hook or open loop every ~60–90 s (pattern interrupts: b-roll, graphics, a location change)
  - the payoff isn't held back so long that people quit
  - a natural end screen in the last 20 s pointing to one next video
- **Run with:** `--hook 30` and a larger `--step`. Judge the thumbnail and title only if the user gives them: they decide click-through more than anything in the video.
- **Common failures:** a 60 s intro; "before we start, subscribe"; a sponsor read before the value; a long flat middle; ending with "thanks for watching".

## Platform notes
- **TikTok:** the first 1–3 s decide the test batch. Comments and rewatches count a lot. The caption and the spoken words set the test audience.
- **Instagram Reels:** shares (DM sends) matter a lot. Visual polish is rewarded. Reels with another app's watermark are reported to be pushed down.
- **YouTube Shorts:**
  - The gate is "viewed vs swiped away" (VVSA): under ~60% tends to flop, 70–90% tends to break out [bm].
  - A clean loop can push "% viewed" past 100%.
  - A 16:9 video with black bars is classified as long-form and never enters the Shorts feed: check "Black bars" in summary.md.
  - UI covers about the top 20% and bottom 25% of the frame.
  - The best CTA is "full video on my channel", not "subscribe".
  - Shorts up to 3 min are allowed, but 30–45 s usually holds better.
- **Any platform:** another app's watermark (TikTok, CapCut) on a cross-post is reported to be pushed down. Black bars waste the phone screen.
- These are widely reported creator observations, not official ranking formulas: tag them [bm].
