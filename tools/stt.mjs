// Get word timestamps for an existing narration file using ElevenLabs Speech to Text (Scribe).
// Usage: node tools/stt.mjs <audio-file> <out-dir>
// Writes: <out-dir>/stt_raw.json and <out-dir>/words.json ([{word,start,end}])
import fs from "node:fs";
import path from "node:path";

const [file, outDir] = process.argv.slice(2);
import { key } from "./bin.mjs";
const KEY = key("ELEVENLABS_API_KEY");

const form = new FormData();
form.append("file", new Blob([fs.readFileSync(file)], { type: "audio/mpeg" }), path.basename(file));
form.append("model_id", process.env.STT_MODEL || "scribe_v1");
form.append("language_code", "en");
form.append("timestamps_granularity", "word");
form.append("tag_audio_events", "false");

let res;
for (let attempt = 1; attempt <= 3; attempt++) {
  try { res = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": KEY }, body: form }); break; }
  catch (e) { console.error(`network error (attempt ${attempt}):`, e.cause?.code || e.message); if (attempt === 3) process.exit(1); }
}
if (!res.ok) { console.error("HTTP", res.status, (await res.text()).slice(0, 600)); process.exit(1); }
const j = await res.json();
fs.writeFileSync(path.join(outDir, "stt_raw.json"), JSON.stringify(j, null, 1));
const words = j.words.filter(w => w.type === "word").map(w => ({ word: w.text, start: +w.start.toFixed(3), end: +w.end.toFixed(3) }));
fs.writeFileSync(path.join(outDir, "words.json"), JSON.stringify(words));
console.log(`words: ${words.length} | first ${words[0].start}s | last ends ${words.at(-1).end}s`);
console.log("TRANSCRIPT:\n" + j.text);
