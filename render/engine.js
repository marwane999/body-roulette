// The Why Way — 2D map / diagram engine (brand: Road Sign). Deterministic: renderAt(t) draws one frame.
// A scene file defines window.SCENE = { duration, keywords:[...], build(E) -> { camera(t), draw(t) } }.
(() => {
const W = 1080, H = 1920, CX = 540, CY = 860;
const cv = document.getElementById("c"), ctx = cv.getContext("2d");
const F = (w, px) => `${w} ${px}px Overpass, "Arial Narrow", Arial, sans-serif`;

// ---------- brand ----------
const LIGHT = { bg: "#EEEDE6", land: "#DCDACD", edge: "#BDB9A8", border: "#CBC7B7", ink: "#2A2D33", sub: "#6A6E76", faint: "#C2BEAD", ns: "#0B6E4F", ew: "#1F4E9C", panel: "#EEEDE6" };
const DARK  = { bg: "#171A1F", land: "#232830", edge: "#3A424E", border: "#2E353F", ink: "#ECEDEF", sub: "#9AA1AB", faint: "#343B46", ns: "#2FBF8A", ew: "#6B9BF2", panel: "#171A1F" };
const C = { green: "#0B6E4F", blue: "#1F4E9C", red: "#C8102E", yellow: "#FFC72C", danger: "#EF4B4B", white: "#FFFFFF", asphalt: "#2B2F36" };
const hex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixC = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`; };
let TH = { ...LIGHT };
const setDark = (d) => { for (const k in LIGHT) TH[k] = d <= 0 ? LIGHT[k] : d >= 1 ? DARK[k] : mixC(LIGHT[k], DARK[k], d); TH.d = d; };

// ---------- math ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (k) => (k = clamp(k), k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const easeOut = (k) => 1 - Math.pow(1 - clamp(k), 3);
const back = (k) => { k = clamp(k); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const ramp = (t, a, b) => clamp((t - a) / (b - a));                       // 0→1 between a and b
const win = (t, a, b, fi = .3, fo = .3) => Math.min(ramp(t, a, a + fi), 1 - ramp(t, b - fo, b)); // fade in/out window

// ---------- data / cues ----------
let MAP, WORDS = [], CHUNKS = [], KEY = new Set();
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9-]/g, "");
function cue(text, after = -1) {
  const n = norm(text); const w = WORDS.find(w => w.start > after && norm(w.word) === n) || WORDS.find(w => w.start > after && norm(w.word).startsWith(n));
  if (!w) throw new Error("cue not found: " + text + " after " + after); return w.start;
}
function buildChunks() {
  CHUNKS = []; let cur = [];
  WORDS.forEach((w, i) => {
    cur.push(w);
    const next = WORDS[i + 1], punct = /[.?!,]$/.test(w.word), gap = next ? next.start - w.end : 9;
    if (!next || (punct && cur.length >= 2) || cur.length >= 4 || gap > .35 || /[.?!]$/.test(w.word)) { CHUNKS.push(cur); cur = []; }
  });
}

// ---------- camera ----------
let CAM = { x: 500, y: 316, z: 1 };
const toS = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (y - CAM.y) * CAM.z + CY];
function camPath(keys, t) { // keys: [{t,x,y,z}] eased between
  if (t <= keys[0].t) return { ...keys[0] };
  for (let i = 1; i < keys.length; i++) if (t < keys[i].t) {
    const a = keys[i - 1], b = keys[i], k = ease((t - a.t) / Math.max(.001, (b.dur ?? (b.t - a.t))));
    const kk = b.dur ? ease((t - a.t) / b.dur) : k;
    return { x: lerp(a.x, b.x, kk), y: lerp(a.y, b.y, kk), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), kk)) };
  }
  return { ...keys.at(-1) };
}

// ---------- primitives ----------
function bg() { ctx.fillStyle = TH.bg; ctx.fillRect(0, 0, W, H); }
function polyPath(rings) { for (const r of rings) { r.forEach((p, i) => { const [x, y] = toS(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); } }
function drawLand(alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.beginPath();
  for (const s of MAP.states) for (const p of s.polys) polyPath(p);
  ctx.fillStyle = TH.land; ctx.fill("evenodd");
  ctx.lineJoin = "round"; ctx.strokeStyle = TH.edge; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath(); for (const l of MAP.borders) l.forEach((p, i) => { const [x, y] = toS(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.strokeStyle = TH.border; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
}
function stateFill(name, color, alpha) {
  const s = MAP.states.find(s => s.name === name); if (!s) return;
  ctx.save(); ctx.globalAlpha = alpha; ctx.beginPath(); for (const p of s.polys) polyPath(p); ctx.fillStyle = color; ctx.fill("evenodd"); ctx.restore();
}
// draw polylines; prog 0..1 reveals each segment progressively; filter(segment) optional
function road(key, { color, width = 3, alpha = 1, prog = 1, dash = null, glow = 0, near = null } = {}) {
  let segs = MAP.roads[key]; if (!segs || alpha <= 0) return;
  if (near) segs = segs.filter(s => s.some(([x, y]) => Math.hypot(x - near[0], y - near[1]) < near[2]));
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (dash) ctx.setLineDash(dash);
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.beginPath();
  for (const s of segs) {
    const n = prog >= 1 ? s.length : Math.max(0, Math.floor(s.length * prog));
    for (let i = 0; i < n; i++) { const [x, y] = toS(s[i]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  }
  ctx.stroke(); ctx.restore();
}
const isMain = (k) => /^I-\d{1,2}$/.test(k);
const num = (k) => +k.split("-")[1];
const MAIN = () => Object.keys(MAP.roads).filter(isMain);
// point on a route nearest to a horizontal (axis "y") or vertical (axis "x") line
function routePoint(key, axis, v) {
  let best = null, bd = 1e9;
  for (const s of MAP.roads[key] || []) for (const p of s) { const d = Math.abs((axis === "y" ? p[1] : p[0]) - v); if (d < bd) { bd = d; best = p; } }
  return best;
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(str, x, y, { size = 48, weight = 800, color = TH.ink, align = "center", base = "middle", alpha = 1, shadow = 0, track = 0 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.font = F(weight, size); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base;
  if (track) ctx.letterSpacing = track + "px";
  if (shadow) { ctx.shadowColor = "rgba(0,0,0,.38)"; ctx.shadowBlur = shadow; ctx.shadowOffsetY = shadow / 5; }
  ctx.fillText(str, x, y); ctx.restore();
}
// rich line: parts [[str,color],...] centered at x
function richLine(parts, x, y, size, weight = 900, shadow = 18, alpha = 1) {
  ctx.save(); ctx.font = F(weight, size);
  const total = parts.reduce((a, [s]) => a + ctx.measureText(s).width, 0); let cx = x - total / 2;
  for (const [s, col] of parts) { text(s, cx, y, { size, weight, color: col, align: "left", shadow, alpha }); cx += ctx.measureText(s).width; }
  ctx.restore();
}
// Interstate-style shield (inside video content only). s = height px. digitColors optional per char.
function shield(x, y, n, s = 90, { alpha = 1, digitColors = null, ghost = false, ghostCol = null } = {}) {
  if (alpha <= 0) return;
  const w = s * (String(n).length > 2 ? 1.08 : .94), h = s;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y);
  const outline = () => { ctx.beginPath(); ctx.moveTo(-w / 2, -h * .38); ctx.quadraticCurveTo(-w * .25, -h * .5, 0, -h * .44); ctx.quadraticCurveTo(w * .25, -h * .5, w / 2, -h * .38);
    ctx.bezierCurveTo(w * .56, h * .05, w * .3, h * .36, 0, h * .5); ctx.bezierCurveTo(-w * .3, h * .36, -w * .56, h * .05, -w / 2, -h * .38); ctx.closePath(); };
  if (ghost) { const gc = ghostCol || TH.ink;
    if (ghostCol) { // bold "missing" variant: solid paper body, thick colored dashes, full-strength number
      ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = s * .12; outline(); ctx.fillStyle = TH.bg; ctx.fill(); ctx.shadowColor = "transparent";
      outline(); ctx.setLineDash([s * .1, s * .065]); ctx.lineWidth = s * .065; ctx.strokeStyle = gc; ctx.stroke(); ctx.setLineDash([]);
      text(String(n), 0, h * .08, { size: s * .46, weight: 900, color: gc }); ctx.restore(); return; }
    outline(); ctx.setLineDash([s * .08, s * .06]); ctx.lineWidth = s * .045; ctx.strokeStyle = gc; ctx.globalAlpha *= .7; ctx.stroke(); ctx.setLineDash([]);
    text(String(n), 0, h * .08, { size: s * .44, weight: 900, color: gc, alpha: .8 }); ctx.restore(); return; }
  ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = s * .12; ctx.shadowOffsetY = s * .04;
  outline(); ctx.fillStyle = C.blue; ctx.fill(); ctx.shadowColor = "transparent";
  ctx.save(); outline(); ctx.clip(); ctx.fillStyle = C.red; ctx.fillRect(-w, -h, w * 2, h * .73);
  ctx.fillStyle = "#fff"; ctx.fillRect(-w, -h * .27, w * 2, s * .045); ctx.restore();
  outline(); ctx.lineWidth = s * .05; ctx.strokeStyle = "#fff"; ctx.stroke();
  const str = String(n), size = s * (str.length > 2 ? .4 : .46);
  if (!digitColors) text(str, 0, h * .12, { size, weight: 900, color: "#fff" });
  else { ctx.font = F(900, size); let tw = ctx.measureText(str).width, cx = -tw / 2;
    for (let i = 0; i < str.length; i++) { const cw = ctx.measureText(str[i]).width; text(str[i], cx, h * .12, { size, weight: 900, color: digitColors[i] || "#fff", align: "left" }); cx += cw; } }
  ctx.restore();
}
// US-route style shield: white badge, black number
function usShield(x, y, n, s = 80, { alpha = 1 } = {}) {
  if (alpha <= 0) return; const w = s * (String(n).length > 2 ? 1.1 : .92), h = s;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, h * .1); ctx.quadraticCurveTo(w / 2, h * .42, 0, h / 2); ctx.quadraticCurveTo(-w / 2, h * .42, -w / 2, h * .1); ctx.closePath();
  ctx.fillStyle = "#111"; ctx.fill(); ctx.lineWidth = s * .07; ctx.strokeStyle = "#111"; ctx.stroke();
  ctx.beginPath(); const i = s * .07; ctx.moveTo(-w / 2 + i, -h / 2 + i); ctx.lineTo(w / 2 - i, -h / 2 + i); ctx.lineTo(w / 2 - i, h * .1); ctx.quadraticCurveTo(w / 2 - i, h * .38, 0, h / 2 - i); ctx.quadraticCurveTo(-w / 2 + i, h * .38, -w / 2 + i, h * .1); ctx.closePath();
  ctx.fillStyle = "#fff"; ctx.fill();
  text(String(n), 0, h * .02, { size: s * (String(n).length > 2 ? .4 : .5), weight: 900, color: "#111" });
  ctx.restore();
}
// green road-sign card
function sign(str, x, y, { size = 54, pad = 34, alpha = 1, scale = 1, sub = null, color = C.green } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.font = F(800, size); const tw = Math.max(ctx.measureText(str).width, sub ? (ctx.font = F(700, size * .48), ctx.measureText(sub).width + sub.length * 2) : 0);
  const w = tw + pad * 2, h = size * 1.5 + (sub ? size * .7 : 0);
  ctx.shadowColor = "rgba(0,0,0,.28)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  rr(-w / 2, -h / 2, w, h, 16); ctx.fillStyle = color; ctx.fill(); ctx.shadowColor = "transparent";
  rr(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 11); ctx.lineWidth = 4; ctx.strokeStyle = "#fff"; ctx.stroke();
  text(str, 0, sub ? -size * .32 : 2, { size, weight: 800, color: "#fff" });
  if (sub) text(sub, 0, size * .58, { size: size * .48, weight: 700, color: "rgba(255,255,255,.85)", track: 2 });
  ctx.restore();
}
function dateCard(year, label, x, y, a, { col } = {}) {
  if (a <= 0) return; const s = .9 + .1 * easeOut(a);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  text(label, 0, -150, { size: 34, weight: 800, color: TH.sub, track: 4 });
  text(year, 0, 0, { size: 230, weight: 900, color: col || TH.ink });
  ctx.fillStyle = C.yellow; ctx.fillRect(-150, 110, 300 * easeOut(a * 1.2), 14);
  ctx.restore();
}
function callout(big, small, x, y, a, { col } = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  text(big, x, y, { size: 120, weight: 900, color: col || TH.ink, shadow: TH.d > .5 ? 0 : 0 });
  text(small, x, y + 86, { size: 34, weight: 800, color: C.yellow === col ? TH.ink : TH.sub, track: 3 });
  ctx.restore();
}
function panel(a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a * .94; ctx.fillStyle = TH.panel; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function label(str, x, y, { a = 1, col, size = 34, lx = null, ly = null } = {}) { // leader-line label
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  if (lx != null) { ctx.strokeStyle = col || TH.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y + size * .6); ctx.stroke();
    ctx.fillStyle = col || TH.ink; ctx.beginPath(); ctx.arc(lx, ly, 6, 0, 7); ctx.fill(); }
  text(str, x, y, { size, weight: 800, color: col || TH.ink }); ctx.restore();
}
function car(x, y, ang = 0, s = 1, col = C.yellow) { // top-down car, pointing right
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
  rr(-46, -24, 92, 48, 14); ctx.fillStyle = col; ctx.fill(); ctx.shadowColor = "transparent";
  rr(4, -18, 22, 36, 6); ctx.fillStyle = "rgba(20,24,30,.75)"; ctx.fill();
  rr(-34, -17, 16, 34, 5); ctx.fill();
  ctx.fillStyle = "#fff8"; ctx.fillRect(40, -18, 5, 8); ctx.fillRect(40, 10, 5, 8);
  ctx.restore();
}

// ---------- overlays: title, captions, CTAs, chapters, watermark ----------
function title(lines, t, out = 2.5, shadow = 0) { // lines: [[ [str,col],... ], ...]
  const a = 1 - ramp(t, out - .35, out); if (a <= 0) return;
  lines.forEach((parts, i) => richLine(parts, CX, 360 + i * 108, 100, 900, shadow, a));
}
function captions(t, { size: capSize = 50, y: capY = 1415 } = {}) { // older scenes call captions(t) and keep the original 50px look
  const i = CHUNKS.findIndex((c, k) => t >= c[0].start - .05 && (k === CHUNKS.length - 1 || t < CHUNKS[k + 1][0].start - .05));
  if (i < 0) return; const ch = CHUNKS[i]; if (t > ch.at(-1).end + .9) return;
  const size = capSize; ctx.save(); ctx.font = F(700, size); ctx.letterSpacing = "0px";
  const sp = ctx.measureText(" ").width, ws = ch.map(w => ctx.measureText(w.word).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1);
  const y = capY, bx = CX - tw / 2 - size * .52, bw = tw + size * 1.04, bh = size + 30;
  rr(bx, y - bh / 2, bw, bh, 14); ctx.fillStyle = "rgba(14,16,20,.78)"; ctx.fill();
  let x = CX - tw / 2;
  ch.forEach((w, k) => {
    const spoken = t >= w.start - .02, key = KEY.has(norm(w.word));
    const col = !spoken ? "rgba(255,255,255,.42)" : key ? C.yellow : "#fff";
    text(w.word, x, y + 2, { size, weight: 700, color: col, align: "left" }); x += ws[k] + sp;
  });
  ctx.restore();
}
function sticker(kind, t, t0, dur = 2.4, x = 230, y = 1250) {
  const a = win(t, t0, t0 + dur, .25, .3); if (a <= 0) return;
  const pop = back(ramp(t, t0, t0 + .35)), bob = Math.sin((t - t0) * 6) * 4;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y + bob); ctx.scale(pop, pop);
  if (kind === "double") {
    rr(-150, -40, 300, 80, 40); ctx.fillStyle = "#fff"; ctx.fill();
    text("double tap", -30, 2, { size: 38, weight: 800, color: "#111" });
    const hb = 1 + .15 * Math.max(0, Math.sin((t - t0) * 9)); ctx.save(); ctx.translate(100, 2); ctx.scale(hb, hb); heart(0, 0, 26, C.danger); ctx.restore();
  } else if (kind === "tap") {
    rr(-110, -38, 220, 76, 38); ctx.fillStyle = C.yellow; ctx.fill(); text("tap here", -12, 2, { size: 38, weight: 900, color: "#111" });
    ctx.strokeStyle = "#111"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(70, 12); ctx.lineTo(92, -10); ctx.moveTo(76, -12); ctx.lineTo(92, -10); ctx.lineTo(90, 6); ctx.stroke();
  } else if (kind === "follow") {
    rr(-180, -40, 360, 80, 40); ctx.fillStyle = "#fff"; ctx.fill();
    text("follow", -92, 2, { size: 38, weight: 900, color: C.danger }); text("for more", 62, 2, { size: 38, weight: 800, color: "#111" });
    const ck = ramp(t, t0 + .9, t0 + 1.3), cx2 = lerp(230, 120, easeOut(ramp(t, t0 + .3, t0 + .9))), cy2 = lerp(90, 30, easeOut(ramp(t, t0 + .3, t0 + .9)));
    cursor(cx2, cy2, 1 - .15 * Math.sin(ck * Math.PI));
    if (ck > 0 && ck < 1) { ctx.strokeStyle = `rgba(255,255,255,${1 - ck})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx2, cy2, 20 + 40 * ck, 0, 7); ctx.stroke(); }
  }
  ctx.restore();
}
function heart(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, s * .35);
  ctx.bezierCurveTo(-s * 1.2, -s * .4, -s * .5, -s * 1.1, 0, -s * .45); ctx.bezierCurveTo(s * .5, -s * 1.1, s * 1.2, -s * .4, 0, s * .35); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
function cursor(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * 1.6, s * 1.6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 26); ctx.lineTo(7, 19); ctx.lineTo(12, 30); ctx.lineTo(17, 28); ctx.lineTo(12, 17); ctx.lineTo(21, 17); ctx.closePath();
  ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#111"; ctx.stroke(); ctx.restore(); }
function chapters(t, list, a) { // list: [{label, t}], last is payoff (yellow)
  if (a <= 0) return; const x0 = 170, x1 = 900, y = 205;
  ctx.save(); ctx.globalAlpha = a;
  ctx.strokeStyle = TH.d > .5 ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.14)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  let active = -1; list.forEach((c, i) => { if (t >= c.t) active = i; });
  list.forEach((c, i) => {
    const x = lerp(x0, x1, i / (list.length - 1)), last = i === list.length - 1, on = i <= active;
    ctx.beginPath(); ctx.arc(x, y, i === active ? 11 : 7, 0, 7);
    ctx.fillStyle = last ? C.yellow : on ? TH.ink : (TH.d > .5 ? "#4a515c" : "#b9b5a6"); ctx.fill();
    text(c.label, x, y + 32, { size: 20, weight: 800, color: last ? (TH.d > .5 ? C.yellow : "#9a7400") : TH.sub, alpha: i === active ? 1 : .75, track: 1 });
  });
  ctx.restore();
}
// realistic-3D style captions: no box, white Overpass with a soft shadow, sentence chunks, centred at ~66% height
function capsPlain(t, y = 1265, size = 64) {
  const i = CHUNKS.findIndex((c, k) => t >= c[0].start - .05 && (k === CHUNKS.length - 1 || t < CHUNKS[k + 1][0].start - .05));
  if (i < 0) return; const ch = CHUNKS[i]; if (t > ch.at(-1).end + .9) return;
  ctx.save(); ctx.font = F(800, size);
  const sp = ctx.measureText(" ").width, ws = ch.map(w => ctx.measureText(w.word).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1);
  let x = CX - tw / 2;
  ch.forEach((w, k) => {
    const key = KEY.has(norm(w.word)) && t >= w.start - .02;
    ctx.shadowColor = "rgba(0,0,0,.75)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3;
    ctx.lineWidth = 7; ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineJoin = "round"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.strokeText(w.word, x, y); ctx.fillStyle = key ? C.yellow : "#fff"; ctx.fillText(w.word, x, y); x += ws[k] + sp;
  });
  ctx.restore();
}
// background "plate" = a pre-rendered frame (Blender). render.mjs calls window.preparePlate(t) before renderAt(t).
let PLATE = null;
window.preparePlate = async (t) => {
  const P = window.__PLATES; if (!P || !P.frames.length) { PLATE = null; return; }
  const want = Math.round(t * P.fps) + 1; let lo = 0, hi = P.frames.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (P.frames[m] <= want) lo = m; else hi = m - 1; }
  const f = P.frames[lo]; if (PLATE && PLATE.__f === f) return;
  const img = new Image(); img.src = `${P.dir}/f_${String(f).padStart(5, "0")}.jpg`; await img.decode(); img.__f = f; PLATE = img;
};
function plate(alpha = 1) { if (!PLATE) { ctx.fillStyle = "#111"; ctx.fillRect(0, 0, W, H); return; } ctx.globalAlpha = alpha; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"; ctx.drawImage(PLATE, 0, 0, W, H); ctx.globalAlpha = 1; }
// 2026-11-25: the user asked to remove the @handle from all videos from now on → no-op (kept so old scenes still run)
function watermark() {}

// ---------- sound effects: scenes register events at build time; render.mjs synthesizes + mixes them (tools/sfx.mjs) ----------
let SFX = [];
const sfx = (name, t, { gain = 1, pitch = 1 } = {}) => { if (t >= 0) SFX.push({ name, t: +t.toFixed(3), gain, pitch }); };

// ---------- public API ----------
const E = { sfx, gl3d: (opts) => { if (!window.GL) throw new Error("3D layer (gl.js) failed to load"); return window.GL.create(opts); }, W, H, CX, CY, ctx, C, get TH() { return TH; }, setDark, clamp, lerp, ease, easeOut, back, ramp, win, cue, camPath, toS,
  setCam: (c) => { CAM = c; }, get CAM() { return CAM; }, bg, drawLand, stateFill, road, isMain, num, MAIN, routePoint, rr, text, richLine, shield, usShield, sign,
  dateCard, callout, panel, label, car, title, captions, capsPlain, plate, sticker, chapters, watermark, cursor, heart, get MAP() { return MAP; }, get WORDS() { return WORDS; } };
let S;
window.setup = async (map, words) => {
  MAP = map; WORDS = words; buildChunks();
  await Promise.all([700, 800, 900].map(w => document.fonts.load(F(w, 40))));
  for (let i = 0; i < 100 && !window.__GL_READY; i++) await new Promise(r => setTimeout(r, 50)); // 3D module (gl.js)
  KEY = new Set((window.SCENE.keywords || []).map(norm));
  SFX = []; S = window.SCENE.build(E);
  return { duration: window.SCENE.duration(E), chunks: CHUNKS.length, sfx: SFX.sort((a, b) => a.t - b.t) };
};
window.renderAt = (t) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; S.draw(t); };
})();
