---
name: sfx-download-not-synth
description: "Sound effects must be real downloaded recordings (Drive library, CC0 sites), never synthesized; and clearly audible"
metadata:
  node_type: memory
  type: feedback
  originSessionId: e6a27a8e-96d8-44d7-abe1-67ef9d64a52f
  modified: 2026-12-05T22:36:23.902Z
---

Use real, downloaded sound effects: first the user's Drive library `G:\My Drive\SFX`, then CC0 libraries found online (BigSoundBank etc.). Don't synthesize SFX with ffmpeg/earshot. Every scene should have a sound that matches what's on screen, loud enough to notice (still under the voice).

**Why:** on 010 the user said "I feel there are no sound effects" (they were ~23 dB under the voice) and "don't make ones, download them from Google or GitHub" (2026-12-05).

**How to apply:** check the licence (CC0 / public domain only, skip CC BY-SA) and log it in the video's sources.md; set `sfxBoost` so SFX peak ~11 dB under the voice. See [[critic-not-yes-machine]].
