# Swoosh viral breakdown: the production bible

Source: the 13 hit videos in `inspire/`. For each one we have the full transcript (TikTok subtitles), frames sampled every 2.5–3.5s, a close-up of the first 4 seconds, and an audio loudness scan. Stats were pulled on 2026-11-22.

---

## 1. The 13 videos at a glance

| # | Video | Len | Views | Like % | Share % | Save % | Visual world | Hook type |
|---|---|---|---|---|---|---|---|---|
| 1 | UK roads are a clock | 81s | **1.9M** | 6.5 | **1.63** | 1.18 | A, 2D map | Counter-intuitive claim |
| 2 | Pac-Man ghosts | 84s | 605K | 4.0 | 0.69 | 0.47 | A, 2D game recreation | Counter-intuitive claim |
| 3 | Phantom traffic jam | 107s | 604K | 3.2 | 0.31 | 0.22 | B, low-poly sim | "You" scenario |
| 4 | Time zones | 79s | 592K | 2.6 | 0.08 | 0.14 | A, 2D map | Everyday mystery question |
| 5 | CPR | 103s | 531K | **11.1** | 1.08 | **2.25** | D, X-ray 3D | "You" scenario + stakes |
| 6 | Fruit flies | 95s | 463K | 3.2 | 0.81 | 0.67 | C, stylized 3D | Everyday mystery |
| 7 | Plane window shade | 87s | 395K | 5.0 | 0.20 | 0.26 | C, stylized 3D | Everyday mystery question |
| 8 | Ants find food | 68s | 338K | 5.9 | 0.52 | 0.43 | C+B, room + floorplan | Everyday mystery + scale shock |
| 9 | Other lane is faster | 101s | 338K | 1.6 | 0.03 | 0.06 | B, low-poly sim | "You" scenario |
| 10 | Kinesin walks | 96s | 329K | 7.1 | 0.57 | 0.94 | D, molecular 3D | Counter-intuitive claim |
| 11 | Choking | 63s | 232K (day 1) | 3.7 | 0.41 | 1.16 | C+D, 3D + X-ray inset | Advice reversal ("changed recently") |
| 12 | Plane boarding | 95s | 133K | 1.5 | 0.04 | 0.08 | B, low-poly sim | Counter-intuitive claim |
| 13 | Who plays GTA VI first | 76s | 37K | 2.3 | 0.25 | 0.30 | A, 2D globe | Timely event |

**What the stats say:**
- **Shares and saves come from "useful" or "mind-blown" payoffs.** CPR has a 2.25% save rate, the UK roads video a 1.6% share rate, and choking a 1.16% save rate. Videos that are only "interesting" (lane switching, boarding) get views but almost no saves or shares, so they stall.
- **GTA was the weakest.** Being timely wasn't enough: the payoff is a list of countries and it never connects to the viewer's own life.

---

## 2. Visual worlds (4 styles, all clean, never cluttered)

| World | Used in | Look | How we can make it |
|---|---|---|---|
| **A: 2D map motion graphics** | UK roads, GTA, time zones | Muted light grey/cream map, colored route lines, green road shields, dark navy for the "history" act | **Code (SVG/Canvas) → easiest to produce at scale** |
| **B: Low-poly 3D simulation** | Phantom jam, lane switching, boarding | Top-down/isometric, white low-poly cars or peg people, light grey ground, **flips to dark mode for the twist** | Code (three.js) or Blender |
| **C: Stylized 3D characters** | Plane shades, choking, fruit flies, ants | Toy-like peg/clay people with no fingers, warm interiors, soft lighting | Blender / AI-generated stills + motion |
| **D: X-ray / scientific 3D** | CPR, kinesin, choking insets | Dark navy, faceless mannequins, organs glowing red/blue | Hardest; Blender or AI video |

**Rule:** each video uses one world. Within it, a **color-mode switch marks the acts**:
light (setup) → **dark navy** (the "weird part", history, or danger) → light again (solution/payoff).
Examples: UK roads goes dark for the Romans, the phantom jam goes dark for "the jam moves backward", and lane switching goes dark for "right now".

---

## 3. The on-screen overlay system (identical across all videos)

1. **Frame-0 title.** Two lines, white extra-bold sans with a soft shadow, at the top third. One or two keywords are colored: **red/orange for danger or negation** ("no cause", "clock", "fastest") and **yellow for curiosity** ("changed", "shade", "walks"). It stays for about 2.5s, fades by 3.0s, and doubles as the cover image.
   - The text hook is often *different* from the spoken hook, so the viewer gets two hooks at once:
     - Text: "This traffic jam has **no cause**." / Voice: "You're on the highway and everything stops."
     - Text: "The advice for choking **changed** recently." / Voice: "…go for their back, not the Heimlich."
2. **Karaoke captions.** A small dark translucent rounded box at about 75% of the frame height, showing 2–5 words at a time. Spoken words are **white**, upcoming words are **grey**, and keywords are **yellow**. They're small and never cover the action.
3. **Big number callouts** for every stat: thin bold numerals with a small unit and a tiny label underneath ("~19 mph", "~500", "379", "90 s", "~25% of normal blood flow"). Approximate values always get a **"~"**, which keeps it honest and builds trust.
4. **Date cards and flags:** "1668", "1959", "In 2008" with a 🇯🇵 flag, Arizona's flag for the Arizona study.
5. **Thin leader-line labels** on objects: "kinesin", "vesicle", "microtubule", "Blinky", and **"you"** on the viewer's avatar (the blue car).
6. **A chapter progress bar** at the top (5–6 dots with tiny labels). It's in the phantom jam and fruit flies videos. The last chapter ("how to fix") is highlighted yellow from the start, which promises a payoff and keeps people watching.
7. **Tension timers:** CPR shows "4:58 brain" counting down, choking shows "0:00 no breath" counting up. The CPR timer comes back at the end.
8. **Real people** appear as circular photos (Toru Iwatani, Jason Steffen).
9. **Culture stamps:** a "WASTED" stamp in the GTA video, and a ♪ "Stayin' Alive" music-note card in CPR.
10. **Tiny @swoosh.mov watermark** in a corner.

### Built-in CTAs (animated stickers, every video)
| CTA | When | Example |
|---|---|---|
| "double tap ❤️" | 12–24s | Choking 12.5s, ants 17.5s, GTA 21s, Pac-Man 24s |
| "tap here" + arrow pointing at an object | 21–30s | Fruit flies (banana), plane (fire), boarding |
| "follow for more" + animated cursor click | **47–70s (about 55–65% through)** | Ants 47.5s, Pac-Man 51s, GTA 57s, kinesin 60s, lane switching 66s, fruit flies 70s |

---

## 4. Editing pace
- **Something new appears on screen roughly every 2.5–3.5s.** That can be a new shot, a zoom, a label or a number. A frame is never static for long.
- **First cut at 3.0s,** right as the title fades.
- The camera **always moves**: slow push-ins, orbits, pans across the map.
- **Visual callback:** the final shot often matches the opening shot (phantom jam, lane switching, boarding, CPR timer). This makes the loop feel seamless and encourages rewatches.

## 5. Audio
- **One calm, clear narrator** with no music hype and no sound effects on every cut. The voice starts at **0.0s** with no lead-in.
- Pace is about **160–185 words per minute**, in short sentences.
- **Newer videos (Pac-Man, choking): voice only,** with dead silence (-85 to -96 dB) between sentences.
  Older ones (UK roads, CPR, fruit flies) have a very faint bed about 25 dB under the voice.
  → **Music is nearly irrelevant here. The voice and the visuals do all the work.**
- Uses TikTok's "original sound" setting.

---

## 6. Script anatomy (based on all 13 transcripts)

**Length:** 180–330 words, giving 63–107s.

```
0–3s    HOOK LINE        (see the 5 hook types below)
3–8s    THE QUESTION     "So what stopped you?" / "So how does it know?" / "So what do you do?"
8–15s   CREDIBILITY      a specific experiment: year + place + number
                         "In 2008, researchers in Japan put 22 cars on a circular track…"
15–60s  MECHANISM        explained in 3–5 tiny steps; each step ends with a NEW mini-question
                         every 8–15s: "But why start in London?" "But why so many?"
                         "So how does it find its way back?"
~45–70% PATTERN INTERRUPT "And here's the weird part…" / "Here's the strangest part…"
                         plus a dark-mode visual switch
60–90%  BONUS NUGGET     a person, a culture reference or a myth-bust
                         (Bee Gees, the Romans, the designer's quote, Spain matching Germany in 1940)
END     PAYOFF           one of the 4 endings below
```

### The 5 hook types (first spoken line)
1. **"You" scenario:** "You're on the highway and everything stops." / "You finally switch into the faster lane." / "Someone collapses in front of you."
2. **Counter-intuitive claim:** "Britain numbers its roads like a clock." / "Only the red ghost is hunting you." / "This is one molecule, and right now it's walking inside you." / "There's a much faster way to board a plane and airlines don't use it."
3. **Everyday mystery:** "Fruit flies seem to appear out of thin air, even inside a sealed container." / "Why do they make you open the window shade…?"
4. **Advice reversal:** "The advice for choking changed recently… not the Heimlich."
5. **Timely event:** GTA VI. This was the weakest in this set.

### The 4 endings
1. **Reframe punchline:** "So as far as the numbers go, the Midlands counts as London." / "Boarding isn't sorted for speed. It's sorted by status and what you paid."
2. **Actionable rule:** "So drive like that car." / "Pick a lane and stay in it." / the vinegar + dish soap trap.
3. **Cliffhanger cut:** Pac-Man ends on "And when they do," and loops back to the start, so people rewatch.
4. **Stakes callback:** CPR ends with "keeping the heart fed and shockable until help arrives", and the timer returns.

### Writing micro-rules
- Sentences of 4–12 words. Use "you" constantly.
- **Concrete comparisons:** "the aisle is about as wide as your shoulders", "to an ant, the other side of your house is miles away", "one nerve cell runs from your spine to your big toe".
- **Myth-bust lines:** "CPR doesn't restart the heart. You become the heart." / "It's not for the view." / "It's not to help you sleep."
- **A real, specific source** in almost every video: a researcher's name, a year, a place, an exact number.
- **Videos reference each other:** the lane-switching video says "remember, the stops in a jam drift backward", which links back to the phantom jam video. That builds an informal series.

---

## 7. What this means for our channel

1. **Start with worlds A and B (maps + low-poly simulations).** His biggest hit (1.9M) was world A. Both styles can be **generated with code**, which means a consistent look, fast output and a low cost per video. Add C/D later.
2. **Topic filter:** use a US-relevant hidden system or a survival skill, with a payoff the viewer can *use* or *repeat to friends*.
3. **Copy the system, not the assets:** our own colors, font, narrator, characters and topics.
4. **Keep everything he does right:** frame-0 title with a colored keyword, karaoke captions, number callouts, a mini-question every 10s, dark-mode twist, CTA stickers, visual callback ending.
5. **Add what he's missing:** a named series ("How America works, Part 3"), and end-card teasers for the next part to fix his weak follower conversion (7.3M views but only 6.1K followers).
