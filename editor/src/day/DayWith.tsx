// "24 hours with ___": one composition for every video. Content comes from public/videos/<id>/scenes.json
// (written per video) and words.json (voice timings). See FORMAT.md at the project root for the scenes.json spec.
import React from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill, CalculateMetadataFunction, Freeze, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Anim, Background, Captions, Character, Clock, DayBar, Gauge, Icon, Mood, People, Sticker, StickerSpec, usePop} from './parts';
import {Roulette, RouletteItem, rouletteTicks, Stop} from './Roulette';
import {Explain, ExplainSpec} from './Explain';
import {Hook, HookSpec, hookTicks} from './Hook';
import {at, chunks, Word} from './timing';
import type {Mark} from './Character';
import {HeroContext} from './Character';
import {BG_FIXED, BG_ORDER, FONT, FPS, INK, RED, Y} from './theme';

type Prop = {icon: string; x: number; y: number; size?: number; anim?: Anim; cross?: boolean; at?: string};
type Visual =
	| {type: 'char'; mood?: Mood; sweat?: boolean; marks?: Mark[]; anim?: Anim; size?: number; lean?: number; props?: Prop[]}
	| {type: 'icon'; icon: string; size?: number; anim?: Anim; cross?: boolean; props?: Prop[]}
	| {type: 'icons'; items: {icon: string; cross?: boolean; at?: string}[]; size?: number}
	| {type: 'people'; n: number; hit: number; cols?: number; size?: number; hitMood?: Mood; stagger?: number; glow?: boolean; icon?: string; settled?: boolean}
	| ExplainSpec
	| {type: 'none'};
type GaugeSpec = {label: string; icon?: string; from?: number; to: number; color?: string; dur?: number};
/** `until`: phrase where the sound is cut dead (005: the snore stops on "silence."). */
type Sfx = {name: string; at?: string | number; gain?: number; until?: string | number};
/** `quiet`: no whoosh on this cut (keeps a dramatic silence silent). */
export type Beat = {at: string | number; clock?: string; bg?: string; visual?: Visual; stickers?: StickerSpec[]; gauge?: GaugeSpec; sfx?: Sfx[]; quiet?: boolean};
export type Spec = {
	condition: string;
	roulette?: {items: RouletteItem[]; pick: string; landOn: string; badgeOn?: string; title?: string; vivid?: boolean; big?: boolean; landZoom?: number; landMarks?: import('./Character').Mark[]};
	beats: Beat[];
	/** ask (010): instead of the NEXT ONE? roulette, the smiling mascot + this question; items = a fast strip of disease names + icons. */
	outro?: {at: string | number; title?: string; ask?: string; items?: RouletteItem[]; /** 021: a red + FOLLOW button above the ask */ follow?: boolean};
	music?: {src: string; volume?: number};
	/** true = each beat uses its own `bg` colour (remakes of a French video that changes colour per scene); default = BG_FIXED. */
	bgPerBeat?: boolean;
	introBg?: string;
	outroBg?: string;
	/** sounds on the hook (e.g. flat-line tone at 0, gasp on the landing). */
	hookSfx?: Sfx[];
	/** seconds kept after the last spoken word (default 1.0): room for a silent NEXT ONE? card when the script has no spoken CTA (007). */
	tail?: number;
	/** true = no NEXT ONE? card at the end (008): the last beat runs to the end. */
	noOutro?: boolean;
	/** 005+: fast hook intro (mascot mid-symptom + "24 HOURS WITH" + slot reel landing on `roulette.landOn`) instead of the slow roulette. */
	hook?: HookSpec;
	/** 010: multiplies every SFX volume in this video (default 1). */
	sfxBoost?: number;
	/** 008: the screen darkens between two phrases (sundowning). A lighting change, not a scene colour: BG_FIXED still holds. */
	dusk?: {from: string | number; to: string | number; opacity?: number};
	/** 013: cold open: a scene from later in the day plays FIRST (0 s -> word `until`), then the roulette. Moves the hook line before the opener. */
	/** 015: who plays "you": 'her' = the female version of the mascot (women's-health topics). End card keeps 'him'. */
	hero?: 'him' | 'her';
	/** 023: no wheel and no hook: beat 1 is on screen at 0.0 s (settled, no slide-in), no reel ticks/ding; the end dissolves into frame 0 of beat 1. */
	noIntro?: boolean;
	cold?: Beat & {until: string | number; /** big line above the scene; *word* = red with a glow ("IS THIS *ADHD*?") */ title?: string; /** px the scene moves down to make room for the title */ drop?: number; /** shrink the scene (012: a 2-line title needs room above it) */ scale?: number};
};
export type Props = {id: string; spec: Spec | null; words: Word[]; hasVoice: boolean};

// Every SFX is scaled by this so it always sits clearly UNDER the voice (user rule 2026-11-27: SFX must never be as loud as the voice-over).
// 0.4 ≈ -8 dB on top of each per-sound gain. Lower it if a render still sounds busy; never raise per-sound gains above ~0.45.
export const SFX_MASTER = 0.4;
// 010: per-video boost (spec.sfxBoost). The user heard "no sound effects" at gain × 0.4 (~23 dB under the voice);
// 3.3 puts a gain-0.3 sound at ~-27 LUFS, ~12 dB under the voice: clearly audible, still under it.
let SFX_BOOST = 1;
const sfxAudio = (name: string, t: number, gain = 0.35, key?: string, dur = 3) => (
	<Sequence key={key ?? `${name}-${t}`} from={Math.max(0, Math.round(t * FPS))} durationInFrames={Math.max(1, Math.round(dur * FPS))} layout="none">
		<Audio src={staticFile(`sfx/${name}.wav`)} volume={Math.min(1, gain * SFX_MASTER * SFX_BOOST)} />
	</Sequence>
);

const PropIcon: React.FC<{p: Prop; delay: number}> = ({p, delay}) => {
	const s = usePop(delay);
	return (
		<div style={{position: 'absolute', left: p.x * 1080, top: p.y * 1920, transform: `translate(-50%,-50%) scale(${s})`}}>
			<Icon name={p.icon} size={p.size ?? 170} anim={p.anim} cross={p.cross} />
		</div>
	);
};

// Stage visuals drawn 12% bigger around the stage centre (feedback 2026-11-28: main visuals looked small on a phone).
const STAGE_SCALE = 1.12;
const Big: React.FC<{children: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{transform: `scale(${STAGE_SCALE})`, transformOrigin: `50% ${(Y.stage / 1920) * 100}%`}}>{children}</AbsoluteFill>
);

const Stage: React.FC<{v?: Visual; beatT: number; words: Word[]; dur: number}> = ({v, beatT, words, dur}) => {
	const p = usePop(0, 12);
	const fr = useCurrentFrame();
	if (!v || v.type === 'none') return null;
	if (v.type === 'explain') {
		// cue phrase -> frame relative to this beat; searched from the beat start, or up to 15 s earlier (for diagrams that span beats)
		const cue = (name: string, fallback = 1e6) => {
			const ph = v.cues?.[name];
			if (!ph) return fallback;
			let s: number;
			try { s = at(words, ph, beatT); } catch { s = at(words, ph, Math.max(0, beatT - 15)); }
			return Math.round((s - beatT) * FPS);
		};
		const xp = (v.props as Prop[] | undefined) ?? [];
		return (
			<Big>
				<Explain v={v} cue={cue} dur={dur} />
				{xp.map((pr, i) => <PropIcon key={i} p={pr} delay={pr.at ? Math.max(0, Math.round((at(words, pr.at, beatT) - beatT) * FPS)) : 4 + i * 4} />)}
			</Big>
		);
	}
	const delayOf = (a?: string) => (a ? Math.max(0, Math.round((at(words, a, beatT) - beatT) * FPS)) : 3);
	const center: React.CSSProperties = {position: 'absolute', left: '50%', top: Y.stage, transform: `translate(-50%,-50%) scale(${'settled' in v && v.settled ? 1 : p})`}; // settled (014): no pop-in, visible at frame 0
	let main: React.ReactNode = null;
	if (v.type === 'char') {
		main = <div style={center}><div style={{transform: `${v.anim === 'shake' ? `translateX(${Math.sin(fr * 2.2) * 8}px)` : ''} rotate(${v.lean ?? 0}deg)`, transformOrigin: '50% 90%'}}><Character mood={v.mood} sweat={v.sweat} marks={v.marks} size={v.size ?? 460} /></div></div>;
	} else if (v.type === 'icon') {
		main = <div style={center}><Icon name={v.icon} size={v.size ?? 420} anim={v.anim} cross={v.cross} /></div>;
	} else if (v.type === 'icons') {
		main = (
			<div style={{...center, display: 'flex', gap: 40}}>
				{v.items.map((it, i) => (
					<Sequence key={i} from={delayOf(it.at) + (it.at ? 0 : i * 5)} layout="none">
						<PopIn><Icon name={it.icon} size={v.size ?? 240} cross={it.cross} /></PopIn>
					</Sequence>
				))}
			</div>
		);
	} else if (v.type === 'people') {
		main = <div style={center}><People n={v.n} hit={v.hit} cols={v.cols} size={v.size} hitMood={v.hitMood} stagger={v.stagger} glow={v.glow} icon={v.icon} settled={v.settled} /></div>;
	}
	const props = 'props' in v ? v.props ?? [] : [];
	return (
		<Big>
			{main}
			{props.map((pr, i) => <PropIcon key={i} p={pr} delay={delayOf(pr.at) + (pr.at ? 0 : 4 + i * 4)} />)}
		</Big>
	);
};

// Keeps every scene alive (user rule 2026-11-27: more vitality): a punch-in on the cut, a slide in from alternating sides,
// then a slow push-in and a gentle sway for as long as the beat lasts, so the frame is never still.
const Live: React.FC<{i: number; dur: number; settled?: boolean; children: React.ReactNode}> = ({i, dur, settled, children}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const k = settled ? 1 : spring({frame: f, fps, config: {damping: 14, mass: 0.5, stiffness: 200}}); // settled (013 cold open): frame 0 is already in place, no slide-in
	const dir = i % 2 ? 1 : -1;
	const punch = interpolate(k, [0, 1], [1.12, 1]);
	const slide = interpolate(k, [0, 1], [dir * 90, 0]);
	const push = interpolate(f, [0, Math.max(1, dur)], [1, 1.06], {extrapolateRight: 'clamp'});
	const sway = Math.sin((f / fps) * 1.6 + i) * 1.2;
	const bob = Math.sin((f / fps) * 2.4 + i) * 6;
	return <AbsoluteFill style={{transform: `translate(${slide}px, ${bob}px) scale(${punch * push}) rotate(${sway}deg)`, transformOrigin: '50% 45%'}}>{children}</AbsoluteFill>;
};

// Scenes overlap by OVER frames: the old scene fades out while the new one pops in, so a cut never shows an empty
// background (judj 2026-12-03: 2-4 blank frames before every pop-in read as a blink).
const OVER = 4;
/** 015 judj: the roulette fades in over the cold open's fade-out (it used to pop in at full opacity on top of the cold scene). */
const FadeHead: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
	const f = useCurrentFrame();
	if (len <= 0) return <>{children}</>;
	return <AbsoluteFill style={{opacity: interpolate(f, [0, len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{children}</AbsoluteFill>;
};
const FadeTail: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{opacity: interpolate(f, [dur, dur + OVER], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{children}</AbsoluteFill>;
};

/** 013 cold-open title: names the topic on frame 0. Format sticker look (user: glow looked bad): dark pill (a "POV:" word is yellow) + the *word* as a tilted red block with a hard ink shadow. Visible at frame 0, small wiggle. */
const ColdTitle: React.FC<{text: string}> = ({text}) => {
	const f = useCurrentFrame();
	const wig = Math.sin(f / 5) * 2;
	const long = (text.match(/\*([^*]+)\*/)?.[1].length ?? 0) > 8; // 012: "TYPE 1 DIABETES" doesn't fit beside the pill -> stack
	const parts = text.split(/(\*[^*]+\*)/).filter((p) => p.trim());
	return (
		<div style={{position: 'absolute', left: '50%', top: long ? 265 : 235, transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: long ? 'column' : 'row', alignItems: 'center', gap: long ? 14 : 18, fontFamily: FONT, fontWeight: 900, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>
			{parts.map((p, i) => p.startsWith('*')
				? <div key={i} style={{background: RED, color: '#fff', fontSize: long ? 84 : 112, lineHeight: 1, padding: '10px 30px 18px', border: `8px solid ${INK}`, borderRadius: 22, boxShadow: `0 12px 0 ${INK}`, transform: `rotate(${-5 + wig}deg) scale(${1 + 0.03 * Math.sin(f / 4)})`}}>{p.slice(1, -1)}</div>
				: <div key={i} style={{background: INK, color: '#fff', fontSize: 58, padding: '6px 26px 12px', borderRadius: 18, boxShadow: '0 8px 0 #0b0c16', transform: 'rotate(-2deg)'}}>
					{p.trim().split(' ').map((w, k) => <span key={k} style={{color: k === 0 && w.endsWith(':') ? '#FFD23F' : '#fff'}}>{(k ? ' ' : '') + w}</span>)}
				</div>)}
		</div>
	);
};

const Dusk: React.FC<{len: number; opacity: number}> = ({len, opacity}) => {
	const f = useCurrentFrame();
	const o = interpolate(f, [0, 18, Math.max(19, len - 12), len], [0, opacity, opacity, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return <AbsoluteFill style={{background: 'linear-gradient(#141633, #2A2D5C)', opacity: o}} />;
};

const PopIn: React.FC<{children: React.ReactNode}> = ({children}) => {
	const s = usePop(0);
	return <div style={{transform: `scale(${s})`}}>{children}</div>;
};

/** 010 end card: the smiling mascot asks for the next topic; a fast strip of disease names + icons slides along the bottom. */
const AskCard: React.FC<{text: string; items: RouletteItem[]; follow?: boolean}> = ({text, items, follow}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const pop = spring({frame: f, fps, config: {damping: 11, mass: 0.6}});
	const tPop = spring({frame: f - 4, fps, config: {damping: 12, mass: 0.6}});
	const strip = [...items, ...items, ...items];
	const pw = (it: RouletteItem) => 76 + 14 + it.label.length * 27 + 60; // pill width from the label length (40 px bold caps)
	const GAP = 30;
	const setW = items.reduce((a, it) => a + pw(it) + GAP, 0) || 1;
	const x = -((f * 14) % setW);
	return (
		<AbsoluteFill>
			{follow && <div style={{position: 'absolute', left: '50%', top: 215, transform: `translate(-50%,-50%) scale(${(0.5 + 0.5 * pop) * (1 + 0.05 * Math.sin(f / 4))}) rotate(-3deg)`, background: RED, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 84, padding: '10px 48px 16px', borderRadius: 26, border: `8px solid ${INK}`, boxShadow: `0 10px 0 ${INK}`, whiteSpace: 'nowrap'}}>+ FOLLOW</div>}
			<div style={{position: 'absolute', left: '50%', top: follow ? 470 : 420, width: 960, transform: `translate(-50%,-50%) scale(${0.5 + 0.5 * tPop}) rotate(-2deg)`, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 92, lineHeight: 1.08, color: '#fff', WebkitTextStroke: `14px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 10px 0 ${INK}`, textTransform: 'uppercase'}}>{text}</div>
			<div style={{position: 'absolute', left: '50%', top: 1030, transform: `translate(-50%,-50%) scale(${0.5 + 0.5 * pop})`}}><HeroContext.Provider value="him"><Character mood="happy" size={520} /></HeroContext.Provider></div>
			{items.length > 0 && <div style={{position: 'absolute', left: 0, top: 1420, height: 150, width: 1080, overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: x, top: 10, display: 'flex', gap: GAP}}>
					{strip.map((it, i) => (
						<div key={i} style={{flex: 'none', width: pw(it), height: 120, background: '#fff', border: `6px solid ${INK}`, borderRadius: 26, boxShadow: `0 6px 0 ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
							<Icon name={it.icon} size={76} cross={it.cross} />
							<span style={{fontFamily: FONT, fontWeight: 900, fontSize: 40, color: INK, whiteSpace: 'nowrap'}}>{it.label}</span>
						</div>
					))}
				</div>
			</div>}
		</AbsoluteFill>
	);
};

export const DayWith: React.FC<Props> = ({spec, words, hasVoice, id}) => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const t = f / FPS;
	if (!spec) return <AbsoluteFill style={{background: '#fff', fontSize: 50, padding: 80}}>No scenes.json for {id}</AbsoluteFill>;

	SFX_BOOST = spec.sfxBoost ?? 1;
	const caps = chunks(words);
	const noIntro = !!spec.noIntro;
	const r = spec.roulette ?? {items: [], pick: '', landOn: ''};
	const pick = Math.max(0, r.items.findIndex((x) => x.label.toLowerCase() === r.pick.toLowerCase()));
	const landT = noIntro ? 0 : at(words, r.landOn);
	const nrm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
	const stops: Stop[] = [];
	// a label can span several spoken words ("COLOR BLINDNESS" = "color" + "blindness,"): try 1–3 words joined
	words.forEach((w, k) => {
		if (w.start >= landT - 0.3) return;
		for (let n = 1; n <= 3; n++) {
			const said = nrm(words.slice(k, k + n).map((x) => x.word).join(''));
			const i = r.items.findIndex((x) => nrm(x.label) === said);
			if (i >= 0 && i !== pick && !stops.some((s) => s.i === i)) { stops.push({i, t: w.start}); break; }
		}
	});
	const outroT = spec.noOutro ? durationInFrames / FPS : at(words, spec.outro?.at ?? 0, landT);
	const starts = spec.beats.map((b, i) => (i === 0 ? (noIntro ? 0 : at(words, b.at, landT)) : 0));
	for (let i = 1; i < spec.beats.length; i++) starts[i] = at(words, spec.beats[i].at, starts[i - 1] + 0.01);
	const ends = starts.map((s, i) => (i < starts.length - 1 ? starts[i + 1] : outroT));
	const introEnd = starts[0] ?? outroT;
	const total = durationInFrames / FPS;
	const c0 = spec.cold ? Math.max(0, at(words, spec.cold.until) - 0.15) : 0; // roulette starts here
	const rStops = stops.map((s) => ({...s, t: s.t - c0}));

	// background colour per section: intro = blue, beats cycle the palette unless set, outro = pink
	const fixed = spec.bgPerBeat ? null : BG_FIXED;
	const bgs = spec.beats.map((b, i) => fixed ?? b.bg ?? BG_ORDER[(i + 1) % BG_ORDER.length]);
	const secStarts = [...(spec.cold ? [0, c0] : [0]), ...starts, outroT]; // noIntro: intro [0] and beat 1 both start at 0, so si lands on beat 1
	const secBgs = [...(spec.cold ? [fixed ?? spec.cold.bg ?? 'sky'] : []), fixed ?? spec.introBg ?? 'blue', ...bgs, fixed ?? spec.outroBg ?? 'pink'];
	let si = 0;
	for (let i = 0; i < secStarts.length; i++) if (t >= secStarts[i]) si = i;

	// clock carried forward so the day bar knows where the sun is
	const clocks: (string | undefined)[] = [];
	let last: string | undefined;
	spec.beats.forEach((b) => { if (b.clock !== undefined) last = b.clock || undefined; clocks.push(last); }); // "" ends the carry (aside beats: no clock, no day bar)
	const firstClock = starts[clocks.findIndex(Boolean)] ?? 1e9;

	// sounds
	const sfx: React.ReactNode[] = [];
	if (!spec.hook?.noReel && !noIntro) { // 010: a hook without the slot reel has no reel ticks or landing ding
		(spec.hook && !stops.length ? hookTicks(r.items.length, pick, landT) : rouletteTicks(r.items.length, pick, landT - c0, false, landT - c0, rStops)).forEach((x, i) => sfx.push(sfxAudio('tick', x + c0, 0.25, `ti${i}`)));
		sfx.push(sfxAudio('ding', landT, 0.35, 'land'), sfxAudio('stamp', landT, 0.45, 'landstamp'));
	}
	if (!spec.noOutro && !spec.outro?.ask) rouletteTicks(r.items.length, 0, 1, true, total - outroT).forEach((x, i) => sfx.push(sfxAudio('tick', outroT + x, 0.15, `to${i}`)));
	spec.beats.forEach((b, i) => {
		sfx.push(sfxAudio('whoosh', starts[i] - 0.05, 0.3, `w${i}`));
		(b.stickers ?? []).forEach((s, k) => sfx.push(sfxAudio(s.sfx ?? (s.big ? 'stamp' : 'pop'), s.at !== undefined ? at(words, s.at, starts[i]) : starts[i] + 0.15, s.big ? 0.4 : 0.3, `s${i}-${k}`)));
		(b.sfx ?? []).forEach((s, k) => {
			const st = s.at !== undefined ? at(words, s.at, starts[i]) : starts[i];
			sfx.push(sfxAudio(s.name, st, s.gain ?? 0.35, `x${i}-${k}`, s.until !== undefined ? at(words, s.until, st) - st : 3));
		});
		if (b.quiet) sfx.splice(sfx.findIndex((x) => (x as React.ReactElement).key === `w${i}`), 1);
	});
	if (spec.cold) {
		sfx.push(sfxAudio('whoosh', c0 - 0.05, 0.3, 'wc'));
		(spec.cold.sfx ?? []).forEach((s, k) => {
			const st = s.at !== undefined ? at(words, s.at) : 0;
			sfx.push(sfxAudio(s.name, st, s.gain ?? 0.35, `c-${k}`, s.until !== undefined ? at(words, s.until, st) - st : 3));
		});
	}
	if (!spec.noOutro) sfx.push(sfxAudio('whoosh', outroT - 0.05, 0.3, 'wo'));
	if (!spec.noOutro && spec.outro?.ask) sfx.push(sfxAudio('success', outroT + 0.1, 0.3, 'ask'));
	(spec.hookSfx ?? []).forEach((s, k) => {
		const st = s.at !== undefined ? at(words, s.at) : 0;
		sfx.push(sfxAudio(s.name, st, s.gain ?? 0.35, `h${k}`, s.until !== undefined ? at(words, s.until, st) - st : 3));
	});
	const LOOP = 10; // frames: the last frames fade into the hook's first frame, so a replay is seamless

	return (
		<HeroContext.Provider value={spec.hero ?? 'him'}>
		<AbsoluteFill>
			<Background from={secBgs[Math.max(0, si - 1)]} to={secBgs[si]} switchFrame={Math.round(secStarts[si] * FPS)} />

			{spec.dusk && (() => {
				const a = at(words, spec.dusk.from, landT), b = at(words, spec.dusk.to, a);
				const len = Math.round((b - a) * FPS);
				return <Sequence from={Math.round(a * FPS)} durationInFrames={len} layout="none"><Dusk len={len} opacity={spec.dusk.opacity ?? 0.55} /></Sequence>;
			})()}

			{/* intro roulette */}
			{/* with a hook, it stays 6 frames under the first beat while that beat pops in (judj 009: blank frames at 5.2 s) */}
			{spec.cold && (
				<Sequence durationInFrames={Math.round(c0 * FPS) + OVER} layout="none">
					<FadeTail dur={Math.round(c0 * FPS) - 2}><Live i={0} dur={Math.round(c0 * FPS)} settled>
						<AbsoluteFill style={{transform: `translateY(${spec.cold.drop ?? 0}px) scale(${spec.cold.scale ?? 1})`}}>
							<Stage v={spec.cold.visual} beatT={0} words={words} dur={Math.round(c0 * FPS)} />
							{spec.cold.gauge && <Sequence from={0} layout="none"><Gauge {...spec.cold.gauge} y={0.62} /></Sequence>}
						</AbsoluteFill>
						{(spec.cold.stickers ?? []).map((s, k) => (
							<Sequence key={k} from={s.at !== undefined ? Math.round(at(words, s.at) * FPS) : 5} layout="none"><Sticker s={s} /></Sequence>
						))}
					</Live>
					{spec.cold.title && <ColdTitle text={spec.cold.title} />}
					</FadeTail>
				</Sequence>
			)}
			{!noIntro && <Sequence from={Math.round(c0 * FPS)} durationInFrames={Math.round((introEnd - c0) * FPS) + (spec.hook ? 6 : 0)} layout="none">
				{spec.hook
					? <FadeTail dur={Math.round(introEnd * FPS)}><Hook items={r.items} pick={pick} landT={landT} spec={spec.hook} stops={stops} /></FadeTail>
					: <FadeHead len={spec.cold ? 6 : 0}><Roulette items={r.items} pick={pick} landT={landT - c0} stops={rStops} title={r.title ?? 'WHICH DISEASE TODAY?'} badge="24 HOURS" badgeT={(r.badgeOn ? at(words, r.badgeOn) : 1) - c0} stamp={spec.condition} vivid={r.vivid} big={r.big} landZoom={r.landZoom} landMarks={r.landMarks} /></FadeHead>}
			</Sequence>}

			{spec.beats.map((b, i) => {
				const from = Math.round(starts[i] * FPS), dur = Math.max(1, Math.round((ends[i] - starts[i]) * FPS));
				const over = i < spec.beats.length - 1 ? OVER : spec.noOutro ? 0 : 8; // last beat stays 8 frames under the end card (judj 011: blank frames)
				return (
					<Sequence key={i} from={from} durationInFrames={dur + over} layout="none">
						<FadeTail dur={dur}>
						<Live i={i} dur={dur} settled={noIntro && i === 0}>
							<Stage v={b.visual} beatT={starts[i]} words={words} dur={dur} />
							{b.gauge && <Sequence from={4} layout="none"><Gauge {...b.gauge} y={0.62} /></Sequence>}
							{(b.stickers ?? []).map((s, k) => (
								<Sequence key={k} from={s.at !== undefined ? Math.round((at(words, s.at, starts[i]) - starts[i]) * FPS) : 5} layout="none">
									<Sticker s={s} />
								</Sequence>
							))}
						</Live>
						</FadeTail>
					</Sequence>
				);
			})}

			{/* clock + day bar drawn ON TOP of the beats (013: zooming scenes covered the clock) */}
			{/* day bar from the first clock to the outro */}
			{spec.beats.map((b, i) => clocks[i] && starts[i] >= firstClock && (
				<Sequence key={`d${i}`} from={Math.round(starts[i] * FPS)} durationInFrames={Math.round((ends[i] - starts[i]) * FPS)} layout="none">
					<DayBar clock={clocks[i]!} prev={clocks[i - 1]} show={1} />
				</Sequence>
			))}

			{/* clock badge: stays on until the next clock change */}
			{spec.beats.map((b, i) => {
				if (!b.clock) return null;
				let j = i + 1;
				while (j < spec.beats.length && spec.beats[j].clock === undefined) j++; // clock: "" = aside beat, hides the badge (013: 6 PM stuck on through treatment + vote)
				const end = j < spec.beats.length ? starts[j] : outroT;
				return <Sequence key={`c${i}`} from={Math.round(starts[i] * FPS)} durationInFrames={Math.max(1, Math.round((end - starts[i]) * FPS))} layout="none"><Clock text={b.clock} /></Sequence>;
			})}

			{/* outro: "next one?" roulette idles, loops back into the start */}
			{!spec.noOutro && (
				<Sequence from={Math.round(outroT * FPS)} layout="none">
					{spec.outro?.ask ? <AskCard text={spec.outro.ask} items={spec.outro.items ?? []} follow={spec.outro.follow} /> : <Roulette items={r.items} pick={0} landT={1} idle vivid={r.vivid} title={spec.outro?.title ?? 'NEXT ONE?'} />}
				</Sequence>
			)}

			{/* loop (013 cold open): the end dissolves into the cold-open scene ("...forty-eight tabs" -> "47 tabs open") */}
			{spec.cold && !spec.hook && (
				<Sequence from={durationInFrames - LOOP} layout="none">
					<AbsoluteFill style={{opacity: interpolate(f - (durationInFrames - LOOP), [0, LOOP - 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
						<Background from={secBgs[0]} to={secBgs[0]} switchFrame={0} />
						<Freeze frame={0}><AbsoluteFill style={{transform: `translateY(${spec.cold.drop ?? 0}px) scale(${spec.cold.scale ?? 1})`}}><Stage v={spec.cold.visual} beatT={0} words={words} dur={Math.round(c0 * FPS)} /></AbsoluteFill>{spec.cold.title && <ColdTitle text={spec.cold.title} />}</Freeze>
					</AbsoluteFill>
				</Sequence>
			)}
			{/* loop (023 noIntro): the end dissolves into frame 0 of beat 1 */}
			{noIntro && spec.beats[0] && (
				<Sequence from={durationInFrames - LOOP} layout="none">
					<AbsoluteFill style={{opacity: interpolate(f - (durationInFrames - LOOP), [0, LOOP - 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
						<Background from={secBgs[1]} to={secBgs[1]} switchFrame={0} />
						<Freeze frame={0}><Live i={0} dur={1} settled><Stage v={spec.beats[0].visual} beatT={0} words={words} dur={Math.round(ends[0] * FPS)} /></Live></Freeze>
					</AbsoluteFill>
				</Sequence>
			)}
			{/* loop: the end dissolves into frame 0 of the hook */}
			{spec.hook && (
				<Sequence from={durationInFrames - LOOP} layout="none">
					<AbsoluteFill style={{opacity: interpolate(f - (durationInFrames - LOOP), [0, LOOP - 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
						<Background from={secBgs[0]} to={secBgs[0]} switchFrame={0} />
						<Freeze frame={0}><Hook items={r.items} pick={pick} landT={landT} spec={spec.hook} stops={stops} /></Freeze>
					</AbsoluteFill>
				</Sequence>
			)}

			<Captions chunks={caps} t={t} />

			{hasVoice && <Audio src={staticFile(`videos/${id}/narration.mp3`)} volume={1} />}
			{spec.music && <Audio src={staticFile(spec.music.src)} volume={spec.music.volume ?? 0.1} loop />}
			{sfx}
		</AbsoluteFill>
		</HeroContext.Provider>
	);
};

export const calcDayWith: CalculateMetadataFunction<Props> = async ({props}) => {
	const base = `videos/${props.id}`;
	const get = async (p: string) => { const r = await fetch(staticFile(`${base}/${p}`)); return r.ok ? r.json() : null; };
	const [spec, words] = await Promise.all([get('scenes.json'), get('words.json')]);
	const hasVoice = (await fetch(staticFile(`${base}/narration.mp3`), {method: 'HEAD'})).ok;
	const end = words?.length ? words[words.length - 1].end + (spec?.tail ?? 1.0) : 10; // tail: seconds after the last word (silent end card)
	return {durationInFrames: Math.ceil(end * FPS), props: {...props, spec, words: words ?? [], hasVoice}};
};
