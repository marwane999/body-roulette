// Laptop only. Keeps the laptop's Claude skills, memory and rules in step with the copies in this repo.
//   node tools/cloud-sync.mjs          copies whichever side changed since the last sync (laptop <-> repo)
// If BOTH sides changed the same file it copies nothing for that file and lists it, so no lesson gets lost.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

if (process.env.CLAUDE_CODE_REMOTE === "true") { console.log("cloud session: edit the repo copies directly, then commit"); process.exit(0); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const home = path.join(os.homedir(), ".claude");
const pairs = [
  ...["script-writer", "judj", "shot-director"].map((s) => [path.join(home, "skills", s), `.claude/skills/${s}`]),
  [path.join(home, "projects/c--Users-HP-Desktop-body-roulette/memory"), "memory"],
  [path.join(home, "CLAUDE.md"), "memory/global-rules.md"],
];
const stateFile = path.join(root, ".cloud-sync-state.json");
const state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, "utf8")) : {};
// line endings are ignored: git may change them
const hash = (f) => (fs.existsSync(f) ? crypto.createHash("sha1").update(fs.readFileSync(f, "latin1").replace(/\r\n/g, "\n")).digest("hex") : null);
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.name === "__pycache__" ? [] : e.isDirectory() ? walk(path.join(d, e.name)).map((x) => `${e.name}/${x}`) : [e.name]) : []);
const copy = (a, b) => { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); };

let toRepo = 0, toLaptop = 0; const conflicts = [];
for (const [lap, rel] of pairs) {
  const isFile = fs.existsSync(lap) && fs.statSync(lap).isFile();
  const names = isFile ? [""] : [...new Set([...walk(lap), ...walk(path.join(root, rel))])].filter((n) => !(rel === "memory" && n === "global-rules.md"));
  for (const n of names) {
    const k = n ? `${rel}/${n}` : rel, a = n ? path.join(lap, n) : lap, b = path.join(root, k), ha = hash(a), hb = hash(b), was = state[k] ?? null;
    if (ha === hb) { state[k] = ha; continue; }
    if (ha && hb && ha !== was && hb !== was) { conflicts.push(k); continue; }
    if (!ha || !hb) { if (was) { conflicts.push(`${k} (deleted on the ${ha ? "repo" : "laptop"} side)`); continue; } }
    if (ha && (!hb || hb === was)) { copy(a, b); state[k] = ha; toRepo++; } else { copy(b, a); state[k] = hb; toLaptop++; }
  }
}
fs.writeFileSync(stateFile, JSON.stringify(state, null, 1));
console.log(`laptop -> repo: ${toRepo} | repo -> laptop: ${toLaptop}`);
if (conflicts.length) { console.log("CHANGED ON BOTH SIDES, merge by hand:\n  " + conflicts.join("\n  ")); process.exitCode = 1; }
