// Building blocks of the format: background, pop-in, icon, sticker, clock badge, captions, day bar, gauge, people grid.
import React from 'react';
import {AbsoluteFill, Img, interpolate, interpolateColors, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BG, FONT, GREEN, INK, RED, STICKER, W, Y, YELLOW} from './theme';
import {Character, Mood} from './Character';
import {Chunk, dayFraction} from './timing';

/** Pastel gradient that cross-fades from the previous beat's colour, with drifting sparkles. */
export const Background: React.FC<{from: string; to: string; switchFrame: number}> = ({from, to, switchFrame}) => {
	const f = useCurrentFrame();
	const k = interpolate(f, [switchFrame, switchFrame + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const a = BG[from] ?? BG.blue, b = BG[to] ?? BG.blue;
	const top = interpolateColors(k, [0, 1], [a[0], b[0]]);
	const bot = interpolateColors(k, [0, 1], [a[1], b[1]]);
	return (
		<AbsoluteFill style={{background: `linear-gradient(180deg, ${top} 0%, ${bot} 100%)`}}>
			<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 55%)'}} />
			{new Array(22).fill(0).map((_, i) => {
				const x = random(`x${i}`) * W, y0 = random(`y${i}`) * 1920;
				const y = (y0 - f * (0.4 + random(`s${i}`) * 0.6) + 1920) % 1920;
				const plus = i % 3 === 0;
				const o = 0.5 + 0.5 * Math.sin(f / 12 + i);
				return plus ? (
					<div key={i} style={{position: 'absolute', left: x, top: y, color: '#fff', fontSize: 34, fontWeight: 700, opacity: o * 0.8, fontFamily: FONT}}>+</div>
				) : (
					<div key={i} style={{position: 'absolute', left: x, top: y, width: 9, height: 9, borderRadius: 9, border: '2px solid #fff', opacity: o * 0.6}} />
				);
			})}
		</AbsoluteFill>
	);
};

/** Springy scale-in starting at `delay` frames (relative to the parent Sequence). */
export const usePop = (delay = 0, damping = 11) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: f - delay, fps, config: {damping, mass: 0.6, stiffness: 170}});
};

export type Anim = 'pulse' | 'shake' | 'float' | 'spin' | 'beat' | 'none';
const animStyle = (anim: Anim | undefined, f: number): string => {
	switch (anim) {
		case 'pulse': return `scale(${1 + Math.sin(f / 5) * 0.05})`;
		case 'beat': return `scale(${1 + Math.max(0, Math.sin(f / 4)) ** 8 * 0.12})`;
		case 'shake': return `translate(${Math.sin(f * 2.1) * 7}px, ${Math.cos(f * 1.7) * 4}px)`;
		case 'spin': return `rotate(${f * 4}deg)`;
		case 'float': return `translateY(${Math.sin(f / 10) * 12}px)`;
		default: return '';
	}
};

/** A flat icon from public/icons/<name>.svg with the channel's dark outline. */
export const Icon: React.FC<{name: string; size?: number; anim?: Anim; cross?: boolean; style?: React.CSSProperties}> = ({name, size = 200, anim, cross, style}) => {
	const f = useCurrentFrame();
	const o = Math.max(3, size / 45);
	const outline = [`${o}px 0`, `-${o}px 0`, `0 ${o}px`, `0 -${o}px`].map((d) => `drop-shadow(${d} 0 ${INK})`).join(' ');
	return (
		<div style={{width: size, height: size, position: 'relative', transform: animStyle(anim, f), ...style}}>
			<Img src={staticFile(`icons/${name}.svg`)} style={{width: '100%', height: '100%', filter: outline}} />
			{cross && <CrossMark size={size} />}
		</div>
	);
};

export const CrossMark: React.FC<{size: number}> = ({size}) => {
	const p = usePop(4);
	return (
		<svg viewBox="0 0 100 100" width={size} height={size} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
			<path d="M15 15 L85 85 M85 15 L15 85" stroke={RED} strokeWidth={13} strokeLinecap="round" strokeDasharray={100} strokeDashoffset={100 * (1 - p)} pathLength={100} />
		</svg>
	);
};

export type StickerSpec = {text: string; style?: keyof typeof STICKER; x?: number; y?: number; rot?: number; big?: boolean; at?: string | number; sfx?: string; fs?: number};

/** Rotated tag. x/y are fractions of the frame (centre of the tag). */
export const Sticker: React.FC<{s: StickerSpec}> = ({s}) => {
	const p = usePop(0, 9);
	const c = STICKER[s.style ?? 'white'];
	const fs = s.fs ?? (s.big ? 74 : 40); // fs: mid size for long hedges that must stay readable (judj 2026-12-03)
	return (
		<div style={{position: 'absolute', left: (s.x ?? 0.5) * W, top: (s.y ?? 0.3) * 1920, transform: `translate(-50%,-50%) rotate(${s.rot ?? -3}deg) scale(${p * (s.big ? 1 : 1)})`}}>
			<div style={{
				background: c.bg, color: c.fg, fontFamily: FONT, fontWeight: 900, fontSize: fs, letterSpacing: 0.5, lineHeight: 1.05,
				padding: s.big ? '10px 30px 14px' : '8px 22px 10px', borderRadius: s.big ? 18 : 14, border: `5px solid ${INK}`,
				boxShadow: `0 7px 0 ${INK}`, textTransform: 'uppercase', whiteSpace: 'nowrap', textAlign: 'center',
			}}>{s.text}</div>
		</div>
	);
};

/** The dark clock badge ("7:00 AM"). */
export const Clock: React.FC<{text: string}> = ({text}) => {
	const p = usePop(0, 10);
	return (
		<div style={{position: 'absolute', top: Y.clock, left: '50%', transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * p})`}}>
			<div style={{background: INK, color: YELLOW, fontFamily: FONT, fontWeight: 900, fontSize: 66, padding: '4px 30px 8px', borderRadius: 18, boxShadow: '0 7px 0 #0b0c16', whiteSpace: 'nowrap'}}>{text}</div>
		</div>
	);
};

/** Sun -> moon progress bar across the top. `clock` is the current beat's time, `prev` the previous one. */
export const DayBar: React.FC<{clock: string; prev?: string; show: number}> = ({clock, prev, show}) => {
	const f = useCurrentFrame();
	const k = interpolate(f, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
	const a = prev ? dayFraction(prev) : dayFraction(clock);
	const v = a + (dayFraction(clock) - a) * (1 - (1 - k) ** 3);
	const night = v > 0.72;
	const w = 720, x0 = (W - w) / 2;
	return (
		<div style={{position: 'absolute', left: x0, top: Y.dayBar - 22, width: w, height: 44, opacity: show}}>
			<div style={{position: 'absolute', inset: 0, background: '#fff', border: `5px solid ${INK}`, borderRadius: 30}} />
			<div style={{position: 'absolute', left: 6, top: 6, bottom: 6, width: Math.max(20, (w - 12) * v), borderRadius: 20, background: night ? '#7B6CF6' : '#FFC23D'}} />
			<div style={{position: 'absolute', left: (w - 12) * v - 10, top: -20, fontSize: 64, lineHeight: 1}}>
				<Icon name={night ? 'crescent-moon' : 'sun'} size={76} />
			</div>
		</div>
	);
};

/** Status card under the character (ENERGY, FEVER, PAIN ...). Bar animates from `from` to `to` (0..1). */
/** `instant`: fully visible on frame 0 (hook) and drains over ~2 s instead of popping in. */
/** from/to are 0..1. `color: "auto"` (010) = the bar shifts green → yellow → red as it empties; `dur` = frames to drain (default 24). */
export const Gauge: React.FC<{label: string; icon?: string; from?: number; to: number; color?: string; y?: number; instant?: boolean; dur?: number}> = ({label, icon, from, to, color, y = 0.6, instant, dur = 24}) => {
	const f = useCurrentFrame();
	const pop = usePop(2);
	const p = instant ? 1 : pop;
	const v = interpolate(f, instant ? [0, 60] : [6, 6 + dur], [from ?? to, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const col = color === 'auto' ? interpolateColors(v, [0, 0.45, 1], [RED, '#F5B82E', GREEN]) : color ?? (to < 0.35 ? RED : to > 0.7 && label.match(/energy|sleep|oxygen/i) ? GREEN : RED);
	return (
		<div style={{position: 'absolute', left: '50%', top: y * 1920, transform: `translate(-50%,-50%) scale(${p})`, width: 600, height: 116, background: '#fff', border: `6px solid ${INK}`, borderRadius: 26, boxShadow: `0 8px 0 ${INK}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px'}}>
			{icon && <Icon name={icon} size={72} />}
			<div style={{flex: 1}}>
				<div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: INK, textTransform: 'uppercase', marginBottom: 4}}>{label}</div>
				<div style={{height: 30, background: '#E3E7EF', borderRadius: 16, overflow: 'hidden'}}>
					<div style={{width: `${Math.min(1, Math.max(0, v)) * 100}%`, height: '100%', background: col, borderRadius: 16}} />
				</div>
			</div>
		</div>
	);
};

/** n small people, the first `hit` in red: for "1 in 4 Americans" type stats. */
/** size = person px (default 170, 130 past 5 cols); hitMood = face of the highlighted ones (default worried; happy for good news). */
/** `icon` (010): draw this icon instead of the mascot (e.g. `woman` for a women-only stat). */
/** settled (014 cold open): everyone is on screen at frame 0 in colour, then the others fade to grey (0.15-0.5 s) and the
 *  hit one pulses: a 1-in-N reveal with motion from the first frames instead of an empty pop-in. */
export const People: React.FC<{n: number; hit: number; cols?: number; size?: number; hitMood?: Mood; stagger?: number; glow?: boolean; icon?: string; settled?: boolean}> = ({n, hit, cols = 5, size: sz, hitMood = 'worried', stagger = 2, glow, icon, settled}) => {
	const f = useCurrentFrame();
	const g = settled ? interpolate(f, [4, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
	const beat = settled ? 1 + 0.05 * Math.sin(f / 6) : 1;
	const size = sz ?? (cols > 5 ? 130 : 170);
	return (
		<div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: size < 100 ? 4 : 10, justifyContent: 'center'}}>
			{new Array(n).fill(0).map((_, i) => {
				const p = settled ? (i < hit ? beat : 1) : spring({frame: f - i * stagger, fps: 30, config: {damping: 12}});
				return (
					<div key={i} style={{transform: `scale(${p * (glow && i < hit ? 1 + 0.35 * g : 1)})`, zIndex: i < hit ? 2 : 1, position: 'relative', borderRadius: '50%', background: glow && i < hit ? 'rgba(239,68,82,0.35)' : undefined, boxShadow: glow && i < hit ? '0 0 0 6px #EF4452, 0 0 24px #EF4452' : undefined, filter: i < hit ? 'none' : `grayscale(${g}) opacity(${1 - 0.45 * g})`}}>
						{icon ? <Icon name={icon} size={size} /> : <Character size={size} mood={i < hit ? hitMood : 'neutral'} still />}
					</div>
				);
			})}
		</div>
	);
};

/** Captions: dark pill, the word being spoken in yellow. */
export const Captions: React.FC<{chunks: Chunk[]; t: number}> = ({chunks, t}) => {
	const lastC = chunks.at(-1);
	// the last caption clears 0.4 s after the voice ends, so a silent end card is not covered by a stale word (judj 2026-12-03)
	const c = chunks.find((x) => t >= x.start && t < x.end) ?? (lastC && t >= lastC.start && t < lastC.end + 0.4 ? lastC : undefined);
	if (!c) return null;
	const age = (t - c.start) * 30;
	const s = interpolate(age, [0, 4], [0.86, 1], {extrapolateRight: 'clamp'});
	return (
		<div style={{position: 'absolute', top: Y.caption, left: '50%', transform: `translate(-50%,-50%) scale(${s})`}}>
			<div style={{background: INK, borderRadius: 20, padding: '10px 30px 14px', boxShadow: '0 8px 0 #0b0c16', fontFamily: FONT, fontWeight: 900, fontSize: 62, whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: 0.5}}>
				{c.words.map((w, i) => {
					const on = t >= w.start && (i === c.words.length - 1 || t < c.words[i + 1].start);
					return <span key={i} style={{color: on ? YELLOW : '#fff'}}>{(i ? ' ' : '') + w.word.replace(/[.,!?;:"]+$/g, '').replace(/^([ap])\.m$/i, '$1M')}</span>;
				})}
			</div>
		</div>
	);
};

export {Character};
export type {Mood};
