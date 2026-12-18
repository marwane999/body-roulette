#!/usr/bin/env python3
"""Mechanical check for a spoken video script. Standard library only, offline.

  python check_script.py narration.txt [--wpm 175] [--max-sec 45] [--min-sec 0] [--allow PHRASE ...]
  cat narration.txt | python check_script.py -

FIX  = a known mistake: repair it, or have a reason you can say out loud.
LOOK = a place to re-read. Good scripts often keep some of these.
A clean result only means no known mistake was found. It does NOT mean the script is good.
Lines starting with '#' and [audio tags] are ignored. Phrase checks are English only;
counts and timing work in any language.
"""
import argparse, re, sys

for s in (sys.stdout, sys.stderr, sys.stdin):
    s.reconfigure(encoding="utf-8")

OPENER = [
    (r"^(hey|hi|hello|welcome|what's up|yo)\b", "greeting before the point"),
    (r"^(so,? )?(today|in this video|let me tell you|let's talk|i want to talk)\b", "announces the video instead of starting it"),
    (r"^if\b[^.?!]*\b(watch|keep watching|listen|stay|this (video )?is for you)\b", "conditional plus a beg ('If..., watch this'): anyone the if doesn't fit swipes"),
    (r"\b(watch this|watch until the end|wait for it|stop scrolling|you won't believe)\b", "begs for attention; sounds like an ad"),
    (r"^there are (two|three|2|3) (kinds|types) of\b", "'two kinds of people' setup (5K flop)"),
    (r"\b(would you know what to do|save this)\b", "PSA / homework opener (12.8K flop)"),
    (r"^(have you ever (wondered|noticed)|ever wondered)\b", "worn-out opener"),
]
AI = [
    r"\bhere's the (thing|kicker|catch|truth)\b", r"\blet that sink in\b", r"\bgame.?changer\b", r"\bthe truth is\b",
    r"\bit's not just\b", r"\bnot only\b.*\bbut also\b", r"\bdelve\b", r"\bunlock\b", r"\bin a world where\b", r"\bimagine a world\b",
    r"\bmind.?blowing\b", r"\bsecret weapon\b", r"\bwhat if i told you\b", r"\bplot twist\b", r"\blittle did\b",
    r"\band the best part\b", r"\bat the end of the day\b", r"\bsimply put\b", r"\bin conclusion\b",
    r"\bmoreover\b", r"\bfurthermore\b", r"\bhowever\b", r"\butili[sz]e\b", r"\bfascinating\b", r"\bsilent killer\b",
]
BAIT = [r"\bcomment yes\b", r"\btag (a|your) friend\b", r"\blike (and|for) (follow|part)\b", r"\bfollow for more\b", r"\bsmash\b", r"\bdouble tap\b"]
TURN = r"^(but|except|until|yet|so|then|and then|because|that's why|instead|now|worse|and the)\b|\?$"


def words(t):
    return re.findall(r"[^\W_]+(?:['’.,:][^\W_]+)*", t)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("file")
    ap.add_argument("--wpm", type=float, default=175)
    ap.add_argument("--max-sec", type=float, default=0)
    ap.add_argument("--min-sec", type=float, default=0)
    ap.add_argument("--allow", nargs="*", default=[], help="phrases the channel or the user wants")
    a = ap.parse_args()
    raw = sys.stdin.read() if a.file == "-" else open(a.file, encoding="utf-8-sig").read()
    txt = " ".join(l for l in raw.splitlines() if not l.lstrip().startswith("#"))
    txt = re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", " ", txt)).replace("’", "'").strip()
    sent = [s.strip() for s in re.split(r"(?<=[.?!؟…])\s+", txt) if words(s)]
    if not sent:
        sys.exit("empty script")
    low = txt.lower()
    for p in a.allow:
        low = low.replace(p.lower(), " ")
    n, t, rows = len(words(txt)), 0.0, []
    for s in sent:
        d = len(words(s)) / a.wpm * 60
        rows.append((t, d, s))
        t += d
    fix, look = [], []

    first2 = " ".join(sent[:2]).lower()
    for rx, why in OPENER:
        if re.search(rx, first2):
            fix.append(f"opener: {why}")
    fw = len(words(sent[0]))
    if fw > 22:
        look.append(f"first sentence is {fw} words; hits run ~15 (is the stake inside the first 8?)")
    if re.match(r"^(which|is|are|do|does|should)\b.*\bor\b.*\?$", sent[0].lower()):
        fix.append("opener: either/or question (weakest opener type)")

    for rx in AI:
        for m in re.finditer(rx, low):
            look.append(f"stock phrase: \"{m.group(0)}\"")
    for rx in BAIT:
        for m in re.finditer(rx, low):
            fix.append(f"engagement bait: \"{m.group(0)}\"")
    dash = txt.count("—") + txt.count("–")
    if dash:
        look.append(f"{dash} dash(es): use a full stop or comma, the voice can't read a dash")
    for at, d, s in rows:
        if len(words(s)) > 24:
            look.append(f"{at:4.1f}s long sentence ({len(words(s))} words): \"{s[:60]}...\"")
    for (a1, _, s1), (_, _, s2), (_, _, s3) in zip(rows, rows[1:], rows[2:]):
        k = [words(x)[0].lower() for x in (s1, s2, s3)]
        if len(set(k)) == 1:
            look.append(f"{a1:4.1f}s three sentences in a row start with \"{k[0]}\" (fine only if it's a deliberate rhythm)")

    marks = [0.0] + [at for at, _, s in rows[1:] if re.search(TURN, s.lower())] + [t]
    for x, y in zip(marks, marks[1:]):
        if y - x > 9:
            look.append(f"{x:.0f}-{y:.0f}s: {y - x:.0f}s with no turn word or question; is something still open there?")
    nums = re.findall(r"\d[\d,.]*", txt)
    if len(nums) > 4:
        look.append(f"{len(nums)} numbers ({', '.join(nums[:8])}): keep the 2-3 that surprise")
    ends = re.findall(r"\b(in conclusion|that's it for|thanks for watching|so next time)\b", low)
    if ends:
        fix.append(f"summary/goodbye ending: \"{ends[0]}\"")
    if a.max_sec and t > a.max_sec:
        fix.append(f"~{t:.0f}s is over the {a.max_sec:.0f}s limit: cut about {int((t - a.max_sec) * a.wpm / 60) + 1} words")
    if a.min_sec and t < a.min_sec:
        fix.append(f"~{t:.0f}s is under the {a.min_sec:.0f}s minimum")

    you = len(re.findall(r"\b(you|your|you're|you've|you'll|yourself)\b", txt.lower()))
    print(f"{n} words | ~{t:.0f}s at {a.wpm:.0f} wpm | {len(sent)} sentences, {n / len(sent):.1f} words each | "
          f"you/your {100 * you / n:.1f} per 100 (hits 4.0, flops 1.6, English)")
    print(f"First line ({fw} words, ~{fw / a.wpm * 60:.1f}s): {sent[0]}")
    print(f"Last line: {sent[-1]}")
    for k, v in (("FIX", fix), ("LOOK", look)):
        for x in dict.fromkeys(v):
            print(f"{k:5}{x}")
    if not fix and not look:
        print("No known mistake found. That isn't proof the script is good.")


if __name__ == "__main__":
    main()
