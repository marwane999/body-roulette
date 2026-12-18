// The disease roulette: a row of spotlit flasks scrolling past a target frame. Intro: lands on the pick. Outro: idles.
import React from 'react';
import {Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT, INK, RED, W, YELLOW} from './theme';
import {Icon, Sticker, usePop} from './parts';
import {Character, Mark} from './Character';

/** `rash`: draws itchy red patches over the icon (eczema, hives...) so the disease reads at a glance. */
/** `cross`: strikes the icon out (color blindness = crossed eye). */
export type RouletteItem = {label: string; icon: string; rash?: boolean; cross?: boolean; /** 013: small second icon bottom-right so the slot explains the disease (heart + zap = heart attack) */ badge?: string};
const SPACING = 330;
const ROW_Y = 860;

const ease = (x: number) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;

export type Stop = {i: number; t: number};

/** 0..1 progress for one roll: steady speed, then a smooth brake over the last ~0.7 s (or a quick roll-out + brake when the gap is short). */
function rollThenBrake(x: number, len: number, brake = 0.7): number {
	x = Math.min(1, Math.max(0, x));
	if (len <= 1) return 1 - (1 - x) ** 2.4 * (1 - 0.15 * x);
	const D = Math.min(brake, len * 0.5) / len, c = 1 / (1 - D / 2), b = 1 - D;
	return x < b ? c * x : c * b + c * (x - b) - (c * (x - b) ** 2) / (2 * D);
}

/** Slot offset (in items) at time t seconds.
 *  `stops` = items the narrator names before the landing ("Flu, asthma, migraine..."): the wheel keeps rolling, slows down
 *  and stops on each one exactly when its name is spoken. Named items sit next to each other in `items`, so between two
 *  names the wheel steps ONE slot (user rule 2026-11-28: "mono must be next to eczema", no blur lap). The opening spin is
 *  fast, with a long visible brake onto the first name; before the final pick it spins a full lap again for suspense. */
export function rouletteOffset(t: number, n: number, pick: number, landT: number, idle: boolean, stops: Stop[] = []): number {
	if (idle) return t * 1.6;
	if (!stops.length) {
		const laps = Math.max(1, Math.round(landT * 0.9));
		return (laps * n + pick) * ease(t / landT);
	}
	const HOLD = 0.12; // pause on each named item
	const keys: [number, number, number, number][] = []; // [start rolling, arrive, offset, brake seconds]
	let o = stops[0].i + Math.max(2, Math.round(stops[0].t * 1.3)) * n;
	keys.push([0, stops[0].t, o, 1.3]);
	const lapTo = (from: number, i: number, gap: number) => {
		let next = from + 1;
		while (((next % n) + n) % n !== i) next++;
		return next + (gap > 1.4 ? n : 0); // a full lap only before a long gap (the final landing); named items just step one slot
	};
	for (let k = 1; k < stops.length; k++) {
		const a = stops[k - 1].t + HOLD;
		o = lapTo(o, stops[k].i, stops[k].t - a);
		keys.push([a, stops[k].t, o, 0.7]);
	}
	const a = stops[stops.length - 1].t + HOLD;
	keys.push([a, landT, lapTo(o, pick, landT - a), 1.0]);
	let prev = 0;
	for (const [s0, s1, off, brake] of keys) {
		if (t < s0) return prev;
		if (t < s1) {
			return prev + (off - prev) * rollThenBrake((t - s0) / (s1 - s0), s1 - s0, brake);
		}
		prev = off;
	}
	return prev;
}

/** Times (s) when an item passes the centre, for tick sounds. */
export function rouletteTicks(n: number, pick: number, landT: number, idle: boolean, dur: number, stops: Stop[] = []): number[] {
	const out: number[] = [];
	let last = 0;
	for (let t = 0; t <= dur; t += 1 / 60) {
		const o = Math.floor(rouletteOffset(t, n, pick, landT, idle, stops) + 0.5);
		if (o !== last) { out.push(t); last = o; }
	}
	return out;
}

const Brackets: React.FC<{color: string; scale: number}> = ({color, scale}) => {
	const s = 150 * scale, L = 46, sw = 7;
	const c = (x: number, y: number, dx: number, dy: number) => <path d={`M${x} ${y + dy * L} L${x} ${y} L${x + dx * L} ${y}`} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="square" />;
	return (
		<svg width={W} height={600} style={{position: 'absolute', left: 0, top: ROW_Y - 300}} viewBox={`0 0 ${W} 600`}>
			<g transform={`translate(${W / 2} 300)`}>{c(-s, -s, 1, 1)}{c(s, -s, -1, 1)}{c(-s, s, 1, -1)}{c(s, s, -1, -1)}</g>
		</svg>
	);
};

const Slot: React.FC<{item: RouletteItem; x: number; focus: number; chosen: number; vivid?: boolean; lit?: boolean}> = ({item, x, focus, chosen, vivid, lit}) => {
	const sc = (0.78 + 0.22 * focus + 0.12 * chosen) * (vivid ? 1.18 : 1);
	return (
		<div style={{position: 'absolute', left: x, top: ROW_Y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: vivid ? 0.7 + 0.3 * focus : 0.35 + 0.65 * focus, filter: `grayscale(${(1 - focus) * (vivid ? 0.2 : 1)})`, width: 300, height: 440}}>
			{/* lamp + light cone */}
			<div style={{position: 'absolute', left: 120, top: -18, width: 60, height: 14, background: INK, borderRadius: 4}} />
			<div style={{position: 'absolute', left: 10, top: 0, width: 280, height: 400, clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', background: 'linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.15))', opacity: lit ? 0.3 + 0.7 * focus : 1}} />
			<div style={{position: 'absolute', left: '50%', top: 36, transform: 'translateX(-50%)', background: '#fff', border: `4px solid ${INK}`, borderRadius: 14, padding: '2px 14px 4px', fontFamily: FONT, fontWeight: 900, fontSize: 26, color: INK, whiteSpace: 'nowrap', textTransform: 'uppercase'}}>{item.label}</div>
			<div style={{position: 'absolute', left: 25, top: 110}}>
				<Icon name={item.icon} size={250} anim={chosen > 0.5 ? 'pulse' : undefined} cross={item.cross} />
				{item.badge && <div style={{position: 'absolute', left: 150, top: 145}}><Icon name={item.badge} size={120} /></div>}
				{item.rash && <svg width={250} height={250} style={{position: 'absolute', left: 0, top: 0}}>
					{[[95, 120, 22], [150, 150, 26], [118, 185, 18], [165, 100, 16], [80, 170, 14]].map(([x, y, r], i) => (
						<g key={i}><circle cx={x} cy={y} r={r} fill="#E8364B" opacity={0.75} />{[0, 1, 2].map((d) => <circle key={d} cx={x - r / 2 + d * r / 2} cy={y + (d % 2 ? -4 : 4)} r={3.5} fill="#9E1028" />)}</g>
					))}
					{[[200, 70], [210, 105], [190, 40]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l18 -10`} stroke={INK} strokeWidth={7} strokeLinecap="round" />)}
				</svg>}
			</div>
		</div>
	);
};

const usePopSafe = (f: number, d: number) => interpolate(f, [d, d + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export const Roulette: React.FC<{
	items: RouletteItem[]; pick: number; landT: number; idle?: boolean;
	title: string; badge?: string; badgeT?: number; stamp?: string; stops?: Stop[];
	/** 012: frame 0 is already full (title shown, no pop-in) and the side items keep their colour (001-004 lost viewers at 0:01 on a grey, empty frame 0). */
	vivid?: boolean;
	/** 013: French look on a dark `night` bg: reel x1.25, only the centre lamp fully lit, 70 px title, bigger mascot. (A spinning sunburst was tried and rejected by the user: noise.) */
	big?: boolean;
	/** 022: after the landing the reel pushes into the winning slot (title + mascot stay put so face/throat marks aren't pushed under the caption) (1 -> 1+landZoom over 1.3 s) so the reveal hold isn't static. */
	landZoom?: number;
	/** 022: body marks the shocked mascot gets on the landing (e.g. ['choke'] for EoE: foreshadows the symptom). */
	landMarks?: Mark[];
}> = ({items, pick, landT, idle = false, title, badge, badgeT = 0, stamp, stops = [], vivid, big: big0, landZoom = 0, landMarks}) => {
	const big = !!big0 && !idle;
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = f / fps;
	const n = items.length;
	const off = rouletteOffset(t, n, pick, landT, idle, stops);
	const landed = !idle && t >= landT;
	const chosen = landed ? interpolate(t - landT, [0, 0.25], [0, 1], {extrapolateRight: 'clamp'}) : 0;
	const titleP0 = usePop(0, 12);
	const titleP = vivid ? 1 : titleP0;
	const badgeP = usePop(badgeT * fps, 10);
	const push = landed && landZoom ? 1 + landZoom * Easing.inOut(Easing.cubic)(Math.min(1, (t - landT) / 1.3)) : 1;
	return (
		<>
			{badge && t >= badgeT && (
				<div style={{position: 'absolute', left: '50%', top: big ? 250 : 470, zIndex: 3, transform: `translate(-50%,-50%) scale(${badgeP})`, background: INK, color: YELLOW, fontFamily: FONT, fontWeight: 900, fontSize: 60, padding: '2px 28px 8px', borderRadius: 16, boxShadow: '0 7px 0 #0b0c16'}}>{badge}</div>
			)}
			{/* outro (idle): the end card's only job is the ask, so it is big + a type-in line (judj 2026-12-03: 48 px read as a footnote) */}
			<div style={{position: 'absolute', left: '50%', top: idle ? 430 : big ? 385 : 575, zIndex: 3, transform: `translate(-50%,-50%) scale(${titleP}) rotate(${idle ? -3 : 0}deg)`, background: idle ? YELLOW : '#fff', border: `${idle ? 8 : 6}px solid ${INK}`, borderRadius: 18, boxShadow: `0 ${idle ? 10 : 7}px 0 ${INK}`, padding: idle ? '10px 44px 16px' : '6px 30px 10px', fontFamily: FONT, fontWeight: 900, fontSize: idle ? 100 : big ? 70 : 48, color: INK, whiteSpace: 'nowrap'}}>{title}</div>
			{idle && <div style={{position: 'absolute', left: '50%', top: 1130, transform: `translate(-50%,-50%) scale(${usePopSafe(f, 8)})`, background: INK, color: '#fff', borderRadius: 18, boxShadow: '0 7px 0 #0b0c16', padding: '8px 30px 12px', fontFamily: FONT, fontWeight: 900, fontSize: 56, whiteSpace: 'nowrap'}}>COMMENT A <span style={{color: YELLOW}}>DISEASE</span></div>}
			<div style={{position: 'absolute', inset: 0, transform: big || push !== 1 ? `scale(${(big ? 1.25 : 1) * push})` : undefined, transformOrigin: `${W / 2}px ${ROW_Y}px`}}>
			{items.flatMap((it, i) => {
				let d = (((i - off) % n) + n) % n;
				if (d > n / 2) d -= n;
				if (Math.abs(d) > 2.2) return [];
				const focus = Math.max(0, 1 - Math.abs(d));
				return [<Slot key={i} item={it} x={W / 2 + d * SPACING * (vivid && !idle ? 1.12 : 1)} focus={focus} chosen={Math.abs(d) < 0.5 ? chosen : 0} vivid={vivid} lit={big} />];
			})}
			<Brackets color={landed ? RED : INK} scale={(1 + 0.08 * chosen) * (vivid && !idle ? 1.18 : 1)} />
			</div>
			{vivid && !idle && <div style={{position: 'absolute', left: '50%', top: big ? 1245 : 1210, transform: `translate(-50%,-50%) translateY(${landed ? -14 * Math.max(0, 1 - (t - landT) * 4) : Math.sin(f / 5) * 5}px)`}}><Character mood={landed ? 'shocked' : 'worried'} sweat={!landed} marks={landed ? landMarks : undefined} size={big ? 330 : 290} /></div>}
			{!idle && stamp && <Sequence from={Math.round(landT * fps)} layout="none"><Sticker s={{text: stamp, style: 'red', big: true, x: 0.5, y: vivid ? 0.3 : 0.6, rot: -4}} /></Sequence>}
		</>
	);
};
