// Final audio master for a rendered video: voice + SFX summed in Remotion can peak at 0 dB and run hot (~-11 LUFS).
// This brings the whole mix to -14 LUFS with a -1.5 dBTP ceiling (no clipping on phone speakers). Video is copied untouched.
// Usage: node tools/master.mjs videos/002-migraine/out/002-migraine.mp4      (overwrites in place, keeps nothing else)
import fs from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";

import { FFMPEG } from "./bin.mjs";
const src = process.argv[2];
if (!src || !fs.existsSync(src)) { console.error("usage: node tools/master.mjs <video.mp4>"); process.exit(1); }
const tmp = src.replace(/\.mp4$/i, ".mastering.mp4");

// pass 1: measure
const m = spawnSync(FFMPEG, ["-hide_banner", "-i", src, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-vn", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const j = JSON.parse(m.slice(m.lastIndexOf("{"), m.lastIndexOf("}") + 1));
// pass 2: linear normalisation with the measured values, then a true-peak safety limiter
const af = `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,alimiter=limit=0.84:level=false`;
execFileSync(FFMPEG, ["-v", "error", "-y", "-i", src, "-c:v", "copy", "-af", af, "-ar", "48000", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", tmp], { stdio: "inherit" });
fs.renameSync(tmp, src);

const chk = spawnSync(FFMPEG, ["-hide_banner", "-i", src, "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const I = chk.match(/I:\s+(-?[\d.]+) LUFS/g)?.at(-1), P = chk.match(/Peak:\s+(-?[\d.]+) dBFS/g)?.at(-1);
console.log(`mastered ${src}: was ${(+j.input_i).toFixed(1)} LUFS / ${(+j.input_tp).toFixed(1)} dBTP -> ${I} / ${P}`);
