// Turns words.json + scenes.json "at" phrases into seconds, and splits captions into short chunks.
export type Word = {word: string; start: number; end: number};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9:]/g, '').replace(/^:+|:+$/g, ''); // keeps 7:10, drops a trailing colon ("thought:")

/** Start time of the first occurrence of `phrase` (one or more words) at or after `after` seconds.
 *  A number is taken as seconds. Throws with a clear message when the phrase is not in the narration. */
export function at(words: Word[], phrase: string | number, after = 0): number {
	if (typeof phrase === 'number') return phrase;
	const want = phrase.split(/\s+/).map(norm).filter(Boolean);
	for (let i = 0; i < words.length; i++) {
		if (words[i].start + 0.001 < after) continue;
		if (want.every((w, k) => words[i + k] && norm(words[i + k].word) === w)) return words[i].start;
	}
	throw new Error(`"${phrase}" not found in the narration after ${after.toFixed(2)}s`);
}

export type Chunk = {start: number; end: number; words: Word[]};

/** Caption chunks: at most `max` words / ~16 letters, and always break after punctuation. */
export function chunks(words: Word[], max = 3): Chunk[] {
	const out: Chunk[] = [];
	let cur: Word[] = [];
	const flush = () => {
		if (cur.length) out.push({start: cur[0].start, end: cur[cur.length - 1].end, words: cur});
		cur = [];
	};
	for (const w of words) {
		const len = cur.reduce((n, x) => n + x.word.length + 1, 0) + w.word.length;
		// "a.m."/"p.m." never stands alone: it stays with its clock time (judj 2026-12-03: a lone "P.M" caption)
		const suffix = /^[ap]\.m\.?[,.]?$/i.test(w.word);
		if (!suffix && (cur.length >= max || (cur.length && len > 17))) flush();
		cur.push(w);
		if (/[.,!?;:]$/.test(w.word)) flush();
	}
	flush();
	// each chunk stays until the next one starts (no blank gaps between chunks)
	for (let i = 0; i < out.length - 1; i++) out[i].end = out[i + 1].start;
	return out;
}

/** "7:40 AM" / "noon" / "3 AM" -> fraction of the waking day for the sun/moon bar (6 AM = 0, 2 AM next day = 1). */
export function dayFraction(clock: string): number {
	const s = clock.trim().toLowerCase();
	if (s === 'noon') return (12 - 6) / 20;
	if (s === 'midnight') return (24 - 6) / 20;
	const m = s.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);
	if (!m) return 0;
	let h = +m[1] + (m[2] ? +m[2] / 60 : 0);
	if (m[3] === 'pm' && h < 12) h += 12;
	if (m[3] === 'am' && h >= 12) h -= 12;
	if (h < 6) h += 24; // 3 AM = end of the day
	return Math.min(1, Math.max(0, (h - 6) / 20));
}
