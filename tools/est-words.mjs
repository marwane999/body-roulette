// Estimated word timings from narration.txt, for building/previewing a scene BEFORE the real voice exists.
// node tools/est-words.mjs <video-folder> [--wpm 205]
// Writes <video-folder>/audio/words.json ([{word,start,end}]). Refuses if a real narration mp3 is already there
// (then run tools/stt.mjs instead, which overwrites words.json with the real timings).
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2), dir = path.resolve(args[0]);
const wpm = +(args[args.indexOf("--wpm") + 1] || 205) || 205;
const audioDir = path.join(dir, "audio"); fs.mkdirSync(audioDir, { recursive: true });
if (["narration_user.mp3", "narration.mp3"].some(f => fs.existsSync(path.join(audioDir, f))) && !args.includes("--force")) {
  console.error("Real narration found: use tools/stt.mjs for real timings (or pass --force)."); process.exit(1);
}
const lines = fs.readFileSync(path.join(dir, "narration.txt"), "utf8").split(/\r?\n/).filter(l => l.trim());
// spoken weight of a token: digits are spoken as longer words
const weight = (w) => { const d = w.replace(/[^0-9]/g, ""); const l = w.replace(/[^A-Za-z]/g, "").length; return 1 + l * .18 + d.length * .55; };
const toks = []; lines.forEach(l => l.trim().split(/\s+/).forEach((w, i, a) => toks.push({ w, eol: i === a.length - 1 })));
const pause = (t) => t.eol ? .34 : /[.?!]$/.test(t.w) ? .26 : /[,:;]$/.test(t.w) ? .12 : 0;
const totalSec = toks.length / wpm * 60, pauseSec = toks.reduce((a, t) => a + pause(t), 0);
const unit = (totalSec - pauseSec) / toks.reduce((a, t) => a + weight(t.w), 0);
let t = .05; const words = toks.map(tk => { const d = weight(tk.w) * unit, o = { word: tk.w, start: +t.toFixed(3), end: +(t + d * .92).toFixed(3) }; t += d + pause(tk); return o; });
fs.writeFileSync(path.join(audioDir, "words.json"), JSON.stringify(words));
console.log(`ESTIMATED words: ${words.length} | ~${wpm} wpm | ends ${words.at(-1).end.toFixed(1)}s`);
