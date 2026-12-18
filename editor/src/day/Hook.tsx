// 005+ hook intro (user decision 2026-11-29: "most viewers stopped at 0:01" on 001–003).
// Frame 0 is already full: the mascot mid-symptom + big "24 HOURS WITH" + a slot reel that spins fast through the
// roulette items and lands on the pick by ~1–1.5 s (the spoken word `landOn`). Nothing pops in from zero on frame 0.
// In scenes.json: "hook": {"mood": "pain", "marks": ["rash", "scratch"], "anim": "shake", "title": "24 HOURS WITH"}
import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, INK, RED, W, YELLOW} from './theme';
import {Character, Mark, Mood} from './Character';
import {Gauge, Icon} from './parts';
import {StreetScene} from './Explain';
import {rouletteOffset, type RouletteItem, type Stop} from './Roulette';

/** kicker = smaller line above the title ("COULD YOU SURVIVE"); gauge = a bar that drains/fills during the hook (oxygen dropping).
 *  monitor = a flat-lined breathing monitor + a stopwatch already running from `from` s (005: "not breathing" on frame 0);
 *  with a monitor the mascot is drawn smaller, above the screen.
 *  deleting (008) = the mascot smiles, unaware, while his brain throws memory photos into a trash can and a
 *  "DELETING: YOUR LIFE…" progress bar climbs from `from` %.
 *  cutoff (009) = the mascot frozen mid-sentence (speech bubble cut off "SO THEN I—"), glitching, sparks at his head,
 *  and a "YOU: OFFLINE" panel with a missing-time counter running from `from` s.
 *  noReel (010) = no "24 HOURS WITH" title and no slot reel: just the mascot mid-symptom + the kicker, big, at the top.
 *  scene (011) = a full environment behind the mascot: 'street' = winter street + mom yelling from her window.
 *  shirt (011) = the mascot in a plain tee of that colour instead of his hoodie (glasses kept).
 *  banner (010) = a red cover box with a hook sentence and a deep pulsing red glow, under the kicker (frame 0 full). */
export type HookSpec = {scene?: 'street'; shirt?: string; noReel?: boolean; banner?: string; mood?: Mood; marks?: Mark[]; anim?: 'shake' | 'shiver' | 'none'; title?: string; kicker?: string; monitor?: {from?: number; label?: string}; deleting?: {label?: string; from?: number; items?: string[]}; cutoff?: {text?: string; label?: string; from?: number}; gauge?: {label: string; icon?: string; from?: number; to: number; color?: string}; props?: {icon: string; x: number; y: number; size?: number}[]};

const ROW = 150; // reel row height (px)
const REEL_Y = 520;
const REEL_W = 860;

/** Reel offset (in items) at time t: starts at full speed, cubic ease-out onto `pick` at landT. */
export function hookOffset(t: number, n: number, pick: number, landT: number): number {
	const laps = Math.max(2, Math.round(landT * 2.5));
	const x = Math.min(1, Math.max(0, t / landT));
	return (laps * n + pick) * (1 - (1 - x) ** 3);
}

export function hookTicks(n: number, pick: number, landT: number): number[] {
	const out: number[] = [];
	let last = 0;
	for (let t = 0; t <= landT; t += 1 / 60) {
		const o = Math.floor(hookOffset(t, n, pick, landT) + 0.5);
		if (o !== last) { out.push(t); last = o; }
	}
	// the first second has ~20+ items/s: keep ticks at least 60 ms apart so they don't turn into a buzz
	return out.filter((x, i, a) => i === 0 || x - a[i - 1] > 0.06);
}

const Row: React.FC<{item: RouletteItem; y: number; hit: boolean}> = ({item, y, hit}) => (
	<div style={{position: 'absolute', left: 0, top: y, width: REEL_W, height: ROW, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}>
		<Icon name={item.icon} size={104} cross={item.cross} />
		<div style={{fontFamily: FONT, fontWeight: 900, fontSize: item.label.length > 9 ? 70 : 92, color: hit ? '#fff' : INK, whiteSpace: 'nowrap', letterSpacing: 1}}>{item.label}</div>
	</div>
);

/** stops (006+): decoys named before the landing ("Flu, asthma, epilepsy...") — the reel brakes onto each one when it's spoken,
 *  using the classic roulette's motion (rouletteOffset). Without stops: the fast cubic landing (hookOffset). */
export const Hook: React.FC<{items: RouletteItem[]; pick: number; landT: number; spec: HookSpec; stops?: Stop[]}> = ({items, pick, landT, spec, stops = []}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = f / fps;
	const n = items.length;
	const offAt = (x: number) => (stops.length ? rouletteOffset(x, n, pick, landT, false, stops) : hookOffset(x, n, pick, landT));
	const off = offAt(t);
	const landed = t >= landT;
	const k = landed ? interpolate(t - landT, [0, 0.08, 0.3], [1.25, 0.95, 1], {extrapolateRight: 'clamp'}) : 1;
	const speed = Math.abs(offAt(t + 1 / fps) - off) * fps; // items per second
	const blur = landed || t < 0.2 ? 0 : Math.min(6, speed / 6);
	const base = Math.floor(off);
	const frac = off - base;
	const shake = spec.anim === 'none' ? 0 : spec.anim === 'shiver' ? Math.sin(f * 1.7) * 5 : Math.sin(f * 2.2) * 9;
	return (
		<>
			{spec.scene === 'street' && <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.08 * Math.min(1, t / Math.max(1, landT))})`, transformOrigin: '50% 45%'}}><StreetScene mom /></div>}
			{spec.kicker && <div style={{position: 'absolute', left: '50%', top: spec.noReel ? (spec.banner ? 300 : 400) : 205, transform: 'translate(-50%,-50%) rotate(-2deg)', fontFamily: FONT, fontWeight: 900, fontSize: spec.noReel ? 104 : 76, color: YELLOW, whiteSpace: 'nowrap', WebkitTextStroke: `12px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 8px 0 ${INK}`}}>{spec.kicker}</div>}
			{spec.banner && (() => {
				const g = 0.6 + 0.4 * Math.sin(f / 6); // ~0.8 pulses/s: far under the 3/s safety limit
				return <div style={{position: 'absolute', left: '50%', top: 500, transform: 'translate(-50%,-50%) rotate(2deg)', background: RED, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 92, padding: '10px 44px 18px', borderRadius: 28, border: `8px solid ${INK}`, whiteSpace: 'nowrap', boxShadow: `0 10px 0 ${INK}, 0 0 ${50 + 50 * g}px ${20 + 20 * g}px rgba(239,68,82,${0.55 + 0.35 * g})`}}>{spec.banner}</div>;
			})()}
			{!spec.noReel && <>
			{/* title: on screen from frame 0 */}
			<div style={{position: 'absolute', left: '50%', top: 330, transform: 'translate(-50%,-50%) rotate(-2deg)', fontFamily: FONT, fontWeight: 900, fontSize: 116, color: '#fff', whiteSpace: 'nowrap', WebkitTextStroke: `14px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 10px 0 ${INK}`, letterSpacing: 1}}>
				{spec.title ?? '24 HOURS WITH'}
			</div>
			{/* slot reel */}
			<div style={{position: 'absolute', left: (W - REEL_W) / 2, top: REEL_Y - ROW / 2, width: REEL_W, height: ROW, transform: `scale(${k}) rotate(${landed ? -3 : 0}deg)`,
				background: landed ? RED : YELLOW, border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `0 10px 0 ${INK}`, overflow: 'hidden'}}>
				<div style={{position: 'absolute', inset: 0, filter: `blur(${blur}px)`}}>
					{t < 0.2
						? <Row item={{label: '???', icon: 'red-question-mark'}} y={0} hit={false} /> /* frame 0 (and the loop's last frame) asks the question */
						: [-1, 0, 1].map((d) => {
							const i = (((base + d) % n) + n) % n;
							return <Row key={d} item={items[i]} y={(d - frac) * ROW} hit={landed && i === pick} />;
						})}
				</div>
			</div>
			</>}
			{spec.deleting && <Deleting spec={spec.deleting} mood={spec.mood} f={f} t={t} />}
			{spec.cutoff && <Cutoff spec={spec.cutoff} mood={spec.mood} f={f} t={t} />}
			{/* mascot mid-symptom, full size from frame 0 */}
			{!spec.deleting && !spec.cutoff && <div style={{position: 'absolute', left: spec.monitor ? 470 : '50%', top: spec.monitor ? 800 : spec.banner ? 990 : 925, transform: `translate(-50%,-50%) translateX(${shake}px)`}}>
				<Character mood={spec.mood ?? 'pain'} marks={spec.marks} sweat={!spec.scene} shirt={spec.shirt} glasses size={spec.monitor ? 360 : spec.scene ? 430 : 500} />
			</div>}
			{spec.monitor && (() => {
				const sec = Math.floor((spec.monitor.from ?? 7) + t);
				return (
					<>
						<svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
							<rect x={140} y={1010} width={800} height={250} rx={30} fill={INK} />
							{[0, 1, 2].map((i) => <line key={i} x1={160} y1={1060 + i * 75} x2={920} y2={1060 + i * 75} stroke="#33364F" strokeWidth={3} />)}
							<line x1={170} y1={1140} x2={910} y2={1140} stroke={RED} strokeWidth={10} strokeLinecap="round" />
							{f % 16 < 9 && <circle cx={890} cy={1040} r={15} fill={RED} />}
						</svg>
						<div style={{position: 'absolute', left: 300, top: 1010, transform: 'translate(-50%,-50%) rotate(-3deg)', background: RED, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 40, padding: '4px 20px 6px', borderRadius: 12, border: `5px solid ${INK}`, boxShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'}}>{spec.monitor.label ?? 'NOT BREATHING'}</div>
						<div style={{position: 'absolute', left: 830, top: 760, transform: 'translate(-50%,-50%)'}}><Icon name="stopwatch" size={150} anim="shake" /></div>
						<div style={{position: 'absolute', left: 830, top: 885, transform: 'translate(-50%,-50%) rotate(4deg)', background: RED, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 64, padding: '2px 22px 6px', borderRadius: 14, border: `5px solid ${INK}`, boxShadow: `0 6px 0 ${INK}`}}>{`0:${String(sec).padStart(2, '0')}`}</div>
					</>
				);
			})()}
			{spec.gauge && <Gauge {...spec.gauge} y={0.655} instant />}
			{(spec.props ?? []).map((p, i) => (
				<div key={i} style={{position: 'absolute', left: p.x * W, top: p.y * 1920, transform: 'translate(-50%,-50%)'}}><Icon name={p.icon} size={p.size ?? 150} anim="float" /></div>
			))}
		</>
	);
};

/** 008 hook: an oblivious, smiling mascot; above him his brain sends memory photos flying into a trash can, and a
 *  "DELETING: YOUR LIFE…" bar climbs. Everything is mid-motion on frame 0 (cards already in flight, bar already at `from` %). */
const Deleting: React.FC<{spec: NonNullable<HookSpec['deleting']>; mood?: Mood; f: number; t: number}> = ({spec, mood, f, t}) => {
	const items = spec.items ?? ['baby', 'wedding', 'house', 'birthday-cake'];
	const pct = Math.min(99, Math.round((spec.from ?? 38) + t * 11));
	const BX = 560, BY = 830, TX = 820, TY = 1075; // brain → trash can (TX 820: clear of the TikTok right rail, judj 2026-12-03)
	const P = 33; // frames per flight
	const glow = 0.6 + 0.4 * Math.sin(f / 4);
	return (
		<>
			{/* oblivious mascot */}
			<div style={{position: 'absolute', left: 230, top: 1000, transform: 'translate(-50%,-50%)'}}><Character mood={mood ?? 'happy'} size={360} /></div>
			{/* thought dots from his head to the brain */}
			{[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 330 + i * 55, top: 830 - i * 30, width: 22 + i * 10, height: 22 + i * 10, borderRadius: '50%', background: '#fff', border: `5px solid ${INK}`}} />)}
			<div style={{position: 'absolute', left: BX, top: BY, transform: 'translate(-50%,-50%)', filter: `drop-shadow(0 0 ${18 + 22 * glow}px ${RED})`}}><Icon name="brain" size={320} /></div>
			<div style={{position: 'absolute', left: TX, top: TY, transform: 'translate(-50%,-50%)'}}><Icon name="wastebasket" size={200} /></div>
			{items.map((icon, i) => {
				const p = ((f + (i * P) / items.length) % P) / P;
				const q = 0.25 + 0.75 * p; // cards leave from the brain's right edge
				const x = BX + (TX - BX) * q, y = BY + (TY - 60 - BY) * q - 150 * Math.sin(Math.PI * q);
				const sc = 1 - 0.45 * p;
				return (
					<div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${sc}) rotate(${-15 + 200 * p}deg)`, width: 130, height: 150, background: '#fff', border: `6px solid ${INK}`, borderRadius: 12, opacity: p > 0.88 ? (1 - p) / 0.12 : 1, filter: `grayscale(${p})`}}>
						<div style={{position: 'absolute', left: 13, top: 10}}><Icon name={icon} size={92} /></div>
					</div>
				);
			})}
			{/* progress dialog */}
			<div style={{position: 'absolute', left: 110, top: 1175, width: 860, background: '#fff', border: `8px solid ${INK}`, borderRadius: 26, boxShadow: `0 10px 0 ${INK}`, padding: '14px 26px 22px'}}>
				<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontWeight: 900, fontSize: 50, color: INK, whiteSpace: 'nowrap'}}>
					<span><span style={{color: RED}}>{f % 14 < 9 ? '● ' : '○ '}</span>{spec.label ?? 'DELETING: YOUR LIFE'}</span><span style={{color: RED}}>{pct}%</span>
				</div>
				<div style={{marginTop: 10, height: 42, borderRadius: 21, border: `6px solid ${INK}`, background: '#EEE', overflow: 'hidden'}}>
					<div style={{width: `${pct}%`, height: '100%', background: `repeating-linear-gradient(-45deg, ${RED} 0 22px, #C92B3A 22px 44px)`, backgroundPosition: `${f * 3}px 0`}} />
				</div>
			</div>
		</>
	);
};

/** 009 hook: you, frozen mid-sentence. The bubble stops on "SO THEN I—", the mascot glitches (RGB split + jumps),
 *  electric sparks crackle at his head, and a panel says YOU: OFFLINE with a missing-time counter. Full on frame 0. */
const Cutoff: React.FC<{spec: NonNullable<HookSpec['cutoff']>; mood?: Mood; f: number; t: number}> = ({spec, mood, f, t}) => {
	const glitch = f % 11 < 3; // ~2.7 small glitches per second: under the 3/s seizure-safety limit
	const dx = glitch ? 12 : 0;
	const sec = Math.floor((spec.from ?? 3) + t);
	return (
		<>
			{/* the mascot, switched off: greyed out, scanlines, frozen */}
			<div style={{position: 'absolute', left: 290 + dx, top: 960, transform: 'translate(-50%,-50%)',
				filter: `grayscale(0.85) brightness(1.05)${glitch ? ' drop-shadow(10px 0 0 rgba(239,68,82,0.7)) drop-shadow(-10px 0 0 rgba(61,190,255,0.7))' : ''}`}}>
				<Character mood={mood ?? 'shocked'} size={460} still />
				<div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(30,32,51,0.18) 0 4px, transparent 4px 12px)', mixBlendMode: 'multiply'}} />
			</div>
			{/* sparks around the head */}
			{[[120, 700, -20], [470, 680, 25], [300, 600, 0]].map(([x, y, r], i) => (
				(f + i * 4) % 20 < 12 ? <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg)`}}><Icon name="high-voltage" size={110} /></div> : null
			))}
			{/* speech bubble cut off mid-word (kept left of the TikTok right rail) */}
			<div style={{position: 'absolute', left: 470, top: 680}}>
				<div style={{position: 'relative', background: '#fff', border: `8px solid ${INK}`, borderRadius: 40, padding: '14px 30px 20px', boxShadow: `0 8px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: 60, color: INK, whiteSpace: 'nowrap'}}>
					{spec.text ?? 'SO THEN I—'}
					<svg width={70} height={60} style={{position: 'absolute', left: 20, bottom: -52}}><path d="M4 0 L66 0 L4 56 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={8} y={-8} width={56} height={10} fill="#fff" /></svg>
				</div>
			</div>
			{/* offline panel */}
			<div style={{position: 'absolute', left: 80, top: 1225, width: 800, background: INK, border: `8px solid ${INK}`, borderRadius: 26, boxShadow: `0 10px 0 #000`, padding: '12px 26px 16px'}}>
				<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 56, color: '#fff', whiteSpace: 'nowrap'}}>
					<span><span style={{color: RED}}>{f % 30 < 18 ? '● ' : '○ '}</span>{spec.label ?? 'YOU: OFFLINE'}</span>
					<span style={{color: YELLOW}}>{`0:${String(sec).padStart(2, '0')}`}</span>
				</div>
				<div style={{marginTop: 4, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#B8BBD0', letterSpacing: 1}}>MEMORY: NOT RECORDING</div>
			</div>
		</>
	);
};
