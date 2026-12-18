#!/usr/bin/env bash
# Prepares a Claude cloud session (Linux). Runs from the SessionStart hook; does nothing on the laptop.
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0
cd "$(dirname "$0")/.." || exit 0
ok=1; say() { echo "[cloud-setup] $*"; }
if ! ffmpeg -hide_banner -filters 2>/dev/null | grep -q whisper; then
  f=ffmpeg-n9.1-latest-linux64-gpl-9.1; t=$(mktemp -d)
  curl -fsSL --retry 3 "https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/$f.tar.xz" | tar -xJ -C "$t" \
    && install -m755 "$t/$f/bin/ffmpeg" "$t/$f/bin/ffprobe" /usr/local/bin/ || { ok=0; say "FAILED: ffmpeg download"; }
fi
m="$HOME/.cache/judj/ggml-base.en.bin"
if [ ! -s "$m" ]; then
  mkdir -p "$(dirname "$m")"
  curl -fsSL --retry 3 -o "$m.part" https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-base.en.bin && mv "$m.part" "$m" \
    || { ok=0; say "FAILED: speech model (add huggingface.co and *.hf.co to Allowed domains)"; }
fi
[ -d editor/node_modules/@remotion/compositor-linux-x64-gnu ] || (cd editor && npm ci --no-audit --no-fund >/tmp/npm.log 2>&1) || { ok=0; say "FAILED: npm ci, see /tmp/npm.log"; }
(cd editor && npx remotion browser ensure >/tmp/browser.log 2>&1) || { ok=0; say "FAILED: Remotion browser, see /tmp/browser.log"; }
[ $ok = 1 ] && say "ready: ffmpeg, speech-to-text, Remotion" || say "some steps failed: tell the user before rendering"
exit 0
