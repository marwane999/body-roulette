// Shorten every real pause (measured from the waveform) longer than MAX down to TARGET,
// cutting the middle of the silence so word endings and attacks stay intact.
// Usage: node tools/tighten-pauses.mjs <video-folder> [max=0.40] [target=0.36] [noiseDb=-40]
// Input: audio/narration_raw.mp3 + audio/words_raw.json (created from narration.mp3/words.json on first run)
// Output: audio/narration.wav (lossless master), audio/narration.mp3, audio/words.json (re-timed)
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

import { FFMPEG } from "./bin.mjs";
const FF = FFMPEG;
const dir = path.join(process.argv[2], "audio");
const MAX = +(process.argv[3] || 0.40), TARGET = +(process.argv[4] || 0.36), NOISE = process.argv[5] || "-40";

const rawMp3 = path.join(dir, "narration_raw.mp3"), rawWords = path.join(dir, "words_raw.json");
if (!fs.existsSync(rawMp3)) fs.copyFileSync(path.join(dir, "narration.mp3"), rawMp3);
if (!fs.existsSync(rawWords)) fs.copyFileSync(path.join(dir, "words.json"), rawWords);
const words = JSON.parse(fs.readFileSync(rawWords, "utf8"));

// 1) measure real silences in the raw audio
const det = spawnSync(FF, ["-v", "info", "-i", rawMp3, "-af", `silencedetect=noise=${NOISE}dB:d=${MAX}`, "-f", "null", "-"], { encoding: "utf8" }).stderr;
const starts = [...det.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]);
const ends = [...det.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
const cuts = [];
starts.forEach((s, i) => {
  const e = ends[i] ?? null;
  if (e == null) { cuts.push([s + TARGET, Infinity, "end of file"]); return; } // trailing silence
  if (s < 0.05) return;                                                       // keep any leading silence logic simple
  const d = e - s; if (d <= MAX) return;
  const cs = s + TARGET / 2, ce = e - TARGET / 2;
  const w = words.filter(x => x.end <= e).at(-1);
  cuts.push([cs, ce, w ? w.word : "?"]);
});
cuts.forEach(([s, e, w]) => console.log(`after "${w}": cut ${(e === Infinity ? "tail" : (e - s).toFixed(2) + "s")} at ${s.toFixed(2)}`));

// 2) re-time words: subtract cut durations before t; a time inside a cut snaps to the cut start
const mapT = (t) => {
  let out = t;
  for (const [s, e] of cuts) {
    if (t >= e) out -= (e - s);
    else if (t > s) out -= (t - s);
  }
  return +out.toFixed(3);
};
const retimed = words.map(w => ({ word: w.word, start: mapT(w.start), end: mapT(w.end) }));
fs.writeFileSync(path.join(dir, "words.json"), JSON.stringify(retimed));

// 3) cut the audio (10ms fades at each join to avoid clicks)
const keep = []; let t = 0;
for (const [s, e] of cuts) { keep.push([t, s]); t = e; }
if (t !== Infinity) keep.push([t, null]);
const parts = keep.map(([s, e], i) => `[0:a]atrim=start=${s.toFixed(4)}${e != null ? `:end=${e.toFixed(4)}` : ""},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,areverse,afade=t=in:d=0.01,areverse[p${i}]`);
const filter = parts.join(";") + ";" + keep.map((_, i) => `[p${i}]`).join("") + `concat=n=${keep.length}:v=0:a=1[out]`;
const wav = path.join(dir, "narration.wav");
execFileSync(FF, ["-y", "-v", "error", "-i", rawMp3, "-filter_complex", filter, "-map", "[out]", "-ar", "44100", "-ac", "1", wav]);
execFileSync(FF, ["-y", "-v", "error", "-i", wav, "-codec:a", "libmp3lame", "-b:a", "192k", path.join(dir, "narration.mp3")]);
const removed = cuts.filter(c => c[1] !== Infinity).reduce((a, [s, e]) => a + e - s, 0);
console.log(`pauses shortened: ${cuts.length} | removed ${removed.toFixed(2)}s`);
