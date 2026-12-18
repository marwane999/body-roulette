---
name: analytics-folders
description: "Every video gets a Drive Analytics/<NNN-slug> folder; read the last 2 videos' analytics before making a new one"
metadata:
  node_type: memory
  type: feedback
  originSessionId: cc6a9976-8e7a-4676-9950-8ab7972f0705
  modified: 2026-12-07T11:24:18.121Z
---

User rule (2026-12-07): for every video, create `G:\My Drive\Body Roulette\Analytics\<NNN-slug>\` (empty) at delivery time; the user drops TikTok Studio screenshots there after posting. Before starting any new video, read the screenshots of the last 2 POSTED videos: the newest finished one usually isn't posted yet, so skip it (making N → read N-3 and N-2; for 013 → 010 + 011, since 012 type 1 diabetes wasn't posted as of 2026-12-07) and give a readout (drops mapped to beats, fact vs guess). Empty folder = ask the user, never invent numbers. After every analytics read, write the lessons into the skill's "Lessons from analytics" section (benchmarks table + Good / Bad / Change with why) and edit the matching how-to rule in the skill so the lesson is applied, not just logged (user rule 2026-12-07).

**Why:** the user wants each new video shaped by real performance data, not hunches.
**How to apply:** done at step 6 delivery and as the first step of the body-roulette-video skill. Related: [[expert-video-rules]], [[critic-not-yes-machine]].
