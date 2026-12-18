// One command for the channel's voice-over: ElevenLabs Brian at NORMAL speed 1.0 (sped-up voice sounds robotic, user rule 2026-11-27) -> tight pauses -> ~-14 LUFS -> synced into the editor.
// node tools/voice.mjs videos/001-stroke                      (generates the voice with the API)
// node tools/voice.mjs videos/001-stroke --file voice.mp3     (uses a voice you made on the ElevenLabs website)
// (Uses tts.mjs, tighten-pauses.mjs and sync-video.mjs. Costs ElevenLabs characters: run it only on a final script.)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

import { FFMPEG, key } from "./bin.mjs";
const dir = process.argv[2];
if (!dir || !fs.existsSync(path.join(dir, "narration.txt"))) { console.error("usage: node tools/voice.mjs videos/<id>   (needs narration.txt)"); process.exit(1); }
const tools = path.dirname(decodeURIComponent(new URL(import.meta.url).pathname).replace(/^\/([A-Z]:)/, "$1"));
const audio = path.join(dir, "audio");

// a fresh voice replaces any earlier take (and estimated timings)
for (const f of ["narration_raw.mp3", "words_raw.json", "narration.wav"]) fs.rmSync(path.join(audio, f), { force: true });

const env = {
  ...process.env,
  EL_VOICE: process.env.EL_VOICE || "nPczCjzI2devNBz1zQrb", // Brian
  EL_SETTINGS: process.env.EL_SETTINGS || JSON.stringify({ stability: 0.42, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true, speed: 1.0 }),
};
const run = (script, ...args) => execFileSync(process.execPath, [path.join(tools, script), ...args], { stdio: "inherit", env });

// --file <mp3>: a voice the user generated themselves (ElevenLabs website); word timings come from speech-to-text
const fi = process.argv.indexOf("--file");
if (fi > 0) {
  const src = process.argv[fi + 1];
  fs.mkdirSync(audio, { recursive: true });
  execFileSync(FFMPEG, ["-v", "error", "-y", "-i", src, "-ac", "1", "-ar", "44100", "-b:a", "192k", path.join(audio, "narration.mp3")], { stdio: "inherit" });
  // no ElevenLabs key (cloud session) -> free local whisper timings
  if (key("ELEVENLABS_API_KEY")) run("stt.mjs", path.join(audio, "narration.mp3"), audio);
  else run("stt-local.mjs", dir);
} else {
  run("tts.mjs", dir);
}
run("tighten-pauses.mjs", dir, "0.22", "0.16");

// loudness: gentle compression, then -14 LUFS with a true-peak ceiling
const wav = path.join(audio, "narration.wav"), mp3 = path.join(audio, "narration.mp3");
execFileSync(FFMPEG, ["-v", "error", "-y", "-i", wav, "-af",
  "acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=7,alimiter=limit=0.84", "-ar", "44100", "-b:a", "192k", mp3], { stdio: "inherit" });

const words = JSON.parse(fs.readFileSync(path.join(audio, "words.json"), "utf8"));
console.log(`voice: ${words.length} words, ends at ${words.at(-1).end.toFixed(1)}s (video ≈ ${(words.at(-1).end + 1).toFixed(1)}s)`);
run("sync-video.mjs", dir);
