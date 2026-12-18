#!/usr/bin/env python3
"""judj extractor: turn one video into evidence a judge can look at.

Usage:
  python extract.py <video.mp4> [--out DIR] [--words words.json] [--no-transcript]
                    [--scene 0.30] [--step auto|0.5|1]

What it does (stdlib + ffmpeg only):
  * every frame: scene-cut detection, YDIF motion, YAVG brightness, SATAVG color,
    freeze (static) stretches, black frames, one-frame flashes
  * images to LOOK at: frame 0 (full size + 270px "swipe size"), hook sheet
    (every 0.25s for 0-3.5s), timeline contact sheets with timestamps,
    TikTok UI safe-zone overlays
  * audio: integrated LUFS, true peak, LRA, silences, time to first sound
  * transcript: words.json if given, else local whisper.cpp (ffmpeg whisper filter)
    -> words per minute, hook words, questions, "you" count
Writes <out>/report.json and <out>/summary.md, and prints the summary.
"""
import argparse, json, os, re, shutil, subprocess, sys

FONT = "C\\:/Windows/Fonts/arialbd.ttf" if os.name == "nt" else "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
MODEL_EN = os.path.expanduser("~/.cache/judj/ggml-base.en.bin")
MODEL_MULTI = os.path.expanduser("~/.cache/judj/ggml-base.bin")  # any language (incl. Arabic)


def run(args, cwd=None):
    r = subprocess.run(args, capture_output=True, text=True, cwd=cwd,
                       encoding="utf-8", errors="replace")
    return r.returncode, r.stdout, r.stderr


def ff_escape_path(p):
    p = os.path.abspath(p).replace("\\", "/")
    return p.replace(":", "\\:")


def probe(video):
    _, out, _ = run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", video])
    j = json.loads(out)
    v = next((s for s in j["streams"] if s["codec_type"] == "video"), None)
    a = next((s for s in j["streams"] if s["codec_type"] == "audio"), None)
    num, den = (v.get("avg_frame_rate") or "30/1").split("/")
    return {
        "duration": round(float(j["format"]["duration"]), 3),
        "width": v["width"], "height": v["height"],
        "fps": round(float(num) / float(den or 1), 3),
        "has_audio": a is not None,
        "size_mb": round(int(j["format"]["size"]) / 1e6, 2),
    }


def frame_stats(video, out):
    """One pass over every frame: signalstats + scene score."""
    stats_file = "frames.txt"
    vf = ("scale=270:-2,signalstats,"
          "select='gte(scene,0)',metadata=mode=print:file=" + stats_file)
    # scene score needs select; signalstats gives YDIF/YAVG/SATAVG
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", video,
         "-vf", vf, "-an", "-f", "null", "-"], cwd=out)
    frames, cur = [], None
    with open(os.path.join(out, stats_file), encoding="utf-8", errors="replace") as f:
        for line in f:
            if line.startswith("frame:"):
                m = re.search(r"pts_time:([\d.]+)", line)
                cur = {"t": float(m.group(1)) if m else 0.0}
                frames.append(cur)
            elif "=" in line and cur is not None:
                k, _, val = line.strip().partition("=")
                k = k.split(".")[-1]
                if k in ("YDIF", "YAVG", "SATAVG", "scene_score"):
                    try:
                        cur[k] = float(val)
                    except ValueError:
                        pass
    os.remove(os.path.join(out, stats_file))
    return frames


def analyse_frames(frames, fps, scene_thr):
    cuts = [round(f["t"], 2) for f in frames if f.get("scene_score", 0) >= scene_thr and f["t"] > 0.05]
    # merge cuts closer than 0.25s (whips smear over several frames)
    merged = []
    for c in cuts:
        if not merged or c - merged[-1] > 0.25:
            merged.append(c)
    ydif = [f.get("YDIF", 0) for f in frames]
    # static stretches: low motion for >= 1.0s
    static, start = [], None
    thr = 0.6  # YDIF at 270px; below this the picture is practically still
    for f in frames:
        still = f.get("YDIF", 0) < thr
        if still and start is None:
            start = f["t"]
        if not still and start is not None:
            if f["t"] - start >= 1.0:
                static.append([round(start, 2), round(f["t"], 2)])
            start = None
    if start is not None and frames and frames[-1]["t"] - start >= 1.0:
        static.append([round(start, 2), round(frames[-1]["t"], 2)])
    # flicker/flash: brightness jumps and comes BACK within 1-2 frames (a wipe or cut doesn't return)
    yav = [f.get("YAVG", 0) for f in frames]
    flashes = []
    for i in range(1, len(frames) - 2):
        jump = abs(yav[i] - yav[i - 1])
        back = min(abs(yav[i + 1] - yav[i - 1]), abs(yav[i + 2] - yav[i - 1]))
        if jump > 8 and back < jump * 0.3:
            t = round(frames[i]["t"], 2)
            if not flashes or t - flashes[-1] > 0.1:
                flashes.append(t)
    # fast transitions that are not hard cuts (wipes, whips, slams): big YDIF bursts
    spikes = []
    for i in range(1, len(frames) - 1):
        if ydif[i] > 10 and ydif[i] >= ydif[i - 1] and ydif[i] >= ydif[i + 1]:
            t = round(frames[i]["t"], 2)
            if not any(abs(t - c) < 0.2 for c in merged) and (not spikes or t - spikes[-1] > 0.3):
                spikes.append(t)
    # brightness / color per second
    per_sec = {}
    for f in frames:
        s = int(f["t"])
        d = per_sec.setdefault(s, {"y": [], "sat": [], "dif": []})
        d["y"].append(f.get("YAVG", 0)); d["sat"].append(f.get("SATAVG", 0)); d["dif"].append(f.get("YDIF", 0))
    secs = [{"s": s, "bright": round(sum(d["y"]) / len(d["y"]), 1),
             "sat": round(sum(d["sat"]) / len(d["sat"]), 1),
             "motion": round(sum(d["dif"]) / len(d["dif"]), 2)} for s, d in sorted(per_sec.items())]
    dark = [x["s"] for x in secs if x["bright"] < 70]
    dur = frames[-1]["t"] if frames else 0
    bounds = [0.0] + merged + [dur]
    shots = [round(b - a, 2) for a, b in zip(bounds, bounds[1:])]
    f0 = frames[0] if frames else {}
    return {
        "cuts": merged,
        "cut_count": len(merged),
        "first_cut": merged[0] if merged else None,
        "avg_shot_len": round(sum(shots) / len(shots), 2) if shots else None,
        "longest_shot": max(shots) if shots else None,
        "longest_shot_at": bounds[shots.index(max(shots))] if shots else None,
        "static_stretches": static,
        "flashes": flashes[:40],
        "transitions": spikes[:60],
        "dark_seconds": dark,
        "frame0": {"bright": round(f0.get("YAVG", 0), 1), "sat": round(f0.get("SATAVG", 0), 1)},
        "hook_motion_0_3s": round(sum(x["motion"] for x in secs[:3]) / max(1, len(secs[:3])), 2),
        "per_second": secs,
    }


def letterbox(video, info):
    """Black bars (letterbox/pillarbox). A 16:9 video in a 9:16 frame is classified as
    long-form by YouTube and wastes most of a phone screen."""
    dur = info["duration"]
    _, _, err = run(["ffmpeg", "-hide_banner", "-ss", str(min(1.0, dur / 3)), "-t", str(min(6.0, dur)),
                     "-i", video, "-vf", "cropdetect=limit=24:round=2:reset=0", "-an", "-f", "null", "-"])
    m = re.findall(r"crop=(\d+):(\d+):(\d+):(\d+)", err)
    if not m:
        return None
    w, h, x, y = map(int, m[-1])
    W, H = info["width"], info["height"]
    return {"content_w": w, "content_h": h, "bars": (w < 0.92 * W or h < 0.92 * H),
            "content_share": round(w * h / (W * H), 2)}


def draw_ts(size):
    return ("drawtext=fontfile='" + FONT + "':"
            "text='%{eif\\:floor(t)\\:d}.%{eif\\:mod(floor(t*10),10)\\:d}s':"
            f"x=6:y=6:fontsize={size}:fontcolor=yellow:box=1:boxcolor=black@0.75")


def images(video, out, info, step, hook_len):
    dur = info["duration"]
    if step == "auto":
        step = 0.5 if dur <= 75 else (1.0 if dur <= 180 else round(dur / 150, 1))
    step = float(step)
    w, h = info["width"], info["height"]
    vertical = h > w * 1.2
    tw = 270 if vertical else 480  # contact-sheet tile width
    tile = "6x3" if vertical else "4x4"
    q = ["-hide_banner", "-loglevel", "error", "-y"]
    run(["ffmpeg", *q, "-i", video, "-frames:v", "1", "frame0.png"], cwd=out)
    # small = what a scrolling viewer sees (phone feed) or a thumbnail-size frame
    run(["ffmpeg", *q, "-i", video, "-vf", f"scale={270 if vertical else 360}:-2", "-frames:v", "1",
         "frame0_small.png"], cwd=out)
    # hook: 15 frames evenly over the hook window (3.5s -> every 0.25s)
    hl = min(hook_len, dur)
    run(["ffmpeg", *q, "-t", str(hl + 0.01), "-i", video, "-vf",
         f"fps={15 / hl:.4f},scale={360 if vertical else 480}:-2,{draw_ts(30)},tile=5x3",
         "-frames:v", "1", "hook.jpg"], cwd=out)
    # timeline sheets, 18 per sheet
    os.makedirs(os.path.join(out, "sheets"), exist_ok=True)
    run(["ffmpeg", *q, "-i", video, "-vf",
         f"fps=1/{step},scale={tw}:-2,{draw_ts(24)},tile={tile}", "-start_number", "1",
         os.path.join("sheets", "sheet_%02d.jpg")], cwd=out)
    # safe zones on 4 frames: vertical = approx TikTok/Reels/Shorts UI on 1080x1920;
    # horizontal = YouTube player controls/progress bar + end-screen-free corner
    if vertical:
        sx, sy = w / 1080, h / 1920
        boxes = [  # x, y, w, h in 1080x1920 space
            (0, 0, 1080, 140),          # top: status bar + Following/For You
            (930, 620, 150, 900),       # right rail: avatar, like, comment, save, share
            (0, 1560, 1080, 360),       # bottom: username, caption, sound
        ]
    else:
        sx, sy = w / 1920, h / 1080
        boxes = [(0, 960, 1920, 120),   # player controls + progress bar
                 (1500, 0, 420, 110)]   # top-right overlay icons
    sw = 270 if vertical else 480
    box_f = ",".join(f"drawbox=x={int(x*sx)}:y={int(y*sy)}:w={int(bw*sx)}:h={int(bh*sy)}:color=red@0.35:t=fill"
                     for x, y, bw, bh in boxes)
    ts = [0.0, round(dur * 0.25, 2), round(dur * 0.5, 2), round(dur * 0.85, 2)]
    for i, t in enumerate(ts):
        run(["ffmpeg", *q, "-ss", str(t), "-i", video, "-vf", f"{box_f},scale={sw}:-2",
             "-frames:v", "1", f"_sz{i}.png"], cwd=out)
    run(["ffmpeg", *q, "-i", "_sz0.png", "-i", "_sz1.png", "-i", "_sz2.png", "-i", "_sz3.png",
         "-filter_complex", "hstack=inputs=4", "safezones.jpg"], cwd=out)
    for i in range(4):
        p = os.path.join(out, f"_sz{i}.png")
        if os.path.exists(p):
            os.remove(p)
    sheets = sorted(os.listdir(os.path.join(out, "sheets")))
    return {"step": step, "orientation": "vertical" if vertical else ("square" if abs(w - h) < 0.2 * w else "horizontal"),
            "hook_len": hl, "sheets": [os.path.join("sheets", s) for s in sheets], "safezone_times": ts}


def audio(video):
    res = {}
    _, _, err = run(["ffmpeg", "-hide_banner", "-nostats", "-i", video, "-af", "ebur128=peak=true",
                     "-f", "null", "-"])
    tail = err[err.rfind("Summary:"):]
    for key, pat in [("lufs", r"I:\s+(-?[\d.]+) LUFS"), ("lra", r"LRA:\s+([\d.]+) LU"),
                     ("true_peak", r"Peak:\s+(-?[\d.]+) dBFS")]:
        m = re.search(pat, tail)
        res[key] = float(m.group(1)) if m else None
    _, _, err = run(["ffmpeg", "-hide_banner", "-nostats", "-i", video, "-af",
                     "silencedetect=noise=-38dB:d=0.45", "-f", "null", "-"])
    starts = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", err)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    sil = []
    for i, s in enumerate(starts):
        e = ends[i] if i < len(ends) else None
        sil.append([round(max(s, 0), 2), round(e, 2) if e else None])
    res["silences"] = sil
    res["first_sound"] = sil[0][1] if sil and sil[0][0] <= 0.05 else 0.0
    return res


def transcribe(video, out, words_path, lang="en"):
    if words_path:
        with open(words_path, encoding="utf-8") as f:
            w = json.load(f)
        return [{"word": x["word"], "start": x["start"], "end": x["end"]} for x in w], "words.json"
    MODEL = MODEL_EN if lang == "en" else MODEL_MULTI
    if not os.path.exists(MODEL):
        return None, f"no model at {MODEL} (see SKILL.md setup)"
    dest = "whisper.json"
    try:  # relative path avoids the drive-letter colon, which breaks filter parsing
        mpath = os.path.relpath(MODEL, out).replace("\\", "/")
    except ValueError:  # different drive
        mpath = ff_escape_path(MODEL)
    af = (f"whisper=model={mpath}:language={lang}:queue=20:"
          f"destination={dest}:format=json")
    code, _, err = run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", video,
                        "-vn", "-af", af, "-f", "null", "-"], cwd=out)
    p = os.path.join(out, dest)
    if code != 0 or not os.path.exists(p):
        return None, "whisper failed: " + err[-300:]
    segs = []
    with open(p, encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                segs.append(json.loads(line))
            except json.JSONDecodeError:
                pass
    # segments -> pseudo word timings spread evenly inside each segment
    words = []
    for s in segs:
        st, en = s.get("start", 0) / 1000, s.get("end", 0) / 1000
        toks = s.get("text", "").split()
        if not toks:
            continue
        d = (en - st) / len(toks)
        for i, tk in enumerate(toks):
            words.append({"word": tk, "start": round(st + i * d, 2), "end": round(st + (i + 1) * d, 2)})
    return words, f"whisper {os.path.basename(MODEL)} lang={lang} (word times estimated within segments)"


def speech(words, dur):
    if not words:
        return None
    text = " ".join(w["word"] for w in words)
    span = words[-1]["end"] - words[0]["start"]
    first3 = [w["word"] for w in words if w["start"] < 3.0]
    lower = [re.sub(r"[^a-z']", "", w["word"].lower()) for w in words]
    # sentences with end times
    sents, cur, t0 = [], [], None
    for w in words:
        if t0 is None:
            t0 = w["start"]
        cur.append(w["word"])
        if re.search(r"[.?!]$", w["word"]):
            sents.append({"t": round(t0, 2), "text": " ".join(cur)}); cur, t0 = [], None
    if cur:
        sents.append({"t": round(t0, 2), "text": " ".join(cur)})
    qs = [s for s in sents if s["text"].rstrip().endswith("?")]
    return {
        "word_count": len(words),
        "wpm": round(len(words) / span * 60, 1) if span > 0 else None,
        "voice_start": words[0]["start"],
        "voice_end": words[-1]["end"],
        "tail_after_voice": round(dur - words[-1]["end"], 2),
        "words_0_3s": " ".join(first3),
        "first_sentence": sents[0]["text"] if sents else "",
        "you_count": sum(1 for x in lower if x in ("you", "your", "you're", "youre", "yourself")),
        "you_in_first_sentence": any(x in ("you", "your", "you're", "youre") for x in
                                     [re.sub(r"[^a-z']", "", t.lower()) for t in (sents[0]["text"].split() if sents else [])]),
        "questions": qs,
        "first_question_at": qs[0]["t"] if qs else None,
        "numbers": re.findall(r"\$?\d[\d,.]*%?|\b(?:one|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand|million|billion)\b", text.lower()),
        "sentences": sents,
        "transcript": text,
    }


def summary_md(video, info, fr, img, au, sp, tsrc):
    L = [f"# judj evidence: {os.path.basename(video)}", "",
         f"- {info['width']}x{info['height']} @ {info['fps']} fps, **{info['duration']}s**, {info['size_mb']} MB, audio: {info['has_audio']}",
         f"- Cuts (scene>thr): **{fr['cut_count']}**, first cut at {fr['first_cut']}s, avg shot {fr['avg_shot_len']}s, "
         f"longest shot {fr['longest_shot']}s (starts {fr['longest_shot_at']}s)",
         f"- Cut times: {fr['cuts']}",
         f"- Static stretches (>=1s nearly no motion): {fr['static_stretches'] or 'none'}",
         f"- Fast transitions (wipes/whips/slams, not hard cuts): {fr['transitions'] or 'none'}",
         f"- Possible flicker (brightness jumps and returns in 1-2 frames, CHECK BY EYE): {fr['flashes'] or 'none'}",
         f"- Dark seconds (avg luma < 70): {fr['dark_seconds'] or 'none'}",
         f"- Black bars: {('YES, picture fills only ' + str(int(fr['letterbox']['content_share']*100)) + '% of the frame (' + str(fr['letterbox']['content_w']) + 'x' + str(fr['letterbox']['content_h']) + ')') if fr.get('letterbox') and fr['letterbox']['bars'] else 'none'}",
         f"- Frame 0: brightness {fr['frame0']['bright']}/255, saturation {fr['frame0']['sat']}; mean motion 0-3s {fr['hook_motion_0_3s']}",
         ""]
    if au:
        L += [f"- Loudness **{au['lufs']} LUFS**, true peak {au['true_peak']} dBFS, LRA {au['lra']} LU",
              f"- First sound at {au['first_sound']}s; silences >0.45s: {au['silences'] or 'none'}", ""]
    if sp:
        L += [f"- Transcript source: {tsrc}",
              f"- **{sp['word_count']} words, {sp['wpm']} wpm**, voice {sp['voice_start']}s -> {sp['voice_end']}s, "
              f"{sp['tail_after_voice']}s after the last word",
              f"- Words spoken 0-3s: \"{sp['words_0_3s']}\"",
              f"- First sentence: \"{sp['first_sentence']}\" (you in it: {sp['you_in_first_sentence']})",
              f"- 'you/your' count: {sp['you_count']}; first question at {str(sp['first_question_at']) + 's' if sp['first_question_at'] is not None else 'none'}",
              f"- Questions: {[q['text'] for q in sp['questions']]}",
              f"- Numbers said ({len(sp['numbers'])}): {sp['numbers']}", "",
              "## Transcript by sentence", ""]
        L += [f"- {s['t']:>6.2f}s  {s['text']}" for s in sp["sentences"]]
    else:
        L += [f"- Transcript: unavailable ({tsrc})"]
    L += ["", "## Images to inspect", f"- orientation: {img['orientation']}",
          "- frame0.png, frame0_small.png (feed/swipe size)",
          f"- hook.jpg (15 frames over 0-{img['hook_len']}s)", f"- sheets/ ({len(img['sheets'])} sheets, one frame every {img['step']}s)",
          f"- safezones.jpg (red = platform UI, approx) at {img['safezone_times']}s"]
    return "\n".join(L)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--out")
    ap.add_argument("--words", help="words.json [{word,start,end}] to skip transcription")
    ap.add_argument("--no-transcript", action="store_true")
    ap.add_argument("--scene", type=float, default=0.30)
    ap.add_argument("--step", default="auto")
    ap.add_argument("--hook", type=float, default=None,
                    help="hook window in s (default 3.5 for short videos, 30 for videos over 3 min)")
    ap.add_argument("--lang", default="en", help="spoken language code (en, ar, fr, es, auto...)")
    a = ap.parse_args()
    if not shutil.which("ffmpeg"):
        sys.exit("ffmpeg not on PATH")
    if re.match(r"https?://", a.video):  # a link: download with yt-dlp
        if not a.out:
            sys.exit("--out DIR is required for a URL")
        out = os.path.abspath(a.out); os.makedirs(out, exist_ok=True)
        code, so, se = run(["yt-dlp", "-q", "--no-playlist", "-f", "bv*+ba/b", "--merge-output-format", "mp4",
                            "-o", os.path.join(out, "source.%(ext)s"), "--write-info-json", a.video])
        cand = [f for f in os.listdir(out) if f.startswith("source.") and f.endswith((".mp4", ".mkv", ".webm", ".mov"))]
        if not cand:
            sys.exit("yt-dlp failed: " + se[-400:])
        video = os.path.join(out, cand[0])
    else:
        video = os.path.abspath(a.video)
        stem = os.path.splitext(os.path.basename(video))[0]
        out = os.path.abspath(a.out or os.path.join(os.path.dirname(video), f"judj_{stem}"))
        os.makedirs(out, exist_ok=True)

    info = probe(video)
    print("probe ok", info, flush=True)
    fr = analyse_frames(frame_stats(video, out), info["fps"], a.scene)
    print("frames ok", flush=True)
    hook_len = a.hook or (30.0 if info["duration"] > 180 else 3.5)
    img = images(video, out, info, a.step, hook_len)
    print("images ok", flush=True)
    au = audio(video) if info["has_audio"] else None
    words, tsrc = (None, "skipped") if a.no_transcript or not info["has_audio"] else transcribe(video, out, a.words, a.lang)
    sp = speech(words, info["duration"])
    fr["letterbox"] = letterbox(video, info)
    rep = {"video": video, "info": info, "visual": fr, "images": img, "audio": au,
           "speech": sp, "transcript_source": tsrc}
    with open(os.path.join(out, "report.json"), "w", encoding="utf-8") as f:
        json.dump(rep, f, indent=1)
    md = summary_md(video, info, fr, img, au, sp, tsrc)
    with open(os.path.join(out, "summary.md"), "w", encoding="utf-8") as f:
        f.write(md)
    print("\nOUT:", out, "\n")
    print(md)


if __name__ == "__main__":
    main()
