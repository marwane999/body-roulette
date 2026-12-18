// The Why Way — procedural sound effects. Every sound is synthesized here (no samples), so it's 100% original.
// Scenes call E.sfx(name, t, { gain, pitch }) at build time; render.mjs turns that list into one mono WAV track.
// Audition all sounds:  node tools/sfx.mjs --demo <out.wav>
import fs from "node:fs";

export const SR = 48000;
const MASTER = 0.4; // gain 1 → peak ≈ -8 dBFS on the SFX track; loudest SFX ≈ 4–5 LU under typical voice (checked on video 001)

// ---------- helpers ----------
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const buf = (sec) => new Float32Array(Math.ceil(sec * SR));
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
function normalize(b, peak = 1) { let m = 0; for (const v of b) m = Math.max(m, Math.abs(v)); if (m > 0) for (let i = 0; i < b.length; i++) b[i] *= peak / m; return b; }
function fadeEdges(b, ms = 3) { const n = Math.min(b.length >> 1, Math.round(ms / 1000 * SR)); for (let i = 0; i < n; i++) { const k = i / n; b[i] *= k; b[b.length - 1 - i] *= k; } return b; }
// RBJ biquad with per-sample frequency function (coefficients refreshed every 16 samples)
function biquad(x, type, freqFn, q = 0.9) {
  const y = new Float32Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0, b1, b2, a1, a2;
  for (let i = 0; i < x.length; i++) {
    if (i % 16 === 0) {
      const f = clamp(freqFn(i / x.length), 20, SR * 0.45), w = 2 * Math.PI * f / SR, cs = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al;
      if (type === "bp") { b0 = al / a0; b1 = 0; b2 = -al / a0; }
      else if (type === "lp") { b0 = (1 - cs) / 2 / a0; b1 = (1 - cs) / a0; b2 = b0; }
      else { b0 = (1 + cs) / 2 / a0; b1 = -(1 + cs) / a0; b2 = b0; } // hp
      a1 = -2 * cs / a0; a2 = (1 - al) / a0;
    }
    const v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
  }
  return y;
}
function noise(sec, seed = 7) { const r = rng(seed), b = buf(sec); for (let i = 0; i < b.length; i++) b[i] = r() * 2 - 1; return b; }
const expSweep = (a, b) => (k) => a * Math.pow(b / a, k);

// ---------- sound designs ----------
// whoosh: band-passed noise whose center frequency rises then falls; envelope swells to a peak
function whoosh({ dur = 0.65, f0 = 260, f1 = 2400, f2 = 520, peakAt = 0.55, q = 1.1, seed = 11 } = {}) {
  const n = noise(dur, seed), fr = (k) => k < peakAt ? expSweep(f0, f1)(k / peakAt) : expSweep(f1, f2)((k - peakAt) / (1 - peakAt));
  const a = biquad(n, "bp", fr, q), b = biquad(noise(dur, seed + 1), "bp", (k) => fr(k) * 2.1, q * 1.4), out = buf(dur);
  for (let i = 0; i < out.length; i++) { const k = i / out.length, e = k < peakAt ? Math.pow(k / peakAt, 2.2) : Math.pow(1 - (k - peakAt) / (1 - peakAt), 1.6); out[i] = (a[i] + 0.35 * b[i]) * e; }
  return fadeEdges(normalize(out));
}
// pop: quick downward pitch blip with a soft click — shields, signs, stickers appearing
function pop({ f0 = 1100, f1 = 320, dur = 0.14 } = {}) {
  const out = buf(dur), click = biquad(noise(0.004, 3), "hp", () => 2500); let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const s = i / SR, f = f1 + (f0 - f1) * Math.exp(-s / 0.012); ph += 2 * Math.PI * f / SR;
    const env = clamp(s / 0.0015) * Math.exp(-s / 0.03);
    out[i] = Math.sin(ph) * env + (i < click.length ? click[i] * 0.25 * (1 - i / click.length) : 0);
  }
  return fadeEdges(normalize(out), 1);
}
// tick: tiny wooden tick — labels, small counters
function tick({ f = 2600, dur = 0.05 } = {}) {
  const out = buf(dur), n = biquad(noise(dur, 5), "bp", () => f * 1.3, 3);
  for (let i = 0; i < out.length; i++) { const s = i / SR, env = Math.exp(-s / 0.006); out[i] = (Math.sin(2 * Math.PI * f * s) * 0.6 + n[i] * 2) * env; }
  return fadeEdges(normalize(out), 1);
}
// ding: soft bell — reveals, "aha" moments
function ding({ f = 1318.5, dur = 1.3, partials = [[1, 1, 0.5], [2.0, 0.28, 0.28], [2.76, 0.2, 0.2], [5.4, 0.06, 0.08]] } = {}) {
  const out = buf(dur);
  for (let i = 0; i < out.length; i++) { const s = i / SR, att = clamp(s / 0.003); let v = 0;
    for (const [m, a, d] of partials) v += a * Math.sin(2 * Math.PI * f * m * s) * Math.exp(-s / d);
    out[i] = v * att; }
  return fadeEdges(normalize(out), 5);
}
// thud: low impact — date cards, dark-mode drop
function thud({ f0 = 130, f1 = 46, dur = 0.8, tau = 0.22, noiseF = 380, noiseAmt = 0.5 } = {}) {
  const out = buf(dur), n = biquad(noise(dur, 9), "lp", () => noiseF, 0.8); let ph = 0;
  for (let i = 0; i < out.length; i++) { const s = i / SR, f = f1 + (f0 - f1) * Math.exp(-s / 0.05); ph += 2 * Math.PI * f / SR;
    out[i] = Math.sin(ph) * clamp(s / 0.002) * Math.exp(-s / tau) + n[i] * noiseAmt * 4 * Math.exp(-s / 0.035); }
  return fadeEdges(normalize(out), 8);
}
// stamp: punchy rubber-stamp hit — red X, "wrong"
const stamp = () => thud({ f0: 220, f1: 80, dur: 0.4, tau: 0.09, noiseF: 1400, noiseAmt: 0.9 });
// bell: trolley "ding-ding"
function bell() {
  const one = ding({ f: 1567.98, dur: 0.9, partials: [[1, 1, 0.35], [2.32, 0.45, 0.22], [4.1, 0.2, 0.1], [5.9, 0.1, 0.06]] });
  const gap = Math.round(0.2 * SR), out = new Float32Array(one.length + gap);
  for (let i = 0; i < one.length; i++) { out[i] += one[i]; out[i + gap] += one[i] * 0.85; }
  return normalize(out);
}
// click: mouse click (down + up) — "follow" cursor
function click() {
  const a = tick({ f: 3600, dur: 0.03 }), out = buf(0.11), g = Math.round(0.07 * SR);
  for (let i = 0; i < a.length; i++) { out[i] += a[i]; out[i + g] += a[i] * 0.6; }
  return normalize(out);
}
// crack: knuckle crack — a tight cluster of micro-clicks over a short resonant "knock"
function crack({ seed = 31 } = {}) {
  const dur = 0.16, out = buf(dur), r = rng(seed), n = biquad(noise(dur, seed), "bp", () => 2300, 1.6);
  const clicks = [0, .0035, .0062, .0105, .0152].map(c => [Math.round(c * SR), 0.55 + r() * 0.45]);
  for (let i = 0; i < out.length; i++) { const s = i / SR; let v = 0;
    for (const [c, a] of clicks) { const d = (i - c) / SR; if (d >= 0) v += n[i] * a * Math.exp(-d / 0.0016); }
    v += Math.sin(2 * Math.PI * 1150 * s) * Math.exp(-s / 0.018) * 0.55 + Math.sin(2 * Math.PI * 190 * s) * Math.exp(-s / 0.03) * 0.5;
    out[i] = v; }
  return fadeEdges(normalize(out), 1);
}
// bloop: bubble appearing — quick upward pitch glide with a soft body
function bloop() {
  const dur = 0.22, out = buf(dur); let ph = 0;
  for (let i = 0; i < out.length; i++) { const s = i / SR, f = 260 + 900 * (1 - Math.exp(-s / 0.05)); ph += 2 * Math.PI * f / SR;
    out[i] = Math.sin(ph) * clamp(s / 0.006) * Math.exp(-s / 0.07); }
  return fadeEdges(normalize(out), 3);
}
// fizz: soda cap opening — sharp "tss" then crackling bubbles
function fizz() {
  const dur = 1.3, out = buf(dur), r = rng(41), hiss = biquad(noise(dur, 43), "hp", () => 4200, 0.7);
  for (let i = 0; i < out.length; i++) { const s = i / SR; out[i] = hiss[i] * (0.9 * Math.exp(-s / 0.09) + 0.18 * Math.exp(-s / 0.6)); }
  for (let k = 0; k < 140; k++) { const c = Math.round(Math.pow(r(), 1.7) * dur * SR * 0.95), a = 0.25 + r() * 0.5, f = 3000 + r() * 5000;
    for (let j = 0; j < 160 && c + j < out.length; j++) out[c + j] += Math.sin(2 * Math.PI * f * j / SR) * a * Math.exp(-j / 30) * Math.exp(-(c / SR) / 0.7); }
  return fadeEdges(normalize(out), 6);
}
// hum: MRI machine — low electrical hum with a slow pulsing knock
function hum() {
  const dur = 2.4, out = buf(dur);
  for (let i = 0; i < out.length; i++) { const s = i / SR, env = clamp(s / 0.25) * clamp((dur - s) / 0.4);
    const pulse = 0.55 + 0.45 * Math.max(0, Math.sin(2 * Math.PI * 3.2 * s)) ** 6;
    out[i] = env * (Math.sin(2 * Math.PI * 120 * s) * 0.5 + Math.sin(2 * Math.PI * 240 * s) * 0.25 + Math.sin(2 * Math.PI * 1720 * s) * 0.08 * pulse) * (0.6 + 0.4 * pulse); }
  return normalize(out);
}
// bed: continuous ambience tile (4 s, sin^2 window). Place one every 2.0 s -> windows sum to a constant level.
function bed({ lp = 900, hp = 80, seed = 51, tone = 0, toneF = 60, air = 0 } = {}) {
  const dur = 4.0, n = biquad(biquad(noise(dur, seed), "lp", () => lp, 0.7), "hp", () => hp, 0.7);
  const a = air ? biquad(noise(dur, seed + 3), "bp", () => 3200, 0.6) : null, out = buf(dur);
  for (let i = 0; i < out.length; i++) { const s = i / SR, w = Math.sin(Math.PI * s / dur) ** 2;
    out[i] = w * (n[i] * 2.2 + (a ? a[i] * air : 0) + tone * (Math.sin(2 * Math.PI * toneF * s) + 0.4 * Math.sin(4 * Math.PI * toneF * s))); }
  return out;
}
// drive: car pass-by — lower, longer whoosh
const drive = () => whoosh({ dur: 1.1, f0: 140, f1: 900, f2: 180, peakAt: 0.5, q: 0.8, seed: 21 });
// honk: short car horn — two detuned soft-square tones (~F4 + A4), band-limited so it isn't harsh (added for video 006)
function honk(p = 1) {
  const dur = 0.26, out = buf(dur);
  for (let i = 0; i < out.length; i++) { const s = i / SR, env = clamp(s / 0.008) * clamp((dur - s) / 0.04);
    let v = 0; for (const f of [349 * p, 440 * p]) for (let h = 1; h <= 7; h += 2) v += Math.sin(2 * Math.PI * f * h * s) / (h * h * 0.6 + 0.4);
    out[i] = Math.tanh(v * 0.9) * env; }
  return fadeEdges(normalize(biquad(out, "lp", () => 2600, 0.7)), 3);
}

const DESIGNS = {
  whoosh: { make: () => whoosh(), gain: 0.42, lead: 0.36 },                                                          // lead = seconds before t that the peak lands
  whooshBig: { make: () => whoosh({ dur: 1.15, f0: 180, f1: 2200, f2: 300, peakAt: 0.6, seed: 13 }), gain: 0.5, lead: 0.69 },
  swish: { make: () => whoosh({ dur: 0.32, f0: 900, f1: 4200, f2: 1600, peakAt: 0.5, q: 1.4, seed: 17 }), gain: 0.32, lead: 0.16 },
  down: { make: () => whoosh({ dur: 0.6, f0: 2600, f1: 1400, f2: 120, peakAt: 0.3, seed: 19 }), gain: 0.45, lead: 0.18 }, // into dark mode
  up: { make: () => whoosh({ dur: 0.6, f0: 160, f1: 900, f2: 3400, peakAt: 0.75, seed: 23 }), gain: 0.4, lead: 0.45 },    // back to light
  pop: { make: (p) => pop({ f0: 1100 * p, f1: 320 * p }), gain: 0.5, lead: 0 },
  tick: { make: (p) => tick({ f: 2600 * p }), gain: 0.28, lead: 0 },
  ding: { make: (p) => ding({ f: 1318.5 * p }), gain: 0.36, lead: 0 },
  thud: { make: () => thud(), gain: 0.75, lead: 0 },
  stamp: { make: () => stamp(), gain: 0.7, lead: 0 },
  bell: { make: () => bell(), gain: 0.34, lead: 0 },
  click: { make: () => click(), gain: 0.4, lead: 0 },
  drive: { make: () => drive(), gain: 0.38, lead: 0.55 },
  crack: { make: (p) => crack({ seed: 31 + Math.round(p * 10) }), gain: 0.75, lead: 0 },
  bloop: { make: () => bloop(), gain: 0.45, lead: 0 },
  fizz: { make: () => fizz(), gain: 0.4, lead: 0 },
  hum: { make: () => hum(), gain: 0.35, lead: 0 },
  honk: { make: (p) => honk(p), gain: 0.3, lead: 0 },
  // ambience beds (call bedRun() to lay one continuously over a time range)
  bedRoom: { make: () => bed({ lp: 1100, hp: 90, seed: 51, air: 0.15 }), gain: 0.5, lead: 0 },
  bedXray: { make: () => bed({ lp: 320, hp: 35, seed: 57, tone: 0.02, toneF: 48, air: 0.25 }), gain: 0.55, lead: 0 },
  bedLab: { make: () => bed({ lp: 600, hp: 50, seed: 61, tone: 0.03, toneF: 60 }), gain: 0.5, lead: 0 },
  bedMri: { make: () => bed({ lp: 500, hp: 40, seed: 67, tone: 0.06, toneF: 120 }), gain: 0.5, lead: 0 },
};
// lay an ambience bed over [t0, t1): returns events (sin^2 tiles every 2 s, so the level is constant)
export function bedRun(name, t0, t1, gain = 1) { const ev = []; for (let t = t0 - 2; t < t1; t += 2) ev.push({ name, t, gain }); return ev; }
export const NAMES = Object.keys(DESIGNS);

const cache = new Map();
function sound(name, pitch = 1) {
  const d = DESIGNS[name]; if (!d) throw new Error("unknown sfx: " + name);
  const key = name + "@" + pitch; if (!cache.has(key)) cache.set(key, d.make(pitch)); return cache.get(key);
}

// events: [{ name, t, gain?, pitch? }] → Float32Array track (mono, SR)
export function buildTrack(events, duration, from = 0) {
  const out = buf(duration);
  for (const e of events) {
    const d = DESIGNS[e.name], s = sound(e.name, e.pitch || 1), g = (e.gain ?? 1) * d.gain * MASTER;
    const start = Math.round((e.t - d.lead - from) * SR);
    for (let i = 0; i < s.length; i++) { const j = start + i; if (j >= 0 && j < out.length) out[j] += s[i] * g; }
  }
  for (let i = 0; i < out.length; i++) out[i] = Math.tanh(out[i] * 1.2) / 1.2; // gentle safety limiter
  return out;
}

export function writeWav(file, samples) {
  const n = samples.length, b = Buffer.alloc(44 + n * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVE", 8); b.write("fmt ", 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(clamp(samples[i], -1, 1) * 32767), 44 + i * 2);
  fs.writeFileSync(file, b);
}

if (process.argv[2] === "--demo") { // every sound, one per second, for auditioning
  const ev = NAMES.map((name, i) => ({ name, t: 0.8 + i * 1.4 }));
  writeWav(process.argv[3] || "sfx-demo.wav", buildTrack(ev, ev.length * 1.4 + 1.5));
  console.log("demo order:", NAMES.join(", "));
}
