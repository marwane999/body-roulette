# Realistic 3D style: analysis of `inspire 2/` + how to make it (2026-11-22)

The user rejected the look of video 002 (procedural X-ray hand in three.js) and wants videos like the ones in `inspire 2/`.
This file is the evidence behind the `whyway-3d-explainer` skill.

## 1. The 9 reference videos (10 files; `..._v3 (1).mp4` is a duplicate)

| # | File id | Creator (watermark/look) | Len | Topic | Notes |
|---|---|---|---|---|---|
| 1 | 7692068559471512854 | real-life studio vlog | 12.5s | "Back in the studio" | **Not animation.** Live footage, probably saved by mistake. Ignored. |
| 2 | 7699476963647409421 | unknown (Zack-like how-to) | 52s | Dive 3 miles in a sub, find a Spam can, make a burger | Imperative "how-to": "Climb in, seal the hatch, and sink three miles down". Red "0.3 → 3.0 Mile" depth HUD. Character in a red suit, turquoise kitchen. |
| 3 | 7702584818889952525 | **Zack D Films** | 31s | Doberman ear cropping / tail docking | Turquoise gradient studio backdrop (his signature), blue-gloved hands, close-ups, ends "for no reason". |
| 4 | 7707779456592530702 | unknown (airline explainer) | 66s | Why airlines overbook | Huge 3D crowd in a cut-away cabin, top-down plane, in-world gate monitor ("FLIGHT 210 · VOLUNTEERS NEEDED · $300 VOUCHER"), red "$0" tags, balance scale (payouts vs empty seats). ALL-CAPS captions with yellow keyword. |
| 5 | 7708059129335598350 | **Zack D Films** | 36s | Cut watermelon with dental floss | POV hands, top-down cutting board, then absurd twist ending (summoning "Watermelonus"). |
| 6 | 7709904045464407309 | **Mildly Elsewhere** | 71s | Rancher drags a chain to tear out trees → grass comes back | Drone fly-throughs, bulldozers, neighbor mocks him, dry years, rain hitting ground, cows in shade. |
| 7 | 7710393216742345997 | **Zack D Films** | 33s | Ant yogurt | Macro ant in milk, bacteria/protein molecules on sky-blue backdrop, "ZACK D FILMS" logo. |
| 8 | 7710646161387949326 | **Mildly Elsewhere** | 73s | Dig a hole in the desert → oasis (Saharan sunken palm groves) | Ground cross-sections showing the water table, fences against sand, whip-pan transitions. |
| 9 | 7710727260537589006 | **Mildly Elsewhere** | 66s | Fill your boat with water before a hurricane | Neighbor yells "Pal, boats are…", storm, cut-away hull ("You see, an empty boat…"), "weighs about a ton", neighbor's boat ends up in the pool. |

Creators: **Zack D Films** (3 videos), **Mildly Elsewhere** (3, all 66–73s), 2 unknown.

## 2. What the style is made of

**Look**
- Realistic or semi-realistic 3D renders: PBR materials, sunny HDRI light, soft shadows, saturated colors. Nothing is flat 2D.
- Real places: a ranch, a desert, a Florida street, a plane cabin, a kitchen.
- Small human characters (seen from a drone height) or close-up hands.
- **Cross-section cutaways** show the hidden part: the ground layers and water table, the inside of a boat hull, the plane cabin with the roof removed.
- **Information lives *inside* the world** (gate monitors, price tags, a depth meter, a "week 4" calendar), not in 2D boxes on top.
- Symbolic props carry the abstract idea: a balance scale of money vs. empty seats, a $10 price tag.

**Camera**
- It never stops: drone/FPV fly-throughs, push-ins, orbits.
- Transitions are **whip-pans with heavy motion blur** or fast zooms through the scene, often a "one continuous flight".
- A new angle about every 1.5–3s.
- scdet found almost no hard cuts (0–1 per video, except the airline video with 8): the changes are camera moves, not edits.

**Text**
- **No title card on frame 0.** Frame 0 is mid-action and the first caption words are already on screen. The visual + spoken line *is* the hook.
- Captions:
  - Mildly Elsewhere: 2 lines, sentence-shaped, white regular-weight sans with a soft shadow, centered at ~65–70% height.
  - Zack: 2–4 words, bold white with a dark shadow, at ~78%.
  - Airline: ALL CAPS, black outline, one yellow keyword.
- No boxes behind captions.
- No chapter bars, no "double tap" stickers, no tap-here arrows. Just a small watermark (Mildly Elsewhere: top-right, ~60% white).

**Audio (measured with ffmpeg)**
- All six measured videos are **-10.7 to -14.1 LUFS** with **LRA 1.5–3.4 LU** (heavily compressed) and **zero gaps** of silence over 0.3s at -50 dB.
- So there is a continuous bed (music and/or ambience: wind, rain, crowd) under the voice the whole time.
- Contrast: Swoosh is silent between sentences, and our 002 was -15 LUFS.

**Frame rate / size:** the HD files are 1080×1920 at 24fps (Mildly Elsewhere) or 30fps.

## 3. The three sub-formats

| | Mildly Elsewhere: "the vindication story" | Airline: "the system, simulated" | Zack D Films: "the procedure" |
|---|---|---|---|
| Length | 66–73s (**fits our >60s Creator Rewards rule**) | 66s | 31–36s (too short for us) |
| Hook | Third-person odd action, or "If you…": *"He filled his own boat with a garden hose the day before the hurricane."* / *"If you dig a hole in the desert, you have an oasis."* | Counter-intuitive claim: *"Airlines sell more tickets than there are seats on the plane, and they do it on purpose."* | Imperative steps: *"Climb in, seal the hatch, and sink three miles down."* / *"Drop the ant in the warm milk."* |
| Spine | odd action → people mock → event/test → **"You see,"** mechanism + cutaway → numbers → he's proven right | claim → "imagine a flight with 200 seats" → mechanism → escalation ($300 → $1,000 → denied by law → $2,000 each) → the math (scale) | step, step, step → twist or joke ending |
| Fit for us | ✅ **Best fit**: "hidden why" + everyday US settings + long enough | ✅ Very good: systems/economics, crowds are easy to instance | ⚠️ Hardest (hand acting) and the turquoise backdrop is Zack's signature: don't copy it |

## 4. How these are made (research)

- **Blender is the core tool.** It's free and open source, and the community breakdowns of Zack D Films-style shorts name Blender as the main software. Some add Character Creator 5 + iClone 8 (paid) for characters, and Mixamo for free rigged characters and animations, with Sketchfab/Free3D for models.
  Sources: [recapio, Gapa Vision breakdown](https://recapio.com/digest/how-to-make-a-zack-d-films-video-by-gapa-vision), [recapio, OsasArt complete process](https://recapio.com/digest/animating-a-zack-d-films-style-youtube-short-complete-process-by-osasart). These are third-party; the channel hasn't confirmed its pipeline.
- **Mildly Elsewhere:** no public info on their tools ([YouTube channel](https://www.youtube.com/@MildlyElsewhere): "How everyday things work, animated in 3D"). The look is consistent with Blender or Unreal using scanned-asset libraries.
- **Blender can be fully driven by code**, which is how I (Claude) can build scenes: `blender -b file.blend --python build.py` runs headless and renders. There are also Blender MCP servers ([ahujasid/blender-mcp](https://raw.githubusercontent.com/ahujasid/blender-mcp/HEAD/README.md), [djeada/blender-mcp-server](https://github.com/djeada/blender-mcp-server)), but a plain headless Python script is the most stable route. No MCP is needed.
- **Assets and licenses**
  - [Poly Haven](https://polyhaven.com/license): CC0 HDRIs, textures and models, commercial use OK, no credit needed. This is the safest source.
  - [BlenderKit](https://www.blenderkit.com/docs/licenses/): a Blender add-on, royalty-free for commercial use; check each asset.
  - Mixamo: free characters and animations; the user downloads FBX files with their Adobe account. Verify the current terms on Adobe's site.
  - Sketchfab: filter for CC0 / CC-BY; credit CC-BY in the caption.
  - MakeHuman / MPFB (Blender add-on) for generic humans.
  - AI image-to-3D for one-off props: Hunyuan3D (free via [Krea](https://www.krea.ai/blog/best-ai-3d-model-generators-2026) / self-host), Meshy, Tripo. Free tiers often block commercial export, so check the license per asset.
- **Blender's own tools cover most effects:**
  - Geometry Nodes scatter: forests, crowds, sand dunes
  - Ocean modifier: the sea
  - Rigid body: falling and pushing objects
  - Cloth: tarps
  - Particles: rain and dust
  - Camera motion blur: the whip-pans
  - Boolean/clip planes: cross-section cutaways

## 5. Hardware reality on this laptop (checked 2026-11-22)

- **CPU:** AMD Ryzen 5 PRO 4650U (6 cores / 12 threads)
- **GPU:** integrated Radeon Vega, 512 MB VRAM
- **RAM:** 15 GB
- **Disk:** about 53 GB free
- **Blender:** not installed (winget has 5.3.0)
- **Cycles GPU rendering is NOT available.** Blender removed AMD Vega support from Cycles HIP in 4.3 ([devtalk](https://devtalk.blender.org/t/cycles-remove-support-of-amd-vega-gpus-for-4-3-and-onwards/37336)). Cycles would run on the CPU only, which is very slow.
- **EEVEE** (Blender's real-time engine) runs on the iGPU. It's the realistic local option, but scenes must stay light: instancing, ≤2K textures, low-poly foliage at distance.
  - Our own per-frame speed is unknown until a test render.
  - A 70s video at 24fps = 1,680 frames: at 5s/frame that's ≈2.3h, at 15s/frame ≈7h.
- **Fallback for heavy shots:** rent an RTX 4090 on RunPod. That's about $0.34–0.69/h, billed per second ([runpod](https://www.runpod.io/gpu-models/rtx-4090)), so likely a few dollars per video. It needs an account, which the user creates.

## 6. Honest expectations

- Mildly Elsewhere / airline-style shots are the most reachable from code: environments, props, crowds, drone cameras, cutaways, weather and in-world signs.
- Character *acting* is limited to Mixamo-style clips. Zack-style close-up hand work is the hardest.
- The first video will be below the references' polish. Plan one or two look-dev rounds (test shots → user feedback) before a full video.
