# judj: 023 HS, script mode (v1 → v2)  —  v1 7.0 → v2 8.0 / 10 (script score)
> Script score = how well the script and the topic are built. It is not a views prediction. In blind tests judj picks competitors' hits about 2 times in 3.

Topic verdict: touches own life Y · belief overturned Y ("it's just a boil / bad hygiene") · send it to: the friend who keeps calling it an ingrown hair
Opening line: v1 = question + dismissal · v2 = sign question + flat claim against a belief
Predicted (v2): kept@0:03 63–72%, avg watch 34–40%, shares ≥ 0.3% possible (share target + belief flip present, lesson 32)
Biggest problem in v1: 70.5 s voice (~73 s with the tail) and the wheel landed on the spoken acronym "HS".

## Scorecard (v1 → v2)
| Category | v1 | v2 | Weight | Why (evidence) |
|---|---|---|---|---|
| Topic | 8.5 | 8.5 | high | [feed] median 321k across the top 30, small accounts get 0.4–2M, sign checklists get ~1% saves. [ch] passes the 3-part filter (young, dismissed, visible sign) and is female-skewed (Mayo: women 3×). Risk: graphic content, so the cartoon keeps it to redness and swelling. |
| Hook | 7.0 | 8.0 | high | v1: two messages at 0.0 s (the sign question + "everyone says just shave better") and an acronym landing. v2: one line, a flat claim against a belief ("It's not just a boil", Mayo wording), with the sign visible on frame 0 (lesson 36). Frame 0 = 1 kicker + the visual, which is within the ≤2 text items rule. |
| Script | 7.0 | 8.0 | high | v1 had no "send this to" target (lesson 32) and ran 194 words. v2: share target added, the 7-year diagnosis delay turned into a story beat, "women 3×" moved to a sticker. Every line maps to sources.md. |
| Ending | 7.0 | 8.0 | mid | v1 ended on "just shave better", which wasn't the frame-0 line. v2's last story line repeats frame 0 word for word ("never just a boil"), so the video loops. |
| Pacing | 6.0 | 8.0 | mid | [measured] v1 194 w ≈ 70.5 s + 2.4 tail. v2 175 w ≈ 61.4 s + 2.4 = **63.8 s** (171 wpm, measured on 022). A new beat about every 5 s. |
| Visuals / Audio / Text | n/a | n/a | | script mode |

## Problems → fixes (all applied in v2)
| # | Line | Problem | Fix (applied) |
|---|---|---|---|
| 1 | whole | 194 words ≈ 73 s, over the 62–65 s rule | Cut to 175 words (63.8 s est.) without losing a beat |
| 2 | wheel | Lands on "HS": the same acronym mistake as 022 | Voice says "hidradenitis suppurativa, or HS"; stamp "HS: THE BOILS THAT COME BACK". Pronunciation for the take: hi-drad-uh-NIE-tis sup-yoo-ruh-TIE-vuh (Mayo) |
| 3 | 0.0 s | Two messages in 1 s (sign question + shave quote) | "That armpit boil that keeps coming back? It's not just a boil." Frame-0 kicker: **NOT JUST A BOIL** |
| 4 | save beat | No concrete share target (lesson 32: no share target = stuck at pool 1) | "Send this to the friend blaming ingrown hairs." |
| 5 | ending | Callback to a line that wasn't frame 0 | "Next time it comes back, you'll know: it was never just a boil." |
| 6 | fun fact | "Fun fact: …3× more" read as filler, and 7 years sat in the same line | Women 3× → sticker on the save beat; 7 years → "Seven years later, a dermatologist finally names it." |

## Visual each line needs (for scenes.json)
| Line | Visual |
|---|---|
| 0.0 "That armpit boil…" | Bathroom mirror, her arm raised, 2–3 red swollen lumps in the armpit (no pus), kicker NOT JUST A BOIL. Motion within 0.5 s (she winces, a lump throbs). |
| Wheel | Decoys INGROWN HAIR, ACNE, BOIL (brakes on BOIL, which the hook just denied) → lands on HS: THE BOILS THAT COME BACK; landZoom + landMarks |
| Setup | Diagram: follicle clogs (keratin plug) → bursts → spills into the next follicles → a chain of lumps |
| 7 AM | Bedroom/hallway, her arm held out from her side, a ghost dotted purse outline on her arm (the joke) |
| Noon | Office break room, coworker with wrinkled nose, quote bubble; FACT stamp: NOT DIRT · NOT CONTAGIOUS |
| Save | Checklist card (3 ticks: same spots / keeps coming back / not just a boil) + body outline with armpit, groin, under-breast spots + sticker WOMEN: 3× MORE LIKELY + SEND IT |
| 8 PM | Restaurant doorway, date leans in for a hug, she freezes; vote chips TELL HIM / DON'T |
| Scary | Skin cross-section, tunnels linking the lumps, rope-like scar line |
| Dx | Clinic, dermatologist, calendar flipping 7 years, "HS" on the board, sticker AVG ~7 YRS TO DIAGNOSE |
| Loop | Back to the mirror from frame 0, she nods: "never just a boil" |
| CTA | follow kind + wheel spinning toward the next disease |

## Creator notes (predicted)
1. "Can the voice even say hidradenitis?" → Test that one line first. If the voice mangles it, use the API v4 voice with the phonetic spelling, or splice it in.
2. "Frame 0 has to read as an ARMPIT in 1 s, not a shoulder" → show the arm raised high, the mirror and a deodorant stick on the sink.
3. "Purse joke: show the purse" → a dotted ghost purse on her forearm, or nobody gets it.
4. "The date: is the guy dismissive?" → No: he's friendly. The tension is HER choice, and that's what drives the comment war.
5. "Don't make it gross" → red bumps only, no pus or drainage on screen.

## What is actually good (keep it)
- Decoys = misdiagnoses: the wheel brakes on BOIL, the word the hook just denied. It's the joke and the lesson in one move.
- "Ew, maybe wash more?" → "not dirt, not contagious": a myth-bust on a live hygiene debate in the feed (2.4M "hygiene tip" video), which brings comments.
- "Do you tell him?" is a real either/or about the viewer's own life. Put the vote in the pinned comment too.

## Not judged / assumptions
- Words-per-second (171) is taken from 022's take. A new take may vary ±5%.
- The comment-war line is an opinion split, not a medical claim (OK under §2).
- Weight/smoking left out on purpose (blame comments, as with T2D). Reply ready in sources.md.
