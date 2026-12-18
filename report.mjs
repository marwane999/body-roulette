// US TikTok weekly report + learning loop.
// 1) code pulls YOUR account's videos (views, likes, shares, saves, comments, ET post time) + competitor benchmark
// 2) Claude (with web research) analyses the week → report.html + Telegram summary
// 3) Claude merges what was PROVEN this week into PLAYBOOK.md (backed up first) — scout.mjs reads it next run,
//    so every week's ideas are based on what actually worked on your account.
//   node report.mjs            (skips if it ran in the last 6 days)
//   node report.mjs --force
// Optional: data/studio.json — numbers only TikTok Studio shows (avg watch time, % watched full, % For You, % US viewers).
import fs from "node:fs";
import path from "node:path";
import { ROOT, DATA, env, niche, log, readJSON, writeJSON, apifyTikTok, metrics, median, claude, fill, notify, sendFile, k } from "./lib.mjs";

const L = (...m) => log("report", ...m);
try { await main(); } catch (e) { L("ERROR", e.stack || e.message); await notify("⚠️ Weekly report failed: " + e.message); process.exitCode = 1; }

async function main() {
  const n = niche(), c = n.report;
  if (!n.myHandle) throw new Error("set myHandle in niche.json (your TikTok username)");
  const REP = path.join(DATA, "reports"); fs.mkdirSync(REP, { recursive: true });
  const today = new Date().toISOString().slice(0, 10);
  const prevFiles = fs.readdirSync(REP).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f) && f < today + ".json").sort();
  if (!process.argv.includes("--force") && prevFiles.length && Date.now() - new Date(prevFiles.at(-1).slice(0, 10)) < 6 * 864e5) { L("already ran this week (use --force)"); return; }

  /* ---------- 1. my account ---------- */
  const me = n.myHandle.replace(/^@/, "");
  const mine = await apifyTikTok({ profiles: [me], profileSorting: "latest", resultsPerPage: c.myVideos, commentsPerPost: c.commentsPerVideo, proxyCountryCode: "US" }, L);
  const author = mine[0]?.authorMeta || {};
  const studio = readJSON(path.join(DATA, "studio.json"), {});
  const videos = [];
  for (const it of mine) {
    const m = metrics(it);
    delete m.subtitle;
    m.studio = studio[m.id] || studio[m.url] || undefined;
    if (it.commentsDatasetUrl && m.ageDays <= 14 && m.comments) {
      try {
        const u = it.commentsDatasetUrl + (it.commentsDatasetUrl.includes("?") ? "&" : "?") + "clean=true&format=json";
        const cm = await (await fetch(u, { headers: { Authorization: "Bearer " + env.APIFY_TOKEN } })).json();
        m.commentsText = (Array.isArray(cm) ? cm : []).map((x) => (x.text || "").slice(0, 200)).filter(Boolean).slice(0, c.commentsPerVideo);
      } catch {}
    }
    videos.push(m);
  }
  const week = videos.filter((v) => v.ageDays <= 7), older = videos.filter((v) => v.ageDays > 7);

  /* ---------- 2. competitor benchmark ---------- */
  let bench = [];
  if (n.competitors?.length && c.benchmarkVideosPerCompetitor) {
    try {
      const items = await apifyTikTok({ profiles: n.competitors.map((h) => h.replace(/^@/, "")), profileSorting: "latest", excludePinnedPosts: true, resultsPerPage: c.benchmarkVideosPerCompetitor, proxyCountryCode: "US" }, L);
      const by = {}; for (const it of items) (by[it.authorMeta?.name] ??= []).push(metrics(it));
      bench = Object.entries(by).map(([a, vs]) => ({ author: a, fans: vs[0].authorFans, medianViews: median(vs.map((v) => v.views)), medianShareRate: median(vs.map((v) => v.shareRate)), medianLengthSec: median(vs.map((v) => v.durationSec)),
        top3: vs.sort((x, y) => y.views - x.views).slice(0, 3).map((v) => ({ views: v.views, text: v.text.slice(0, 100), url: v.url })) }));
    } catch (e) { L("benchmark failed: " + e.message); }
  }

  /* ---------- 3. snapshot ---------- */
  const prev = prevFiles.length ? readJSON(path.join(REP, prevFiles.at(-1)), {}) : {};
  const account = { handle: me, followers: author.fans ?? null, totalLikes: author.heart ?? null, videoCount: author.video ?? null };
  const sum = (a, f) => a.reduce((s, v) => s + (v[f] || 0), 0);
  const weekTotals = { posts: week.length, views: sum(week, "views"), likes: sum(week, "likes"), comments: sum(week, "comments"), shares: sum(week, "shares"), saves: sum(week, "saves"), medianViews: median(week.map((v) => v.views)) };
  const history = prevFiles.slice(-8).map((f) => { const j = readJSON(path.join(REP, f), {}); return { date: f.slice(0, 10), account: j.account, weekTotals: j.weekTotals }; });
  const data = { date: today, niche: n.niche, account, prevAccount: prev.account || null, weekTotals, prevWeekTotals: prev.weekTotals || null, history,
    thisWeek: week, olderForComparison: older.slice(0, 30), competitorBenchmark: bench, studioNumbersProvided: Object.keys(studio).length > 0 };
  const dataFile = path.join(REP, today + ".json");
  writeJSON(dataFile, data); writeJSON(path.join(REP, "latest.json"), data);

  const dlt = (a, b) => (a == null || b == null ? "" : ` (${a - b >= 0 ? "+" : ""}${k(a - b)})`);
  await notify(`📊 Weekly TikTok numbers · @${me}\n\n👥 Followers ${k(account.followers)}${dlt(account.followers, prev.account?.followers)}\n❤️ Total likes ${k(account.totalLikes)}${dlt(account.totalLikes, prev.account?.totalLikes)}\n\n7 days: ${week.length} posts · 👁 ${k(weekTotals.views)} views (median ${k(weekTotals.medianViews)}) · 🔁 ${k(weekTotals.shares)} shares · 🔖 ${k(weekTotals.saves)} saves\n` +
    week.sort((a, b) => b.views - a.views).slice(0, 5).map((v) => `▸ ${k(v.views)} — ${v.text.slice(0, 60)}`).join("\n") + "\n\n🧠 Analysis coming in a few minutes…");

  /* ---------- 4. Claude: analysis + update the playbook ---------- */
  const PLAY = path.join(ROOT, "PLAYBOOK.md"), HIST = path.join(DATA, "playbook-history");
  fs.mkdirSync(HIST, { recursive: true });
  const backup = path.join(HIST, `PLAYBOOK-${today}.md`);
  fs.copyFileSync(PLAY, backup);
  const out = { html: path.join(REP, today + "-report.html"), tg: path.join(REP, today + "-telegram.json"), sum: path.join(REP, today + "-playbook-changes.txt") };
  for (const f of Object.values(out)) try { fs.unlinkSync(f); } catch {}
  const prompt = fill(fs.readFileSync(path.join(ROOT, "REPORT.md"), "utf8"), {
    DATA: dataFile, REPORTS: REP, ROOT, PLAYBOOK: PLAY, OUT_HTML: out.html, OUT_JSON: out.tg, OUT_SUM: out.sum,
    NICHE: n.niche, AUDIENCE: n.audience, FORMAT: n.format, TODAY: today, IDEAS: path.join(DATA, "ideas-latest.json"),
  });
  const code = await claude(prompt, REP, { tools: "Read,Write,Edit,Glob,Grep,WebSearch,WebFetch", turns: 90, minutes: 40 });

  // the playbook must survive: keep its title and most of its content, else restore last week's
  const now = fs.readFileSync(PLAY, "utf8"), before = fs.readFileSync(backup, "utf8");
  if (!now.startsWith("# Playbook") || now.length < before.length * 0.7) { fs.copyFileSync(backup, PLAY); L("playbook edit looked broken — restored backup"); }

  const msgs = readJSON(out.tg, null);
  if (Array.isArray(msgs) && msgs.length) for (const m of msgs) await notify(String(m), true);
  else L(`no Telegram analysis (claude exit ${code})`);
  if (fs.existsSync(out.sum)) await notify("🧠 Playbook updated:\n" + fs.readFileSync(out.sum, "utf8").slice(0, 3500));
  await sendFile(out.html, "📄 Full weekly report — open in a browser");
  L(`report done (claude exit ${code}) → ${out.html}`);
  console.log("\nDone. Open: " + out.html);
}
