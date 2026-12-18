---
name: tiktok-data-free-route
description: "How to read our own TikTok stats + comments for free (yt-dlp for stats, Firecrawl scrapecreators for comments); Chrome often not connected"
metadata:
  node_type: memory
  type: reference
  originSessionId: de62206f-4072-4130-9d86-5beadd954895
  modified: 2026-12-10T14:41:03.305Z
---

User wants the account data read for FREE (said 2026-12-10, also suggested GitHub tools / yt-dlp).
- Stats: `yt-dlp --flat-playlist -J "https://www.tiktok.com/@bodyroulette"` → views, likes, comment_count, repost_count, timestamp, duration per video. Works from the home IP (retries once on a connect warning). Print with PYTHONIOENCODING=utf-8 (emoji crash cp1252).
- Comment text: yt-dlp no longer returns TikTok comments. Use Firecrawl Alexandria `scrapecreators` `tiktok/video-comments` (`url`, `trim: true`), ~1 credit per video page on the free 1,000/month plan; check `firecrawl_credit_usage` first.
- A direct curl to tiktok.com/api/comment/list was denied by the auto-mode classifier: don't retry it.
- Claude in Chrome was not connected on 2026-12-10 or 2026-12-11.
- Fallback that worked 2026-12-11 (Firecrawl MCP down): `node tools/apify-run.mjs clockworks~tiktok-comments-scraper in.json out.json` with `{"postURLs":[...],"commentsPerPost":100,"maxRepliesPerComment":5}` → 126 comments from 12 videos for ~$0.16. Fields: text, diggCount, repliesToId, videoWebUrl. Not free, but cheap.
- The sandbox blocks DNS for tiktok.com/apify.com: those network calls need the sandbox off.
- `python -I` ignores PYTHONIOENCODING: use `sys.stdout.reconfigure(encoding='utf-8')`.
Related: [[analytics-folders]]
