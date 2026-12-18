# 24-hours-with TikTok: scout + weekly report

Two tools that feed each other:

| Tool | Run | What you get |
|---|---|---|
| **scout** | `node scout.mjs` (any time, e.g. 2×/week) | What is going viral in your niche for US viewers right now: real hooks (first 3 s transcribed), topic patterns, gaps, competitor stats → **10 ranked video ideas** with hook, on-screen text, outline, length, caption, post time (ET) |
| **report** | `node report.mjs` (weekly) | Your account's week: followers, every video's views/shares/saves/comments, winners vs flops, problems → fixes, next-week plan, research → **and it updates PLAYBOOK.md** with what was proven on your account |

Loop: `report.mjs` learns → `PLAYBOOK.md` + `data/reports/latest.json` → `scout.mjs` uses them for the next ideas.

## Setup (5 min)
1. Node 18+ and Claude Code installed (already on this PC).
2. `copy .env.example .env` → put your `APIFY_TOKEN` in it (Telegram optional).
3. Edit `niche.json`: niche, 3-8 keywords, 2-5 hashtags, 3-10 competitor usernames, and `myHandle` once the account exists.
4. `node scout.mjs --dry` first (collects data only, no AI) → check `data/scout/<date>/candidates.json`, then `node scout.mjs`.

## Cost
Apify ≈ $0.005 per video scraped. A scout run with the defaults ≈ 200-400 videos ≈ $1-2. A report ≈ $0.50. The free Apify plan ($5/month) covers ~2 scouts + 4 reports a month.

## Optional: TikTok Studio numbers
Public data has no watch time or viewer country. For the best report, paste them from TikTok Studio into `data/studio.json`:
```json
{ "7312345678901234567": { "avgWatchSec": 14.2, "watchedFullPct": 22, "forYouPct": 91, "usViewersPct": 64 } }
```
(key = the video id from its URL).

## Schedule (optional, Windows)
```
schtasks /create /tn "US Scout"  /tr "node C:\Users\HP\Desktop\us-tiktok\scout.mjs"  /sc weekly /d MON,THU /st 09:00
schtasks /create /tn "US Report" /tr "node C:\Users\HP\Desktop\us-tiktok\report.mjs" /sc weekly /d MON /st 08:00
```
