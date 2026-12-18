// Free, local word timings when ElevenLabs STT is out of credits.
// node tools/stt-local.mjs videos/<id>
// Reads audio/narration.mp3 + narration.txt, runs ffmpeg's whisper filter (ggml-base.en, one word per segment),
// then aligns the SCRIPT's words to whisper's words (so captions keep the script's spelling, and misheard words
// like "hidradenitis" still get a time). Writes audio/words.json in the stt.mjs format [{word,start,end}].
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

import { FFMPEG } from "./bin.mjs";
const MODEL = path.join(os.homedir(), ".cache/judj/ggml-base.en.bin");
const dir = process.argv[2];
const audio = path.join(dir, "audio");
const tmp = path.join(audio, "whisper.json");

// ffmpeg filter paths: use a path relative to cwd with forward slashes (git-bash/Windows mangle "C:" in filter args)
const rel = (p) => path.relative(process.cwd(), p).replace(/\\/g, "/");
if (!process.argv.includes("--reuse")) { fs.rmSync(tmp, { force: true });
execFileSync(FFMPEG, ["-v", "error", "-y", "-i", path.join(audio, "narration.mp3"), "-af",
  `whisper=model=${rel(MODEL)}:language=en:queue=3:max_len=1:destination=${rel(tmp)}:format=json`, "-f", "null", "-"], { stdio: "inherit" }); }

// whisper json = one object per line (ffmpeg does not escape quotes inside "text", so parse with a regex): {"start":ms,"end":ms,"text":"..."}
const heard = fs.readFileSync(tmp, "utf8").split(/\r?\n/).filter(Boolean).map((l) => { const r = l.match(/"start":(\d+),"end":(\d+),"text":"(.*)","language"/); return r ? { start: +r[1], end: +r[2], text: r[3] } : null; }).filter(Boolean)
  .map((o) => ({ w: String(o.text).trim(), s: o.start / 1000, e: o.end / 1000 })).filter((o) => o.w);
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
const H = heard.map((h) => ({ ...h, n: norm(h.w) })).filter((h) => h.n);
const script = fs.readFileSync(path.join(dir, "narration.txt"), "utf8").split(/\s+/).filter(Boolean);
const S = script.map((w) => norm(w));

// global alignment (Needleman-Wunsch) of script tokens to heard tokens
const n = S.length, m = H.length, sc = Array.from({ length: n + 1 }, () => new Int32Array(m + 1)), bt = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));
for (let i = 1; i <= n; i++) { sc[i][0] = -i; bt[i][0] = 1; }
for (let j = 1; j <= m; j++) { sc[0][j] = -j; bt[0][j] = 2; }
for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
  const a = S[i - 1], b = H[j - 1].n;
  const match = a === b ? 3 : (a.length > 3 && b.length > 3 && (a.startsWith(b.slice(0, 4)) || b.startsWith(a.slice(0, 4)))) ? 1 : -2;
  const d = sc[i - 1][j - 1] + match, u = sc[i - 1][j] - 1, l = sc[i][j - 1] - 1;
  if (d >= u && d >= l) { sc[i][j] = d; bt[i][j] = 0; } else if (u >= l) { sc[i][j] = u; bt[i][j] = 1; } else { sc[i][j] = l; bt[i][j] = 2; }
}
const pair = new Array(n).fill(null);
for (let i = n, j = m; i > 0 || j > 0;) {
  const b = bt[i][j];
  if (i > 0 && j > 0 && b === 0) { if (S[i - 1] === H[j - 1].n || sc[i][j] - sc[i - 1][j - 1] === 1) pair[i - 1] = H[j - 1]; i--; j--; }
  else if (i > 0 && (j === 0 || b === 1)) i--; else j--;
}
// unmatched script words: spread between the neighbouring matched words, weighted by length
const out = script.map((w, i) => ({ word: w, start: pair[i]?.s ?? null, end: pair[i]?.e ?? null }));
for (let i = 0; i < n; i++) {
  if (out[i].start != null) continue;
  let k = i; while (k < n && out[k].start == null) k++;
  const t0 = i > 0 ? out[i - 1].end : 0, t1 = k < n ? out[k].start : (H.at(-1)?.e ?? t0 + 0.4 * (k - i));
  const len = out.slice(i, k).reduce((a, o) => a + o.word.length, 0) || 1;
  let t = t0;
  for (let q = i; q < k; q++) { const d = (t1 - t0) * out[q].word.length / len; out[q].start = +t.toFixed(3); t += d; out[q].end = +t.toFixed(3); }
  i = k - 1;
}
for (let i = 0; i < n; i++) { // keep times monotonic and non-overlapping
  if (i > 0 && out[i].start < out[i - 1].end) out[i].start = out[i - 1].end;
  if (out[i].end < out[i].start + 0.05) out[i].end = +(out[i].start + 0.05).toFixed(3);
}
const matched = pair.filter(Boolean).length;
fs.writeFileSync(path.join(audio, "words.json"), JSON.stringify(out));
console.log(`whisper heard ${m} words; ${matched}/${n} script words matched, ${n - matched} interpolated -> audio/words.json`);
