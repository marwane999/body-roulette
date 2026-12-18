// Generate narration with ElevenLabs + character timestamps, then derive word timings.
// Usage: node tools/tts.mjs <video-folder>   (reads <video-folder>/narration.txt)
// Writes: audio/narration.mp3, audio/alignment.json (raw), audio/words.json ([{word,start,end}])
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir) { console.error("usage: node tools/tts.mjs <video-folder>"); process.exit(1); }

import { key as get } from "./bin.mjs";
// EL_VOICE overrides the .env voice (this channel: Brian nPczCjzI2devNBz1zQrb, deep/dramatic movie commentary)
const KEY = get("ELEVENLABS_API_KEY"), VOICE = process.env.EL_VOICE || get("ELEVENLABS_VOICE_ID");
if (!KEY || !VOICE) { console.error("Missing ELEVENLABS_API_KEY or ELEVENLABS_VOICE_ID in .env"); process.exit(1); }

const text = fs.readFileSync(path.join(dir, "narration.txt"), "utf8").replace(/\r/g, "").split("\n").filter(l => !l.startsWith("#")).join(" ").replace(/\s+/g, " ").trim();
const settings = process.env.EL_SETTINGS ? JSON.parse(process.env.EL_SETTINGS) : { stability: 0.55, similarity_boost: 0.75, style: 0.05, use_speaker_boost: true, speed: 1.0 };
const model = process.env.EL_MODEL || "eleven_multilingual_v2";

console.log(`chars: ${text.length} | model: ${model}`);
const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`, {
  method: "POST",
  headers: { "xi-api-key": KEY, "Content-Type": "application/json" },
  body: JSON.stringify({ text, model_id: model, voice_settings: settings }),
});
if (!res.ok) { console.error("HTTP", res.status, (await res.text()).slice(0, 500)); process.exit(1); }
const j = await res.json();

const out = path.join(dir, "audio");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "narration.mp3"), Buffer.from(j.audio_base64, "base64"));
const al = j.alignment || j.normalized_alignment;
fs.writeFileSync(path.join(out, "alignment.json"), JSON.stringify({ text, model, settings, alignment: j.alignment, normalized: j.normalized_alignment }, null, 1));

// characters -> words
const words = []; let cur = null;
al.characters.forEach((ch, i) => {
  const s = al.character_start_times_seconds[i], e = al.character_end_times_seconds[i];
  if (/\s/.test(ch)) { if (cur) { words.push(cur); cur = null; } return; }
  if (!cur) cur = { word: "", start: s, end: e };
  cur.word += ch; cur.end = e;
});
if (cur) words.push(cur);
fs.writeFileSync(path.join(out, "words.json"), JSON.stringify(words.map(w => ({ ...w, start: +w.start.toFixed(3), end: +w.end.toFixed(3) })), null, 0));
console.log(`words: ${words.length} | duration ~${words.at(-1).end.toFixed(2)}s | first word starts at ${words[0].start}s`);
