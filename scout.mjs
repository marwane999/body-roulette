// US TikTok scout — finds what is going viral RIGHT NOW in your niche for a US audience, reads the hooks,
// and lets Claude turn it into a ranked list of video ideas (with hooks you can use) + a competitor/gap report.
//   node scout.mjs              → data/scout/<date>/ideas.json, scout-report.html (+ Telegram if set)
//   node scout.mjs --dry        → collect + measure only, no Claude
// Learns from: PLAYBOOK.md (rules learned by report.mjs) + data/reports/latest.json (how YOUR videos did).
import fs from "node:fs";
import path from "node:path";
import { ROOT, DATA, niche, log, readJSON, writeJSON, apifyTikTok, apifyRunItems, metrics, subtitles, median, claude, fill, notify, sendFile, k } from "./lib.mjs";

const L = (...m) => log("scout", ...m);
try { await main(); } catch (e) { L("ERROR", e.stack || e.message); await notify("⚠️ Scout failed: " + e.message); process.exitCode = 1; }

async function main() {
  const n = niche(), c = n.scout;
  if (/CHANGE ME/i.test(JSON.stringify([n.niche, n.keywords]))) throw new Error("fill in niche.json first (niche, keywords, hashtags, competitors)");
  const day = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");
  const WORK = path.join(DATA, "scout", day);
  fs.mkdirSync(path.join(WORK, "hooks"), { recursive: true });
  const SEEN = path.join(DATA, "seen.json");
  const seen = new Set(readJSON(SEEN, []));

  /* ---------- 1. collect (one Apify run, scraped as a US viewer) ---------- */
  const base = { proxyCountryCode: "US", downloadSubtitlesOptions: "DOWNLOAD_SUBTITLES", shouldDownloadVideos: false, shouldDownloadCovers: false };
  const runs = [];
  if (n.keywords?.length) runs.push(["search", { ...base, searchQueries: n.keywords, searchSection: "/video", videoSearchDateFilter: c.searchDateFilter || "PAST_MONTH", resultsPerPage: c.videosPerKeyword }]);
  if (n.hashtags?.length) runs.push(["hashtag", { ...base, hashtags: n.hashtags.map((h) => h.replace(/^#/, "")), resultsPerPage: c.videosPerHashtag }]);
  if (n.competitors?.length) runs.push(["competitor", { ...base, profiles: n.competitors.map((h) => h.replace(/^@/, "")), profileSorting: "latest", excludePinnedPosts: true, resultsPerPage: c.videosPerCompetitor }]);
  const raw = [];
  // --runs=<searchRunId>,<hashtagRunId>,… reuses finished Apify runs (same order as below) instead of paying again
  const reuse = (process.argv.find((a) => a.startsWith("--runs=")) || "").slice(7).split(",").filter(Boolean);
  for (const [i, [src, input]] of runs.entries()) {
    L(`collecting ${src}${reuse[i] ? " (reusing run " + reuse[i] + ")" : ""}…`);
    try { for (const it of await (reuse[i] ? apifyRunItems(reuse[i]) : apifyTikTok(input, L))) raw.push({ ...it, _src: src }); } catch (e) { L(`${src} failed: ${e.message}`); }
  }
  if (!raw.length) throw new Error("Apify returned nothing — check APIFY_TOKEN / credit");
  writeJSON(path.join(WORK, "raw.json"), raw);

  /* ---------- 2. measure ---------- */
  const byId = new Map();
  for (const it of raw) {
    if (byId.has(it.id) || it.isAd || it.isSponsored) continue;
    const m = { ...metrics(it), source: it._src, query: it.searchQuery || it.input };
    byId.set(it.id, m);
  }
  let all = [...byId.values()];
  // outlier score: how many times better than the SAME author's usual video (the strongest "this topic/hook works" signal)
  const perAuthor = {};
  for (const v of all) (perAuthor[v.author] ??= []).push(v.views);
  for (const v of all) { const med = median(perAuthor[v.author]); v.outlier = perAuthor[v.author].length >= 5 && med ? +(v.views / med).toFixed(1) : null; }

  const isUS = (v) => !c.usOnly || v.country === "US" || (v.source === "competitor" && !v.country);
  const kept = all.filter((v) => isUS(v) && (!v.lang || v.lang === "en") && v.ageDays <= c.maxAgeDays && v.views >= c.minViews && !seen.has(v.id));
  L(`${all.length} videos → ${kept.length} US/English/recent/≥${k(c.minViews)} views (${all.filter((v) => !isUS(v)).length} non-US dropped)`);
  if (kept.length < 5) throw new Error(`only ${kept.length} usable videos — widen keywords/hashtags or lower minViews in niche.json`);

  const score = (v) => Math.log10(1 + v.vpd) + 0.8 * Math.log10(1 + (v.ratio ?? 0.5)) + 0.6 * Math.log10(1 + (v.outlier ?? 1)) + 0.25 * (v.shareRate ?? 0) + 0.1 * (v.saveRate ?? 0);
  kept.sort((a, b) => score(b) - score(a));
  for (const v of kept) v.score = +score(v).toFixed(2);

  /* ---------- 3. read the hooks (TikTok captions of the top videos) ---------- */
  await pool(kept.slice(0, c.readHooksOf), 6, async (v) => {
    const t = await subtitles(v.subtitle);
    if (t) { fs.writeFileSync(path.join(WORK, "hooks", v.id + ".txt"), t, "utf8"); v.transcript = v.id + ".txt"; v.firstWords = t.split("\n").slice(0, 3).map((l) => l.replace(/^[\d.]+:\s*/, "")).join(" ").slice(0, 160); }
  });
  for (const v of kept) delete v.subtitle;
  writeJSON(path.join(WORK, "candidates.json"), kept.slice(0, 150));

  // competitor table for the judge
  const comp = Object.entries(perAuthor).filter(([a]) => n.competitors.some((x) => x.replace(/^@/, "").toLowerCase() === String(a).toLowerCase()))
    .map(([a, views]) => { const vs = all.filter((v) => v.author === a); return { author: a, fans: vs[0]?.authorFans, videos: vs.length, medianViews: median(views), bestViews: Math.max(...views), postsPerWeek: +(vs.length / Math.max(1, Math.max(...vs.map((v) => v.ageDays)) / 7)).toFixed(1) }; });
  writeJSON(path.join(WORK, "competitors.json"), comp);
  L(`hooks read: ${kept.filter((v) => v.transcript).length}/${Math.min(kept.length, c.readHooksOf)}`);
  if (process.argv.includes("--dry")) { L("dry run — stopping before Claude. Data in " + WORK); return; }

  /* ---------- 4. Claude: patterns → ideas ---------- */
  const latest = path.join(DATA, "reports", "latest.json");
  const prompt = fill(fs.readFileSync(path.join(ROOT, "SCOUT.md"), "utf8"), {
    WORK, ROOT, NICHE: n.niche, AUDIENCE: n.audience, FORMAT: n.format, IDEAS: c.ideas, TODAY: new Date().toISOString().slice(0, 10),
    OURS: fs.existsSync(latest) ? latest : "(none yet — the account is new)",
  });
  const code = await claude(prompt, WORK);
  const ideas = readJSON(path.join(WORK, "ideas.json"), null);
  if (!Array.isArray(ideas) || !ideas.length) throw new Error(`Claude produced no ideas (exit ${code}) — see ${WORK}`);

  for (const v of kept.slice(0, c.readHooksOf)) seen.add(v.id);
  writeJSON(SEEN, [...seen].slice(-5000));
  writeJSON(path.join(DATA, "ideas-latest.json"), ideas);
  L(`${ideas.length} ideas → ${WORK}`);

  /* ---------- 5. tell the owner ---------- */
  const esc = (t) => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let msg = `🇺🇸 <b>${ideas.length} new video ideas</b> — ${esc(n.niche)}\n\n`;
  msg += ideas.slice(0, 8).map((i, x) => `${x + 1}. <b>${i.score}</b> · ${esc(i.title)}\n   🎣 «${esc(i.hook)}»\n   ${esc(i.why)}`).join("\n\n");
  await notify(msg, true);
  await sendFile(path.join(WORK, "scout-report.html"), "📄 Full scout report — open in a browser");
  console.log("\nDone. Open: " + path.join(WORK, "scout-report.html"));
}

async function pool(items, n, fn) {
  const q = [...items];
  await Promise.all(Array.from({ length: n }, async () => { while (q.length) { const x = q.shift(); try { await fn(x); } catch (e) { L("worker error " + e.message); } } }));
}
