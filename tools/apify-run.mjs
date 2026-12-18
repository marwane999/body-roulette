// Run an Apify actor with a JSON input file and save its dataset.
// node tools/apify-run.mjs <actor e.g. clockworks~tiktok-scraper> <input.json> <out.json>
// Token: APIFY_TOKEN in .env (sent only as an Authorization header to api.apify.com).
import fs from "node:fs";
import { env } from "../lib.mjs";

const [actor, inFile, outFile] = process.argv.slice(2);
const T = env.APIFY_TOKEN; if (!T) throw new Error("APIFY_TOKEN missing in .env");
const H = { Authorization: `Bearer ${T}`, "Content-Type": "application/json" };
const api = (p, o = {}) => fetch("https://api.apify.com/v2" + p, { headers: H, ...o }).then(async r => { const j = await r.json(); if (j.error) throw new Error(j.error.message); return j.data ?? j; });

const run = await api(`/acts/${actor}/runs`, { method: "POST", body: fs.readFileSync(inFile, "utf8") });
console.log("run", run.id, "started");
let r = run;
while (!["SUCCEEDED", "FAILED", "ABORTED", "TIMED-OUT"].includes(r.status)) {
  await new Promise(res => setTimeout(res, 10000));
  r = await api(`/actor-runs/${run.id}`);
  console.log(r.status, r.stats?.durationMillis ? Math.round(r.stats.durationMillis / 1000) + "s" : "", "$" + (r.usageTotalUsd ?? 0).toFixed(3));
}
const items = await fetch(`https://api.apify.com/v2/datasets/${r.defaultDatasetId}/items?clean=true&format=json`, { headers: H }).then(x => x.json());
fs.writeFileSync(outFile, JSON.stringify(items, null, 1));
console.log(r.status, "items", items.length, "cost $" + (r.usageTotalUsd ?? 0).toFixed(3), "dataset", r.defaultDatasetId);
