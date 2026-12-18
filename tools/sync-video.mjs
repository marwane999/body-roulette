// Copy a video folder's scenes.json, audio/words.json and audio/narration.mp3 into the Remotion editor and register it.
// node tools/sync-video.mjs videos/001-stroke      (run again after every change to scenes.json or the voice)
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname).replace(/^\/([A-Z]:)/, "$1")), "..");
const dir = path.resolve(process.argv[2] || "");
const id = path.basename(dir);
if (!fs.existsSync(path.join(dir, "scenes.json"))) { console.error("no scenes.json in", dir); process.exit(1); }
const dest = path.join(root, "editor/public/videos", id);
fs.mkdirSync(dest, { recursive: true });
for (const [from, to] of [["scenes.json", "scenes.json"], ["audio/words.json", "words.json"], ["audio/narration.mp3", "narration.mp3"]]) {
  const src = path.join(dir, from);
  if (fs.existsSync(src)) { fs.copyFileSync(src, path.join(dest, to)); console.log("✓", from); }
  else if (fs.existsSync(path.join(dest, to))) { fs.rmSync(path.join(dest, to)); console.log("- removed stale", to); }
  else console.log("·", from, "(none yet)");
}
// every icon named in scenes.json must exist
const spec = fs.readFileSync(path.join(dir, "scenes.json"), "utf8");
const icons = [...new Set([...spec.matchAll(/"icon"\s*:\s*"([^"]+)"/g)].map(m => m[1]))];
const missing = icons.filter(i => !fs.existsSync(path.join(root, "editor/public/icons", i + ".svg")));
if (missing.length) console.log("⚠ missing icons:", missing.join(", "), "\n  fetch with: node tools/icon.mjs", missing.map(m => `"${m.replace(/-/g, " ")}"`).join(" "));
// pacing check (user rule 2026-11-27): the scene must change every 2.5-3 s
const wf = path.join(dir, "audio/words.json");
if (fs.existsSync(wf)) {
  const words = JSON.parse(fs.readFileSync(wf, "utf8")), sp = JSON.parse(spec);
  const norm = s => s.toLowerCase().replace(/[^a-z0-9:]/g, "").replace(/^:+|:+$/g, "");
  const at = (ph, after = 0) => { if (typeof ph === "number") return ph; const w = ph.split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i < words.length; i++) { if (words[i].start + 0.001 < after) continue; if (w.every((x, k) => words[i + k] && norm(words[i + k].word) === x)) return words[i].start; }
    return null; };
  try {
    const land = sp.noIntro ? 0 : at(sp.roulette.landOn), t = []; // 023: noIntro = no wheel
    sp.beats.forEach((b, i) => t.push(at(b.at, i ? t[i - 1] + 0.01 : land)));
    t.push(at(sp.outro.at, land));
    const bad = t.map((x, i) => x == null ? (sp.beats[i]?.at ?? sp.outro.at) : null).filter(Boolean);
    if (bad.length) throw new Error(bad.join(", "));
    // a one-word anchor that occurs more than once can fire on the wrong word (008: "By" matched "surrounded by")
    sp.beats.forEach((b, i) => { if (typeof b.at !== "string" || b.at.trim().includes(" ")) return;
      const n = words.filter(w => norm(w.word) === norm(b.at)).length;
      if (n > 1) console.log(`⚠ beat ${i} anchor "${b.at}" occurs ${n}x in the narration: it fired at ${t[i].toFixed(2)}s; use a longer phrase if that's the wrong one`); });
    const long = t.slice(0, -1).map((s, i) => [i, t[i + 1] - s]).filter(([, d]) => d > 3.5);
    const avg = (t.at(-1) - t[0]) / sp.beats.length;
    console.log(`pacing: ${sp.beats.length} beats, avg ${avg.toFixed(1)}s per scene (target 2.5-3 s)`);
    long.forEach(([i, d]) => console.log(`⚠ beat ${i} ("${sp.beats[i].at}") lasts ${d.toFixed(1)}s: split it into two scenes`));
  } catch (e) { console.log("⚠ pacing check skipped, phrase not found in words.json:", e.message); }
}
const list = path.join(root, "editor/src/videos.json");
const ids = JSON.parse(fs.readFileSync(list, "utf8"));
if (!ids.includes(id)) { ids.push(id); ids.sort(); fs.writeFileSync(list, JSON.stringify(ids, null, 1)); }
console.log(`registered as composition v${id}`);
