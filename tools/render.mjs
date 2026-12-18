// Render a video scene with headless Chrome + ffmpeg.
// Preview frames:  node tools/render.mjs <video-folder> --preview 0.5,13,48      -> <video-folder>/preview/t_XX.jpg
// Full video:      node tools/render.mjs <video-folder> [--fps 30] [--from 0 --to 20] -> <video-folder>/out/<name>.mp4
// Audio only:      node tools/render.mjs <video-folder> --audio-only [--from --to]  -> <video-folder>/out/<name>_mix.wav (fast; check SFX timing)
// Flags:           --no-sfx (voice only)
// Audio = the user's narration + the scene's synthesized SFX (tools/sfx.mjs), two-pass loudness-normalized to -14 LUFS (TikTok level).
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { pathToFileURL, fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { buildTrack, writeWav } from "./sfx.mjs";

const BIN = "C:/Users/HP/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LUFS = -14, TP = -1.5, LRA = 11;

const args = process.argv.slice(2), dir = path.resolve(args[0]);
const opt = (k, d) => { const i = args.indexOf("--" + k); return i < 0 ? d : args[i + 1]; };
const preview = opt("preview", null), fps = +opt("fps", 30), audioOnly = args.includes("--audio-only"), noSfx = args.includes("--no-sfx");
// --speed 1.1 plays the whole video faster (frames sampled faster, audio via atempo = pitch kept); --from/--to stay in scene seconds
const speed = +opt("speed", 1);

const map = JSON.parse(fs.readFileSync(path.join(ROOT, "data/map-world.json"), "utf8"));
const wordsFile = path.join(dir, "audio/words.json");
const words = fs.existsSync(wordsFile) ? JSON.parse(fs.readFileSync(wordsFile, "utf8")) : (console.log("(no audio/words.json yet: rendering without voice cues)"), []);
const audio = ["narration_user.mp3", "narration.mp3"].map(f => path.join(dir, "audio", f)).find(f => fs.existsSync(f));

const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ["--allow-file-access-from-files", "--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=d3d11", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on("console", m => { if (m.type() === "error") console.error("[page]", m.text()); });
page.on("pageerror", e => console.error("[page error]", e.message));
await page.goto(pathToFileURL(path.join(ROOT, "render/engine.html")).href);
await page.addScriptTag({ path: path.join(dir, "scene.js") });
const info = await page.evaluate(async ([m, w]) => window.setup(m, w), [map, words]);
const cues = await page.evaluate(() => window.__CUES);
// optional pre-rendered background frames (Blender plates): SCENE.plates = { dir: "plates", fps: 24 }
const plates = await page.evaluate(() => window.SCENE.plates || null);
if (plates) {
  const pdir = path.join(dir, plates.dir);
  const frames = fs.existsSync(pdir) ? fs.readdirSync(pdir).map(f => /^f_(\d+)\.jpg$/.exec(f)).filter(Boolean).map(m => +m[1]).sort((a, b) => a - b) : [];
  await page.evaluate((p) => { window.__PLATES = p; }, { dir: pathToFileURL(pdir).href, fps: plates.fps, frames });
  console.log(`plates: ${frames.length} frames from ${plates.dir}`);
}
console.log(`duration ${info.duration.toFixed(2)}s | caption chunks ${info.chunks} | sfx events ${info.sfx.length}`);

const grab = (t) => page.evaluate(async (t) => { if (window.preparePlate) await window.preparePlate(t); window.renderAt(t); return document.getElementById("c").toDataURL("image/jpeg", 0.92).split(",")[1]; }, t);
const run = (a, capture = false) => new Promise((res, rej) => {
  const p = spawn(BIN + "ffmpeg.exe", a, { stdio: ["ignore", "inherit", capture ? "pipe" : "inherit"] }); let err = "";
  if (capture) p.stderr.on("data", d => err += d);
  p.on("close", c => c ? rej(new Error("ffmpeg failed\n" + err.slice(-2000))) : res(err));
});

// audio inputs + filter graph producing [mix] (narration + sfx, mono 48k)
function audioGraph(from, to, firstIdx) {
  const inputs = [], labels = []; let i = firstIdx;
  if (audio) { inputs.push("-ss", String(from), "-t", String(to - from), "-i", audio); labels.push(`[${i++}:a]aresample=48000,aformat=channel_layouts=mono[n]`); }
  if (!noSfx && info.sfx.length) {
    const sfxPath = path.join(dir, "out", "_sfx.wav"); writeWav(sfxPath, buildTrack(info.sfx, to - from, from));
    inputs.push("-i", sfxPath); labels.push(`[${i++}:a]aformat=channel_layouts=mono[s]`);
  }
  if (!labels.length) return null;
  const names = labels.map(l => l.slice(-3));
  const tempo = speed !== 1 ? `,atempo=${speed}` : "";
  const mix = names.length > 1 ? `${names.join("")}amix=inputs=${names.length}:normalize=0:duration=longest${tempo}[mix]` : `${names[0]}anull${tempo}[mix]`;
  return { inputs, graph: [...labels, mix].join(";") };
}
async function loudnormFilter(from, to) { // pass 1: measure the mix, pass 2 applies it linearly
  const g = audioGraph(from, to, 0);
  const err = await run(["-hide_banner", "-nostats", ...g.inputs, "-filter_complex", g.graph + `;[mix]loudnorm=I=${LUFS}:TP=${TP}:LRA=${LRA}:print_format=json[o]`, "-map", "[o]", "-f", "null", "-"], true);
  const m = JSON.parse(err.slice(err.lastIndexOf("{"), err.lastIndexOf("}") + 1));
  console.log(`loudness: measured ${m.input_i} LUFS → ${LUFS} LUFS`);
  return `loudnorm=I=${LUFS}:TP=${TP}:LRA=${LRA}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true,aresample=48000`;
}

if (preview) {
  const out = path.join(dir, "preview"); fs.mkdirSync(out, { recursive: true });
  for (const t of preview.split(",").map(Number)) {
    fs.writeFileSync(path.join(out, `t_${t.toFixed(1).padStart(5, "0")}.jpg`), Buffer.from(await grab(t), "base64"));
    console.log("frame", t);
  }
  fs.writeFileSync(path.join(out, "cues.json"), JSON.stringify(cues ?? {}, null, 1));
  fs.writeFileSync(path.join(out, "sfx.json"), JSON.stringify(info.sfx, null, 1));
} else {
  const from = +opt("from", 0), to = +opt("to", info.duration), n = Math.round((to - from) / speed * fps);
  const outDir = path.join(dir, "out"); fs.mkdirSync(outDir, { recursive: true });
  const base = path.basename(dir) + (args.includes("--from") || args.includes("--to") ? `_${from}-${to}` : "") + (opt("suffix", ""));
  const norm = (audio || info.sfx.length) ? await loudnormFilter(from, to) : null;
  if (audioOnly) {
    const g = audioGraph(from, to, 0), file = path.join(outDir, base + "_mix.wav");
    await run(["-y", "-v", "error", ...g.inputs, "-filter_complex", g.graph + `;[mix]${norm}[a]`, "-map", "[a]", file]);
    console.log("done:", file);
  } else {
    const ffArgs = ["-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(fps), "-i", "-"];
    const g = norm && audioGraph(from, to, 1);
    if (g) ffArgs.push(...g.inputs, "-filter_complex", g.graph + `;[mix]${norm},apad[a]`, "-map", "0:v", "-map", "[a]");
    ffArgs.push("-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-r", String(fps), "-movflags", "+faststart");
    if (g) ffArgs.push("-c:a", "aac", "-b:a", "192k", "-ac", "2", "-shortest");
    // Privacy: no global/stream metadata, chapters, encoder tags, or x264 settings SEI (NAL type 6) in the final file.
    ffArgs.push("-map_metadata", "-1", "-map_chapters", "-1", "-fflags", "+bitexact", "-flags:v", "+bitexact", "-flags:a", "+bitexact", "-bsf:v", "filter_units=remove_types=6", "-metadata:s", "encoder=");
    ffArgs.push(path.join(outDir, base + ".mp4"));
    const ff = spawn(BIN + "ffmpeg.exe", ffArgs, { stdio: ["pipe", "inherit", "inherit"] });
    const t0 = Date.now();
    for (let i = 0; i < n; i++) {
      const buf = Buffer.from(await grab(from + i * speed / fps), "base64");
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once("drain", r));
      if (i % 150 === 0) console.log(`frame ${i}/${n} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
    }
    ff.stdin.end(); await new Promise(r => ff.on("close", r));
    console.log("done:", path.join(outDir, base + ".mp4"), `in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
}
await browser.close();
