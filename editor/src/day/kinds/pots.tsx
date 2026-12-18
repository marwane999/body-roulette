// New explain kinds for 018 POTS. Helpers come from ../Explain (exported there). Register each kind in the map below.
// NOTE: Explain.tsx imports this file first (circular import), so never USE an imported helper at module top level,
// only inside components.
//   stand     – bedroom (Bedroom + Blanket): YOU sit up in bed and rise on cue `up`; a heart-rate card top-right counts
//               `from` → `to` BPM from cue `race` (+ a red `tag`, default "+30 BPM", on cue `tag`); the room goes dark
//               around you (radial vignette clipped to the scene frame) on cue `black`. opts: blackout (cold open: already
//               rising + vignette closing from frame 0, breathing < 1/s), slow (tomorrow: slow rise, happy, small BPM rise,
//               no tag unless `tag` given), mood, from, to, tag, dim (vignette level after rising, 0..1), card (false hides it)
//   watch     – close-up of a wrist with a smartwatch: heart icon beating, BPM number counting `from` → `to` (cue `count`)
//               and a rising trace; cue `jump` = red `tag` ("+30 BPM"); LYING / STANDING chips under the watch
//   squeeze   – two leg vessels side by side: NORMAL (walls squeeze ~1/s, cells pushed UP to the heart) vs POTS (walls stay
//               wide, cells drift DOWN and pile at the bottom). cue `fail` = red `label` tag on the POTS vessel ("TOO LOOSE")
//   pool      – standing body (x-ray style) with a heart and two vessel loops, blood cells circulating. cues: pool (cells sink
//               and pile into the legs, legs fill red → purple from the feet up, gravity arrow + BLOOD SINKS tag), sand (an
//               hourglass appears beside the body, sand falling), sprint (heart beats faster, ≤ 2.4/s, + HEART SPRINTS tag,
//               cells race up). opts: pooled (already pooled + hourglass), zoom (camera pushed in on the chest), label
//   hotshower – tiled shower, hot water, heavy steam, thermometer. cue `hot` = red HOT tag; cue `sit` = YOU slide down to sit
//               on the shower floor, dizzy (orbiting stars). opts: mood, hotLabel
//   legs      – close-up of two legs from the knee down on a bathroom floor. cue `purple` = the colour creeps up from the feet,
//               red → purple, mottled, + `label` tag (default BLOOD POOLING). opts: purple (already coloured)
//   fog       – office: window, wall clock at noon, desk, a big monitor with an email whose reading line sweeps; YOU at the
//               desk with grey fog clouds drifting around your head; a READ 1x → 2x → 3x counter. cues: r2, r3 (auto at
//               1/3 and 2/3 of the beat when not given). opts: mood, label (fog tag, default BRAIN FOG), subject
//   years     – a DIAGNOSIS card reading `wrong` ("ANXIETY") gets a red strike on cue `not` (default frame 3); below, a desk
//               calendar flips months (≤ 3 flips/s, counter climbs); cue `years` = `tag` ("MONTHS → YEARS"). opts: wrong, tag
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import type {P} from '../Explain';
import {At, Bedroom, Blanket, Cell, Frame, FullSvg, NEVER, PX0, PX1, PY0, PY1, Tag, inOut, ramp, useSpring} from '../Explain';
import {Character, Mood} from '../Character';
import {Icon} from '../parts';
import {FONT, GREEN, INK, RED, YELLOW} from '../theme';

const TAU = Math.PI * 2;
/** Clips its children to the 011 scene frame (so a sitting character's body is cut at the frame edge). */
const FrameClip: React.FC<{children: React.ReactNode}> = ({children}) => (
	<div style={{position: 'absolute', inset: 0, clipPath: `inset(${PY0}px ${1080 - PX1}px ${1920 - PY1}px ${PX0}px round 34px)`}}>{children}</div>
);
/** Vision closing in: dark radial vignette clipped to the scene frame. k = 0 (clear) .. 1 (almost black). Breathes < 1/s. */
const Vignette: React.FC<{k: number; f: number; cy?: number}> = ({k, f, cy = 820}) => {
	if (k <= 0.01) return null;
	const br = Math.sin((f / 30) * TAU * 0.7) * 18 * k;
	const inner = 540 - 460 * k + br;
	const a = Math.min(0.97, 0.2 + k * 0.9);
	return <div style={{position: 'absolute', left: PX0, top: PY0, width: PX1 - PX0, height: PY1 - PY0, borderRadius: 34, overflow: 'hidden',
		background: `radial-gradient(circle at 50% ${cy - PY0}px, rgba(8,6,20,0) ${inner}px, rgba(8,6,20,${a}) ${inner + 230}px)`}} />;
};
/** Little yellow stars orbiting a head (dizzy). ~0.6 turns/s. */
const Dizzy: React.FC<{x: number; y: number; f: number; o?: number; rx?: number}> = ({x, y, f, o = 1, rx = 130}) => (
	<FullSvg>{[0, 1, 2].map((i) => {
		const a = (f / 30) * TAU * 0.6 + (i * TAU) / 3;
		const sx = x + Math.cos(a) * rx, sy = y + Math.sin(a) * rx * 0.28;
		const s = 0.75 + 0.25 * Math.sin(a);
		return <path key={i} transform={`translate(${sx} ${sy}) scale(${s})`} d="M0 -26 L8 -8 L27 -8 L12 4 L17 24 L0 12 L-17 24 L-12 4 L-27 -8 L-8 -8 Z" fill={YELLOW} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={o} />;
	})}</FullSvg>
);
/** Heart scale pulse at `hz` beats per second (kept ≤ 2.5). */
const beatAt = (f: number, hz: number, amp = 0.14) => 1 + amp * Math.max(0, Math.sin((f / 30) * TAU * Math.min(2.5, hz)));

// ── stand ─────────────────────────────────────────────────────────────────────────────────────────
const Stand: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const slow = !!v.slow, blackout = !!v.blackout;
	const tUp = blackout ? -100 : cue('up', 8);
	const riseDur = slow ? 45 : 12;
	const tRace = blackout ? -100 : cue('race', tUp + riseDur);
	const tBlack = cue('black', blackout ? 60 : NEVER);
	const tTag = cue('tag', tRace + 24);
	const tagP = useSpring(tTag, 9), cardP = useSpring(blackout ? -100 : 2, 12);
	const rise = blackout ? 0.6 + 0.4 * inOut(ramp(f, 0, 12)) : inOut(ramp(f, tUp, tUp + riseDur));
	const from = Number(v.from ?? 72), to = Number(v.to ?? (slow ? 84 : 104));
	const cnt = blackout ? 0.75 + 0.25 * ramp(f, 0, 40) : ramp(f, tRace, tRace + 30);
	const bpm = Math.round(from + (to - from) * cnt);
	const hz = 1.2 + (slow ? 0.3 : 1.2) * cnt;
	const dim = Number(v.dim ?? (slow ? 0.1 : 0.3));
	let k = blackout ? 0.74 + 0.2 * inOut(ramp(f, 0, tBlack)) : dim * ramp(f, tUp + riseDur * 0.5, tUp + riseDur + 20);
	if (!blackout && f >= tBlack) k = Math.max(k, (slow ? 0.5 : 0.88) * inOut(ramp(f, tBlack, tBlack + 18)));
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const y = 905 - 95 * rise;
	const sway = slow ? Math.sin(f / 14) * 1.5 : rise * 4 * Math.sin(f / 9);
	const mood: Mood = (v.mood as Mood) ?? (slow ? 'happy' : rise < 0.3 ? 'sleepy' : k > 0.6 ? 'shocked' : 'worried');
	const tag = (v.tag as string | undefined) ?? (slow ? undefined : '+30 BPM');
	const dizzyO = slow ? 0 : ramp(rise, 0.5, 1);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 58%'}}>
			<FullSvg><Bedroom id={`bedstand${slow ? 's' : blackout ? 'b' : ''}`} f={f} /></FullSvg>
			<FrameClip>
				<At x={540} y={y} style={{transform: `translate(-50%,-50%) rotate(${sway}deg)`, transformOrigin: '50% 90%'}}><Character mood={mood} sweat={!slow && rise > 0.5} size={400} /></At>
				<div style={{position: 'absolute', inset: 0, transform: `translateY(${28 * rise}px)`}}><Blanket /></div>
			</FrameClip>
			<Vignette k={k} f={f} cy={y - 20} />
			{dizzyO > 0 && <Dizzy x={540} y={y - 230} f={f} o={dizzyO} />}
			{v.card !== false && <At x={765} y={530} s={cardP}>
				<div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#fff', border: `7px solid ${INK}`, borderRadius: 28, padding: '8px 22px 10px 14px', boxShadow: `0 7px 0 ${INK}`}}>
					<div style={{transform: `scale(${beatAt(f, hz)})`}}><Icon name="anatomical-heart" size={70} /></div>
					<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 66, lineHeight: 1, color: bpm >= 100 ? RED : INK, width: 116, textAlign: 'right'}}>{bpm}</div>
					<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 28, color: INK, opacity: 0.7}}>BPM</div>
				</div>
			</At>}
			{!!tag && !blackout && f >= tTag && <Tag x={765} y={645} text={tag} bg={slow ? GREEN : RED} fg="#fff" size={46} s={tagP} rot={-4} />}
		</div>
	);
};

// ── watch ─────────────────────────────────────────────────────────────────────────────────────────
const Watch: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tC = cue('count', 2), tJ = cue('jump', tC + 36);
	const jP = useSpring(tJ, 9), c1 = useSpring(4), c2 = useSpring(tC + 20);
	const from = Number(v.from ?? 72), to = Number(v.to ?? 104);
	const cnt = inOut(ramp(f, tC, tC + 36));
	const bpm = Math.round(from + (to - from) * cnt);
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const WX = 560, WY = 800; // watch centre
	// trace: last 40 samples of the heart rate, drawn left → right on the screen
	const pts = Array.from({length: 40}, (_, i) => {
		const ff = f - (39 - i) * 2;
		const c = inOut(ramp(ff, tC, tC + 36));
		const yy = 940 - 70 * c + Math.sin(ff * 0.9) * 5;
		return `${WX - 120 + i * 6.2},${yy}`;
	}).join(' ');
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '52% 52%'}}>
			<FullSvg>
				<Frame id="watchwall" fill="#FDE3C2">
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={260} fill="#FFD9A0" opacity={0.5} />
					{Array.from({length: 7}, (_, i) => <circle key={i} cx={PX0 + 60 + i * 130} cy={PY0 + 90 + (i % 2) * 60} r={10} fill="#F6B36B" opacity={0.6} />)}
					<rect x={PX0} y={1150} width={PX1 - PX0} height={130} fill="#D9A877" />
					{/* forearm from the left: hoodie sleeve + skin + hand (clipped by the frame) */}
					<rect x={40} y={720} width={320} height={200} rx={60} fill="#2453C9" stroke={INK} strokeWidth={8} />
					<path d="M330 735 L900 755 Q1000 760 1010 820 Q1000 880 900 885 L330 905 Z" fill="#F6C7A0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
					<path d="M300 730 L320 900" stroke="#1B3E9C" strokeWidth={10} />
				</Frame>
				{/* strap */}
				<rect x={WX - 95} y={640} width={190} height={360} rx={30} fill="#3A3F57" stroke={INK} strokeWidth={7} />
				{/* case + screen */}
				<rect x={WX - 165} y={WY - 190} width={330} height={380} rx={70} fill="#5B6178" stroke={INK} strokeWidth={9} />
				<rect x={WX - 140} y={WY - 165} width={280} height={330} rx={52} fill="#0E1020" />
				<rect x={WX + 160} y={WY - 70} width={22} height={70} rx={8} fill="#9AA3B8" stroke={INK} strokeWidth={5} />
				<polyline points={pts} fill="none" stroke={RED} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
				<line x1={WX - 120} y1={952} x2={WX + 120} y2={952} stroke="#3A3F57" strokeWidth={3} />
			</FullSvg>
			<At x={WX - 85} y={WY - 128} s={beatAt(f, 1.2 + 1.2 * cnt, 0.16)}><Icon name="anatomical-heart" size={58} /></At>
			<div style={{position: 'absolute', left: WX - 30, top: WY - 148, width: 150, textAlign: 'right', fontFamily: FONT, fontWeight: 900, fontSize: 30, color: '#9AA3B8'}}>BPM</div>
			<div style={{position: 'absolute', left: WX - 140, top: WY - 92, width: 280, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 124, lineHeight: 1, color: bpm >= 100 ? '#FF5A6A' : '#fff'}}>{bpm}</div>
			<Tag x={330} y={1080} text={`lying ${from}`} bg="#fff" size={40} s={c1} rot={-3} />
			{f >= tC + 20 && <Tag x={770} y={1080} text={`standing ${to}`} bg={YELLOW} size={40} s={c2} rot={3} />}
			{f >= tJ && <Tag x={560} y={520} text={(v.tag as string) ?? '+30 BPM'} bg={RED} fg="#fff" size={72} s={jP} rot={-4} />}
		</div>
	);
};

// ── squeeze ───────────────────────────────────────────────────────────────────────────────────────
const Squeeze: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tF = cue('fail', 8);
	const fP = useSpring(tF, 9), lP = useSpring(2);
	const zk = 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur)));
	const sq = 0.5 + 0.5 * Math.sin((f / 30) * TAU * 0.9); // normal vessel squeezes ~0.9/s
	const T0 = 560, T1 = 1140; // tube top/bottom
	const wN = 150 - 50 * sq, wP = 200;
	const AX = 330, BX = 750;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 55%'}}>
			<FullSvg>
				<Frame id="squeeze" fill="#FFF1F3">
					{Array.from({length: 9}, (_, i) => <circle key={i} cx={PX0 + 50 + random(`sq${i}`) * 760} cy={PY0 + 60 + random(`sqy${i}`) * 760} r={30 + random(`sqr${i}`) * 30} fill="#FFD9E0" opacity={0.6} />)}
					<line x1={540} y1={PY0 + 30} x2={540} y2={PY1 - 30} stroke="#F2B8C3" strokeWidth={6} strokeDasharray="20 18" />
				</Frame>
				{/* NORMAL: squeezing walls, cells pushed up */}
				<rect x={AX - wN / 2 - 26} y={T0} width={wN + 52} height={T1 - T0} rx={40} fill="#F28C9C" stroke={INK} strokeWidth={8} />
				<rect x={AX - wN / 2} y={T0 + 10} width={wN} height={T1 - T0 - 20} rx={30} fill="#FFD0D6" />
				{[0, 1].map((d) => <path key={d} d={`M${AX + (d ? 1 : -1) * (wN / 2 + 26) + (d ? 18 : -18)} ${700} l${d ? 22 : -22} 0 M${AX + (d ? 1 : -1) * (wN / 2 + 26) + (d ? 18 : -18)} ${980} l${d ? 22 : -22} 0`} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.3 + 0.7 * sq} />)}
				{Array.from({length: 6}, (_, i) => <Cell key={`a${i}`} x={AX + (i % 2 ? 12 : -12)} y={T1 - 40 - ((f * 4.2 + i * 96) % (T1 - T0 - 80))} />)}
				{/* POTS: wide, loose walls, cells drifting down and piling */}
				<rect x={BX - wP / 2 - 18} y={T0} width={wP + 36} height={T1 - T0} rx={40} fill="#F28C9C" stroke={INK} strokeWidth={8} />
				<rect x={BX - wP / 2} y={T0 + 10} width={wP} height={T1 - T0 - 20} rx={30} fill="#FFD0D6" />
				{Array.from({length: 8}, (_, i) => {
					const slot = 7 - i;
					const sy = T1 - 45 - Math.floor(slot / 2) * 40, sx = BX + (slot % 2 ? 40 : -40);
					const y0 = T0 + 50 + i * 62;
					const yy = Math.min(sy, y0 + f * 2.6);
					const xx = BX + (i % 2 ? 30 : -30) + (sx - BX - (i % 2 ? 30 : -30)) * ramp(yy, sy - 40, sy);
					return <Cell key={`b${i}`} x={xx} y={yy} />;
				})}
				{/* arrows: up (normal) / down (POTS) */}
				<path d={`M${AX + 130} 980 L${AX + 130} 720 M${AX + 105} 750 L${AX + 130} 715 L${AX + 155} 750`} fill="none" stroke={GREEN} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
				<path d={`M${BX - 165} 720 L${BX - 165} 980 M${BX - 190} 950 L${BX - 165} 985 L${BX - 140} 950`} fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
			</FullSvg>
			<At x={AX} y={500}><Icon name="anatomical-heart" size={90} /></At>
			<At x={BX} y={500}><Icon name="anatomical-heart" size={90} /></At>
			<Tag x={AX} y={1205} text="normal" bg={GREEN} fg="#fff" size={44} s={lP} rot={-3} />
			<Tag x={BX} y={1205} text="pots" bg={RED} fg="#fff" size={44} s={lP} rot={3} />
			{f >= tF && <Tag x={BX} y={840} text={(v.label as string) ?? 'too loose'} bg={YELLOW} size={50} s={fP} rot={-6} />}
		</div>
	);
};

// ── pool ──────────────────────────────────────────────────────────────────────────────────────────
// two vessel loops: down the leg (artery, outer) and back up (vein, inner)
const LOOPS: [number, number][][] = [
	[[430, 650], [405, 880], [395, 1210], [372, 1210], [372, 880], [420, 690]],
	[[450, 650], [475, 880], [485, 1210], [508, 1210], [508, 880], [460, 690]],
];
const loopLen = (L: [number, number][]) => L.reduce((s, p, i) => s + Math.hypot(L[(i + 1) % L.length][0] - p[0], L[(i + 1) % L.length][1] - p[1]), 0);
const onLoop = (L: [number, number][], k: number): [number, number] => {
	let d = (((k % 1) + 1) % 1) * loopLen(L);
	for (let i = 0; i < L.length; i++) {
		const a = L[i], b = L[(i + 1) % L.length];
		const s = Math.hypot(b[0] - a[0], b[1] - a[1]);
		if (d <= s) return [a[0] + ((b[0] - a[0]) * d) / s, a[1] + ((b[1] - a[1]) * d) / s];
		d -= s;
	}
	return L[0];
};
const BodyCell: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}><circle r={17} fill="#E8364B" stroke={INK} strokeWidth={4} /><circle r={7} fill="#B71F33" /></g>
);
const Hourglass: React.FC<{x: number; y: number; k: number; f: number; s: number}> = ({x, y, k, f, s}) => {
	const top = 1 - k; // sand left in the top bulb
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<rect x={-150} y={-215} width={300} height={34} rx={12} fill="#B27A4A" stroke={INK} strokeWidth={7} />
			<rect x={-150} y={181} width={300} height={34} rx={12} fill="#B27A4A" stroke={INK} strokeWidth={7} />
			<path d="M-115 -181 L115 -181 Q115 -60 14 -4 L14 4 Q115 60 115 181 L-115 181 Q-115 60 -14 4 L-14 -4 Q-115 -60 -115 -181 Z" fill="#DDF1FF" fillOpacity={0.7} stroke={INK} strokeWidth={7} />
			{/* top sand (shrinks down toward the neck) */}
			<path d={`M${-100 * top} ${-10 - 150 * top} L${100 * top} ${-10 - 150 * top} L10 -6 L-10 -6 Z`} fill="#E8B04B" opacity={top > 0.02 ? 1 : 0} />
			{/* stream */}
			{top > 0.02 && <line x1={0} y1={-4} x2={0} y2={175} stroke="#E8B04B" strokeWidth={7} strokeDasharray="10 8" strokeDashoffset={-f * 3} />}
			{/* bottom pile */}
			<path d={`M-108 176 Q0 ${176 - 160 * k} 108 176 Z`} fill="#E8B04B" stroke="#C98A2B" strokeWidth={4} />
		</g>
	);
};
const Pool: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const pre = !!v.pooled;
	const tP = pre ? -100 : cue('pool', NEVER), tS = pre ? -100 : cue('sand', NEVER), tR = cue('sprint', NEVER);
	const pP = useSpring(tP, 9), sP = useSpring(tS, 10), rP = useSpring(tR, 9), lP = useSpring(2);
	const pool = pre ? 1 : inOut(ramp(f, tP, tP + 40));
	const sand = pre ? 0.55 + 0.45 * ramp(f, 0, 120) : ramp(f, tS, tS + 120);
	const sprint = f >= tR ? ramp(f, tR, tR + 10) : 0;
	const hz = 1.1 + 1.3 * sprint;
	const zoom = !!v.zoom;
	const zk = zoom ? 1.35 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur))) : 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const LEG = '#CFE3FF';
	const fillTop = 1240 - 330 * pool; // purple/red overlay rises from the feet
	const N = 9;
	const cells: [number, number][] = [];
	LOOPS.forEach((L, li) => {
		for (let i = 0; i < N; i++) {
			const speed = 0.011 * (1 + 1.4 * sprint);
			const pos = onLoop(L, i / N + f * speed + li * 0.05);
			const keep = i % 3 === 0; // a few cells keep circulating
			if (keep || pool <= 0) { cells.push(pos); continue; }
			const px = (li ? 455 : 395) + (random(`pl${li}${i}`) - 0.5) * 56, py = 1200 - random(`pyy${li}${i}`) * 230 * (0.4 + 0.6 * (i / N));
			const q = Math.min(1, pool * (1.2 - 0.2 * (i / N)));
			cells.push([pos[0] + (px - pos[0]) * q, pos[1] + (py - pos[1]) * q]);
		}
	});
	const room = (
		<FullSvg>
			<Frame id={`pool${zoom ? 'z' : ''}`} fill="#EAF2FF">
				{Array.from({length: 12}, (_, i) => <line key={i} x1={PX0} y1={PY0 + i * 76} x2={PX1} y2={PY0 + i * 76} stroke="#DCE7FA" strokeWidth={4} />)}
				<rect x={PX0} y={1245} width={PX1 - PX0} height={40} fill="#C9D3E6" />
			</Frame>
		</FullSvg>
	);
	const body = (
		<FullSvg>
			<defs>
				<clipPath id="poolLegs"><rect x={352} y={850} width={86} height={395} rx={40} /><rect x={442} y={850} width={86} height={395} rx={40} /></clipPath>
				<linearGradient id="poolFill" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#E8465B" stopOpacity={0} />
					<stop offset="0.25" stopColor="#E8465B" stopOpacity={0.75} />
					<stop offset="1" stopColor="#7E3A9A" stopOpacity={0.9} />
				</linearGradient>
			</defs>
			{/* arms */}
			{[-1, 1].map((d) => <g key={d}>
				<path d={`M${440 + d * 85} 580 L${440 + d * 140} 860`} stroke={INK} strokeWidth={66} strokeLinecap="round" />
				<path d={`M${440 + d * 85} 580 L${440 + d * 140} 860`} stroke={LEG} strokeWidth={52} strokeLinecap="round" />
			</g>)}
			{/* legs */}
			<rect x={352} y={850} width={86} height={395} rx={40} fill={LEG} stroke={INK} strokeWidth={7} />
			<rect x={442} y={850} width={86} height={395} rx={40} fill={LEG} stroke={INK} strokeWidth={7} />
			<g clipPath="url(#poolLegs)"><rect x={340} y={fillTop} width={200} height={1250 - fillTop} fill="url(#poolFill)" /></g>
			{/* torso + neck + head */}
			<rect x={340} y={545} width={200} height={340} rx={70} fill={LEG} stroke={INK} strokeWidth={7} />
			<rect x={418} y={520} width={44} height={36} fill={LEG} stroke={INK} strokeWidth={6} />
			<circle cx={440} cy={476} r={54} fill={LEG} stroke={INK} strokeWidth={7} />
			{/* vessels */}
			{LOOPS.map((L, i) => <g key={i}>
				<polyline points={L.slice(0, 3).map((p) => p.join(',')).join(' ')} fill="none" stroke="#E8465B" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
				<polyline points={[...L.slice(3), L[0]].map((p) => p.join(',')).join(' ')} fill="none" stroke="#5A8DEB" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
			</g>)}
			{cells.map(([x, y], i) => <BodyCell key={i} x={x} y={y} />)}
			{/* gravity arrow beside the legs */}
			{pool > 0 && <g opacity={Math.min(1, pP)}>
				<path d="M600 900 L600 1170 M565 1130 L600 1180 L635 1130" fill="none" stroke={RED} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
			</g>}
			{/* sprint arrows back up */}
			{sprint > 0 && [372, 508].map((x) => [0, 1].map((i) => { const q = ((f * 1.6 + i * 20) % 40) / 40; const d = `M${x - 26} ${1180 - q * 300} L${x} ${1146 - q * 300} L${x + 26} ${1180 - q * 300}`; return <g key={`${x}${i}`} opacity={Math.min(1, (1 - q) * 1.6) * Math.min(1, rP)}><path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={GREEN} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>; }))}
		</FullSvg>
	);
	return (
		<>
			{room}
			<FrameClip>
				<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: zoom ? '440px 700px' : '45% 55%'}}>
					{body}
					<At x={440} y={655} s={beatAt(f, hz, 0.16 + 0.06 * sprint)}><Icon name="anatomical-heart" size={110} /></At>
				</div>
			</FrameClip>
			<FullSvg><rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={34} fill="none" stroke={INK} strokeWidth={8} /></FullSvg>
			{(f >= tS || pre) && <FullSvg><Hourglass x={zoom ? 830 : 790} y={zoom ? 1010 : 900} k={sand} f={f} s={(zoom ? 0.62 : 0.95) * Math.min(1, sP)} /></FullSvg>}
			{(pool > 0 || pre) && !zoom && <Tag x={790} y={520} text={(v.label as string) ?? 'blood sinks'} bg={RED} fg="#fff" size={50} s={pre ? lP : pP} rot={-4} />}
			{f >= tR && <Tag x={zoom ? 620 : 790} y={zoom ? 1200 : 640} text="heart sprints" bg={YELLOW} size={zoom ? 54 : 46} s={rP} rot={3} />}
		</>
	);
};

// ── hotshower ─────────────────────────────────────────────────────────────────────────────────────
const HotShower: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tH = cue('hot', 10), tS = cue('sit', NEVER);
	const hP = useSpring(tH, 9);
	const sit = inOut(ramp(f, tS, tS + 22));
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const HX = 680, HY = 500;
	const cy = 860 + 160 * sit;
	const mood: Mood = f >= tS ? 'tired' : ((v.mood as Mood) ?? 'worried');
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 60%'}}>
			<FullSvg>
				<Frame id="hotshower" fill="#E6F4FB">
					{Array.from({length: 9}, (_, i) => <line key={`v${i}`} x1={PX0 + (i + 1) * 96} y1={PY0} x2={PX0 + (i + 1) * 96} y2={1160} stroke="#BFDDEC" strokeWidth={4} />)}
					{Array.from({length: 8}, (_, i) => <line key={`h${i}`} x1={PX0} y1={PY0 + (i + 1) * 96} x2={PX1} y2={PY0 + (i + 1) * 96} stroke="#BFDDEC" strokeWidth={4} />)}
					<rect x={PX0} y={1160} width={PX1 - PX0} height={120} fill="#CFE6F2" />
					<line x1={PX0} y1={1160} x2={PX1} y2={1160} stroke={INK} strokeWidth={6} />
					<ellipse cx={760} cy={1215} rx={60} ry={18} fill="#6B7390" stroke={INK} strokeWidth={5} />
					{/* warm red glow (hot room) */}
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} fill="#FF7A45" opacity={0.12 + 0.04 * Math.sin(f / 12)} />
				</Frame>
				<path d={`M${PX1 - 10} 460 L${HX + 60} 460 Q${HX + 30} 460 ${HX + 30} 490`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
				<path d={`M${PX1 - 10} 460 L${HX + 60} 460 Q${HX + 30} 460 ${HX + 30} 490`} fill="none" stroke="#B9C2D3" strokeWidth={14} strokeLinecap="round" />
				<path d={`M${HX - 40} ${HY + 30} L${HX + 100} ${HY + 30} L${HX + 60} ${HY - 10} L${HX} ${HY - 10} Z`} fill="#B9C2D3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
			</FullSvg>
			<FrameClip>
				<At x={540} y={cy} style={{transform: `translate(-50%,-50%) rotate(${-7 * sit + Math.sin(f / 9) * 2}deg)`, transformOrigin: '50% 90%'}}><Character mood={mood} sweat size={390} /></At>
				<FullSvg>
					{/* water */}
					{Array.from({length: 16}, (_, i) => {
						const k = (f * 0.05 + i * 0.37) % 1;
						const sx = HX - 30 + (i % 8) * 17;
						const x = sx + (sx - (HX + 30)) * k * 2.4;
						const y = HY + 40 + k * 640;
						return <line key={`w${i}`} x1={x} y1={y} x2={x + (sx - (HX + 30)) * 0.08} y2={y + 46} stroke="#5AA8F0" strokeWidth={6} strokeLinecap="round" opacity={0.85 * (1 - k * 0.6)} />;
					})}
					{/* heavy steam */}
					{Array.from({length: 9}, (_, i) => {
						const k = (f / 80 + i / 9) % 1;
						return <circle key={`s${i}`} cx={170 + (i % 5) * 170 + Math.sin(k * 6 + i) * 24} cy={1000 - k * 520} r={46 + k * 46} fill="#fff" opacity={0.6 * Math.sin(Math.PI * k)} />;
					})}
				</FullSvg>
			</FrameClip>
			{f >= tS && <Dizzy x={540} y={cy - 210} f={f} o={sit} />}
			<At x={215} y={600} style={{transform: `translate(-50%,-50%) rotate(${Math.sin(f / 8) * 4}deg)`}}><Icon name="thermometer" size={150} /></At>
			{f >= tH && <Tag x={250} y={735} text={(v.hotLabel as string) ?? 'hot'} bg={RED} fg="#fff" size={56} s={hP} rot={-5} />}
		</div>
	);
};

// ── legs ──────────────────────────────────────────────────────────────────────────────────────────
const LEG_L = 'M300 520 Q288 700 316 820 Q334 950 338 1110 L428 1110 Q432 950 450 820 Q472 700 462 520 Z';
const LEG_R = 'M618 520 Q608 700 630 820 Q648 950 652 1110 L742 1110 Q746 950 764 820 Q792 700 780 520 Z';
const Legs: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tC = v.purple ? -100 : cue('purple', 8);
	const cP = useSpring(tC + 20, 9);
	const k = v.purple ? 1 : inOut(ramp(f, tC, tC + 45));
	const top = 1170 - 620 * k;
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 70%'}}>
			<FullSvg>
				<Frame id="legsroom" fill="#E6F4FB">
					{Array.from({length: 9}, (_, i) => <line key={`v${i}`} x1={PX0 + (i + 1) * 96} y1={PY0} x2={PX0 + (i + 1) * 96} y2={1120} stroke="#BFDDEC" strokeWidth={4} />)}
					<rect x={PX0} y={1120} width={PX1 - PX0} height={160} fill="#E9EEF5" />
					{Array.from({length: 9}, (_, i) => <rect key={`t${i}`} x={PX0 + i * 96} y={1120 + (i % 2) * 80} width={96} height={80} fill="#C3CEDD" />)}
					<line x1={PX0} y1={1120} x2={PX1} y2={1120} stroke={INK} strokeWidth={6} />
					{/* bath mat */}
					<rect x={250} y={1140} width={580} height={90} rx={30} fill="#7FD9C4" stroke={INK} strokeWidth={6} />
				</Frame>
				<defs>
					<clipPath id="legsClip"><path d={LEG_L} /><path d={LEG_R} /></clipPath>
					<linearGradient id="legsFill" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#E8465B" stopOpacity={0} />
						<stop offset="0.22" stopColor="#E8465B" stopOpacity={0.7} />
						<stop offset="1" stopColor="#7E3A9A" stopOpacity={0.88} />
					</linearGradient>
				</defs>
				{/* feet */}
				{[[372, -1], [708, 1]].map(([x, d]) => <ellipse key={x} cx={x + d * 18} cy={1140} rx={88} ry={40} fill="#F6C7A0" stroke={INK} strokeWidth={7} />)}
				<path d={LEG_L} fill="#F6C7A0" stroke={INK} strokeWidth={7} />
				<path d={LEG_R} fill="#F6C7A0" stroke={INK} strokeWidth={7} />
				<g clipPath="url(#legsClip)">
					<rect x={280} y={top} width={540} height={1180 - top} fill="url(#legsFill)" />
					{Array.from({length: 26}, (_, i) => {
						const x = i % 2 ? 640 + random(`lgx${i}`) * 130 : 320 + random(`lgx${i}`) * 130, y = 560 + random(`lgy${i}`) * 560;
						return <circle key={i} cx={x} cy={y} r={14 + random(`lgr${i}`) * 22} fill="#6A2C86" opacity={y > top ? 0.35 * ramp(y - top, 0, 120) : 0} />;
					})}
				</g>
				{/* foot colour (feet go darkest) */}
				{[[372, -1], [708, 1]].map(([x, d]) => <ellipse key={`c${x}`} cx={x + d * 18} cy={1140} rx={80} ry={33} fill="#7E3A9A" opacity={0.75 * ramp(k, 0, 0.3)} />)}
				{/* knee lines */}
				<path d="M350 600 q30 14 60 0 M668 600 q30 14 60 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.4} />
				{/* shorts hem */}
				<path d={`M${PX0 + 4} ${PY0 + 4} L${PX1 - 4} ${PY0 + 4} L${PX1 - 4} 540 L${PX0 + 4} 540 Z`} fill="#3B5BA9" />
				<line x1={PX0 + 4} y1={540} x2={PX1 - 4} y2={540} stroke={INK} strokeWidth={7} />
				<line x1={540} y1={PY0 + 4} x2={540} y2={540} stroke={INK} strokeWidth={6} />
				<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={34} fill="none" stroke={INK} strokeWidth={8} />
			</FullSvg>
			{f >= tC + 20 && <Tag x={540} y={850} text={(v.label as string) ?? 'blood pooling'} bg={RED} fg="#fff" size={52} s={cP} rot={-4} />}
		</div>
	);
};

// ── fog ───────────────────────────────────────────────────────────────────────────────────────────
const Fog: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const D = Math.max(30, dur);
	const t2 = cue('r2', Math.round(D * 0.33)), t3 = cue('r3', Math.round(D * 0.66));
	const p1 = useSpring(4, 9), p2 = useSpring(t2, 8), p3 = useSpring(t3, 8), fgP = useSpring(10, 10);
	const n = f >= t3 ? 3 : f >= t2 ? 2 : 1;
	const pop = n === 3 ? p3 : n === 2 ? p2 : p1;
	const zk = 1 + 0.08 * inOut(ramp(f, 0, D));
	// reading line restarts at each read
	const r0 = n === 3 ? t3 : n === 2 ? t2 : 0;
	const span = Math.max(20, (n === 1 ? t2 : n === 2 ? t3 - t2 : D - t3));
	const line = Math.min(5, Math.floor(ramp(f, r0, r0 + span) * 6));
	const MX = 700, MY = 720; // monitor centre
	const HX = 290, HY = 880; // her head
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '45% 55%'}}>
			<FullSvg>
				<Frame id="fogoffice" fill="#DCE6F2">
					{/* window */}
					<rect x={150} y={450} width={250} height={200} rx={10} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					{[0, 1, 2].map((i) => <rect key={i} x={170 + i * 75} y={560 - i * 30} width={55} height={90 + i * 30} fill="#7C9CC4" />)}
					<line x1={275} y1={450} x2={275} y2={650} stroke={INK} strokeWidth={5} />
					{/* wall clock at noon */}
					<g transform="translate(900 480)">
						<circle r={48} fill="#fff" stroke={INK} strokeWidth={6} />
						<line x1={0} y1={0} x2={0} y2={-30} stroke={INK} strokeWidth={7} strokeLinecap="round" />
						<line x1={0} y1={0} x2={0} y2={-38} stroke={RED} strokeWidth={4} strokeLinecap="round" transform={`rotate(${f * 0.6})`} />
						<circle r={5} fill={INK} />
					</g>
				</Frame>
			</FullSvg>
			<FrameClip><At x={HX} y={HY + 20}><Character mood={(v.mood as Mood) ?? 'confused'} size={330} /></At></FrameClip>
			<FullSvg>
				{/* monitor */}
				<rect x={MX - 18} y={MY + 190} width={36} height={130} fill="#5B6178" stroke={INK} strokeWidth={6} />
				<rect x={MX - 260} y={MY - 200} width={520} height={400} rx={22} fill="#3A3F57" stroke={INK} strokeWidth={8} />
				<rect x={MX - 236} y={MY - 176} width={472} height={352} rx={10} fill="#fff" />
				<rect x={MX - 236} y={MY - 176} width={472} height={58} fill="#3D8BFD" />
				<circle cx={MX - 196} cy={MY - 147} r={16} fill="#fff" />
				<text x={MX - 168} y={MY - 135} fontFamily={FONT} fontWeight={900} fontSize={32} fill="#fff">{(v.subject as string) ?? 'RE: RE: REPORT'}</text>
				{Array.from({length: 6}, (_, i) => <rect key={i} x={MX - 206} y={MY - 90 + i * 44} width={[400, 360, 410, 300, 380, 240][i]} height={20} rx={10} fill={i === line ? YELLOW : '#D5DBE6'} />)}
				{/* desk (over her body) */}
				<rect x={PX0} y={1060} width={PX1 - PX0} height={36} rx={8} fill="#B27A4A" stroke={INK} strokeWidth={7} />
				<rect x={PX0 + 20} y={1096} width={PX1 - PX0 - 40} height={170} fill="#8E5E36" stroke={INK} strokeWidth={6} />
				<rect x={MX - 150} y={MY + 300} width={300} height={34} rx={10} fill="#C9D3E6" stroke={INK} strokeWidth={5} />
				<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={34} fill="none" stroke={INK} strokeWidth={8} />
				{/* fog clouds drifting around her head */}
				{Array.from({length: 7}, (_, i) => {
					const a = (f / 30) * TAU * 0.12 + (i * TAU) / 7;
					const x = HX + Math.cos(a) * (150 + (i % 2) * 30), y = HY - 40 + Math.sin(a) * 90;
					return <g key={i} opacity={0.72}>
						<circle cx={x} cy={y} r={46 + (i % 3) * 10} fill="#AEB4C6" />
						<circle cx={x + 36} cy={y + 8} r={34} fill="#AEB4C6" />
						<circle cx={x - 34} cy={y + 10} r={30} fill="#AEB4C6" />
					</g>;
				})}
			</FullSvg>
			<Tag x={290} y={640} text={(v.label as string) ?? 'brain fog'} bg="#6B7390" fg="#fff" size={46} s={fgP} rot={-4} />
			<Tag x={MX + 60} y={MY - 255} text={`read ${n}x`} bg={n === 3 ? RED : YELLOW} fg={n === 3 ? '#fff' : INK} size={58} s={pop} rot={4} />
		</div>
	);
};

// ── years ─────────────────────────────────────────────────────────────────────────────────────────
const Years: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tN = cue('not', 3), tY = cue('years', NEVER);
	const nP = useSpring(tN, 9), yP = useSpring(tY, 9), cardP = useSpring(-100);
	const zk = 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur)));
	const strike = inOut(ramp(f, tN, tN + 10));
	const FLIP = 11; // frames per page (< 3 flips/s)
	const start = tN + 8;
	const page = f < start ? 0 : Math.floor((f - start) / FLIP);
	const flip = f < start ? 1 : ((f - start) % FLIP) / FLIP;
	const month = 1 + page * 2;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 55%'}}>
			<FullSvg>
				<Frame id="yearswall" fill="#E3F5F1">
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={36} fill="#C7EAE2" />
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#B8D8D0" />
				</Frame>
			</FullSvg>
			{/* diagnosis card */}
			<At x={540} y={580} s={cardP} style={{transform: 'translate(-50%,-50%) rotate(-3deg) scale(1.05)'}}>
				<div style={{background: '#C98A4B', border: `7px solid ${INK}`, borderRadius: 20, padding: 16, boxShadow: `0 8px 0 ${INK}`}}>
					<div style={{position: 'relative', background: '#fff', border: `4px solid ${INK}`, borderRadius: 10, padding: '14px 34px', fontFamily: FONT, fontWeight: 900, color: INK, fontSize: 40, whiteSpace: 'nowrap'}}>
						DIAGNOSIS: <span style={{color: '#6B7390', fontSize: 56}}>{(v.wrong as string) ?? 'ANXIETY'}</span>
						<div style={{position: 'absolute', left: 268, top: '50%', height: 22, width: 300 * strike, background: RED, borderRadius: 7, transform: 'rotate(-6deg)', transformOrigin: '0 50%'}} />
					</div>
				</div>
			</At>
			{f >= tN && <Tag x={790} y={720} text="not it" bg={RED} fg="#fff" size={50} s={nP} rot={8} />}
			{/* desk calendar flipping */}
			<At x={540} y={1000} style={{transform: 'translate(-50%,-50%) scale(1.2)', perspective: 900}}>
				<div style={{position: 'relative', width: 380, height: 340}}>
					<div style={{position: 'absolute', inset: 0, background: '#fff', border: `9px solid ${INK}`, borderRadius: 26, boxShadow: `0 10px 0 ${INK}`, overflow: 'hidden'}}>
						<div style={{background: RED, height: 86, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 46, textAlign: 'center', lineHeight: '84px'}}>MONTH</div>
						<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 170, color: INK, textAlign: 'center', lineHeight: '236px'}}>{month}</div>
					</div>
					{f >= start && flip < 1 && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 170, background: '#F4F7FF', border: `9px solid ${INK}`, borderRadius: '26px 26px 0 0', transform: `rotateX(${flip * 170}deg)`, transformOrigin: '50% 0%', opacity: 1 - ramp(flip, 0.4, 0.55)}} />}
					{[90, 290].map((x) => <div key={x} style={{position: 'absolute', left: x - 12, top: -26, width: 24, height: 48, borderRadius: 12, background: '#9AA3B8', border: `5px solid ${INK}`}} />)}
				</div>
			</At>
			{f >= tY && <Tag x={540} y={1200} text={(v.tag as string) ?? 'months → years'} bg={YELLOW} size={56} s={yP} rot={-3} />}
		</div>
	);
};

export const POTS_KINDS: Record<string, React.FC<P>> = {stand: Stand, watch: Watch, squeeze: Squeeze, pool: Pool, hotshower: HotShower, legs: Legs, fog: Fog, years: Years};
