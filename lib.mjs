// Shared helpers for the US TikTok scout + report (standalone — no Qatra code).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

export const ROOT = path.dirname(fileURLToPath(import.meta.url));
export const DATA = path.join(ROOT, "data");
fs.mkdirSync(path.join(DATA, "logs"), { recursive: true });

const envFile = path.join(ROOT, ".env");
export const env = {
  ...process.env,
  ...(fs.existsSync(envFile)
    ? Object.fromEntries(fs.readFileSync(envFile, "utf8").split(/\r?\n/).filter((l) => /^\w+=/.test(l)).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]))
    : {}),
};

export const readJSON = (f, def) => { try { return JSON.parse(fs.readFileSync(f, "utf8").replace(/^﻿/, "")); } catch { return def; } };
export const writeJSON = (f, v) => fs.writeFileSync(f, JSON.stringify(v, null, 1), "utf8");
export const niche = () => {
  const n = readJSON(path.join(ROOT, "niche.json"), null);
  if (!n) throw new Error("niche.json missing or broken");
  return n;
};

export function log(name, ...m) {
  const line = `[${new Date().toISOString()}] ${m.join(" ")}`;
  console.log(line);
  fs.appendFileSync(path.join(DATA, "logs", name + ".log"), line + "\n");
}

/* ---------- numbers ---------- */
export const k = (n) => (n == null ? "–" : n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + "k" : String(Math.round(n)));
export const median = (a) => { const s = a.filter((x) => x != null).sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
export const pct = (a, b) => (b ? +((100 * a) / b).toFixed(2) : null);
// US audience clock: Eastern time is where most US TikTok activity peaks
export const etTime = (iso) => new Date(iso).toLocaleString("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "2-digit" });

// one TikTok item from the Apify scraper → the metrics we use everywhere
export function metrics(v) {
  const views = v.playCount || 0, fans = v.authorMeta?.fans || 0;
  const ageDays = Math.max(0.5, (Date.now() - new Date(v.createTimeISO || v.createTime * 1000)) / 864e5);
  return {
    id: v.id, url: v.webVideoUrl, author: v.authorMeta?.name, authorFans: fans,
    text: (v.text || "").slice(0, 300), hashtags: (v.hashtags || []).map((h) => h.name).filter(Boolean),
    postedAt: v.createTimeISO, postedET: v.createTimeISO ? etTime(v.createTimeISO) : null, ageDays: +ageDays.toFixed(1),
    durationSec: v.videoMeta?.duration, slideshow: !!v.isSlideshow, sound: v.musicMeta?.musicOriginal ? "original" : v.musicMeta?.musicName,
    country: v.locationCreated || null, lang: v.textLanguage || null,
    views, likes: v.diggCount || 0, comments: v.commentCount || 0, shares: v.shareCount || 0, saves: v.collectCount || 0,
    vpd: Math.round(views / ageDays),
    ratio: fans ? +(views / fans).toFixed(2) : null,               // views ÷ followers — high = the video broke out of its audience
    shareRate: pct(v.shareCount || 0, views), saveRate: pct(v.collectCount || 0, views),
    eng: pct((v.diggCount || 0) + (v.commentCount || 0) + (v.shareCount || 0) + (v.collectCount || 0), views),
    subtitle: (v.videoMeta?.subtitleLinks || []).find((s) => /^en/i.test(s.language || ""))?.downloadLink || null,
  };
}

/* ---------- Apify (TikTok data) ---------- */
// Runs clockworks/tiktok-scraper and returns the dataset items. Cost ≈ $0.004–0.006 per video on the free tier.
export async function apifyTikTok(input, L = console.log) {
  if (!env.APIFY_TOKEN) throw new Error("APIFY_TOKEN missing in .env (get it at console.apify.com → Settings → API & Integrations)");
  const api = "https://api.apify.com/v2";
  const auth = { Authorization: "Bearer " + env.APIFY_TOKEN };
  const start = await (await fetch(`${api}/acts/clockworks~tiktok-scraper/runs`, { method: "POST", headers: { ...auth, "Content-Type": "application/json" }, body: JSON.stringify(input) })).json();
  if (!start.data?.id) throw new Error("Apify start failed: " + JSON.stringify(start.error || start).slice(0, 300));
  const runId = start.data.id;
  L(`apify run ${runId} started`);
  for (let i = 0; i < 180; i++) {          // ≤ 30 min
    await new Promise((r) => setTimeout(r, 10e3));
    const r = (await (await fetch(`${api}/actor-runs/${runId}`, { headers: auth })).json()).data;
    if (r.status === "SUCCEEDED") {
      const items = await apifyRunItems(runId);
      L(`apify run done: ${items.length} items, cost ~$${(r.usageTotalUsd ?? 0).toFixed(2)}`);
      return items;
    }
    if (["FAILED", "ABORTED", "TIMED-OUT"].includes(r.status)) {
      const out = /maximum usage/i.test(r.statusMessage || "") ? " — APIFY CREDITS RAN OUT: switch to a new Apify account (new APIFY_TOKEN in .env)" : "";
      throw new Error(`Apify run ${r.status}${out} (${r.statusMessage || ""})`);
    }
  }
  throw new Error("Apify run took longer than 30 min");
}

// Downloads a finished run's dataset in pages of 100, with retries (one big download can get cut off).
// Also lets scout.mjs reuse a run that already finished (--runs=<id>,<id>) without paying again.
export async function apifyRunItems(runId) {
  const api = "https://api.apify.com/v2", auth = { Authorization: "Bearer " + env.APIFY_TOKEN };
  const get = async (url) => {
    for (let a = 1; ; a++) {
      try { const res = await fetch(url, { headers: auth, signal: AbortSignal.timeout(120e3) }); if (!res.ok) throw new Error("HTTP " + res.status); return await res.json(); }
      catch (e) { if (a >= 4) throw e; await new Promise((r) => setTimeout(r, 3e3 * a)); }
    }
  };
  const run = (await get(`${api}/actor-runs/${runId}`)).data;
  const out = [];
  for (let off = 0; ; off += 100) {
    const page = await get(`${api}/datasets/${run.defaultDatasetId}/items?clean=true&format=json&limit=100&offset=${off}`);
    out.push(...page);
    if (page.length < 100) break;
  }
  return out.filter((x) => x.id && !x.error);
}

// TikTok captions (WebVTT) → plain text with seconds, e.g. "0.0: you won't believe..."
export async function subtitles(url) {
  if (!url) return null;
  try {
    const headers = /api\.apify\.com/.test(url) && env.APIFY_TOKEN ? { Authorization: "Bearer " + env.APIFY_TOKEN } : {};
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(30e3) });
    if (!res.ok) return null;
    const t = await res.text();
    const out = [];
    for (const block of t.split(/\r?\n\r?\n/)) {
      const m = block.match(/(\d+):(\d+):([\d.]+)\s*-->/) || block.match(/(\d+):([\d.]+)\s*-->/);
      if (!m) continue;
      const sec = m.length === 4 ? +m[1] * 3600 + +m[2] * 60 + +m[3] : +m[1] * 60 + +m[2];
      const text = block.split(/\r?\n/).filter((l) => l && !l.includes("-->") && !/^\d+$/.test(l) && !/^WEBVTT/.test(l)).join(" ").trim();
      if (text) out.push(`${sec.toFixed(1)}: ${text}`);
    }
    return out.length ? out.join("\n") : null;
  } catch { return null; }
}

/* ---------- headless Claude ---------- */
export function claudeBin() {
  const ext = path.join(os.homedir(), ".vscode", "extensions");
  const dirs = fs.existsSync(ext) ? fs.readdirSync(ext).filter((d) => /^anthropic\.claude-code-[\d.]+/.test(d)) : [];
  const ver = (d) => d.match(/(\d+)\.(\d+)\.(\d+)/).slice(1).map(Number);
  dirs.sort((a, b) => { const x = ver(a), y = ver(b); return y[0] - x[0] || y[1] - x[1] || y[2] - x[2]; });
  for (const d of dirs) {
    const p = path.join(ext, d, "resources", "native-binary", "claude.exe");
    if (fs.existsSync(p)) return p;
  }
  return "claude";
}

export function claude(prompt, cwd, { tools = "Read,Write,Glob,Grep,WebSearch,WebFetch", turns = 100, minutes = 45 } = {}) {
  return new Promise((resolve) => {
    const p = spawn(claudeBin(), ["-p", "--output-format", "json", "--permission-mode", "acceptEdits",
      "--allowedTools", tools, "--disallowedTools", "AskUserQuestion,Bash,PowerShell", "--add-dir", ROOT, "--max-turns", String(turns)],
      { cwd, windowsHide: true, stdio: ["pipe", "pipe", "pipe"], shell: process.platform === "win32" && !claudeBin().endsWith(".exe") });
    let out = ""; p.stdout.on("data", (x) => (out += x)); p.stderr.on("data", (x) => (out += x));
    p.stdin.write(prompt); p.stdin.end();
    const t = setTimeout(() => { try { process.platform === "win32" ? spawn("taskkill", ["/pid", String(p.pid), "/T", "/F"]) : p.kill(); } catch {} }, minutes * 60e3);
    p.on("close", (c) => { clearTimeout(t); fs.writeFileSync(path.join(cwd, "claude-out.json"), out); resolve(c); });
    p.on("error", () => resolve(-1));
  });
}

export const fill = (tpl, vars) => Object.entries(vars).reduce((s, [a, b]) => s.replaceAll(`{{${a}}}`, String(b)), tpl);

/* ---------- Telegram (optional: set TG_BOT_TOKEN + TG_CHAT_ID in .env) ---------- */
export async function notify(text, html = false) {
  if (!env.TG_BOT_TOKEN || !env.TG_CHAT_ID) return;
  try {
    const r = await (await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.TG_CHAT_ID, text: text.slice(0, 4096), parse_mode: html ? "HTML" : undefined, disable_web_page_preview: true }) })).json();
    if (!r.ok && html) await notify(text.replace(/<[^>]+>/g, ""), false);
  } catch {}
}
export async function sendFile(file, caption) {
  if (!env.TG_BOT_TOKEN || !env.TG_CHAT_ID || !fs.existsSync(file)) return;
  const fd = new FormData();
  fd.append("chat_id", env.TG_CHAT_ID); fd.append("caption", caption.slice(0, 1024));
  fd.append("document", new Blob([fs.readFileSync(file)]), path.basename(file));
  try { await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendDocument`, { method: "POST", body: fd }); } catch {}
}
