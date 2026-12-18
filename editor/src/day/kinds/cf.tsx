// New explain kinds for 020 cystic fibrosis. Helpers come from ../Explain (exported there). Register each kind in the map below.
//   apart    – park (sky, trees, bench, string lights): YOU (left) and a friend with CF (right, fem, teal tee). A tape measure on
//              the ground between them reads 6 FT. cues: tape (tape extends + 6 FT tag), reach (both lean in, moods go sad, hearts
//              float from each of them and stop at an invisible dashed line in the middle). opts: out (tape already out),
//              reaching (already leaning, hearts from frame 0: use both for a cold open), meet (close shot, no tape, both happy,
//              phone + FINALLY MET! tag), night (dark park, glowing string lights, moon), mood (override YOU's mood)
//   vest     – bedroom (Bedroom): YOU sitting up in bed wearing the airway-clearance vest (mark 'vest'), hoses over the blanket to a
//              compressor with a dial + power light. Inset bubble = an airway with mucus blobs that shake loose and drift up.
//              cue on (compressor starts: vest jitters, shake lines, dial swings, blobs loosen, AIRWAY CLEARANCE tag).
//              opts: on (already running), night, mood, label
//   gene     – DNA double helix across the stage + CFTR GENE tag; cue break: the middle rung snaps (red, gap + crack), red glow,
//              push-in, BROKEN tag. opts: label, brokenLabel
//   cftr     – cell cross-section: airway on top with a mucus layer and waving cilia, a row of 5 cells, a salt gate (channel) in the
//              middle cell. Healthy: SALT dots go out through the gate, WATER drops rise between the cells, mucus thin + watery.
//              cues: lock (gate closes + red X, salt piles up inside, `lockLabel` tag, default GATE BROKEN), water (drops stop
//              below the cells + small X, mucus starts thickening), glue (mucus thick yellow-green, germs stick in it, TRAPPED).
//              opts: locked, dry, glued (start states), lockLabel
//   lungs    – big lungs with the bronchial tree. cues: thick (yellow-green glue blobs swell in the airways, LIKE GLUE tag),
//              trap (germs come down the windpipe and get stuck in the blobs, wobbling, TRAPPED tag). opts: thick (start state)
//   enzymes  – breakfast table (gingham cloth, kitchen window), YOU behind a waffle plate. cues: pill (a big enzyme capsule pops in
//              + ENZYMES tag), every (the plate slides left, a sandwich / salad bowl / milk glass slide in, each gets a capsule)
//   carriers – two parents on a sofa (mom fem pink tee, dad teal tee), each with a half-red DNA badge (1 copy) + a green tag
//              (`label`, default "1 copy each · no symptoms"). cues: kids (4 baby slots with lines from the sofa, badges: none,
//              carrier, CF, carrier), hit (the CF baby glows red, grows, 1 IN 4 tag, parents worried)
//   era      – sepia 1950s polaroid: a child walks a dotted path toward a school. cue stop: the walk stops halfway, the path ahead
//              turns red with an X, the school greys out. opts: label (polaroid caption, default 1950s)
//   life     – lifespan bar 0 → 66+ with milestone icons (school 6, graduation 18, house 30, cake 66), a grey 1950s ghost segment,
//              YOU riding the fill front. cue max (the fill arrives at the end, 66+ tag). opts: max (default 66)
import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import type {P} from '../Explain';
import {At, Bedroom, CL, CY, Frame, FullSvg, NEVER, PX0, PX1, PY0, PY1, Tag, Virus, inOut, ramp, useSpring} from '../Explain';
import {Character, Mood} from '../Character';
import {Icon} from '../parts';
import {FONT, GREEN, INK, RED, YELLOW} from '../theme';

const FRIEND = '#2BB3A0';
const GLUE = '#C9D64A';
const GLUE_D = '#7D8A1E';

const mix = (a: string, b: string, t: number) => {
	const A = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
	const B = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
	const k = Math.min(1, Math.max(0, t));
	return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * k).toString(16).padStart(2, '0')).join('');
};

const Heart: React.FC<{x: number; y: number; s?: number; o?: number; fill?: string}> = ({x, y, s = 1, o = 1, fill = '#FF5C8A'}) => (
	<path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 16 C-26 -4 -32 -22 -17 -31 C-7 -37 0 -29 0 -22 C0 -29 7 -37 17 -31 C32 -22 26 -4 0 16 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
);

/** Enzyme capsule (two-tone). */
const Capsule: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
		<path d="M0 -30 L-45 -30 A30 30 0 0 0 -45 30 L0 30 Z" fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
		<path d="M0 -30 L45 -30 A30 30 0 0 1 45 30 L0 30 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
		<path d="M-52 -16 L-18 -16" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
	</g>
);

// ───────────── apart ─────────────
const Tree: React.FC<{x: number; y: number; k?: number; night?: boolean}> = ({x, y, k = 1, night}) => (
	<g transform={`translate(${x} ${y}) scale(${k})`}>
		<rect x={-18} y={0} width={36} height={190} fill={night ? '#4A3A33' : '#8A5A35'} stroke={INK} strokeWidth={6} />
		{[[0, -40, 105], [-72, 10, 78], [72, 10, 78], [0, 30, 80]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={night ? '#2D6B48' : '#3DBE6B'} stroke={INK} strokeWidth={6} />)}
		{[[-30, -60], [40, -20], [-60, 20]].map(([cx, cy], i) => <circle key={`h${i}`} cx={cx} cy={cy} r={16} fill={night ? '#3F8A5E' : '#6BDB8E'} />)}
	</g>
);
const bez = (t: number, a: number, b: number, c: number) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * c;
const Park: React.FC<{id: string; night?: boolean; f: number}> = ({id, night, f}) => (
	<Frame id={id} fill={night ? '#1F2456' : '#A8DCFF'}>
		<rect x={PX0} y={760} width={PX1 - PX0} height={320} fill={night ? '#2E3470' : '#D4F0FF'} opacity={0.85} />
		{night ? <>
			<circle cx={820} cy={540} r={46} fill="#FFF3B0" />
			<circle cx={842} cy={528} r={42} fill="#1F2456" />
			{Array.from({length: 14}, (_, i) => <circle key={i} cx={PX0 + 30 + random(`ps${i}`) * 800} cy={PY0 + 30 + random(`pt${i}`) * 300} r={3 + (i % 3)} fill="#fff" opacity={0.5 + 0.4 * Math.abs(Math.sin(f / 30 + i))} />)}
		</> : <>
			<circle cx={830} cy={520} r={54} fill="#FFD23F" stroke="#FFB648" strokeWidth={8} />
			{[[260, 540, 1], [610, 500, 0.8]].map(([x, y, k], i) => <g key={i} transform={`translate(${x + Math.sin(f / 60 + i) * 10} ${y}) scale(${k})`}>
				<ellipse cx={0} cy={0} rx={70} ry={30} fill="#fff" /><ellipse cx={-40} cy={10} rx={46} ry={24} fill="#fff" /><ellipse cx={44} cy={8} rx={50} ry={26} fill="#fff" />
			</g>)}
		</>}
		{/* far hills */}
		<path d={`M${PX0} 1000 Q300 900 520 980 T${PX1} 960 L${PX1} 1100 L${PX0} 1100 Z`} fill={night ? '#26405A' : '#9FD88F'} />
		<Tree x={185} y={880} night={night} />
		<Tree x={905} y={860} k={1.1} night={night} />
		{/* bench in the back */}
		<g transform="translate(540 1000)">
			<rect x={-130} y={-62} width={260} height={18} rx={6} fill={night ? '#6B4A3A' : '#B8743E'} stroke={INK} strokeWidth={5} />
			<rect x={-130} y={-36} width={260} height={18} rx={6} fill={night ? '#6B4A3A' : '#B8743E'} stroke={INK} strokeWidth={5} />
			<rect x={-140} y={-4} width={280} height={22} rx={6} fill={night ? '#7A5644' : '#C98A4B'} stroke={INK} strokeWidth={5} />
			<rect x={-120} y={18} width={14} height={50} fill={INK} /><rect x={106} y={18} width={14} height={50} fill={INK} />
		</g>
		{/* string lights */}
		<path d={`M${PX0} 470 Q540 640 ${PX1} 470`} fill="none" stroke={INK} strokeWidth={4} />
		{Array.from({length: 13}, (_, i) => {
			const t = 0.04 + i * 0.077;
			const x = bez(t, PX0, 540, PX1), y = bez(t, 470, 640, 470) + 12;
			const c = ['#FFD23F', '#FF6F91', '#7BD3FF', '#9BE37B'][i % 4];
			return <g key={i}>
				{night && <circle cx={x} cy={y + 6} r={24} fill={c} opacity={0.3 + 0.15 * Math.sin(f / 18 + i)} />}
				<rect x={x - 4} y={y - 10} width={8} height={8} fill={INK} />
				<ellipse cx={x} cy={y + 6} rx={9} ry={13} fill={c} stroke={INK} strokeWidth={3} />
			</g>;
		})}
		{/* lawn */}
		<rect x={PX0} y={1060} width={PX1 - PX0} height={PY1 - 1060} fill={night ? '#2F5E3A' : '#7BCB6E'} />
		<path d={`M330 ${PY1} Q520 1120 560 1060 L620 1060 Q600 1140 760 ${PY1} Z`} fill={night ? '#5A5470' : '#EADBB8'} opacity={0.9} />
	</Frame>
);

const Apart: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const night = !!v.night, meet = !!v.meet;
	const tT = v.out ? -100 : cue('tape', NEVER);
	const tR = v.reaching ? -100 : cue('reach', NEVER);
	const tapeP = useSpring(tT + 18, 10), mP = useSpring(meet ? 3 : NEVER, 10);
	const ext = inOut(ramp(f, tT, tT + 20));
	const lean = inOut(ramp(f, tR, tR + 12));
	const reached = f >= tR;
	const zk = meet ? 1.1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur))) : 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const youMood: Mood = (v.mood as Mood) ?? (meet ? 'happy' : night ? 'sad' : reached ? 'sad' : 'happy');
	const frMood: Mood = meet ? 'happy' : night || reached ? 'sad' : 'happy';
	const hop = meet ? -Math.abs(Math.sin(f / 5)) * 16 : 0;
	const YX = 290 + lean * 30, FX = 790 - lean * 30, BY = 1000;
	const T0 = 420, T1 = 690, TY = 1222;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 58%'}}>
			<FullSvg>
				<Park id={`park${night ? 'n' : 'd'}${meet ? 'm' : ''}`} night={night} f={f} />
				{/* the invisible line: they both stop here */}
				{reached && <line x1={540} y1={700} x2={540} y2={1150} stroke="#fff" strokeWidth={6} strokeDasharray="20 16" opacity={0.55 * lean} />}
			</FullSvg>
			<At x={YX} y={BY} style={{transform: `translate(-50%,-50%) rotate(${lean * 7}deg)`, transformOrigin: '50% 90%'}}><Character mood={youMood} size={360} /></At>
			<At x={FX} y={BY + hop} style={{transform: `translate(-50%,-50%) rotate(${-lean * 7}deg)`, transformOrigin: '50% 90%'}}><Character mood={frMood} size={360} shirt={FRIEND} fem /></At>
			<FullSvg>
				{/* tall grass in front hides the bottom of both */}
				<path d={`M${PX0 + 4} 1190 ${Array.from({length: 22}, (_, i) => `L${PX0 + 20 + i * 39} ${1172 + (i % 2) * 22}`).join(' ')} L${PX1 - 4} 1190 L${PX1 - 4} ${PY1 - 4} L${PX0 + 4} ${PY1 - 4} Z`} fill={night ? '#24502F' : '#4FAE5C'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
				{/* hearts: float toward each other and bump into the invisible line */}
				{reached && [0, 1, 2].map((k) => [-1, 1].map((d) => {
					const q = ((f + 1000 + k * 14 + (d > 0 ? 7 : 0)) % 42) / 42;
					const go = inOut(Math.min(1, q / 0.6));
					const x0 = d < 0 ? YX + 90 : FX - 90, xs = d < 0 ? 512 : 568;
					const bump = q > 0.6 ? Math.sin((q - 0.6) * 18) * 10 * (1 - q) : 0;
					const x = x0 + (xs - x0) * go - d * bump * -1;
					const y = 820 - k * 44 - q * 40 + Math.sin(f / 6 + k) * 6;
					const o = Math.min(1, q / 0.1) * (1 - ramp(q, 0.72, 1)) * lean;
					return <Heart key={`${k}${d}`} x={x} y={y} s={1.45 - k * 0.15} o={o} />;
				}))}
				{/* tape measure on the ground */}
				{!meet && <>
					{ext > 0 && <g>
						<rect x={T0} y={TY - 14} width={(T1 - T0) * ext} height={28} fill={YELLOW} stroke={INK} strokeWidth={5} />
						{Array.from({length: Math.floor(((T1 - T0) * ext) / 22)}, (_, i) => <line key={i} x1={T0 + 11 + i * 22} y1={TY - 14} x2={T0 + 11 + i * 22} y2={TY - (i % 3 === 2 ? 0 : 6)} stroke={INK} strokeWidth={3} />)}
						<rect x={T0 + (T1 - T0) * ext - 6} y={TY - 22} width={12} height={44} rx={3} fill="#9AA3B8" stroke={INK} strokeWidth={4} />
					</g>}
					<rect x={T0 - 76} y={TY - 40} width={80} height={76} rx={18} fill="#FFB020" stroke={INK} strokeWidth={6} />
					<circle cx={T0 - 36} cy={TY - 2} r={20} fill="#fff" stroke={INK} strokeWidth={5} />
				</>}
			</FullSvg>
			{!meet && f >= tT + 16 && <Tag x={(T0 + T1) / 2 + 20} y={TY - 62} text="6 ft" bg={YELLOW} size={50} s={tapeP} rot={-3} />}
			{meet && f >= 3 && <At x={540} y={560} s={mP}>
				<div style={{display: 'flex', alignItems: 'center', gap: 12, background: YELLOW, border: `7px solid ${INK}`, borderRadius: 26, padding: '6px 26px 10px', boxShadow: `0 7px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: 60, color: INK, whiteSpace: 'nowrap', transform: 'rotate(-3deg)'}}>
					<Icon name="mobile-phone" size={72} />FINALLY MET!
				</div>
			</At>}
		</div>
	);
};

// ───────────── vest ─────────────
const Vest: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const night = !!v.night;
	const tO = v.on ? -100 : cue('on', NEVER);
	const tagP = useSpring(tO + 6, 10), inP = useSpring(v.on ? -100 : 2, 12);
	const on = f >= tO;
	const amp = on ? Math.min(1, (f - tO) / 8) : 0;
	const jx = amp * Math.sin(f * 2.3) * 3.5, jy = amp * Math.cos(f * 3.1) * 2.5;
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const mood: Mood = (v.mood as Mood) ?? (on ? 'tired' : 'sleepy');
	const IX = 265, IY = 600, IR = 118;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '48% 58%'}}>
			<FullSvg><Bedroom id={`vest${night ? 'n' : 'd'}`} night={night} f={f} /></FullSvg>
			<At x={480 + jx} y={830 + jy}><Character mood={mood} size={420} marks={['vest']} /></At>
			<FullSvg>
				{/* blanket (lower than the shared one so the whole vest shows) */}
				<path d="M170 1108 Q540 1078 830 1108 L830 1260 L170 1260 Z" fill={night ? '#3C6BB8' : '#5AA8F0'} stroke={INK} strokeWidth={7} />
				<path d="M200 1136 Q540 1110 800 1136" fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} />
				{/* hoses to the compressor */}
				{['M545 1100 C640 1060 700 1170 800 1112', 'M590 1104 C680 1084 720 1190 800 1150'].map((d, i) => <g key={i}>
					<path d={d} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
					<path d={d} fill="none" stroke="#E6ECF5" strokeWidth={15} strokeLinecap="round" />
				</g>)}
				{/* compressor */}
				<g transform={`translate(${amp * Math.sin(f * 2.9) * 1.5} 0)`}>
					<rect x={790} y={1060} width={165} height={135} rx={16} fill="#E9EEF5" stroke={INK} strokeWidth={6} />
					<rect x={790} y={1060} width={165} height={30} rx={12} fill="#3D8BFD" stroke={INK} strokeWidth={6} />
					<circle cx={905} cy={1138} r={32} fill="#fff" stroke={INK} strokeWidth={5} />
					<line x1={905} y1={1138} x2={905} y2={1112} stroke={RED} strokeWidth={6} strokeLinecap="round" transform={`rotate(${on ? -10 + 50 * Math.sin(f / 4) : -70} 905 1138)`} />
					<circle cx={830} cy={1160} r={11} fill={on ? GREEN : '#55607A'} stroke={INK} strokeWidth={4} />
					{on && <circle cx={830} cy={1160} r={20} fill={GREEN} opacity={0.35} />}
				</g>
				{/* shake lines beside the chest */}
				{on && [-1, 1].map((d) => [0, 1].map((k) => {
					const x = 480 + d * (250 + k * 34) + Math.sin(f * 1.7 + k) * 4 * d;
					return <path key={`${d}${k}`} d={`M${x} ${960 + k * 40} q${d * 16} 22 0 44`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={0.85 * amp} />;
				}))}
				{/* inset: an airway with mucus shaking loose */}
				<g opacity={Math.min(1, inP)}>
					<path d={`M${IX + 70} ${IY + 95} L410 940`} stroke={INK} strokeWidth={5} strokeDasharray="10 12" opacity={0.6} />
					<defs><clipPath id={`vin${night ? 'n' : 'd'}`}><circle cx={IX} cy={IY} r={IR} /></clipPath></defs>
					<circle cx={IX} cy={IY} r={IR} fill="#FFC9D0" />
					<g clipPath={`url(#vin${night ? 'n' : 'd'})`}>
						<rect x={IX - 46} y={IY - IR} width={92} height={IR * 2} fill="#FFE9EC" />
						<line x1={IX - 46} y1={IY - IR} x2={IX - 46} y2={IY + IR} stroke="#E07A8C" strokeWidth={10} />
						<line x1={IX + 46} y1={IY - IR} x2={IX + 46} y2={IY + IR} stroke="#E07A8C" strokeWidth={10} />
						{Array.from({length: 6}, (_, i) => {
							const side = i % 2 ? 1 : -1;
							const by = IY + 80 - i * 30;
							const q = on ? (((f - tO) * 0.018 + i / 6) % 1) : 0;
							const loose = on ? Math.min(1, (f - tO) / 20) : 0;
							const x = IX + side * 30 * (1 - loose * 0.6) + (on ? Math.sin(f * 2 + i) * 4 : Math.sin(f / 8 + i) * 1.5);
							const y = on ? IY + IR - q * IR * 2.3 : by;
							const o = on ? 1 - ramp(q, 0.75, 1) : 1;
							return <circle key={i} cx={x} cy={y} r={17 + (i % 3) * 3} fill={GLUE} stroke={GLUE_D} strokeWidth={4} opacity={o} />;
						})}
					</g>
					<circle cx={IX} cy={IY} r={IR} fill="none" stroke={INK} strokeWidth={7} />
					<text x={IX} y={IY + IR + 40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill={night ? '#fff' : INK} opacity={0.8}>MUCUS</text>
				</g>
			</FullSvg>
			{on && <Tag x={640} y={470} text={(v.label as string) ?? 'airway clearance'} bg={GREEN} fg="#fff" size={48} s={tagP} rot={-3} />}
		</div>
	);
};

// ───────────── gene ─────────────
const Gene: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tB = cue('break', NEVER);
	const lP = useSpring(2, 10), bP = useSpring(tB + 6, 9);
	const brk = inOut(ramp(f, tB, tB + 10));
	const zk = 1 + 0.05 * inOut(ramp(f, 0, Math.max(30, dur))) + 0.12 * inOut(ramp(f, tB, tB + 36));
	const k = (2 * Math.PI) / 330, ph = Math.PI / 2 - k * 540 + 0.25 * Math.sin(f / 14);
	const A = 120 + 6 * Math.sin(f / 10);
	const yA = (x: number) => CY - A * Math.sin(k * x + ph), yB = (x: number) => CY + A * Math.sin(k * x + ph);
	const xs = Array.from({length: 60}, (_, i) => 130 + i * 14);
	const pathOf = (fn: (x: number) => number) => xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${fn(x).toFixed(1)}`).join(' ');
	const rungs = Array.from({length: 21}, (_, i) => 160 + i * 38);
	const pal = ['#FFD23F', '#7BCB6E', '#FF8A3D', '#8DB8F5'];
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: `50% ${(CY / 1920) * 100}%`}}>
			<FullSvg>
				<Frame id="gene" fill="#EEE8FF">
					<circle cx={540} cy={CY} r={380} fill="#E2D8FF" stroke="#C9B8FA" strokeWidth={10} />
					{Array.from({length: 16}, (_, i) => <circle key={i} cx={PX0 + random(`gx${i}`) * 860} cy={PY0 + random(`gy${i}`) * 860} r={8 + random(`gr${i}`) * 12} fill="#D6CAFF" />)}
				</Frame>
				{f >= tB && <circle cx={540} cy={CY} r={(80 + 20 * Math.sin(f / 5)) * brk} fill="#FF2E2E" opacity={0.3} />}
				{f >= tB && <circle cx={540} cy={CY} r={70} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="14 10" opacity={brk} transform={`rotate(${f * 2} 540 ${CY})`} />}
				<g clipPath="url(#gene)">{rungs.map((x, i) => {
					const a = yA(x), b = yB(x), m = (a + b) / 2;
					const mid = Math.abs(x - 540) < 19;
					if (mid && brk > 0) {
						const g = 26 * brk;
						return <g key={i}>
							<line x1={x} y1={a} x2={x} y2={m - g} stroke={INK} strokeWidth={22} strokeLinecap="round" />
							<line x1={x} y1={b} x2={x} y2={m + g} stroke={INK} strokeWidth={22} strokeLinecap="round" />
							<line x1={x} y1={a} x2={x} y2={m - g} stroke={RED} strokeWidth={12} strokeLinecap="round" />
							<line x1={x} y1={b} x2={x} y2={m + g} stroke={RED} strokeWidth={12} strokeLinecap="round" />
							<path d={`M${x - 46} ${m - 8} l22 -14 l8 20 l22 -16 l14 18 l22 -10`} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={brk} />
						</g>;
					}
					return <g key={i}>
						<line x1={x} y1={a} x2={x} y2={b} stroke={INK} strokeWidth={20} strokeLinecap="round" />
						<line x1={x} y1={a} x2={x} y2={m} stroke={pal[i % 4]} strokeWidth={11} />
						<line x1={x} y1={m} x2={x} y2={b} stroke={pal[(i + 2) % 4]} strokeWidth={11} />
					</g>;
				})}
				{[yA, yB].map((fn, i) => <g key={i}>
					<path d={pathOf(fn)} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
					<path d={pathOf(fn)} fill="none" stroke={i ? '#3D8BFD' : '#8E6FD6'} strokeWidth={18} strokeLinecap="round" />
				</g>)}</g>
			</FullSvg>
			<Tag x={540} y={540} text={(v.label as string) ?? 'CFTR gene'} bg="#fff" size={56} s={lP} rot={-3} />
			{f >= tB + 6 && <Tag x={540} y={1110} text={(v.brokenLabel as string) ?? 'broken'} bg={RED} fg="#fff" size={68} s={bP} rot={3} />}
		</div>
	);
};

// ───────────── cftr ─────────────
/** A water drop (teardrop). */
const Drop: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
	<path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 -30 C10 -14 24 0 24 12 A24 24 0 0 1 -24 12 C-24 0 -10 -14 0 -30 Z" fill="#3D8BFD" stroke={INK} strokeWidth={4} />
);
const LabelText: React.FC<{x: number; y: number; text: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, text, size = 38, fill = INK, anchor = 'start'}) => (
	<text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={900} fontSize={size} fill={fill} stroke="#fff" strokeWidth={9} paintOrder="stroke" strokeLinejoin="round">{text}</text>
);
const Cftr: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tL = v.locked ? -100 : cue('lock', NEVER), tW = v.dry ? -100 : cue('water', NEVER), tG = v.glued ? -100 : cue('glue', NEVER);
	const lP = useSpring(tL + 6, 10), gP = useSpring(tG + 14, 10), xP = useSpring(tW + 4, 10);
	const lock = inOut(ramp(f, tL, tL + 10));
	const dry = ramp(f, tW, tW + 40);
	const glue = inOut(ramp(f, tG, tG + 24));
	const thick = 40 + 50 * dry + 70 * glue;
	const MY = 700; // cell tops / mucus bottom
	const mTop = MY - thick;
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const mucusFill = mix(mix('#DDF3FF', '#E8F0C8', dry), GLUE, glue);
	const cells = Array.from({length: 5}, (_, i) => 120 + i * 168);
	const GX = 540;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 45%'}}>
			<FullSvg>
				<Frame id="cftr" fill="#CFEAFF">
					{/* blood side under the cells */}
					<rect x={PX0} y={1140} width={PX1 - PX0} height={PY1 - 1140} fill="#FFE1DA" />
					{/* cilia */}
					{cells.map((cx0) => Array.from({length: 7}, (_, j) => {
						const x = cx0 + 18 + j * 22;
						const a = Math.sin(f / 4 + x / 30) * 0.45 * (1 - 0.85 * Math.max(dry * 0.5, glue));
						return <line key={`${cx0}${j}`} x1={x} y1={MY} x2={x + Math.sin(a) * 34} y2={MY - Math.cos(a) * 34} stroke="#E07A8C" strokeWidth={5} strokeLinecap="round" />;
					}))}
					{/* mucus layer */}
					<path d={`M${PX0} ${MY} L${PX0} ${mTop} ${Array.from({length: 18}, (_, i) => `L${PX0 + (i + 1) * 48} ${mTop + Math.sin(f / (8 + 10 * glue) + i) * (6 + 10 * glue)}`).join(' ')} L${PX1} ${MY} Z`} fill={mucusFill} opacity={0.82} stroke={glue > 0.3 ? GLUE_D : '#9BC8E8'} strokeWidth={5} />
					{glue > 0 && Array.from({length: 9}, (_, i) => <circle key={`gb${i}`} cx={PX0 + 50 + i * 95} cy={MY - thick * (0.3 + 0.4 * random(`gl${i}`))} r={10 + random(`gs${i}`) * 10} fill={GLUE_D} opacity={0.35 * glue} />)}
					{/* cells */}
					{cells.map((x, i) => <g key={i}>
						<rect x={x + 4} y={MY} width={160} height={440} rx={30} fill={i === 2 ? '#FFCABB' : '#FFD9CE'} stroke={INK} strokeWidth={6} />
						<ellipse cx={x + 84} cy={MY + 270} rx={40} ry={34} fill="#E9A9B5" stroke={INK} strokeWidth={4} />
					</g>)}
					{/* salt: out through the gate (healthy) or piled up inside (broken) */}
					{Array.from({length: 7}, (_, i) => {
						const q = ((f + i * 9) % 64) / 64;
						const fx = GX + Math.sin(i * 2.1) * 40 * (1 - Math.min(1, q * 2.2)) + (q > 0.55 ? Math.sin(i * 1.3) * 160 * (q - 0.55) / 0.45 : 0);
						const fy = q < 0.55 ? 1060 - (q / 0.55) * 360 : MY - ((q - 0.55) / 0.45) * 30;
						const px = GX - 66 + (i % 4) * 44 + (i >= 4 ? 22 : 0) + Math.sin(f / 3 + i) * 2;
						const py = MY + 60 + Math.floor(i / 4) * 42;
						const x = interpolate(lock, [0, 1], [fx, px]), y = interpolate(lock, [0, 1], [fy, py]);
						return <g key={`s${i}`}><circle cx={x} cy={y} r={20} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={x - 5} cy={y - 5} r={5} fill="#C9D3E6" /></g>;
					})}
					{/* water drops rise between the cells, then stop below them */}
					{Array.from({length: 6}, (_, i) => {
						const gx = [288, 456, 624, 792][i % 4] + (i >= 4 ? 0 : 0);
						const q = ((f + i * 13) % 56) / 56;
						const fy = 1250 - q * 600;
						const stopY = 1205 + Math.sin(f / 7 + i) * 6;
						const y = interpolate(dry, [0, 1], [fy, stopY]);
						const o = dry > 0 ? 1 : 1 - ramp(q, 0.85, 1);
						return <Drop key={`w${i}`} x={gx + (i >= 4 ? (i === 4 ? -70 : 70) : 0) * dry} y={y} o={o} s={0.95} />;
					})}
				</Frame>
				{/* the gate (channel) in the middle cell */}
				{[-1, 1].map((d) => <rect key={d} x={GX + d * (28 - 18 * lock) - 15} y={MY - 40} width={30} height={92} rx={12} fill="#8E6FD6" stroke={INK} strokeWidth={5} />)}
				{f >= tL && <path d={`M${GX - 44} ${MY - 52} l88 88 M${GX + 44} ${MY - 52} l-88 88`} stroke={RED} strokeWidth={16} strokeLinecap="round" opacity={Math.min(1, lP)} />}
				{f >= tW && <path d={`M${200 - 26} ${1160} l52 52 M${200 + 26} ${1160} l-52 52`} stroke={RED} strokeWidth={11} strokeLinecap="round" opacity={Math.min(1, xP)} />}
				{/* germs stuck in the glue */}
				{glue > 0 && [[260, 0], [430, 1], [700, 2], [860, 3]].map(([x, i]) => {
					const land = inOut(ramp(f, tG + 4 + i * 5, tG + 24 + i * 5));
					return <Virus key={i} x={x + (land >= 1 ? Math.sin(f / 2 + i) * 3 : 0)} y={interpolate(land, [0, 1], [420, mTop + thick * 0.45])} r={26} f={land >= 1 ? 0 : f} legs={false} o={Math.min(1, land * 3)} />;
				})}
				<LabelText x={140} y={Math.max(PY0 + 50, mTop - 18)} text="MUCUS" />
				<LabelText x={GX} y={MY + 190} text="SALT" anchor="middle" />
				<LabelText x={260} y={1252} text="WATER" />
			</FullSvg>
			{f >= tL && f < tG && <Tag x={760} y={520} text={(v.lockLabel as string) ?? 'gate broken'} bg={RED} fg="#fff" size={50} s={lP} rot={3} />}
			{f >= tG + 14 && <Tag x={540} y={480} text="trapped" bg={RED} fg="#fff" size={62} s={gP} rot={-3} />}
		</div>
	);
};

// ───────────── lungs ─────────────
const LOBE = 'M505 640 C330 590 175 770 195 1010 C210 1190 360 1235 470 1170 C515 1135 515 900 505 640 Z';
const BR: [number, number, number, number][] = [[540, 650, 445, 735], [445, 735, 360, 830], [445, 735, 430, 880], [360, 830, 285, 900], [360, 830, 330, 1000], [430, 880, 440, 1060], [330, 1000, 270, 1080]];
const BLOBS: [number, number, number][] = [[360, 830, 34], [430, 880, 28], [330, 1000, 32], [285, 900, 26], [440, 1060, 28], [700, 840, 32], [650, 900, 28], [760, 990, 34]];
const Lungs: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tK = v.thick ? -100 : cue('thick', 8), tT = cue('trap', NEVER);
	const kP = useSpring(tK + 12, 10), tP = useSpring(tT + 22, 10);
	const thick = inOut(ramp(f, tK, tK + 24));
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const branches = [...BR, ...BR.map(([a, b, c, d]) => [1080 - a, b, 1080 - c, d] as [number, number, number, number])];
	const lobeFill = mix('#FF9DB4', '#E9C27A', thick * 0.55);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 55%'}}>
			<FullSvg>
				<Frame id="lungs" fill="#FFF0F3">
					{Array.from({length: 12}, (_, i) => <circle key={i} cx={PX0 + random(`lx${i}`) * 860} cy={PY0 + random(`ly${i}`) * 860} r={10 + random(`lr${i}`) * 14} fill="#FFE1E8" />)}
				</Frame>
				{/* breathing */}
				<g transform={`translate(540 900) scale(${1 + 0.02 * Math.sin(f / 9) * (1 - thick * 0.6)}) translate(-540 -900)`}>
					<path d={LOBE} fill={lobeFill} stroke={INK} strokeWidth={8} />
					<path d={LOBE} transform="translate(1080 0) scale(-1 1)" fill={lobeFill} stroke={INK} strokeWidth={8} />
					{/* windpipe */}
					<rect x={512} y={430} width={56} height={230} rx={14} fill="#FFD6DF" stroke={INK} strokeWidth={7} />
					{[470, 510, 550, 590, 630].map((y) => <line key={y} x1={516} y1={y} x2={564} y2={y} stroke="#E07A8C" strokeWidth={6} />)}
					{branches.map(([a, b, c, d], i) => <line key={`o${i}`} x1={a} y1={b} x2={c} y2={d} stroke={INK} strokeWidth={i % 7 < 1 ? 40 : 30} strokeLinecap="round" />)}
					{branches.map(([a, b, c, d], i) => <line key={`i${i}`} x1={a} y1={b} x2={c} y2={d} stroke="#FFD6DF" strokeWidth={i % 7 < 1 ? 26 : 17} strokeLinecap="round" />)}
					{/* glue blobs */}
					{BLOBS.map(([x, y, r], i) => {
						const s = thick * (1 + 0.06 * Math.sin(f / 7 + i));
						return s > 0.01 ? <g key={`b${i}`} transform={`translate(${x} ${y}) scale(${s})`}>
							<path d={`M${-r} 0 C${-r} ${-r * 1.1} ${r} ${-r * 1.1} ${r} 0 C${r} ${r * 0.8} ${r * 0.3} ${r * 0.9} ${r * 0.2} ${r * 1.5} C${r * 0.1} ${r * 1.8} ${-r * 0.3} ${r * 1.7} ${-r * 0.2} ${r * 1.2} C${-r * 0.6} ${r} ${-r} ${r * 0.6} ${-r} 0 Z`} fill={GLUE} stroke={GLUE_D} strokeWidth={5} />
							<circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.22} fill="#fff" opacity={0.6} />
						</g> : null;
					})}
				</g>
				{/* germs come down the windpipe and get stuck in the blobs */}
				{BLOBS.slice(0, 6).map(([bx, by], i) => {
					if (i % 2 === 1 && i !== 5) return null;
					const t0 = tT - 18 + i * 4;
					const p = inOut(ramp(f, t0, t0 + 26));
					if (p <= 0) return null;
					const x = p < 0.5 ? 540 : interpolate(p, [0.5, 1], [540, bx], CL);
					const y = p < 0.5 ? interpolate(p, [0, 0.5], [380, 650]) : interpolate(p, [0.5, 1], [650, by - 6], CL);
					const stuck = p >= 1;
					return <Virus key={`v${i}`} x={x + (stuck ? Math.sin(f / 1.8 + i) * 4 : 0)} y={y} r={27} f={stuck ? 0 : f} legs={!stuck} o={Math.min(1, p * 4)} />;
				})}
			</FullSvg>
			{f >= tK + 12 && f < tT + 22 && <Tag x={300} y={480} text="like glue" bg={GLUE} fg={INK} size={54} s={kP} rot={-3} />}
			{f >= tT + 22 && <Tag x={540} y={1150} text="germs trapped" bg={RED} fg="#fff" size={56} s={tP} rot={3} />}
		</div>
	);
};

// ───────────── enzymes ─────────────
const MEALS = ['waffle', 'sandwich', 'green-salad', 'glass-of-milk'];
const Enzymes: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tP = cue('pill', 12), tE = cue('every', NEVER);
	const pP = useSpring(tP, 9), tagP = useSpring(tP + 8, 10);
	const e = inOut(ramp(f, tE, tE + 14));
	const iP = [useSpring(tE + 6, 10), useSpring(tE + 12, 10), useSpring(tE + 18, 10), useSpring(tE + 24, 10)];
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const mood: Mood = f >= tE + 20 ? 'tired' : f >= tP ? 'neutral' : 'happy';
	const XS = [245, 445, 640, 835];
	const plateX = interpolate(e, [0, 1], [540, XS[0]]);
	const TOP = 990;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 60%'}}>
			<FullSvg>
				<Frame id="enz" fill="#FFF1C9">
					{/* window */}
					<rect x={660} y={460} width={260} height={220} rx={12} fill="#BDE6FF" stroke={INK} strokeWidth={7} />
					<circle cx={720} cy={520} r={30} fill="#FFD23F" />
					<line x1={790} y1={460} x2={790} y2={680} stroke={INK} strokeWidth={6} />
					{/* shelf with jars */}
					<rect x={150} y={600} width={250} height={16} fill="#B8743E" stroke={INK} strokeWidth={5} />
					{[[190, '#FF8A3D'], [255, '#7BCB6E'], [320, '#FF6F91']].map(([x, c]) => <g key={x as number}><rect x={(x as number) - 24} y={530} width={48} height={70} rx={10} fill={c as string} stroke={INK} strokeWidth={5} /><rect x={(x as number) - 26} y={520} width={52} height={16} rx={4} fill="#fff" stroke={INK} strokeWidth={4} /></g>)}
					{/* gingham tablecloth */}
					<rect x={PX0} y={TOP + 20} width={PX1 - PX0} height={PY1 - TOP} fill="#FF9A9A" />
					{Array.from({length: 12}, (_, i) => <rect key={`gv${i}`} x={PX0 + i * 80} y={TOP + 20} width={40} height={PY1 - TOP} fill="#fff" opacity={0.35} />)}
					{Array.from({length: 4}, (_, i) => <rect key={`gh${i}`} x={PX0} y={TOP + 20 + i * 80} width={PX1 - PX0} height={40} fill="#fff" opacity={0.35} />)}
				</Frame>
			</FullSvg>
			<At x={540} y={830}><Character mood={mood} size={340} /></At>
			<FullSvg>
				<rect x={PX0 + 4} y={TOP} width={PX1 - PX0 - 8} height={30} fill="#C98A4B" stroke={INK} strokeWidth={6} />
				{/* plates */}
				{XS.map((x, i) => {
					const px = i === 0 ? plateX : x + (1 - Math.min(1, iP[i])) * 400;
					const s = i === 0 ? 1 : Math.min(1, iP[i]);
					return s > 0.01 && (i === 0 || f >= tE) ? <ellipse key={i} cx={px} cy={TOP - 4} rx={95 * s} ry={22 * s} fill="#fff" stroke={INK} strokeWidth={5} /> : null;
				})}
			</FullSvg>
			{XS.map((x, i) => {
				if (i > 0 && f < tE + 6) return null;
				const px = i === 0 ? plateX : x + (1 - Math.min(1, iP[i])) * 400;
				return <At key={i} x={px} y={TOP - 58}><Icon name={MEALS[i]} size={120} /></At>;
			})}
			<FullSvg>
				{/* the big capsule, then one per meal */}
				{f >= tP && <Capsule x={interpolate(e, [0, 1], [760, XS[0]])} y={interpolate(e, [0, 1], [880, 860])} s={Math.min(1.2, pP) * interpolate(e, [0, 1], [1.5, 0.7])} rot={-18 + Math.sin(f / 9) * 4} />}
				{f >= tE && XS.slice(1).map((x, k) => <Capsule key={k} x={x} y={860 + Math.sin(f / 9 + k) * 4} s={0.7 * Math.min(1.2, iP[k + 1])} rot={-18} />)}
			</FullSvg>
			{f >= tP + 8 && <Tag x={e > 0 ? 540 : 790} y={e > 0 ? 560 : 760} text="enzymes" bg="#fff" size={52} s={tagP} rot={4} />}
		</div>
	);
};

// ───────────── carriers ─────────────
/** DNA badge: left half = the faulty copy (red), right half = the normal copy. kind: 0 = no copies, 1 = carrier, 2 = CF. */
const DnaBadge: React.FC<{x: number; y: number; kind: number; r?: number}> = ({x, y, kind, r = 34}) => (
	<g transform={`translate(${x} ${y})`}>
		<circle r={r} fill="#fff" />
		{kind >= 1 && <path d={`M0 ${-r} A${r} ${r} 0 0 0 0 ${r} Z`} fill={RED} />}
		{kind >= 2 && <path d={`M0 ${-r} A${r} ${r} 0 0 1 0 ${r} Z`} fill={RED} />}
		<circle r={r} fill="none" stroke={INK} strokeWidth={5} />
	</g>
);
const Carriers: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tK = cue('kids', NEVER), tH = cue('hit', NEVER);
	const fP = useSpring(4, 10), hP = useSpring(tH + 4, 9);
	const kP = [useSpring(tK, 10), useSpring(tK + 5, 10), useSpring(tK + 10, 10), useSpring(tK + 15, 10)];
	const zk = 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur)));
	const hit = f >= tH;
	const pMood: Mood = hit ? 'worried' : 'happy';
	const KX = [240, 440, 640, 840], KY = 1165, KINDS = [0, 1, 2, 1];
	const pulse = 0.5 + 0.5 * Math.sin(f / 5);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 60%'}}>
			<FullSvg>
				<Frame id="carr" fill="#FFE9D6">
					{/* family photos */}
					{[[230, 520, '#9FD8B5'], [850, 520, '#BFD7FF']].map(([x, y, c], i) => <g key={i}><rect x={(x as number) - 60} y={(y as number) - 45} width={120} height={90} rx={8} fill={c as string} stroke={INK} strokeWidth={6} /><circle cx={(x as number) - 15} cy={(y as number) + 5} r={14} fill="#fff" opacity={0.7} /><circle cx={(x as number) + 20} cy={(y as number) + 8} r={11} fill="#fff" opacity={0.7} /></g>)}
					<rect x={PX0} y={1060} width={PX1 - PX0} height={PY1 - 1060} fill="#D9A877" />
					{Array.from({length: 9}, (_, i) => <line key={i} x1={PX0 + i * 110} y1={1060} x2={PX0 + i * 110} y2={PY1} stroke="#C29062" strokeWidth={4} />)}
					{/* sofa back */}
					<rect x={160} y={740} width={760} height={200} rx={40} fill="#8E6FD6" stroke={INK} strokeWidth={7} />
				</Frame>
			</FullSvg>
			<At x={340} y={790}><Character mood={pMood} size={290} shirt="#E85D9A" fem /></At>
			<At x={740} y={790}><Character mood={pMood} size={290} shirt={FRIEND} fem={false} glasses={false} /></At>
			<FullSvg>
				{/* sofa seat + arms (in front) */}
				<rect x={150} y={925} width={780} height={90} rx={26} fill="#A88BEA" stroke={INK} strokeWidth={7} />
				<rect x={175} y={1010} width={730} height={45} rx={10} fill="#7558C2" stroke={INK} strokeWidth={6} />
				<rect x={120} y={820} width={80} height={220} rx={30} fill="#8E6FD6" stroke={INK} strokeWidth={7} />
				<rect x={880} y={820} width={80} height={220} rx={30} fill="#8E6FD6" stroke={INK} strokeWidth={7} />
				<DnaBadge x={440} y={850} kind={1} />
				<DnaBadge x={840} y={850} kind={1} />
				{/* lines to the babies */}
				{f >= tK && KX.map((x, i) => [340, 740].map((px) => <line key={`${i}${px}`} x1={px} y1={1050} x2={x} y2={KY - 66} stroke={INK} strokeWidth={4} strokeDasharray="10 10" opacity={0.5 * Math.min(1, kP[i])} />))}
				{f >= tK && KX.map((x, i) => {
					const isHit = i === 2 && hit;
					const s = Math.min(1.1, kP[i]) * (isHit ? 1 + 0.15 * Math.min(1, hP) : 1);
					return <g key={`k${i}`} transform={`translate(${x} ${KY}) scale(${s})`}>
						{isHit && <circle r={88 + 14 * pulse} fill="#FF2E2E" opacity={0.3} />}
						<circle r={62} fill={isHit ? '#FFD0D6' : '#fff'} stroke={isHit ? RED : INK} strokeWidth={isHit ? 8 : 6} />
					</g>;
				})}
			</FullSvg>
			{f >= tK && KX.map((x, i) => {
				const isHit = i === 2 && hit;
				const s = Math.min(1.1, kP[i]) * (isHit ? 1 + 0.15 * Math.min(1, hP) : 1);
				return <At key={`b${i}`} x={x} y={KY} s={s}><Icon name="baby" size={92} /></At>;
			})}
			{f >= tH && <FullSvg>{KX.map((x, i) => <g key={i} transform={`scale(1)`}><DnaBadge x={x + 52} y={KY - 50} kind={KINDS[i]} r={22} /></g>)}</FullSvg>}
			{f < tK + 10 && <Tag x={540} y={560} text={(v.label as string) ?? '1 copy each · no symptoms'} bg={GREEN} fg="#fff" size={44} s={fP} rot={-3} />}
			{hit && <Tag x={640} y={1030} text="1 in 4" bg={RED} fg="#fff" size={66} s={hP} rot={-4} />}
		</div>
	);
};

// ───────────── era (1950s) ─────────────
const Era: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tS = cue('stop', NEVER);
	const xP = useSpring(tS + 4, 10);
	const walkEnd = Math.min(f, tS);
	const walk = inOut(ramp(walkEnd, 0, Math.max(40, Math.min(tS, dur)))) * 0.48;
	const stopped = f >= tS;
	const zk = 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur)));
	const K0 = 340, K1 = 740, GY = 975;
	const kx = K0 + (K1 - K0) * walk;
	const grey = stopped ? ramp(f, tS, tS + 20) : 0;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 45%'}}>
			<FullSvg>
				<Frame id="era" fill="#3A3542">
					{Array.from({length: 8}, (_, i) => <rect key={i} x={PX0 + i * 110} y={PY0} width={6} height={PY1 - PY0} fill="#443E4D" />)}
				</Frame>
				<g transform="rotate(-3 540 820)">
					<rect x={222} y={478} width={640} height={720} rx={6} fill="#1E2033" opacity={0.35} transform="translate(10 14)" />
					<rect x={222} y={478} width={640} height={720} rx={6} fill="#FBF6EA" stroke={INK} strokeWidth={6} />
					<rect x={252} y={508} width={580} height={540} fill="#D9C3A0" />
					<rect x={252} y={890} width={580} height={158} fill="#A88E66" />
					{/* school */}
					<g transform="translate(730 880)" opacity={1 - grey * 0.5}>
						<rect x={-80} y={-130} width={160} height={130} fill="#B08560" stroke="#5A4630" strokeWidth={6} />
						<path d="M-95 -128 L0 -200 L95 -128 Z" fill="#8A6648" stroke="#5A4630" strokeWidth={6} strokeLinejoin="round" />
						<rect x={-22} y={-60} width={44} height={60} fill="#5A4630" />
						{[-55, 35].map((x) => <rect key={x} x={x} y={-110} width={22} height={26} fill="#EADBC0" stroke="#5A4630" strokeWidth={4} />)}
						<circle cx={0} cy={-150} r={14} fill="#EADBC0" stroke="#5A4630" strokeWidth={4} />
						<text x={0} y={-74} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#EADBC0">SCHOOL</text>
					</g>
					{/* the path: dots behind the child, the rest dashed ahead */}
					{Array.from({length: 14}, (_, i) => {
						const x = K0 + 30 + i * ((K1 - 70 - K0) / 13);
						const ahead = x > kx + 20;
						return <circle key={i} cx={x} cy={GY + 34} r={7} fill={ahead && stopped ? RED : '#5A4630'} opacity={ahead ? 0.5 + 0.4 * grey : 0.9} />;
					})}
					{stopped && <path d={`M${kx + 90} ${GY + 4} l60 60 M${kx + 150} ${GY + 4} l-60 60`} stroke={RED} strokeWidth={14} strokeLinecap="round" opacity={Math.min(1, xP)} />}
					{/* film scratches (drift slowly, never blink) */}
					{[0, 1, 2].map((i) => <line key={i} x1={300 + ((f * (1.4 + i * 0.6) + i * 190) % 500)} y1={508} x2={302 + ((f * (1.4 + i * 0.6) + i * 190) % 500)} y2={1048} stroke="#fff" strokeWidth={2} opacity={0.35} />)}
					<text x={540} y={1146} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill={INK}>{(v.label as string) ?? '1950s'}</text>
				</g>
			</FullSvg>
			<At x={kx} y={GY - 50 + (stopped ? 0 : -Math.abs(Math.sin(f / 4)) * 10)} style={{filter: 'sepia(0.9) saturate(0.7)'}}><Icon name="child" size={150} /></At>
		</div>
	);
};

// ───────────── life (today) ─────────────
const Life: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const max = Number(v.max ?? 66);
	const tM = cue('max', Math.max(30, dur - 20));
	const mP = useSpring(tM + 2, 9), tP = useSpring(3, 10);
	const age = max * inOut(ramp(f, 2, tM));
	const X0 = 160, X1 = 900, Y = 930, H = 72;
	const ax = (a: number) => X0 + ((X1 - X0) * a) / 70;
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const MS: [number, string][] = [[6, 'school'], [18, 'graduation-cap'], [30, 'house'], [max, 'birthday-cake']];
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 50%'}}>
			<FullSvg>
				<Frame id="life" fill="#E6F7EC">
					{Array.from({length: 10}, (_, i) => <circle key={i} cx={PX0 + random(`fx${i}`) * 860} cy={PY0 + random(`fy${i}`) * 860} r={10 + random(`fr${i}`) * 16} fill="#D2F0DD" />)}
				</Frame>
				{MS.map(([a]) => <line key={a} x1={ax(a)} y1={680} x2={ax(a)} y2={Y - H / 2} stroke={INK} strokeWidth={4} strokeDasharray="8 8" opacity={0.4} />)}
				<rect x={X0} y={Y - H / 2} width={X1 - X0} height={H} rx={22} fill="#fff" />
				<rect x={X0} y={Y - H / 2} width={Math.max(0, ax(5) - X0)} height={H} rx={22} fill="#9AA3B8" opacity={0.9} />
				<rect x={X0} y={Y - H / 2} width={Math.max(0, ax(age) - X0)} height={H} rx={22} fill={GREEN} opacity={0.92} />
				<rect x={X0} y={Y - H / 2} width={X1 - X0} height={H} rx={22} fill="none" stroke={INK} strokeWidth={8} />
				{[0, ...MS.map(([a]) => a)].map((a) => <text key={a} x={ax(a)} y={Y + H / 2 + 44} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill={INK} opacity={0.65}>{a}</text>)}
			</FullSvg>
			{MS.map(([a, icon]) => <At key={a} x={ax(a)} y={640} s={age >= a ? 1 + 0.12 * Math.max(0, 1 - (age - a) / 4) : 0.8} style={{opacity: age >= a - 0.5 ? 1 : 0.4}}><Icon name={icon} size={104} /></At>)}
			<At x={ax(age)} y={Y - H / 2 - 88}><Character mood={f >= tM ? 'happy' : 'neutral'} size={170} /></At>
			<Tag x={260} y={1070} text="1950s" bg="#C9CFDD" size={38} s={tP} rot={-3} />
			{f >= tM && <Tag x={760} y={1085} text={`${max}+`} bg={GREEN} fg="#fff" size={84} s={mP} rot={-4} />}
		</div>
	);
};

export const CF_KINDS: Record<string, React.FC<P>> = {apart: Apart, vest: Vest, gene: Gene, cftr: Cftr, lungs: Lungs, enzymes: Enzymes, carriers: Carriers, era: Era, life: Life};
