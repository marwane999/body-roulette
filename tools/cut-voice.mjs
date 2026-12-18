// Cut spoken phrases out of a finished voice take and shift words.json to match (no re-record needed).
// node tools/cut-voice.mjs videos/008-alzheimers "Everyone" "Forgetting" "Nearly" "by 11:00"
//   each pair = cut from the START of the first phrase to the START of the second (the pause before the 2nd stays).
// Works on audio/narration.wav (the trimmed take, before loudness), then rebuilds audio/narration.mp3 with the same
// chain as voice.mjs. The first run keeps backups: narration-v1.wav / narration-v1.mp3 / words-v1.json.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

import { FFMPEG, FFPROBE } from "./bin.mjs";
const [dir, ...ph] = process.argv.slice(2);
if (!dir || !ph.length || ph.length % 2) { console.error('usage: node tools/cut-voice.mjs <video-dir> "<from>" "<to>" [...]'); process.exit(1); }
const audio = path.join(dir, "audio");
const wav = path.join(audio, "narration.wav"), mp3 = path.join(audio, "narration.mp3"), wj = path.join(audio, "words.json");
for (const [a, b] of [[wav, "narration-v1.wav"], [mp3, "narration-v1.mp3"], [wj, "words-v1.json"]])
  if (!fs.existsSync(path.join(audio, b))) fs.copyFileSync(a, path.join(audio, b));

let words = JSON.parse(fs.readFileSync(wj, "utf8"));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9:]/g, "").replace(/^:+|:+$/g, "");
const find = (p, after = 0) => {
  const w = p.split(/\s+/).map(norm).filter(Boolean);
  for (let i = 0; i < words.length; i++) {
    if (words[i].start + 1e-3 < after) continue;
    if (w.every((x, k) => words[i + k] && norm(words[i + k].word) === x)) return i;
  }
  throw new Error(`"${p}" not found after ${after}s`);
};
const cuts = [];
for (let k = 0; k < ph.length; k += 2) {
  const a = find(ph[k]), b = find(ph[k + 1], words[a].start);
  cuts.push([words[a].start - 0.03, words[b].start - 0.03]);
  console.log(`cut ${words[a].start.toFixed(2)}–${words[b].start.toFixed(2)}s: "${words.slice(a, b).map((w) => w.word).join(" ")}"`);
}
cuts.sort((x, y) => x[0] - y[0]);

// keep-segments with 12 ms fades at every join (no clicks)
const dur = +execFileSync(FFPROBE, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]).toString();
const keep = [];
let t = 0;
for (const [a, b] of cuts) { keep.push([t, a]); t = b; }
keep.push([t, dur]);
const F = 0.012;
const fc = keep.map(([a, b], i) => `[0]atrim=${a.toFixed(4)}:${b.toFixed(4)},asetpts=N/SR/TB,afade=t=in:d=${F},afade=t=out:st=${(b - a - F).toFixed(4)}:d=${F}[k${i}]`).join(";")
  + ";" + keep.map((_, i) => `[k${i}]`).join("") + `concat=n=${keep.length}:v=0:a=1[o]`;
const tmp = wav.replace(/\.wav$/, ".cut.wav");
execFileSync(FFMPEG, ["-v", "error", "-y", "-i", wav, "-filter_complex", fc, "-map", "[o]", "-c:a", "pcm_s16le", tmp], { stdio: "inherit" });
fs.renameSync(tmp, wav);
execFileSync(FFMPEG, ["-v", "error", "-y", "-i", wav, "-af",
  "acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=7,alimiter=limit=0.84", "-ar", "44100", "-b:a", "192k", mp3], { stdio: "inherit" });

// words: drop the cut ones, shift the rest
const shift = (x) => x - cuts.filter(([, b]) => b <= x + 1e-6).reduce((n, [a, b]) => n + (b - a), 0);
words = words.filter((w) => !cuts.some(([a, b]) => w.start >= a && w.start < b)).map((w) => ({ ...w, start: +shift(w.start).toFixed(3), end: +shift(w.end).toFixed(3) }));
fs.writeFileSync(wj, JSON.stringify(words));
console.log(`voice ${dur.toFixed(2)}s -> ${(dur - cuts.reduce((n, [a, b]) => n + b - a, 0)).toFixed(2)}s, ${words.length} words. Now: node tools/sync-video.mjs ${dir}`);
