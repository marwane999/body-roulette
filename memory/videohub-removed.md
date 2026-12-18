---
name: videohub-removed
description: "User deleted VideoHub entirely on 2026-12-15; never suggest, reinstall or use it again"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 909ed241-2fc7-498d-b07b-2fa40b9d41e8
  modified: 2026-12-15T15:50:41.853Z
---

On 2026-12-15 the user said "delete VideoHub and all its bullshit". The program, Documents\VideoHub, the MCP server, the skill, the global CLAUDE.md rule and the per-video .videohub folders were all removed.

**Why:** the user found it more trouble than help. It got in the way of the normal render workflow.
**How to apply:** render with plain Remotion (`npx remotion render`) as the project CLAUDE.md says. Don't propose VideoHub or a similar review hub. Leftover VideoHub glue in thewhyway (render/live.html, 028 render.mjs, `_lib` junctions) was left alone on purpose.
