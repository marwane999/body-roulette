// Fetch flat icons (Microsoft Fluent Emoji, MIT licence: free for commercial use, no credit needed) into editor/public/icons/.
// Usage:
//   node tools/icon.mjs pill lungs "alarm clock" brain      -> editor/public/icons/pill.svg, lungs.svg, alarm-clock.svg ...
//   node tools/icon.mjs --search heart                      -> lists every icon name containing "heart"
// Names are the emoji's English name (see https://github.com/microsoft/fluentui-emoji/tree/main/assets).
// People emojis use the default (yellow) skin tone. In scenes, refer to an icon by its file name without .svg.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname).replace(/^\/([A-Z]:)/, "$1")), "..");
const OUT = path.join(ROOT, "editor/public/icons");
const INDEX = path.join(ROOT, "data/fluent-index.json");
const RAW = "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/";
fs.mkdirSync(OUT, { recursive: true });

async function index() {
  if (fs.existsSync(INDEX)) return JSON.parse(fs.readFileSync(INDEX, "utf8"));
  const r = await fetch("https://api.github.com/repos/microsoft/fluentui-emoji/git/trees/main?recursive=1", { headers: { "User-Agent": "icon-fetch" } });
  const j = await r.json();
  const files = j.tree.map(t => t.path).filter(p => /\/Flat\/[^/]+_flat(_default)?\.svg$/.test(p) && !/\/(Light|Medium|Dark|Medium-Light|Medium-Dark)\//.test(p));
  fs.writeFileSync(INDEX, JSON.stringify(files));
  return files;
}

const args = process.argv.slice(2);
if (!args.length) { console.log("usage: node tools/icon.mjs <name...> | --search <word>"); process.exit(1); }
const files = await index();
const nameOf = p => p.split("/")[1];

if (args[0] === "--search") {
  const q = args.slice(1).join(" ").toLowerCase();
  const hits = [...new Set(files.map(nameOf))].filter(n => n.toLowerCase().includes(q));
  console.log(hits.join("\n") || "no match");
  process.exit(0);
}

for (const want of args) {
  const p = files.find(f => nameOf(f).toLowerCase() === want.toLowerCase());
  if (!p) { console.log(`✗ ${want}: not found (try --search ${want.split(" ")[0]})`); continue; }
  const slug = want.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const dest = path.join(OUT, slug + ".svg");
  if (fs.existsSync(dest)) { console.log(`= ${slug}`); continue; }
  const r = await fetch(RAW + p.split("/").map(encodeURIComponent).join("/"));
  const svg = await r.text();
  if (!r.ok || !svg.includes("<svg")) { console.log(`✗ ${want}: download failed (HTTP ${r.status})`); continue; }
  fs.writeFileSync(dest, svg);
  console.log(`✓ ${slug}`);
}
