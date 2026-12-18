# judj reference library: competitor hits AND flops

Use this to anchor scores in real outcomes ("your frame 0 vs. a 30M-view frame 0 from the same genre")
instead of abstract rules. Load the entries matching the video's type before scoring.

## Why hits AND flops
Hits alone teach survivorship bias: a hit and a flop by the same creator often share the same structure.
The lesson is in the **difference** between them. Each batch compares the same creator's own best and worst,
so channel size and audience cancel out.

## How a batch is made (blind)
1. `node c:/Users/HP/Desktop/thewhyway/tools/competitor-pick.mjs <dir> <handle> ...` takes the latest ~40 videos per
   creator that are >= 7 days old, picks their 2 most-viewed and 2 least-viewed, and downloads them as shuffled
   codes. Answers go only to `<dir>/key.json` and `raw.json`.
2. `extract.py` on every code, then score every video with the full rubric **before** opening key.json.
3. Reveal, then write the batch file here: scores vs. outcomes, what judj got right/wrong, and the hit-vs-flop
   differences per creator.

Videos and extracts stay in `~/.cache/judj/library/<date>/` (other people's content: for analysis only, never
reused). This folder keeps only notes, numbers and the lessons, written in our own words.

## Batches
- `2026-12-04.md`: @1hidden_by_design, @zackdfilms92, @holestory3d, @swoosh.mov (16 videos). v1 blind: 4/12.
- `2026-12-05.md`: @marshallgoodlooking, @invisibletech101, @mildly.elsewhere, @swoosh.mov, @whatifplus, @1hidden_by_design,
  @curiouslab3d, @mindfeed67, @politic.newsbr, @be.the.animal5 (95 videos: 5 top / 2 median / 3 bottom each). v2 blind: 51/75.
  Addendum: the 5 failed downloads (via tikwm) + @pawkoapp's 8. Not blind, lessons only.

## How to use in a report
- Tag claims from here `[lib]`.
- Compare like with like: same type, same length band.
- A library pattern only counts as evidence when it showed up for ≥2 creators.
