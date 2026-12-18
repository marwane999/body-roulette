// Where ffmpeg/ffprobe live: FFMPEG_DIR if set, else the laptop's winget build, else whatever is on PATH (Linux cloud session).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const win = process.platform === "win32", ext = win ? ".exe" : "";
const winget = path.join(os.homedir(), "AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin");
const dir = process.env.FFMPEG_DIR || (win && fs.existsSync(winget) ? winget : "");
export const FFMPEG = dir ? path.join(dir, "ffmpeg" + ext) : "ffmpeg";
export const FFPROBE = dir ? path.join(dir, "ffprobe" + ext) : "ffprobe";

// Keys: real environment variables first (cloud), then the .env file (laptop).
const envFile = new URL("../.env", import.meta.url);
const text = fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8") : "";
export const key = (k) => (process.env[k] || (text.match(new RegExp(`^${k}=(.*)$`, "m")) || [])[1] || "").trim();
