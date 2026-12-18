// Insert a real silence after a spoken word ("...then silence." → 0.6 s of nothing), and shift every later word timing.
// Run AFTER tighten-pauses.mjs and BEFORE the loudness pass (it edits audio/narration.wav + audio/words.json).
// Usage: node tools/insert-silence.mjs <video-folder> <word> <seconds>
//   e.g. node tools/insert-silence.mjs videos/005-sleep-apnea "silence." 0.6
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

import { FFMPEG } from "./bin.mjs";
const [dir, word, secs] = process.argv.slice(2);
if (!dir || !word || !secs) { console.error("usage: node tools/insert-silence.mjs <video-folder> <word> <seconds>"); process.exit(1); }
const audio = path.join(dir, "audio");
const wav = path.join(audio, "narration.wav"), wj = path.join(audio, "words.json");
const words = JSON.parse(fs.readFileSync(wj, "utf8"));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9:]/g, "");
const i = words.findIndex((w) => norm(w.word) === norm(word));
if (i < 0) { console.error(`"${word}" not found`); process.exit(1); }
const d = +secs;
// cut point: just after the word, but never past the next word's start
const next = words[i + 1]?.start ?? words[i].end + 0.2;
const T = Math.min(words[i].end + 0.04, (words[i].end + next) / 2);
const tmp = wav.replace(/\.wav$/, "_tmp.wav");
execFileSync(FFMPEG, ["-v", "error", "-y", "-i", wav, "-filter_complex",
  `[0]aformat=sample_fmts=fltp:channel_layouts=mono:sample_rates=44100,asplit[x][y];[x]atrim=0:${T},asetpts=N/SR/TB[a];[y]atrim=${T},asetpts=N/SR/TB[b];anullsrc=r=44100:cl=mono,atrim=0:${d},aformat=sample_fmts=fltp[s];[a][s][b]concat=n=3:v=0:a=1`,
  "-ac", "1", "-ar", "44100", tmp], { stdio: "inherit" });
fs.renameSync(tmp, wav);
const out = words.map((w, k) => (k > i ? { ...w, start: +(w.start + d).toFixed(3), end: +(w.end + d).toFixed(3) } : w));
fs.writeFileSync(wj, JSON.stringify(out));
console.log(`inserted ${d}s of silence after "${words[i].word}" at ${T.toFixed(2)}s | voice now ends at ${out.at(-1).end.toFixed(2)}s`);
