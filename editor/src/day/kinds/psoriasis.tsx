// New explain kinds for 026 psoriasis. Helpers come from ../Explain. Registered in the map at the bottom.
// Camera rule here: `Win` = the rounded scene window; the camera moves INSIDE it (the frame never grows), tags go in `over`.
// The patch is always on the KNUCKLES, pink-red with SILVER-WHITE scales (never eczema's flat red rash).
//   handshake – two big hands mid-handshake, hers jerks back at 0.2 s, CONTAGIOUS? bubble. cues pull (retreats further).
//               opts end (ending: her hand comes back; cue shake = clasp + real shake + hearts)
//   pillow    – morning bedroom, navy pillow filling with flakes
//   hoodie    – closet, flakes on the shoulders, a hand brushes them off; cue not (shampoo bottle crossed, SCALP PSORIASIS)
//   turnover  – skin cross-section: HEALTHY 1 MONTH (slow cells, calendar) ; cue yours = YOURS / DAYS panel slides in, cells race
//   pile      – scales stacking into a plaque + knuckle close-up. cues pile, thick, scaly
//   skinprinter – office printer spitting out scaly skin sheets, YOU hit STOP
//   cashier   – checkout; cue see (cashier notices the knuckles)
//   coins     – counter close-up, coins bounce on the counter instead of your open hand
//   nogerms   – magnifier scans the patch; cue zero (GERMS FOUND: 0)
//   triggers  – cork board; cues stress, cut, strep (photos get pinned)
//   strep     – sore throat close-up; cue yes (immune signal runs to the hand, the patch flares)
//   finger    – office desk, one finger swells. cue swollen
//   waiting   – waiting room, 3 people. cues hit (1 of 3 lights up), joint (PSORIATIC ARTHRITIS)
//   savecard  – 3 signs card. cues flakes, dents, joints
//   xray      – doctor + lightbox x-ray. cues doc, damage, perm
//   psodate   – restaurant date. cues hide (hands slide under the table), tell (HIDE / TELL)
//   treat     – patch + cream / light / medicine. cues creams, light, meds, calm (patch fades)
//   pullaway  – gym, a guy pulls out of a high five. cue pull
//   grouphug  – park, friends hug YOU. cue hug
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {BLUE, FONT, GREEN, INK, RED, SHIRT, SKIN, YELLOW} from '../theme';
import {Character} from '../Character';
import {Icon} from '../parts';
import {At, Bubble, FullSvg, NEVER, PX0, PX1, PY0, PY1, Tag, inOut, ramp, useSpring} from '../Explain';
import type {P} from '../Explain';

const PINK = '#DE6E79', PINK_D = '#B9485A';
const HER = '#FBDCC6';
const O = {stroke: INK, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const mix = (a: string, b: string, k: number) => {
	const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
	const A = p(a), B = p(b), t = Math.max(0, Math.min(1, k));
	return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * t).toString(16).padStart(2, '0')).join('');
};


/** Scene window. cam = [zoomFrom, zoomTo, originX px, originY px, panX, panY]; z overrides the zoom. */
const Win: React.FC<{dur: number; cam: [number, number, number, number, number?, number?]; z?: number; bg: string; children: React.ReactNode; over?: React.ReactNode}> = ({dur, cam, z, bg, children, over}) => {
	const f = useCurrentFrame();
	const k = inOut(ramp(f, -6, Math.max(40, dur + 8)));
	const zk = z ?? cam[0] + (cam[1] - cam[0]) * k;
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', left: PX0, top: PY0, width: PX1 - PX0, height: PY1 - PY0, boxSizing: 'border-box', borderRadius: 38, border: `8px solid ${INK}`, overflow: 'hidden', background: bg, boxShadow: '0 12px 0 rgba(30,32,51,0.25)'}}>
				<div style={{position: 'absolute', left: -PX0 - 8, top: -PY0 - 8, width: 1080, height: 1920, transform: `translate(${(cam[4] ?? 0) * k}px, ${(cam[5] ?? 0) * k}px) scale(${zk})`, transformOrigin: `${cam[2]}px ${cam[3]}px`}}>{children}</div>
			</div>
			{over}
		</div>
	);
};

const blob = (cx: number, cy: number, rx: number, ry: number, seed: string, n = 16) => {
	const pts = Array.from({length: n}, (_, i) => {
		const a = (i / n) * Math.PI * 2, r = 0.84 + random(`${seed}${i}`) * 0.28;
		return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r];
	});
	const m = (i: number) => { const a = pts[i % n], b = pts[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
	return `M${m(n - 1)} ` + pts.map((p, i) => `Q${p} ${m(i)}`).join(' ') + 'Z';
};
const flakeD = (r: number, seed: string) => {
	const n = 6;
	return 'M' + Array.from({length: n}, (_, i) => {
		const a = (i / n) * Math.PI * 2, q = r * (0.65 + random(`${seed}q${i}`) * 0.5);
		return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q * 0.8).toFixed(1)}`;
	}).join('L') + 'Z';
};
const SILVER = ['#FFFFFF', '#EEF1F7', '#DCE1EC', '#F7F8FB'];
const Flake: React.FC<{x: number; y: number; r: number; seed: string; rot?: number; o?: number; flat?: number; line?: string}> = ({x, y, r, seed, rot = 0, o = 1, flat = 1, line = '#8C95AB'}) => (
	<path d={flakeD(r, seed)} transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${flat})`} fill={SILVER[Math.floor(random(seed) * 4)]} stroke={line} strokeWidth={Math.max(2, r * 0.13)} strokeLinejoin="round" opacity={o} />
);

/** Psoriasis plaque: raised pink-red patch, sharp edge, layered silver-white scales. k 0..1 = how active it is. */
const Plaque: React.FC<{cx: number; cy: number; rx: number; ry: number; k?: number; seed?: string; scale?: number}> = ({cx, cy, rx, ry, k = 1, seed = 'pl', scale = 15}) => {
	if (k <= 0.02) return null;
	const n = Math.min(46, Math.round((rx * ry) / (scale * scale * 0.95)));
	return (
		<g>
			<path d={blob(cx, cy, rx * 1.13, ry * 1.13, seed)} fill={PINK} opacity={0.35 * k} />
			<path d={blob(cx, cy, rx, ry, seed)} fill={PINK} stroke={PINK_D} strokeWidth={5} opacity={Math.min(1, k * 1.2)} />
			{Array.from({length: n}, (_, i) => {
				const a = i * 2.39996, q = Math.sqrt((i + 0.5) / n) * 0.82;
				return <Flake key={i} x={cx + Math.cos(a) * rx * q} y={cy + Math.sin(a) * ry * q} flat={0.66} line="#AEB6C8" r={scale * (0.75 + random(`${seed}r${i}`) * 0.75)} seed={`${seed}f${i}`} rot={(random(`${seed}t${i}`) - 0.5) * 50} o={Math.max(0, Math.min(1, k * 1.6 - 0.6))} />;
			})}
		</g>
	);
};

/** Side view hand + forearm pointing right (back of the hand towards us). Origin = wrist. flip = points left. part: thumb only / no thumb. */
const SideHand: React.FC<{x: number; y: number; s?: number; flip?: boolean; skin?: string; sleeve?: string; cuff?: string; patch?: number; nails?: string; rot?: number; curl?: number; part?: 'hand' | 'thumb'; up?: boolean}> = ({x, y, s = 1, flip, skin = SKIN, sleeve = SHIRT, cuff = '#173A9E', patch = 0, nails, rot = 0, curl = 0.2, part, up}) => {
	const fing = (i: number) => {
		const L = [176, 194, 180, 146][i], by = -70 + i * 47, bx = 178 - Math.abs(i - 1.2) * 9;
		const a1 = (i * 4 - 4 + curl * 16) * Math.PI / 180, a2 = a1 + (curl * 46 * Math.PI) / 180;
		const mx = bx + Math.cos(a1) * L * 0.52, my = by + Math.sin(a1) * L * 0.52;
		const ex = mx + Math.cos(a2) * L * 0.48, ey = my + Math.sin(a2) * L * 0.48;
		return {d: `M${bx} ${by} L${mx} ${my} L${ex} ${ey}`, ex, ey, a: (a2 * 180) / Math.PI};
	};
	const thumb = up ? 'M66 -70 L120 -150 L132 -218' : 'M60 -66 L138 -128 L236 -126';
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${rot})`}>
			{part !== 'thumb' && <>
				<path d="M-30 -66 L90 -98 Q176 -108 196 -84 L206 84 Q180 110 120 104 L-30 72 Z" fill={skin} {...O} />
				{[3, 2, 1, 0].map((i) => { const g = fing(i); return (
					<g key={i}>
						<path d={g.d} fill="none" stroke={INK} strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" />
						<path d={g.d} fill="none" stroke={skin} strokeWidth={47} strokeLinecap="round" strokeLinejoin="round" />
						{nails && <ellipse cx={g.ex + 4} cy={g.ey - 3} rx={18} ry={13} transform={`rotate(${g.a} ${g.ex} ${g.ey})`} fill={nails} stroke={INK} strokeWidth={4} />}
					</g>); })}
				<path d="M40 -76 L96 -90 Q168 -98 186 -78 L194 78 Q172 98 120 94 L30 72 Z" fill={skin} />
				{!patch && [0, 1, 2, 3].map((i) => <path key={i} d={`M176 ${-74 + i * 47} q12 10 0 22`} fill="none" stroke="#00000026" strokeWidth={6} strokeLinecap="round" />)}
				{patch > 0 && <Plaque cx={158} cy={2} rx={54} ry={88} k={patch} seed="kn" scale={15} />}
			</>}
			{part !== 'hand' && <>
				<path d={thumb} fill="none" stroke={INK} strokeWidth={68} strokeLinecap="round" strokeLinejoin="round" />
				<path d={thumb} fill="none" stroke={skin} strokeWidth={52} strokeLinecap="round" strokeLinejoin="round" />
				{nails && !up && <ellipse cx={240} cy={-132} rx={17} ry={12} fill={nails} stroke={INK} strokeWidth={4} />}
				<path d="M10 -50 L76 -62" stroke={skin} strokeWidth={44} strokeLinecap="round" />
			</>}
			{part !== 'thumb' && <>
				<path d="M-1200 -118 L-64 -98 L-64 104 L-1200 124 Z" fill={sleeve} {...O} />
				{[-210, -380, -560].map((q) => <path key={q} d={`M${q} -92 q22 60 -6 120`} fill="none" stroke={cuff} strokeWidth={7} strokeLinecap="round" opacity={0.7} />)}
				<rect x={-92} y={-108} width={70} height={222} rx={18} fill={cuff} {...O} />
				{[-40, 0, 40].map((q) => <path key={q} d={`M-76 ${q} h36`} stroke="#00000040" strokeWidth={5} strokeLinecap="round" />)}
			</>}
		</g>
	);
};

/** Back of a hand, fingers up, in a 400×600 box centred on (x,y). swell = finger 0..4 swollen by sk. pits = dented nails. */
const BackHand: React.FC<{x: number; y: number; s: number; id: string; patch?: number; swell?: number; sk?: number; pits?: boolean; rot?: number; sleeve?: string}> = ({x, y, s, id, patch = 1, swell = -1, sk = 0, pits, rot = 0, sleeve = SHIRT}) => {
	const F: [number, number, number, number, number][] = [[58, 268, 64, 150, -40], [126, 58, 62, 210, -8], [200, 28, 64, 232, -1], [272, 52, 62, 212, 6], [336, 108, 54, 170, 14]];
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-200 -280)`}>
			<path d="M120 470 L110 640 L300 640 L286 470 Z" fill={SKIN} {...O} />
			{F.map(([cx, top, w0, len, a], i) => {
				const on = i === swell ? sk : 0, w = w0 * (1 + 0.5 * on), col = mix(SKIN, '#E5515E', 0.62 * on);
				return (
					<g key={i} transform={`rotate(${a} ${cx} ${top + len})`}>
						<path d={`M${cx - w0 / 2} ${top + len + 40} L${cx - w0 / 2} ${top + len} Q${cx - w / 2 - 6 * on} ${top + len * 0.55} ${cx - w0 / 2 - 5 * on} ${top + 34} Q${cx - w0 / 2} ${top} ${cx} ${top} Q${cx + w0 / 2} ${top} ${cx + w0 / 2 + 5 * on} ${top + 34} Q${cx + w / 2 + 6 * on} ${top + len * 0.55} ${cx + w0 / 2} ${top + len} L${cx + w0 / 2} ${top + len + 40} Z`} fill={col} {...O} strokeWidth={7} />
						{[0.42, 0.72].map((q) => <path key={q} d={`M${cx - w0 * 0.2} ${top + len * q} q${w0 * 0.2} 7 ${w0 * 0.4} 0 M${cx - w0 * 0.16} ${top + len * q + 10} q${w0 * 0.16} 6 ${w0 * 0.32} 0`} fill="none" stroke="#0000002B" strokeWidth={4} strokeLinecap="round" />)}
						<rect x={cx - w0 * 0.31} y={top + 9} width={w0 * 0.62} height={w0 * 0.72} rx={w0 * 0.24} fill={pits ? '#F6E2C9' : '#FFE9E0'} stroke="#B98A78" strokeWidth={3.5} />
						{pits && [[-9, 18], [6, 14], [-2, 28], [10, 32], [-11, 38], [3, 44]].map(([dx, dy], q) => <circle key={q} cx={cx + dx} cy={top + 6 + dy} r={3.6} fill="#8B5E4B" />)}
					</g>
				);
			})}
			<path d="M92 290 Q94 244 130 246 L330 250 Q366 262 364 330 L346 450 Q330 500 270 506 L150 506 Q104 494 96 430 Z" fill={SKIN} />
			<path d="M93 300 L96 430 Q104 494 150 506 L270 506 Q330 500 346 450 L364 330 L364 300" fill="none" {...O} strokeWidth={7} />
			{[150, 205, 262].map((q) => <path key={q} d={`M${q} 360 q6 50 ${(200 - q) * 0.1} 100`} fill="none" stroke="#0000001C" strokeWidth={6} strokeLinecap="round" />)}
			<Plaque cx={196} cy={296} rx={78} ry={40} k={patch} seed={`${id}p`} scale={15} /><Plaque cx={290} cy={310} rx={48} ry={34} k={patch} seed={`${id}q`} scale={14} /><Plaque cx={208} cy={196} rx={17} ry={22} k={patch} seed={`${id}r`} scale={10} />
			<rect x={88} y={566} width={236} height={90} rx={20} fill="#173A9E" {...O} /><path d="M78 640 L334 640 L352 1300 L60 1300 Z" fill={sleeve} {...O} />
		</g>
	);
};

/** Round close-up window with a pointer to (px,py). */
const Lens: React.FC<{cx: number; cy: number; r: number; px?: number; py?: number; bg?: string; id: string; children: React.ReactNode}> = ({cx, cy, r, px, py, bg = '#FFF3E4', id, children}) => {
	const a = px !== undefined && py !== undefined ? Math.atan2(py - cy, px - cx) : 0;
	return (
		<g>
			{px !== undefined && <path d={`M${px} ${py} L${cx + Math.cos(a + 0.35) * r} ${cy + Math.sin(a + 0.35) * r} L${cx + Math.cos(a - 0.35) * r} ${cy + Math.sin(a - 0.35) * r} Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
			<clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath>
			<circle cx={cx} cy={cy} r={r} fill={bg} />
			<g clipPath={`url(#${id})`}>{children}</g>
			<circle cx={cx} cy={cy} r={r} fill="none" stroke="#fff" strokeWidth={16} /><circle cx={cx} cy={cy} r={r + 8} fill="none" stroke={INK} strokeWidth={8} />
		</g>
	);
};
const Pulse: React.FC<{x: number; y: number; f: number; r0?: number; r1?: number; c?: string}> = ({x, y, f, r0 = 40, r1 = 150, c = RED}) => (
	<>{[0, 1].map((i) => { const t = (f / 30 + i / 2) % 1; return <circle key={i} cx={x} cy={y} r={r0 + (r1 - r0) * t} fill="none" stroke={c} strokeWidth={9} opacity={0.75 * (1 - t)} />; })}</>
);
const Sun: React.FC<{x: number; y: number; r: number; f: number}> = ({x, y, r, f}) => (
	<g transform={`translate(${x} ${y}) rotate(${f * 0.7})`}>{Array.from({length: 8}, (_, i) => <line key={i} x1={r * 1.25} x2={r * 1.65} transform={`rotate(${i * 45})`} stroke="#F2A900" strokeWidth={7} strokeLinecap="round" />)}<circle r={r} fill={YELLOW} stroke="#F2A900" strokeWidth={5} /></g>
);
const Floor: React.FC<{y: number; c: string; line?: string}> = ({y, c, line = '#00000018'}) => (
	<g><rect x={-100} y={y} width={1300} height={900} fill={c} />{Array.from({length: 9}, (_, i) => <line key={i} x1={540 + (i - 4) * 110} y1={y} x2={540 + (i - 4) * 260} y2={y + 400} stroke={line} strokeWidth={5} />)}<line x1={-100} x2={1200} y1={y} y2={y} stroke={INK} strokeWidth={6} /></g>
);
const Heart: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 28 C-46 -6 -28 -40 0 -18 C28 -40 46 -6 0 28 Z" fill={RED} stroke={INK} strokeWidth={6} opacity={o} />;

// ── handshake (hook + ending) ────────────────────────────────────────────────────────────────────────
const Handshake: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const end = !!v.end;
	const tP = cue('pull', NEVER), tS = cue('shake', NEVER);
	const sB = useSpring(-20), sS = useSpring(tS - 4, 13);
	const out = (a: number, b: number) => { const q = ramp(f, a, b); return 1 - (1 - q) ** 3; };
	// hook: touching on frame 0, jerks back from frame 4, retreats again on "pulling"; end: comes back and clasps on "shake"
	const gap = end ? 300 * (1 - Math.min(1, sS)) + 14 * Math.sin(f / 5) * (1 - Math.min(1, sS)) : 120 * out(3, 10) + 12 * Math.sin(f * 0.9) * ramp(f, 12, 16) * (1 - ramp(f, 34, 44)) + 150 * out(tP, tP + 12);
	const pump = end && f > tS + 5 ? Math.sin((f - tS - 5) / 2.6) * 26 * Math.max(0.25, 1 - (f - tS) / 40) : 0;
	const hy = 905 + pump, tilt = end ? 0 : 7 * out(4, 12);
	const mine = end ? 0 : -18 * out(8, 26);
	const her = {x: (end ? 905 : 925) + gap, y: hy - gap * 0.25, s: 1.14, flip: true, skin: HER, sleeve: '#E8566E', cuff: '#B93650', nails: '#C2263F', rot: -tilt, curl: end ? 0.16 : 0.12 + 0.6 * ramp(gap, 20, 130)} as const;
	const me = {x: (end ? 305 : 262) + mine, y: hy + (end ? 0 : 10 * out(10, 30)), s: 1.14, patch: 1, curl: 0.14} as const;
	return (
		<Win dur={dur} cam={end ? [1.0, 1.12, 540, 900] : [1.04, 1.14, 440, 900]} bg="#FFE7C2" over={!end && <Bubble x={610} y={545} text="CONTAGIOUS?" size={78} s={Math.min(1, sB) * (1 + 0.03 * Math.sin(f / 4))} rot={3} tail="r" />}>
			<FullSvg>
				{/* sunny office lobby: tall windows with a skyline, pendant lamps, plant, people walking past */}
				<rect x={-100} y={300} width={1300} height={1100} fill="#FFE7C2" />
				{[130, 420, 710].map((x, i) => (
					<g key={x}>
						<rect x={x} y={380} width={240} height={430} rx={10} fill="#A9DCFF" stroke={INK} strokeWidth={7} />
						{[0, 1, 2].map((q) => <rect key={q} x={x + 14 + q * 74} y={810 - [190, 260, 150][(q + i) % 3]} width={64} height={[186, 256, 146][(q + i) % 3]} fill={['#7FB4E6', '#92C4F0', '#6FA5DC'][q]} />)}
						<line x1={x + 120} y1={380} x2={x + 120} y2={810} stroke={INK} strokeWidth={5} />
					</g>
				))}
				<Sun x={870} y={470} r={38} f={f} />
				{[0, 1].map((i) => { const x = ((f * (i ? -2.4 : 2) + (i ? 900 : 250)) % 1300 + 1300) % 1300 - 100; return <g key={i} opacity={0.55} transform={`translate(${x} ${1010 + Math.abs(Math.sin(f / 5 + i)) * -8})`}><circle cy={-190} r={46} fill={i ? '#7C8BB8' : '#B88B7C'} /><path d="M-70 60 Q-70 -130 0 -130 Q70 -130 70 60 Z" fill={i ? '#7C8BB8' : '#B88B7C'} /></g>; })}
				<Floor y={1060} c="#E0A974" />
				<path d="M120 1130 l130 0 l-16 130 l-98 0 Z" fill="#C8553D" {...O} />
				{[-40, -14, 14, 40].map((a) => <ellipse key={a} cx={185} cy={1060} rx={20} ry={82} transform={`rotate(${a + Math.sin(f / 20) * 2} 185 1130)`} fill="#3DBE6B" stroke={INK} strokeWidth={5} />)}
				{[250, 830].map((x) => <g key={x} transform={`rotate(${Math.sin(f / 24 + x) * 2} ${x} 300)`}><line x1={x} y1={300} x2={x} y2={430} stroke={INK} strokeWidth={6} /><path d={`M${x - 52} 480 Q${x} 400 ${x + 52} 480 Z`} fill="#F5A623" {...O} strokeWidth={6} /></g>)}
				<ellipse cx={540} cy={1225} rx={430} ry={34} fill="#00000022" />
				{/* hands */}
				<SideHand {...me} part="hand" />
				<SideHand {...her} />
				<SideHand {...me} part="thumb" />
				
				{/* jerk lines + flakes */}
				{!end && f > 5 && [0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 10} ${1075 + i * 36} h${-80 * Math.max(0, 1 - ramp(f, 8, 24)) - 4}`} stroke={INK} strokeWidth={10} strokeLinecap="round" opacity={1 - ramp(f, 14, 26)} />)}
				{Array.from({length: 7}, (_, i) => { const t = ((f + i * 19) % 60) / 60; return <Flake key={i} x={400 + random(`hf${i}`) * 90 + Math.sin(t * 6 + i) * 10} y={1010 + t * 220} r={9 + (i % 3) * 2} seed={`hs${i}`} rot={t * 200} o={t < 0.08 ? 0 : 1 - t * 0.8} />; })}
				{end && f > tS + 4 && [[-190, 0], [-70, 6], [70, 2], [190, 9]].map(([dx, d], i) => { const t = ramp(f, tS + 4 + d, tS + 40 + d); return <Heart key={i} x={540 + dx} y={760 - t * 230} s={1.3 + (i % 2) * 0.4} o={t > 0 ? 1 - Math.max(0, t - 0.6) * 2.5 : 0} />; })}
			</FullSvg>
		</Win>
	);
};

// ── pillow ───────────────────────────────────────────────────────────────────────────────────────────
const Pillow: React.FC<P> = ({dur}) => {
	const f = useCurrentFrame();
	return (
		<Win dur={dur} cam={[1.0, 1.3, 690, 900]} bg="#FFE2B0">
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#FFE2B0" />
				{Array.from({length: 12}, (_, i) => <rect key={i} x={110 + i * 76} y={300} width={34} height={760} fill="#FFD795" opacity={0.6} />)}
				<rect x={170} y={450} width={270} height={260} rx={12} fill="#FFB98A" {...O} /><Sun x={305} y={630 - ramp(f, 0, 60) * 46} r={48} f={f} />
				<line x1={305} y1={450} x2={305} y2={710} stroke={INK} strokeWidth={6} /><path d="M150 440 h70 q10 140 -50 290 h-30 Z M460 440 h-70 q-10 140 50 290 h30 Z" fill="#8FC7F0" {...O} strokeWidth={6} />
				<path d="M540 450 h190 v130 h-190 Z" fill="#fff" {...O} strokeWidth={6} /><path d="M552 568 l52 -62 l36 40 l28 -24 l50 46 Z" fill="#8EE3B8" /><circle cx={690} cy={486} r={13} fill={YELLOW} />
				{/* headboard, mattress */}
				<rect x={120} y={720} width={860} height={420} rx={50} fill="#A8714A" {...O} /><rect x={160} y={760} width={780} height={300} rx={34} fill="#C08A60" />
				<rect x={90} y={1010} width={920} height={330} rx={30} fill="#F4F7FF" {...O} />
				<g transform="rotate(-5 690 920)">
					<path d="M470 800 Q690 760 910 800 Q950 920 910 1040 Q690 1076 470 1040 Q430 920 470 800 Z" fill="#23367F" {...O} />
					<path d="M520 850 q40 60 10 130 M860 850 q-40 60 -10 130" fill="none" stroke="#18265E" strokeWidth={9} strokeLinecap="round" />
					<ellipse cx={690} cy={925} rx={118} ry={62} fill="#18265E" opacity={0.7} />
					{Array.from({length: 46}, (_, i) => { const a = i * 2.4, q = Math.sqrt(i / 46); const p = ramp(f, i * 0.45 - 6, i * 0.45); return <Flake key={i} x={690 + Math.cos(a) * 200 * q} y={922 + Math.sin(a) * 104 * q - (1 - p) * 60} r={9 + random(`pf${i}`) * 11} seed={`pw${i}`} rot={i * 47} o={p} />; })}
				</g>
				<path d="M60 1130 Q400 1060 1020 1150 L1020 1400 L60 1400 Z" fill="#5AA8F0" {...O} /><path d="M60 1180 Q400 1110 1020 1200" fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="4 34" strokeLinecap="round" />
			</FullSvg>
			<At x={330} y={925}><div style={{transform: 'rotate(-6deg)'}}><Character mood={f > 34 ? 'worried' : 'tired'} size={420} /></div></At>
			<FullSvg><path d="M60 1160 Q300 1090 620 1150 L620 1400 L60 1400 Z" fill="#5AA8F0" {...O} /></FullSvg>
		</Win>
	);
};

// ── hoodie ───────────────────────────────────────────────────────────────────────────────────────────
const Hoodie: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tN = cue('not', NEVER), sN = useSpring(tN, 10), sX = useSpring(tN + 7, 9);
	const sw = Math.sin(f / 4.2), hx = 775 + sw * 62, hy = 1072 + sw * 26;
	const sh: [number, number][] = Array.from({length: 40}, (_, i) => { const l = i % 2; const u = random(`su${i}`); return l ? [318 + u * 120, 1112 - u * 66 + random(`sv${i}`) * 66] : [662 + u * 120, 1046 + u * 66 + random(`sv${i}`) * 66]; });
	return (
		<Win dur={dur} cam={[1.16, 1.0, 560, 1000]} bg="#D9CBF7" over={f >= tN && <Tag x={420} y={1190} text="scalp psoriasis" bg="#fff" size={58} s={sN} rot={-3} />}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#D9CBF7" />
				{/* closet: rail with clothes, shelf, mirror edge */}
				<rect x={130} y={430} width={820} height={34} fill="#A8714A" {...O} strokeWidth={6} /><line x1={130} x2={950} y1={510} y2={510} stroke="#8C95AB" strokeWidth={14} />
				{['#EF4452', '#FFD23F', '#3DBE6B', '#fff', '#F28C3B', '#3D8BFD', '#8E5AD9', '#FF8FB1'].map((c, i) => <g key={i} transform={`rotate(${Math.sin(f / 18 + i) * 2.5} ${190 + i * 100} 510)`}><path d={`M${190 + i * 100} 512 v22 l-58 34 l12 60 l18 -8 v200 h56 v-200 l18 8 l12 -60 Z`} fill={c} {...O} strokeWidth={6} /></g>)}
				<rect x={130} y={890} width={820} height={30} fill="#A8714A" {...O} strokeWidth={6} />{[190, 320, 820].map((x, i) => <rect key={x} x={x} y={930} width={110} height={70} rx={10} fill={['#5AA8F0', '#FFB48A', '#8EE3B8'][i]} {...O} strokeWidth={6} />)}
				<Floor y={1180} c="#B79BE6" />
			</FullSvg>
			<At x={550} y={890}><Character mood={f >= tN ? 'tired' : 'worried'} size={640} /></At>
			<FullSvg>
				{sh.map(([x, y], i) => <Flake key={i} x={x} y={y} r={9 + random(`sr${i}`) * 9} seed={`sh${i}`} rot={i * 40} o={ramp(f, i * 0.3 - 8, i * 0.3 - 3)} />)}
				{Array.from({length: 14}, (_, i) => { const t = ((f + i * 7) % 34) / 34; return <Flake key={`k${i}`} x={740 + t * (90 + i * 9)} y={1040 - Math.sin(t * 3) * 90 + t * 190 + i * 3} r={8 + (i % 4) * 3} seed={`fl${i}`} rot={t * 300} o={1 - t} />; })}
				{/* brushing hand */}
				<path d={`M1010 1340 Q980 1150 ${hx + 60} ${hy + 26}`} fill="none" stroke={INK} strokeWidth={104} strokeLinecap="round" /><path d={`M1010 1340 Q980 1150 ${hx + 60} ${hy + 26}`} fill="none" stroke={SHIRT} strokeWidth={88} strokeLinecap="round" />
				<g transform={`translate(${hx} ${hy}) rotate(${-14 + sw * 10})`}>{[-36, -12, 12, 36].map((q) => <g key={q}><path d={`M0 ${q} h-66`} stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M0 ${q} h-66`} stroke={SKIN} strokeWidth={22} strokeLinecap="round" /></g>)}<rect x={-20} y={-56} width={96} height={112} rx={36} fill={SKIN} {...O} strokeWidth={7} /><Plaque cx={14} cy={0} rx={26} ry={42} seed="hb" scale={10} /></g>
			</FullSvg>
			{f >= tN && <At x={250} y={700} s={sN}><div style={{position: 'relative', background: '#fff', borderRadius: 40, border: `7px solid ${INK}`, padding: 14}}><Icon name="lotion-bottle" size={190} /><svg viewBox="0 0 100 100" width={218} height={218} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${sX})`}}><path d="M16 16 L84 84 M84 16 L16 84" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M16 16 L84 84 M84 16 L16 84" stroke={RED} strokeWidth={7} strokeLinecap="round" /></svg></div></At>}
		</Win>
	);
};

// ── turnover ─────────────────────────────────────────────────────────────────────────────────────────
const SkinCol: React.FC<{x0: number; x1: number; f: number; sp: number; sick?: boolean; id: string; grow?: number}> = ({x0, x1, f, sp, sick, id, grow = 0}) => {
	const top = 760, bot = 1270, rowH = 62, cols = Math.ceil((x1 - x0) / 92) + 2, off = (f * sp) % rowH, step = Math.floor((f * sp) / rowH);
	return (
		<g>
			<clipPath id={id}><rect x={x0} y={300} width={Math.max(0, x1 - x0)} height={1100} /></clipPath>
			<g clipPath={`url(#${id})`}>
				<rect x={x0} y={top} width={Math.max(0, x1 - x0)} height={700} fill={sick ? '#F7B4BC' : '#FBD3C4'} />
				{Array.from({length: 10}, (_, r) => Array.from({length: cols}, (_, c) => {
					const y = bot + 40 - r * rowH - off, k = ramp(bot - y, 0, bot - top); // 0 = deep, round, 1 = top, flat
					if (y < top - 4) return null;
					const id2 = r - step, x = x0 - 40 + c * 92 + (((id2 % 2) + 2) % 2) * 46;
					return <g key={`${r}-${c}`}><ellipse cx={x + 40} cy={y} rx={34 + 12 * k} ry={27 - 14 * k} fill={mix(sick ? '#EE7F93' : '#F49AB0', sick ? '#F3D6DC' : '#F8E6D6', k)} stroke={INK} strokeWidth={5} /><circle cx={x + 40} cy={y} r={10 * (1 - k)} fill="#8E3A78" /></g>;
				}))}
				{/* surface */}
				{Array.from({length: cols}, (_, c) => Array.from({length: 1 + Math.round(sick ? grow * 4 : 0)}, (_, r) => <g key={`${c}${r}`}><path d={flakeD(sick ? 58 : 46, `${id}s${c}${r}`)} transform={`translate(${x0 + c * 88} ${top - 4 - r * 24}) rotate(${(random(`${id}${c}${r}`) - 0.5) * 26}) scale(1.15 .42)`} fill={sick ? SILVER[(c + r) % 4] : '#FBE9DC'} stroke={sick ? '#8C95AB' : '#C9A38F'} strokeWidth={6} /></g>))}
				{Array.from({length: sick ? 8 : 1}, (_, i) => { const T = sick ? 26 : 80, t = ((f + i * 9) % T) / T; return <Flake key={i} x={x0 + 60 + random(`${id}u${i}`) * (x1 - x0 - 90)} y={top - 30 - grow * 80 - t * (sick ? 150 : 110)} r={sick ? 18 : 13} seed={`${id}v${i}`} rot={t * 160} o={1 - t} />; })}
			</g>
		</g>
	);
};
const Turnover: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tY = cue('yours', NEVER), k = inOut(ramp(f, tY - 4, tY + 8)), mid = PX1 + 10 - (PX1 + 10 - 540) * k;
	const sD = useSpring(cue('days', NEVER), 8), sM = useSpring(4, 10), g = ramp(f, tY, tY + 40);
	const day = Math.min(30, 1 + Math.floor(ramp(f, 4, 62) * 29));
	const cal = (x: number, y: number, n: string, c: string, flip: number) => (
		<g transform={`translate(${x} ${y}) scale(.88)`}><rect x={-84} y={-84} width={168} height={172} rx={20} fill="#fff" {...O} /><path d="M-84 -34 V-64 Q-84 -84 -64 -84 H64 Q84 -84 84 -64 V-34 Z" fill={c} {...O} />{[-40, 40].map((q) => <rect key={q} x={q - 7} y={-104} width={14} height={36} rx={7} fill="#C9CED9" stroke={INK} strokeWidth={5} />)}<text y={62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={88} fill={INK} transform={`translate(0 ${(1 - flip) * -10})`}>{n}</text></g>
	);
	return (
		<Win dur={dur} cam={[1.0, 1.06, 540, 900]} bg="#EAF6FF" over={<>
			<Tag x={k > 0.5 ? 320 : 540} y={475} text="healthy" bg={GREEN} fg="#fff" size={k > 0.5 ? 50 : 60} s={sM} rot={-2} />
			{k > 0.5 && <Tag x={752} y={475} text="psoriasis" bg={RED} fg="#fff" size={50} rot={2} />}
			{k > 0.5 && <Tag x={320} y={1200} text="1 month" bg="#fff" size={58} rot={-2} />}
			<Tag x={755} y={1200} text="days!" bg={YELLOW} size={76} s={sD} rot={3} />
		</>}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#DDF1FF" />
				<SkinCol x0={0} x1={mid} f={f} sp={1.1} id="tvA" />
				{cal(k > 0.5 ? 320 : 540, 656, String(day), GREEN, (f % 2) ? 1 : 0)}
				{k > 0 && <><rect x={mid} y={300} width={700} height={1100} fill="#FFE3E6" /><SkinCol x0={mid} x1={mid + 560} f={f} sp={13} sick grow={g} id="tvB" /><line x1={mid} x2={mid} y1={300} y2={1400} stroke={INK} strokeWidth={12} /></>}
			</FullSvg>
			{k > 0.5 && <At x={760} y={622} s={1 + 0.06 * Math.sin(f / 3)}><Icon name="stopwatch" size={130} /></At>}
		</Win>
	);
};

// ── pile ─────────────────────────────────────────────────────────────────────────────────────────────
const Pile: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const t0 = cue('pile', 8), tT = cue('thick', 40), tS = cue('scaly', 60), k = ramp(f, t0 - 8, t0 + 46), sI = useSpring(tT, 10);
	const N = 64, shown = k * N, shake = f > tT && f < tT + 12 ? Math.sin(f * 2) * 4 : 0;
	return (
		<Win dur={dur} cam={[1.14, 1.0, 480, 900]} bg="#FFE9DC">
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#CFE8FF" /><rect x={-100} y={300} width={1300} height={300} fill="#E4F3FF" />
				{/* swollen skin, wavy layers, blood vessels, immune cells rushing up */}
				<path d="M-100 1010 Q130 1000 220 955 Q440 900 660 955 Q760 1000 1200 1010 L1200 1500 L-100 1500 Z" fill="#F08C98" {...O} />
				<path d="M-100 1090 Q130 1090 200 1060 Q240 1130 290 1050 Q340 1140 390 1046 Q440 1140 490 1046 Q540 1140 590 1050 Q640 1130 690 1062 Q780 1090 1200 1090 L1200 1500 L-100 1500 Z" fill="#F7B8A4" stroke="#B9485A" strokeWidth={7} />
				<path d="M-60 1225 Q300 1190 540 1225 T1180 1215" fill="none" stroke={INK} strokeWidth={46} /><path d="M-60 1225 Q300 1190 540 1225 T1180 1215" fill="none" stroke="#D93A4E" strokeWidth={32} />
				{Array.from({length: 12}, (_, i) => { const t = (f * 0.022 + random(`im${i}`)) % 1; const x = 250 + i * 36; return <g key={i} transform={`translate(${x + Math.sin(f / 8 + i) * 6} ${1200 - t * 170})`} opacity={1 - t * 0.7}><circle r={21} fill="#8E7BEF" stroke={INK} strokeWidth={5} /><circle cx={-6} cy={-4} r={4} fill="#fff" /><circle cx={7} cy={-4} r={4} fill="#fff" /><path d="M-8 7 h15" stroke="#fff" strokeWidth={4} /></g>; })}
				{/* silver scales stacking */}
				<g transform={`translate(${shake} 0)`}>{Array.from({length: N}, (_, i) => {
					const row = Math.floor(i / 8), c = i % 8, p = Math.min(1, Math.max(0, shown - i)); if (p <= 0) return null;
					const w = 1 - row * 0.085, x = 440 + (c - 3.5) * 62 * w + (row % 2 ? 24 : -8), y = 945 + Math.abs(c - 3.5) * 8 - row * 33 - (1 - p) * 130;
					return <path key={i} d={flakeD(60, `pi${i}`)} transform={`translate(${x} ${y}) rotate(${(random(`pr${i}`) - 0.5) * 30}) scale(1 .46)`} fill={SILVER[i % 4]} stroke="#8C95AB" strokeWidth={6} strokeLinejoin="round" opacity={p} />;
				})}</g>
				{f > tS && Array.from({length: 8}, (_, i) => { const t = ((f - tS + i * 5) % 36) / 36; const d = i % 2 ? 1 : -1; return <Flake key={i} x={440 + d * (180 + t * 160)} y={760 + i * 16 + t * t * 260} r={17} seed={`pq${i}`} rot={t * 300 * d} o={1 - t} />; })}
				{f >= tT && <g transform={`translate(800 625) scale(${sI}) translate(-800 -625)`}><Lens cx={800} cy={625} r={135} px={560} py={830} id="pileL"><BackHand x={795} y={655} s={0.72} id="pileH" patch={0.5 + 0.5 * ramp(f, tT, tT + 24)} /></Lens></g>}
			</FullSvg>
		</Win>
	);
};

// ── skinprinter ──────────────────────────────────────────────────────────────────────────────────────
const SkinPrinter: React.FC<P> = ({dur}) => {
	const f = useCurrentFrame();
	const jig = Math.sin(f * 1.9) * 4;
	const sheet = (i: number, x: number, y: number, r: number, o = 1) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}><path d="M-125 -24 L110 -30 L128 24 L-118 32 Z" fill="#EEA0A4" {...O} strokeWidth={6} />{[-80, -42, 0, 40, 84].map((q, k) => <Flake key={q} x={q} y={(k % 2) * 10 - 5} r={17} seed={`sp${i}${k}`} rot={k * 50} />)}</g>;
	return (
		<Win dur={dur} cam={[1.18, 1.02, 560, 880]} bg="#CFE3FF">
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#CFE3FF" />
				<rect x={150} y={450} width={210} height={170} rx={10} fill="#fff" {...O} strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M176 ${492 + i * 38} h${[150, 110, 136][i]}`} stroke="#9AA6C4" strokeWidth={10} strokeLinecap="round" />)}
				<circle cx={860} cy={520} r={62} fill="#fff" {...O} strokeWidth={6} /><path d={`M860 520 V478 M860 520 L${860 + Math.cos(f / 6) * 34} ${520 + Math.sin(f / 6) * 34}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
				<Floor y={1120} c="#9DB6E0" />
				{Array.from({length: 9}, (_, i) => sheet(i, 590 + (random(`sx${i}`) - 0.5) * 300, 1235 - i * 17 * Math.min(1, 0.5 + f / 60), (random(`sz${i}`) - 0.5) * 24))}
				<g transform={`translate(${jig} ${Math.abs(jig) * 0.6})`}>
					<path d="M440 560 L760 560 L790 650 L410 650 Z" fill="#fff" {...O} /><rect x={360} y={640} width={480} height={290} rx={34} fill="#E6EAF3" {...O} /><rect x={360} y={640} width={480} height={84} rx={34} fill="#7C88A6" {...O} />
					<circle cx={420} cy={682} r={15} fill={f % 24 < 14 ? RED : '#7A2430'} stroke={INK} strokeWidth={5} /><rect x={640} y={660} width={160} height={44} rx={10} fill="#22304F" /><text x={720} y={694} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill="#FF8C96">999+</text>
					<rect x={420} y={828} width={360} height={30} rx={15} fill={INK} />
				</g>
				{[0, 1, 2, 3].map((i) => { const t = ((f + i * 6) % 24) / 24; return sheet(20 + i, 600 + (i % 2 ? 1 : -1) * t * t * (100 + i * 50), 850 + t * 60 + t * t * 260, (i % 2 ? 1 : -1) * t * 46); })}
			</FullSvg>
			<At x={240} y={1010}><Character mood="shocked" sweat size={360} /></At>
			<FullSvg>
				{/* YOU slam the STOP button */}
				<path d={`M300 1190 Q360 1060 ${402} ${800 + Math.abs(Math.sin(f / 3)) * 24}`} fill="none" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d={`M300 1190 Q360 1060 ${402} ${800 + Math.abs(Math.sin(f / 3)) * 24}`} fill="none" stroke={SHIRT} strokeWidth={48} strokeLinecap="round" /><circle cx={404} cy={782 + Math.abs(Math.sin(f / 3)) * 24} r={34} fill={SKIN} {...O} strokeWidth={6} />
				<rect x={372} y={742} width={104} height={46} rx={14} fill={RED} {...O} strokeWidth={6} /><text x={424} y={776} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#fff">STOP</text>
			</FullSvg>
		</Win>
	);
};

// ── cashier ──────────────────────────────────────────────────────────────────────────────────────────
const Cashier: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tS = cue('see', 20), sS = useSpring(tS, 11), on = f >= tS, reach = inOut(ramp(f, 0, 18));
	return (
		<Win dur={dur} cam={[1, 1.12, 560, 1000]} bg="#FFF0C9" z={1 + 0.06 * ramp(f, 0, tS) + 0.16 * inOut(ramp(f, tS - 4, tS + 16))} over={on && <At x={860} y={590} s={sS}><div style={{fontFamily: FONT, fontWeight: 900, fontSize: 150, color: RED, WebkitTextStroke: `14px ${INK}`, paintOrder: 'stroke fill', transform: 'rotate(8deg)'}}>!</div></At>}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#FFF0C9" />
				{/* shelves */}
				{[0, 1, 2].map((r) => <g key={r}>{Array.from({length: 11}, (_, c) => <rect key={c} x={120 + c * 80} y={452 + r * 130 + (c % 3) * 8} width={60} height={88 - (c % 3) * 8} rx={c % 2 ? 22 : 8} fill={['#EF4452', '#3DBE6B', '#FFD23F', '#3D8BFD', '#F28C3B'][(c * 2 + r) % 5]} stroke={INK} strokeWidth={5} />)}<rect x={90} y={540 + r * 130} width={920} height={20} fill="#C08A60" stroke={INK} strokeWidth={5} /></g>)}
			</FullSvg>
			<At x={670 + (on ? 22 * sS : 0)} y={850}><Character mood={on ? 'shocked' : 'happy'} fem hair="#2B160B" shirt="#3DBE6B" glasses={false} size={430} /></At>
			<FullSvg>
				<rect x={565} y={1010} width={96} height={42} rx={8} fill="#fff" stroke={INK} strokeWidth={5} transform="rotate(-3 610 1030)" /><text x={613} y={1042} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={INK} transform="rotate(-3 610 1030)">MAY</text>
				<path d="M-100 1080 H1200 V1500 H-100 Z" fill="#A8714A" {...O} /><rect x={-100} y={1070} width={1300} height={42} fill="#E0A974" {...O} strokeWidth={6} />
				{/* conveyor */}<rect x={110} y={1180} width={860} height={54} rx={20} fill="#39405C" {...O} strokeWidth={6} />{Array.from({length: 10}, (_, i) => <line key={i} x1={130 + ((i * 92 + f * 2) % 860)} x2={116 + ((i * 92 + f * 2) % 860)} y1={1188} y2={1226} stroke="#5C6588" strokeWidth={8} />)}
				{/* register */}<path d="M800 930 h150 v140 h-190 Z" fill="#7C88A6" {...O} /><rect x={816} y={880} width={120} height={70} rx={10} fill="#22304F" {...O} strokeWidth={6} /><text x={876} y={928} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#8EF0B4">$7.25</text>
				<g transform={`translate(${-260 * (1 - reach)} 0)`}><SideHand x={300} y={1010} s={1.0} patch={1} curl={0.1} /></g>
				{on && <Pulse x={458} y={1012} f={f - tS} r0={100} r1={190} />}
			</FullSvg>
		</Win>
	);
};

// ── coins ────────────────────────────────────────────────────────────────────────────────────────────
const Coins: React.FC<P> = ({dur}) => {
	const f = useCurrentFrame();
	const C = Array.from({length: 7}, (_, i) => {
		const t = f - 2 - i * 2.4, land = 11; // falls, then two smaller bounces and a roll to rest
		const tx = 560 + i * 52 + (i % 2) * 14, gy = 1150 + (i % 3) * 34;
		if (t < 0) return {x: 800, y: 770, r: 0, o: 0};
		if (t < land) return {x: 800 + (tx - 800) * (t / land) * 0.7, y: 770 + (gy - 770) * (t / land) ** 2, r: t * 40, o: 1};
		const b = t - land, h = b < 10 ? Math.sin((b / 10) * Math.PI) * 130 : b < 17 ? Math.sin(((b - 10) / 7) * Math.PI) * 46 : 0;
		return {x: 800 + (tx - 800) * (0.7 + 0.3 * Math.min(1, b / 17)), y: gy - h, r: Math.max(0, 17 - b) * 30, o: 1};
	});
	return (
		<Win dur={dur} cam={[1.0, 1.16, 620, 1100]} bg="#FFF0C9">
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#FFE39B" />
				{[0, 1].map((r) => <g key={r} opacity={0.55}>{Array.from({length: 8}, (_, c) => <rect key={c} x={100 + c * 116} y={430 + r * 190} width={92} height={136} rx={c % 2 ? 30 : 10} fill={['#EF4452', '#3DBE6B', '#FFD23F', '#3D8BFD', '#F28C3B'][(c * 2 + r) % 5]} />)}<rect x={60} y={566 + r * 190} width={960} height={22} fill="#C08A60" /></g>)}
				<path d="M-100 1010 H1200 V1500 H-100 Z" fill="#C88B57" {...O} />{[1070, 1150, 1240].map((y, i) => <path key={y} d={`M${100 + i * 60} ${y} q200 -18 420 0 t460 0`} fill="none" stroke="#A8714A" strokeWidth={7} strokeLinecap="round" />)}
				{/* your open hand, waiting */}
				<g transform={`translate(0 ${Math.sin(f / 7) * 5})`}><SideHand x={250} y={1010} s={1.18} patch={1} curl={-0.1} /></g>
				{/* cashier's hand lets go, up high */}
				<SideHand x={960 + ramp(f, 16, 34) * 90} y={690 - ramp(f, 16, 34) * 40} s={0.95} flip skin={HER} sleeve="#3DBE6B" cuff="#278A4A" rot={-20} curl={0.5 - 0.6 * ramp(f, 0, 8)} />
				{C.map((c, i) => c.o > 0 && <g key={i}><ellipse cx={c.x} cy={1176 + (i % 3) * 34} rx={40} ry={10} fill="#00000030" /><g transform={`translate(${c.x} ${c.y})`}><ellipse rx={44} ry={Math.max(14, Math.abs(Math.cos((c.r * Math.PI) / 180)) * 44 * (c.r ? 1 : 0.45))} fill={i % 3 === 2 ? '#D98A4E' : '#E3E8F2'} {...O} strokeWidth={6} /><ellipse rx={27} ry={Math.max(7, Math.abs(Math.cos((c.r * Math.PI) / 180)) * 27 * (c.r ? 1 : 0.45))} fill="none" stroke="#00000035" strokeWidth={5} /></g></g>)}
				{[13, 16, 20].map((q, i) => f > q && f < q + 9 && <g key={q} transform={`translate(${620 + i * 110} ${1130})`}>{[-50, -90, -130].map((a) => <line key={a} x1={Math.cos((a * Math.PI) / 180) * 52} y1={Math.sin((a * Math.PI) / 180) * 52} x2={Math.cos((a * Math.PI) / 180) * 88} y2={Math.sin((a * Math.PI) / 180) * 88} stroke={INK} strokeWidth={9} strokeLinecap="round" />)}</g>)}
			</FullSvg>
		</Win>
	);
};

// ── nogerms ──────────────────────────────────────────────────────────────────────────────────────────
const NoGerms: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const s = useSpring(cue('zero', 10), 9), mx = 430 + Math.sin(f / 9) * 130, my = 900 + Math.cos(f / 9) * 36;
	return (
		<Win dur={dur} cam={[1.0, 1.14, 520, 900]} bg="#C8F5DD" over={<Tag x={540} y={530} text="germs found: 0" bg={GREEN} fg="#fff" size={70} s={s} rot={-3} />}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#BDF0D6" />
				{Array.from({length: 9}, (_, i) => <line key={i} x1={60 + i * 120} x2={60 + i * 120} y1={300} y2={1400} stroke="#9FE0BF" strokeWidth={4} />)}{Array.from({length: 9}, (_, i) => <line key={`h${i}`} y1={360 + i * 120} y2={360 + i * 120} x1={0} x2={1080} stroke="#9FE0BF" strokeWidth={4} />)}
				<BackHand x={470} y={1010} s={1.36} id="ng" rot={-5} />
				{/* magnifier sweep */}
				<g transform={`translate(${mx + 70} ${my + 50})`}><path d="M120 120 L270 290" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d="M120 120 L270 290" stroke="#F28C3B" strokeWidth={44} strokeLinecap="round" /><circle r={158} fill="#DDF4FF" opacity={0.45} /><circle r={158} fill="none" stroke={INK} strokeWidth={34} /><circle r={158} fill="none" stroke="#E6EAF3" strokeWidth={18} /><path d="M-96 -62 Q-70 -108 -16 -116" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" /></g>
			</FullSvg>
		</Win>
	);
};

// ── triggers ─────────────────────────────────────────────────────────────────────────────────────────
const Triggers: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tt = [cue('stress', NEVER), cue('cut', NEVER), cue('strep', NEVER)];
	const ss = [useSpring(tt[0], 10), useSpring(tt[1], 10), useSpring(tt[2], 10)];
	const pos: [number, number, string, number][] = [[270, 620, 'face-with-spiral-eyes', -6], [810, 620, 'adhesive-bandage', 5], [810, 985, 'red-question-mark', -4]];
	return (
		<Win dur={dur} cam={[1.1, 1.0, 540, 760]} bg="#D9A56C" over={<Tag x={640} y={1190} text="common triggers" bg="#fff" size={50} s={ss[0]} rot={-2} />}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#D9A56C" />{Array.from({length: 90}, (_, i) => <circle key={i} cx={random(`cx${i}`) * 1080} cy={380 + random(`cy${i}`) * 920} r={5 + random(`cr${i}`) * 6} fill={i % 2 ? '#C28F57' : '#E8BC88'} />)}
				{pos.map(([x, y], i) => f >= tt[i] && <path key={i} d={`M540 790 L${540 + (x - 540) * Math.min(1, ss[i])} ${790 + (y - 110 - 790) * Math.min(1, ss[i])}`} stroke="#C21F33" strokeWidth={9} />)}
				<g transform="rotate(-2 540 820)"><rect x={400} y={650} width={280} height={320} fill="#fff" {...O} strokeWidth={6} /><clipPath id="trC"><rect x={422} y={672} width={236} height={226} /></clipPath><rect x={422} y={672} width={236} height={226} fill="#BFE6FB" /><g clipPath="url(#trC)"><BackHand x={540} y={830} s={0.62} id="trH" /></g><text x={540} y={948} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={INK}>FLARE</text><circle cx={540} cy={654} r={18} fill={RED} {...O} strokeWidth={5} /></g>
			</FullSvg>
			{pos.map(([x, y, , r], i) => f < tt[i] && <At key={`q${i}`} x={x} y={y} s={1 + 0.04 * Math.sin(f / 5 + i * 2)}><div style={{transform: `rotate(${r + Math.sin(f / 7 + i) * 2}deg)`, width: 230, height: 250, background: '#F3E3C8', border: `6px dashed ${INK}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 150, color: '#A8714A'}}>?</div></At>)}
			{pos.map(([x, y, ic, r], i) => f >= tt[i] && <At key={i} x={x} y={y} s={1.7 - 0.7 * Math.min(1, ss[i])} style={{opacity: Math.min(1, ss[i] * 2)}}><div style={{transform: `rotate(${r}deg)`, width: 230, height: 250, background: '#fff', border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', boxShadow: '0 8px 0 rgba(0,0,0,.25)'}}><div style={{width: 190, height: 206, background: ['#FFE08A', '#CFE3FF', '#FFD0E4'][i], display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name={ic} size={150} /></div><div style={{position: 'absolute', top: -20, left: 96, width: 32, height: 32, borderRadius: 20, background: RED, border: `5px solid ${INK}`}} /></div></At>)}
			<At x={245} y={1080}><Character mood="confused" size={310} /></At>
		</Win>
	);
};

// ── strep ────────────────────────────────────────────────────────────────────────────────────────────
const Strep: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tY = cue('yes', NEVER), k = ramp(f, tY, tY + 30), go = f >= tY;
	return (
		<Win dur={dur} cam={[1.22, 1.0, 660, 640]} bg="#FFD0E4">
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#FFC6DE" />{Array.from({length: 8}, (_, i) => <rect key={i} x={90 + i * 124} y={300} width={60} height={1100} fill="#FFD6E8" />)}
				<rect x={150} y={450} width={230} height={170} rx={12} fill="#9AD0FF" {...O} strokeWidth={6} /><circle cx={320} cy={502} r={24} fill={YELLOW} /><line x1={265} x2={265} y1={450} y2={620} stroke={INK} strokeWidth={5} />
			</FullSvg>
			<At x={320} y={950}><Character mood="tired" marks={['throat']} size={440} /></At>
			<FullSvg>
				<path d="M60 1180 Q320 1110 600 1190 V1420 H60 Z" fill="#8E7BEF" {...O} />
				<Lens cx={740} cy={640} r={185} px={372} py={1050} id="stL" bg="#8E1F36">
					{/* open throat: red walls, uvula, swollen tonsils with white spots, tongue */}
					<ellipse cx={740} cy={640} rx={200} ry={196} fill="#C93A50" /><ellipse cx={740} cy={640} rx={118} ry={120} fill="#5C1022" />
					<path d="M716 470 h48 v86 q-24 52 -48 0 Z" fill="#EF6A7C" {...O} strokeWidth={6} />
					{[-1, 1].map((d) => <g key={d}><ellipse cx={740 + d * 128} cy={640} rx={58} ry={84} fill="#F0808C" {...O} strokeWidth={6} />{[[0, -34], [d * 12, 6], [-d * 10, 36]].map(([a, b], i) => <circle key={i} cx={740 + d * 128 + a} cy={640 + b} r={11} fill="#FFF6DC" />)}</g>)}
					<path d="M580 850 Q740 690 900 850 Z" fill="#F38BA0" {...O} strokeWidth={6} />
					{/* strep = round germs in chains */}
					{[0, 1, 2].map((c) => <g key={c} transform={`translate(${690 + c * 46} ${625 + c * 34}) rotate(${c * 50 - 30 + Math.sin(f / 10 + c) * 12})`}>{[0, 1, 2, 3].map((q) => <circle key={q} cx={q * 27 - 40} cy={Math.sin(q + f / 7) * 7} r={15} fill="#7CE07A" stroke={INK} strokeWidth={5} />)}</g>)}
				</Lens>
				{go && Array.from({length: 7}, (_, i) => { const t = (f - tY) / 22 - i * 0.1; return t > 0 && t < 1.1 && <g key={i} transform={`translate(${610 - Math.sin(Math.min(1, t) * 3.1) * 44} ${770 + Math.min(1, t) * 200})`}><circle r={18} fill="#8E7BEF" stroke={INK} strokeWidth={5} /><circle cx={-5} cy={-3} r={4} fill="#fff" /><circle cx={6} cy={-3} r={4} fill="#fff" /></g>; })}
				<Lens cx={740} cy={1065} r={165} id="stH" bg="#FFF3E4"><g><BackHand x={735} y={1105} s={0.9} id="stB" patch={0.12 + 0.88 * k} /></g></Lens>
				{go && <Pulse x={745} y={1068} f={f - tY} r0={175} r1={235} />}
			</FullSvg>
		</Win>
	);
};

// ── finger ───────────────────────────────────────────────────────────────────────────────────────────
const Finger: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tS = cue('swollen', 40), k = inOut(ramp(f, tS - 18, tS + 8));
	return (
		<Win dur={dur} cam={[1, 1, 440, 830]} z={1 + 0.22 * inOut(ramp(f, 6, Math.max(40, dur)))} bg="#D3E3FF">
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#D3E3FF" />
				{Array.from({length: 4}, (_, i) => <rect key={i} x={520} y={440 + i * 44} width={420} height={30} fill="#fff" stroke="#A9BEE0" strokeWidth={4} />)}<rect x={150} y={440} width={180} height={230} fill="#FFE08A" {...O} strokeWidth={6} /><text x={240} y={540} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill={INK}>HANG</text><text x={240} y={590} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill={INK}>IN</text>
				<rect x={-100} y={960} width={1300} height={500} fill="#D9A877" {...O} />
				<rect x={420} y={980} width={500} height={230} rx={22} fill="#8C97B5" {...O} />{Array.from({length: 3}, (_, r) => Array.from({length: 8}, (_, c) => <rect key={`${r}${c}`} x={440 + c * 58} y={1000 + r * 52} width={48} height={42} rx={8} fill="#39405C" />))}
				<rect x={180} y={1100} width={110} height={110} rx={14} fill="#EF4452" {...O} /><path d="M290 1125 q48 26 0 62" fill="none" stroke={INK} strokeWidth={14} />{[0, 1].map((i) => <path key={i} d={`M${212 + i * 40} ${1080 - (f % 30)} q10 -16 0 -32`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - (f % 30) / 30} />)}
			</FullSvg>
			<At x={800} y={860}><Character mood={k > 0.5 ? 'pain' : 'worried'} sweat={k > 0.5} size={390} /></At>
			<FullSvg>
				<BackHand x={420} y={985} s={1.36} id="fg" swell={2} sk={k * (1 + 0.1 * Math.sin(f / 3))} rot={2 + Math.sin(f / 8) * 1.5} />
				{k > 0.6 && <Pulse x={420} y={700} f={f - tS} r0={80} r1={190} />}
				{k > 0.6 && [[-130, -60, 200], [-140, 40, 180], [120, -70, -20], [132, 36, 0]].map(([x, y, a], i) => <line key={i} x1={420 + x} y1={690 + y} x2={420 + x + Math.cos((a * Math.PI) / 180) * 44} y2={690 + y + Math.sin((a * Math.PI) / 180) * 44} stroke={RED} strokeWidth={13} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 4)} />)}
			</FullSvg>
		</Win>
	);
};

// ── waiting ──────────────────────────────────────────────────────────────────────────────────────────
const Waiting: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tH = cue('hit', 12), tJ = cue('joint', NEVER), on = f >= tH, sH = useSpring(tH, 10), sJ = useSpring(tJ, 10);
	const ppl = [{x: 255, fem: true, hair: '#C2512B', shirt: '#FFD23F'}, {x: 540, me: true}, {x: 825, fem: false, shirt: '#8E5AD9'}] as {x: number; fem?: boolean; hair?: string; shirt?: string; me?: boolean}[];
	return (
		<Win dur={dur} cam={[1.0, 1.14, 540, 900]} bg="#C8F5DD" over={f >= tJ && <Tag x={540} y={1195} text="psoriatic arthritis" bg={RED} fg="#fff" size={66} s={sJ} rot={-2} />}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#C8F0E4" /><rect x={-100} y={300} width={1300} height={130} fill="#A6DDCC" />
				<rect x={150} y={470} width={200} height={150} rx={10} fill="#fff" {...O} strokeWidth={6} /><path d="M250 496 v98 M201 545 h98" stroke={RED} strokeWidth={26} />
				<circle cx={830} cy={540} r={66} fill="#fff" {...O} strokeWidth={6} /><path d="M830 540 V496 M830 540 L866 540" stroke={INK} strokeWidth={8} strokeLinecap="round" />
				<Floor y={1150} c="#8CCBB8" />
				{ppl.map((p, i) => <g key={i}><rect x={p.x - 130} y={800} width={260} height={330} rx={34} fill="#4C78C9" {...O} /><rect x={p.x - 142} y={1080} width={284} height={54} rx={20} fill="#3B62AD" {...O} /><path d={`M${p.x - 106} 1134 v110 M${p.x + 106} 1134 v110`} stroke={INK} strokeWidth={16} /></g>)}
				{on && <circle cx={540} cy={900} r={190 * Math.min(1, sH)} fill={RED} opacity={0.25 + 0.1 * Math.sin(f / 6)} />}
			</FullSvg>
			{ppl.map((p, i) => <At key={i} x={p.x} y={930 - (p.me && on ? 24 * Math.min(1, sH) : 0)} s={p.me && on ? 1 + 0.14 * Math.min(1, sH) : 1} style={{filter: !p.me && on ? 'grayscale(0.6) opacity(0.8)' : undefined}}><Character {...(p.me ? {} : {fem: p.fem, hair: p.hair, shirt: p.shirt, glasses: false})} mood={p.me && on ? 'pain' : 'neutral'} size={280} /></At>)}
			<FullSvg>
				{f >= tJ - 18 && <g transform={`translate(540 635) scale(${ramp(f, tJ - 18, tJ - 10)}) translate(-540 -635)`}><Lens cx={540} cy={635} r={112} id="wtL" px={540} py={800}><BackHand x={540} y={676} s={0.62} id="wtH" swell={2} sk={1} /></Lens><Pulse x={540} y={635} f={f} r0={120} r1={165} /></g>}
			</FullSvg>
		</Win>
	);
};

// ── savecard ─────────────────────────────────────────────────────────────────────────────────────────
const SaveCard: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tt = [cue('flakes', 20), cue('dents', 40), cue('joints', 70)], ss = [useSpring(tt[0], 10), useSpring(tt[1], 10), useSpring(tt[2], 10)], sH = useSpring(0, 12);
	const rows = ['FLAKES', 'NAIL DENTS', 'SORE JOINTS'];
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.05 * inOut(ramp(f, 0, dur))}) rotate(${-1 + ramp(f, 0, dur) * 2}deg)`, transformOrigin: '540px 840px'}}>
			<div style={{position: 'absolute', left: 120, top: 395, width: 840, height: 890, background: '#FFFDF4', border: `9px solid ${INK}`, borderRadius: 46, boxShadow: `0 14px 0 ${INK}`, boxSizing: 'border-box', transform: `scale(${0.85 + 0.15 * sH})`}}>
				<div style={{height: 150, background: RED, borderRadius: '36px 36px 0 0', borderBottom: `9px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 66}}><svg width={54} height={74} viewBox="0 0 54 74"><path d="M5 5 H49 V68 L27 50 L5 68 Z" fill={YELLOW} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></svg>PSORIASIS SIGNS</div>
				{rows.map((r, i) => {
					const on = f >= tt[i], cur = on && (i === 2 || f < tt[i + 1]);
					return (
						<div key={r} style={{position: 'absolute', left: 34, top: 178 + i * 226, width: 754, height: 206, boxSizing: 'border-box', borderRadius: 30, border: on ? `7px solid ${INK}` : '7px dashed #C6CBD8', background: on ? ['#E3EAF8', '#FFF0C4', '#FFDBDF'][i] : 'transparent', transform: `scale(${on ? (0.8 + 0.2 * ss[i]) * (cur ? 1.03 : 1) : 1})`, display: 'flex', alignItems: 'center', gap: 30, paddingLeft: 22, overflow: 'hidden'}}>
							{on ? <>
								<svg width={200} height={178} viewBox="0 0 200 178" style={{flex: 'none'}}>
									<clipPath id={`sv${i}`}><rect width={200} height={178} rx={22} /></clipPath><rect width={200} height={178} rx={22} fill="#fff" /><g clipPath={`url(#sv${i})`}>
										{i === 0 && <><rect width={200} height={178} fill="#23367F" /><Plaque cx={100} cy={92} rx={68} ry={50} seed="svp" scale={18} />{[0, 1, 2, 3].map((q) => { const t = ((f + q * 9) % 36) / 36; return <Flake key={q} x={40 + q * 42} y={110 + t * 80} r={11} seed={`sv${q}`} rot={t * 200} o={1 - t} />; })}</>}
										{i === 1 && <><rect width={200} height={178} fill="#BFE6FB" /><path d="M34 220 V76 Q34 8 100 8 Q166 8 166 76 V220 Z" fill={SKIN} {...O} /><path d="M58 128 V72 Q58 30 100 30 Q142 30 142 72 V128 Q100 146 58 128 Z" fill="#F8E6CC" stroke="#9C6B57" strokeWidth={6} />{[[80, 62], [104, 52], [124, 70], [92, 86], [116, 96], [76, 104], [100, 114], [128, 112]].map(([x, y], q) => <circle key={q} cx={x} cy={y} r={6.5} fill="#8B5E4B" />)}</>}
										{i === 2 && <><rect width={200} height={178} fill="#FFC9CF" /><BackHand x={96} y={216} s={0.74} id="svb" swell={2} sk={1} patch={0.9} /><Pulse x={98} y={70} f={f} r0={34} r1={88} /></>}
									</g><rect x={3} y={3} width={194} height={172} rx={20} fill="none" stroke={INK} strokeWidth={6} />
								</svg>
								<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 64, color: INK, whiteSpace: 'nowrap'}}>{r}</div>
							</> : <div style={{width: '100%', textAlign: 'center', marginLeft: -22, fontFamily: FONT, fontWeight: 900, fontSize: 90, color: '#C6CBD8'}}>{i + 1}</div>}
						</div>
					);
				})}
			</div>
		</div>
	);
};

// ── xray ─────────────────────────────────────────────────────────────────────────────────────────────
const Xray: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tD = cue('damage', NEVER), tP = cue('perm', NEVER), k = ramp(f, tD - 4, tD + 14), sP = useSpring(tP, 9);
	const bones: [number, number, number][] = [[-120, 40, -16], [-44, 0, -4], [34, 12, 6], [104, 62, 16]];
	return (
		<Win dur={dur} cam={[1, 1, 380, 720]} z={1 + 0.05 * ramp(f, 0, 30) + 0.17 * inOut(ramp(f, tD - 8, tD + 22))} bg="#E3F5F1" over={f >= tP && <Tag x={420} y={1190} text="can't be undone" bg={RED} fg="#fff" size={56} s={sP} rot={-3} />}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#D5F0EA" /><rect x={720} y={440} width={220} height={190} rx={10} fill="#fff" {...O} strokeWidth={6} />{[['E', 64], ['F P', 44], ['T O Z', 30]].map(([t, z], i) => <text key={i} x={830} y={508 + i * 46} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={z as number} fill={INK}>{t}</text>)}
				<Floor y={1160} c="#A9D8CC" />
				{/* lightbox */}
				<rect x={150} y={440} width={460} height={620} rx={26} fill="#C9D3E6" {...O} /><rect x={178} y={468} width={404} height={564} rx={14} fill="#0F2244" /><rect x={178} y={468} width={404} height={564} rx={14} fill="#2E6BC0" opacity={0.28 + 0.05 * Math.sin(f / 9)} />
				<g transform="translate(390 560)" stroke="#BFE3FF" strokeWidth={4} fill="#EAF7FF">
					{bones.map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>{[[0, 66], [80, 78], [174, 96]].map(([t, l], q) => <path key={q} d={`M-15 ${t} Q0 ${t - 14} 15 ${t} L10 ${t + l * 0.5} L17 ${t + l - 12} Q0 ${t + l + 4} -17 ${t + l - 12} L-10 ${t + l * 0.5} Z`} />)}</g>)}
					<g transform="translate(-170 210) rotate(-46)">{[[0, 70], [84, 84]].map(([t, l], q) => <path key={q} d={`M-15 ${t} Q0 ${t - 14} 15 ${t} L10 ${t + l * 0.5} L17 ${t + l - 12} Q0 ${t + l + 4} -17 ${t + l - 12} L-10 ${t + l * 0.5} Z`} />)}</g>
					{[[-70, 310], [-20, 320], [34, 318], [80, 312], [-44, 366], [8, 372], [56, 362]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={25} />)}
					<path d="M-50 412 l36 0 l6 90 h-46 Z M14 412 l36 0 l6 90 h-46 Z" />
				</g>
				{/* damaged joint */}
				<circle cx={341} cy={634} r={26 + 28 * k} fill={RED} opacity={0.15 + 0.6 * k} />
				{k > 0.3 && <><path d="M312 622 l18 12 l-8 12 l22 4 l8 -16 l20 8" fill="none" stroke="#0F2244" strokeWidth={9} strokeLinejoin="round" /><circle cx={341} cy={634} r={70} fill="none" stroke={RED} strokeWidth={11} /><Pulse x={341} y={634} f={f - tD} r0={74} r1={140} /></>}
			</FullSvg>
			<At x={790} y={930}><Character mood={f >= tD ? 'worried' : 'neutral'} shirt="#FFFFFF" glasses={false} fem hair="#3A3F55" size={390} /></At>
			<FullSvg>
				<path d="M728 1004 Q730 1092 790 1092 Q850 1092 852 1004" fill="none" stroke={INK} strokeWidth={9} /><circle cx={790} cy={1098} r={17} fill="#9AA3B8" stroke={INK} strokeWidth={5} />
				<path d={`M690 1130 Q600 1040 ${470 - 30 * k} ${740 - 20 * k}`} fill="none" stroke={INK} strokeWidth={58} strokeLinecap="round" /><path d={`M690 1130 Q600 1040 ${470 - 30 * k} ${740 - 20 * k}`} fill="none" stroke="#fff" strokeWidth={44} strokeLinecap="round" /><circle cx={466 - 30 * k} cy={730 - 20 * k} r={32} fill={SKIN} {...O} strokeWidth={6} /><path d={`M${452 - 30 * k} ${712 - 20 * k} l-34 -34`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M${452 - 30 * k} ${712 - 20 * k} l-34 -34`} stroke={SKIN} strokeWidth={14} strokeLinecap="round" />
			</FullSvg>
		</Win>
	);
};

// ── psodate ──────────────────────────────────────────────────────────────────────────────────────────
const PsoDate: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tH = cue('hide', NEVER), tT = cue('tell', NEVER), hide = inOut(ramp(f, tH, tH + 14)) - 0.55 * inOut(ramp(f, tT, tT + 14)), sH = useSpring(tH, 10), sT = useSpring(tT, 10);
	const fl = 1 + 0.1 * Math.sin(f / 3);
	return (
		<Win dur={dur} cam={[1.0, 1.12, 470, 980]} bg="#3B2350" over={<><Tag x={330} y={540} text="hide" bg={RED} fg="#fff" size={84} s={sH} rot={-5} /><Tag x={745} y={540} text="tell" bg={GREEN} fg="#fff" size={84} s={sT} rot={5} /></>}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#4A2C66" />{Array.from({length: 7}, (_, r) => Array.from({length: 10}, (_, c) => <rect key={`${r}${c}`} x={60 + c * 110 + (r % 2) * 55 - 55} y={400 + r * 80} width={102} height={72} rx={6} fill={(r + c) % 4 ? '#553474' : '#5F3B82'} />))}
				<rect x={400} y={440} width={280} height={320} rx={140} fill="#22305F" {...O} /><circle cx={590} cy={540} r={32} fill="#FFF4C2" />{[[450, 520], [500, 600], [470, 660], [620, 640]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 8 + i)} />)}<line x1={540} x2={540} y1={440} y2={760} stroke={INK} strokeWidth={6} />
				<path d="M60 430 Q540 560 1020 430" fill="none" stroke={INK} strokeWidth={5} />{Array.from({length: 12}, (_, i) => { const x = 110 + i * 78, y = 430 + Math.sin(((x - 60) / 960) * Math.PI) * 64; return <circle key={i} cx={x} cy={y + 18} r={15} fill={['#FFD36B', '#FF8FB1', '#8FE3FF'][i % 3]} stroke={INK} strokeWidth={4} opacity={0.75 + 0.25 * Math.sin(f / 9 + i * 2)} />; })}
			</FullSvg>
			<At x={300} y={880}><Character mood={f >= tH ? 'worried' : 'happy'} sweat={f >= tH} size={370} /></At>
			<At x={780} y={880}><Character mood="happy" fem hair="#2B160B" shirt="#E8566E" glasses={false} size={360} /></At>
			<FullSvg>
				<circle cx={540} cy={900} r={150} fill="#FFD36B" opacity={0.3 * fl} style={{filter: 'blur(30px)'}} />
				{/* table, hands resting on it: they slide under on "hide" */}
				<path d="M60 1072 H1020 V1420 H60 Z" fill="#C93A50" />
				<g transform={`translate(${-70 * hide} ${190 * hide})`}><SideHand x={330} y={1060} s={0.68} patch={1} curl={0.12} rot={-6} /></g>
				<path d="M40 1124 H1040 V1430 H40 Z" fill="#fff" {...O} /><path d={'M40 1124 ' + Array.from({length: 10}, () => 'q50 56 100 0').join(' ')} fill="#FFD9DF" {...O} strokeWidth={6} />
				<rect x={516} y={960} width={48} height={150} rx={10} fill="#FFF6E5" {...O} strokeWidth={6} /><path d={`M540 ${956 - 66 * fl} q30 44 0 64 q-30 -20 0 -64 Z`} fill="#FFB02E" stroke={INK} strokeWidth={5} /><rect x={490} y={1094} width={100} height={30} rx={12} fill="#F2B134" {...O} strokeWidth={6} />
				<path d="M862 1000 h74 q0 70 -37 74 q-37 -4 -37 -74 Z M899 1074 v36 M870 1112 h58" fill="#D93A4E" {...O} strokeWidth={6} />
				{f < tH && [0, 1].map((i) => { const t = ((f + i * 16) % 34) / 34; return <Heart key={i} x={500 + i * 80} y={840 - t * 130} s={1.1} o={1 - t} />; })}
			</FullSvg>
		</Win>
	);
};

// ── treat ────────────────────────────────────────────────────────────────────────────────────────────
const Treat: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tt = [cue('creams', NEVER), cue('light', NEVER), cue('meds', NEVER)], tC = cue('calm', NEVER);
	const ss = [useSpring(tt[0], 10), useSpring(tt[1], 10), useSpring(tt[2], 10)], sC = useSpring(tC + 8, 10);
	const k = 1 - 0.82 * ramp(f, tt[0] + 8, tC + 20), uv = ramp(f, tt[1], tt[1] + 8) * (1 - ramp(f, tt[2], tt[2] + 10));
	return (
		<Win dur={dur} cam={[1.2, 1.0, 540, 860]} bg="#FFE7D2" over={f >= tC + 8 && <Tag x={540} y={1200} text="calmer, not cured" bg={GREEN} fg="#fff" size={66} s={sC} rot={-2} />}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#FFE3C9" />{Array.from({length: 6}, (_, r) => Array.from({length: 8}, (_, c) => <rect key={`${r}${c}`} x={40 + c * 130} y={360 + r * 130} width={122} height={122} rx={12} fill={(r + c) % 2 ? '#FFEBD8' : '#FFDDBE'} />))}
				<rect x={-100} y={1120} width={1300} height={400} fill="#8EC9E8" {...O} />
				{uv > 0 && <path d="M390 560 L690 560 L860 1180 L220 1180 Z" fill="#8E5AFF" opacity={0.34 * uv} />}
				<BackHand x={540} y={990} s={1.28} id="tr" patch={k} rot={Math.sin(f / 14) * 1.5} />
				{/* cream swipe */}
				{f >= tt[0] && <path d="M440 985 q60 -40 110 -6 t110 -8" fill="none" stroke="#fff" strokeWidth={36} strokeLinecap="round" strokeDasharray={300} strokeDashoffset={300 * (1 - ramp(f, tt[0], tt[0] + 8))} opacity={0.92 * (1 - ramp(f, tt[1] + 4, tt[1] + 20))} />}
				{/* light lamp */}
				{f >= tt[1] && <g transform={`translate(0 ${-230 * (1 - Math.min(1, ss[1]))})`}><rect x={360} y={452} width={360} height={104} rx={26} fill="#E6EAF3" {...O} />{[0, 1, 2].map((i) => <rect key={i} x={390 + i * 104} y={520} width={90} height={26} rx={13} fill="#B98CFF" stroke={INK} strokeWidth={5} />)}</g>}
			</FullSvg>
			{f >= tt[0] && <At x={235} y={700} s={Math.min(1.05, ss[0])}><div style={{transform: 'rotate(-10deg)'}}><Icon name="lotion-bottle" size={230} /></div></At>}
			{f >= tt[2] && <><At x={850} y={660} s={Math.min(1.05, ss[2])}><div style={{transform: 'rotate(8deg)'}}><Icon name="syringe" size={200} /></div></At><At x={850} y={880} s={Math.min(1.05, ss[2])}><Icon name="pill" size={160} /></At></>}
		</Win>
	);
};

// ── pullaway ─────────────────────────────────────────────────────────────────────────────────────────
const PullAway: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tP = cue('pull', 24), k = 1 - (1 - ramp(f, tP - 3, tP + 7)) ** 3, up = inOut(ramp(f, 0, 12));
	return (
		<Win dur={dur} cam={[1.0, 1.1, 500, 820]} bg="#BDEE86">
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#FFD27A" />
				{/* gym: mirror wall, rack, kettlebells */}
				<rect x={130} y={430} width={820} height={330} rx={12} fill="#CFEBFF" {...O} strokeWidth={6} /><path d="M200 760 L420 430 H500 L280 760 Z M640 760 L860 430 H890 L670 760 Z" fill="#fff" opacity={0.6} />
				<rect x={110} y={880} width={860} height={26} fill="#7C88A6" {...O} strokeWidth={6} />{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${180 + i * 122} 862)`}><rect x={-34} y={-8} width={68} height={16} fill="#39405C" />{[-44, 30].map((q) => <rect key={q} x={q} y={-26} width={22} height={52} rx={7} fill={['#EF4452', '#3D8BFD', '#3DBE6B'][i % 3]} stroke={INK} strokeWidth={5} />)}</g>)}
				<Floor y={1110} c="#6C7699" line="#ffffff22" />
			</FullSvg>
			<FullSvg><path d="M78 1020 H392 V1400 H78 Z" fill={SHIRT} {...O} /><path d={`M${716 + 22 * k} 1020 h276 v380 h-276 Z`} fill="#F28C3B" {...O} /></FullSvg>
			<At x={235} y={840}><Character mood={k > 0.4 ? 'sad' : 'happy'} size={360} /></At>
			<At x={855 + 22 * k} y={840}><div style={{transform: `rotate(${12 * k}deg)`, transformOrigin: '50% 100%'}}><Character mood={k > 0.2 ? 'shocked' : 'happy'} fem hair="#8A5A2B" shirt="#F28C3B" glasses={false} size={350} /></div></At>
			<FullSvg>
				{/* raised hands for a high five; his yanks back */}
				<SideHand x={440} y={1100 - 70 * up} s={0.62} rot={-58} patch={1} curl={0.02} sleeve={SHIRT} />
				<SideHand x={655 + 130 * k} y={1100 - 70 * up + 20 * k} s={0.62} flip rot={-58 + 10 * k} skin={HER} sleeve="#F28C3B" cuff="#BF6420" curl={0.04 + 0.7 * k} />
				{k > 0.1 && [0, 1, 2].map((i) => <path key={i} d={`M${610 + i * 6} ${800 + i * 62} h${70 * (1 - ramp(f, tP + 4, tP + 18))}`} stroke={INK} strokeWidth={10} strokeLinecap="round" opacity={1 - ramp(f, tP + 8, tP + 20)} />)}
			</FullSvg>
		</Win>
	);
};

// ── grouphug ─────────────────────────────────────────────────────────────────────────────────────────
const GroupHug: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tH = cue('hug', 10), s = useSpring(tH - 6, 12), sT = useSpring(tH + 4, 10), g = 1 - Math.min(1.04, s);
	const arm = (d: string, c: string) => <><path d={d} fill="none" stroke={INK} strokeWidth={76} strokeLinecap="round" /><path d={d} fill="none" stroke={c} strokeWidth={60} strokeLinecap="round" /></>;
	return (
		<Win dur={dur} cam={[1.0, 1.1, 540, 900]} bg="#A9DCFF" over={<Tag x={540} y={530} text="not an infection" bg="#fff" size={68} s={sT} rot={-2} />}>
			<FullSvg>
				<rect x={-100} y={300} width={1300} height={1100} fill="#A9DCFF" /><Sun x={860} y={640} r={50} f={f} />
				{[0, 1].map((i) => <g key={i} transform={`translate(${((f * 0.8 + i * 520) % 1200) - 60} ${640 + i * 60})`} fill="#fff"><circle r={40} /><circle cx={44} cy={-12} r={50} /><circle cx={94} r={38} /></g>)}
				<path d="M-100 1010 Q200 930 540 1000 T1200 980 V1500 H-100 Z" fill="#8ED66F" {...O} /><path d="M-100 1130 Q300 1080 1200 1140 V1500 H-100 Z" fill="#6FC257" />
				{[170, 930].map((x) => <g key={x}><rect x={x - 18} y={860} width={36} height={170} fill="#8B5E3C" {...O} strokeWidth={6} /><circle cx={x} cy={800} r={96} fill="#3DBE6B" {...O} /></g>)}
			</FullSvg>
			<At x={250 - 260 * g} y={945}><div style={{transform: `rotate(${8 * (1 - g)}deg)`}}><Character mood="happy" fem hair="#C2512B" shirt="#FFD23F" glasses={false} size={370} /></div></At>
			<At x={830 + 260 * g} y={945}><div style={{transform: `rotate(${-8 * (1 - g)}deg)`}}><Character mood="happy" fem={false} shirt="#8E5AD9" glasses={false} size={370} /></div></At>
			<At x={540} y={960}><Character mood="happy" size={410} /></At>
			<FullSvg>
				<g transform={`translate(${-300 * g} 0)`}>{arm('M205 1105 Q300 1190 470 1120', '#FFD23F')}<circle cx={488} cy={1112} r={38} fill={SKIN} {...O} strokeWidth={6} /></g>
				<g transform={`translate(${300 * g} 0)`}>{arm('M880 1105 Q780 1200 612 1140', '#8E5AD9')}<circle cx={592} cy={1132} r={38} fill={SKIN} {...O} strokeWidth={6} /></g>
				{f > tH && [0, 1, 2, 3].map((i) => { const t = ((f - tH + i * 9) % 36) / 36; return <Heart key={i} x={360 + i * 120} y={760 - t * 90} s={1.2} o={1 - t} />; })}
			</FullSvg>
		</Win>
	);
};

export const PSORIASIS_KINDS: Record<string, React.FC<P>> = {handshake: Handshake, pillow: Pillow, hoodie: Hoodie, turnover: Turnover, pile: Pile, skinprinter: SkinPrinter, cashier: Cashier, coins: Coins, nogerms: NoGerms, triggers: Triggers, strep: Strep, finger: Finger, waiting: Waiting, savecard: SaveCard, xray: Xray, psodate: PsoDate, treat: Treat, pullaway: PullAway, grouphug: GroupHug};
void BLUE;
