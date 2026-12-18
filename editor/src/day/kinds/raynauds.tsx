// New explain kinds for 025 Raynaud's. Helpers come from ../Explain. Registered in the map at the bottom.
// The star is a big cartoon HAND whose fingers change colour (skin → white → blue → red) with a sharp line, like real photos.
//   fingers – cold night close-up of her hand, index + middle finger chalk-white with frost, "JUST WEAR GLOVES?" bubble at 0.0 s.
//             opts: send (ending: cue send → SEND THIS tag). Frame 0 ready, fingers pulse white from frame 0.
//   freezer – morning kitchen, freezer door open with cold mist; YOU reach in; round close-up of the hand. cue white (2 fingers drain white)
//   hose    – top: finger cross-section, a red vessel with flowing cells; cue clamp (vessel squeezes, flow stops, tip goes white).
//             bottom: garden hose spraying; cue hose (a boot stomps on it, spray stops)
//   coldoffice – freezing office (frosty window, AC vent blowing, wall clock), YOU in fingerless gloves shivering, hand close-up.
//             cues blue (fingertips turn blue), oxygen (LOW OXYGEN tag). opts: coworker (laughing coworker right; cues say → JUST WEAR
//             GLOVES bubble, gloves → ALREADY WEARING THEM tag + arrow)
//   boss    – warm boss office (sunny window, plant, SEE ME note), boss at desk, YOU standing; NO COLD tag at start.
//             cues white (fingers whiten, heartbeat rings), stress (STRESS = TRIGGER stamp)
//   colors  – three big finger cards WHITE / BLUE / RED. cues red (red card throbs + burn lines), w, b, r (each card pops), save (SAVE THIS bookmark)
//   facts   – notebook card with 4 rows that pop in. cues teens, harmless, lupus, sores
//   warm    – cozy evening room (lamp, radiator, window with snow), YOU with mug + scarf, hand back to pink, heat waves. cue warm (UNDER CONTROL ✓)
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FONT, GREEN, INK, RED, YELLOW} from '../theme';
import {Character} from '../Character';
import {Icon} from '../parts';
import {At, Bubble, FullSvg, Frame, NEVER, PX0, PX1, PY0, PY1, Snow, Tag, inOut, ramp, useSpring} from '../Explain';
import type {P} from '../Explain';

const SKIN_C = '#F2C4A8';
const WHITE_C = '#FFFFFF';
const BLUE_C = '#7F95DB';
const RED_C = '#E8606A';

const mix = (a: string, b: string, k: number) => {
	const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
	const A = p(a), B = p(b), t = Math.max(0, Math.min(1, k));
	return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * t).toString(16).padStart(2, '0')).join('');
};

type FState = {c: string; k: number}; // target colour + amount 0..1 (applied above the sharp line)

/** Cartoon hand, palm towards the viewer, fingers up. Drawn in a 400×520 box centred on (x, y) at scale s.
 *  fingers[i] (0 thumb … 4 pinky) colours the finger above its sharp line. glove = fingerless knit glove. */
const Hand: React.FC<{x: number; y: number; s: number; fingers: FState[]; glove?: boolean; frost?: number; id: string; rot?: number}> = ({x, y, s, fingers, glove, frost = 0, id, rot = 0}) => {
	// finger geometry: [cx, top, width, length, angle]
	const F: [number, number, number, number, number][] = [
		[70, 250, 64, 150, -38], // thumb
		[135, 40, 62, 210, -6],
		[205, 18, 64, 230, 0],
		[272, 40, 62, 210, 6],
		[332, 92, 54, 170, 14],
	];
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-200 -260)`}>
			{F.map(([cx, top, w, len, a], i) => {
				const st = fingers[i] ?? {c: SKIN_C, k: 0};
				const col = mix(SKIN_C, st.c, st.k);
				const line = top + len * 0.78; // sharp demarcation line (low, so the white part reads at feed size)
				const cid = `${id}-f${i}`;
				return (
					<g key={i} transform={`rotate(${a} ${cx} ${top + len})`}>
						<clipPath id={cid}><rect x={cx - w / 2} y={top} width={w} height={len + 40} rx={w / 2} /></clipPath>
						<rect x={cx - w / 2} y={top} width={w} height={len + 40} rx={w / 2} fill={SKIN_C} />
						<g clipPath={`url(#${cid})`}>
							<rect x={cx - w / 2} y={top} width={w} height={line - top} fill={col} />
							{st.k > 0.05 && <path d={`M${cx - w / 2} ${line} q${w / 4} 6 ${w / 2} 0 t${w / 2} 0`} fill="none" stroke={mix('#C98E78', st.c === WHITE_C ? '#B9C3CF' : st.c, 0.5)} strokeWidth={4} opacity={Math.min(1, st.k * 1.5)} />}
							{/* knuckle creases */}
							<path d={`M${cx - w * 0.22} ${top + len * 0.33} h${w * 0.44}`} stroke="#00000022" strokeWidth={4} strokeLinecap="round" />
							<path d={`M${cx - w * 0.22} ${top + len * 0.68} h${w * 0.44}`} stroke="#00000022" strokeWidth={4} strokeLinecap="round" />
							{/* nail */}
							<rect x={cx - w * 0.28} y={top + 10} width={w * 0.56} height={w * 0.5} rx={w * 0.2} fill={mix('#FFE3D6', '#FFFFFF', st.c === WHITE_C ? st.k : 0)} opacity={0.85} />
							{glove && <rect x={cx - w / 2} y={top + len * 0.72} width={w} height={len} fill="#C0392B" />}
							{glove && Array.from({length: 4}, (_, r) => <path key={r} d={`M${cx - w / 2} ${top + len * 0.76 + r * 16} h${w}`} stroke="#8E2A20" strokeWidth={3} />)}
						</g>
						<rect x={cx - w / 2} y={top} width={w} height={len + 40} rx={w / 2} fill="none" stroke={INK} strokeWidth={7} />
					</g>
				);
			})}
			{/* palm + wrist */}
			<path d="M92 250 Q96 200 120 205 L360 210 Q378 230 372 300 L360 420 Q340 470 280 480 L150 480 Q96 470 90 410 Z" fill={glove ? '#C0392B' : SKIN_C} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
			{glove && Array.from({length: 9}, (_, r) => <path key={r} d={`M98 ${240 + r * 26} Q230 ${250 + r * 26} 368 ${240 + r * 26}`} fill="none" stroke="#8E2A20" strokeWidth={3} />)}
			{!glove && <path d="M150 330 Q220 300 300 320" fill="none" stroke="#00000022" strokeWidth={5} strokeLinecap="round" />}
			<rect x={140} y={470} width={150} height={70} fill={glove ? '#C0392B' : SKIN_C} stroke={INK} strokeWidth={7} />
			<rect x={120} y={520} width={190} height={80} rx={14} fill="#2453C9" stroke={INK} strokeWidth={7} />
			{/* frost sparkles on the white fingers */}
			{frost > 0 && [[150, 60], [215, 30], [190, 110], [140, 140], [240, 90]].map(([fx, fy], i) => (
				<g key={i} transform={`translate(${fx} ${fy})`} opacity={frost}>
					<path d="M0 -12 V12 M-12 0 H12 M-8 -8 L8 8 M8 -8 L-8 8" stroke="#BFE6FF" strokeWidth={3.5} strokeLinecap="round" />
				</g>
			))}
		</g>
	);
};

const fs5 = (arr: Array<[string, number]>): FState[] => arr.map(([c, k]) => ({c, k}));
/** fingers 1 + 2 (index, middle) get colour c at amount k; ring finger lags a bit. */
const two = (c: string, k: number, ring = 0) => fs5([[SKIN_C, 0], [c, k], [c, k], [c, k * ring], [SKIN_C, 0]]);

/** Round close-up window (magnifier) with a hand inside, plus the pointer triangle to (px, py). */
const HandWindow: React.FC<{cx: number; cy: number; r: number; px?: number; py?: number; fingers: FState[]; glove?: boolean; id: string; frost?: number; bg?: string}> = ({cx, cy, r, px, py, fingers, glove, id, frost, bg = '#DDF1FF'}) => (
	<>
		{px !== undefined && py !== undefined && <path d={`M${px} ${py} L${cx - r * 0.5} ${cy + r * 0.3} L${cx - r * 0.1} ${cy + r * 0.6} Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
		<clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath>
		<circle cx={cx} cy={cy} r={r} fill={bg} />
		<g clipPath={`url(#${id})`}><Hand x={cx} y={cy + r * 0.25} s={(r * 2.2) / 520} fingers={fingers} glove={glove} frost={frost} id={id + 'h'} /></g>
		<circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={9} />
	</>
);

const Stamp: React.FC<{x: number; y: number; text: string; s: number; color?: string; rot?: number; size?: number}> = ({x, y, text, s, color = GREEN, rot = -6, size = 70}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s > 0 ? 2.1 - 1.1 * Math.min(1, s) : 0})`, opacity: Math.min(1, s * 1.6), fontFamily: FONT, fontWeight: 900, fontSize: size, color, border: `10px solid ${color}`, borderRadius: 24, padding: '0 26px 8px', background: 'rgba(255,255,255,0.94)', whiteSpace: 'nowrap', boxShadow: `0 8px 0 ${INK}`}}>{text}</div>
);

// ── fingers (hook + ending) ──────────────────────────────────────────────────────────────────────────
const Fingers: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tSend = cue('send', NEVER);
	const sSend = useSpring(tSend, 10), sB = useSpring(-20);
	const zk = 1.0 + 0.12 * inOut(ramp(f, 0, Math.max(30, Math.min(dur, 110))));
	const k = v.send ? 1 : 0.45 + 0.55 * ramp(f, 0, 12); // fingers visibly drain to white in the first 0.4 s // fingers drain white from frame 0 (motion in the first 0.5 s)
	const shiver = Math.sin(f * 1.3) * 2.2;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 36%'}}>
			<FullSvg>
				<Frame id={v.send ? 'fing-s' : 'fing'} fill="#1B2A5C">
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} fill="#22356F" />
					{/* frosted window corners */}
					<path d={`M${PX0} ${PY0} L${PX0 + 260} ${PY0} Q${PX0 + 120} ${PY0 + 60} ${PX0} ${PY0 + 240} Z`} fill="#CFEFFF" opacity={0.35} />
					<path d={`M${PX1} ${PY1} L${PX1 - 280} ${PY1} Q${PX1 - 120} ${PY1 - 70} ${PX1} ${PY1 - 260} Z`} fill="#CFEFFF" opacity={0.35} />
					<Snow f={f} n={22} />
					<g transform={`translate(${shiver} 0)`}>
						<ellipse cx={515} cy={610} rx={150} ry={190} fill="#BFE6FF" opacity={0.25 + 0.15 * Math.sin(f / 6)} style={{filter: 'blur(18px)'}} />
						<Hand x={560} y={900} s={1.45} fingers={two(WHITE_C, k, 0.4)} frost={k} id={v.send ? 'hk-s' : 'hk'} rot={-4} />
					</g>
				</Frame>
			</FullSvg>
			<Bubble x={540} y={520} text="JUST WEAR GLOVES?" size={62} s={Math.min(1, sB)} rot={-3} tail="r" />
			{f >= tSend && <Tag x={560} y={1190} text="SEND THIS ➜" bg={GREEN} fg="#fff" size={64} s={sSend} rot={-3} />}
		</div>
	);
};

// ── freezer ──────────────────────────────────────────────────────────────────────────────────────────
const Freezer: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tW = cue('white', 20);
	const sW = useSpring(tW, 10);
	const k = ramp(f, tW, tW + 22);
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '62% 55%'}}>
			<FullSvg>
				<Frame id="frz" fill="#FFF3D6">
					{/* kitchen wall tiles + sunny window */}
					{Array.from({length: 6}, (_, r) => Array.from({length: 9}, (_, c) => <rect key={`${r}${c}`} x={PX0 + c * 100} y={PY0 + 260 + r * 60} width={96} height={56} fill="#FFE7B0" />))}
					<rect x={PX0 + 60} y={PY0 + 50} width={220} height={170} rx={12} fill="#9ED8FF" stroke={INK} strokeWidth={6} />
					<circle cx={PX0 + 230} cy={PY0 + 100} r={30} fill={YELLOW} />
					<line x1={PX0 + 170} y1={PY0 + 50} x2={PX0 + 170} y2={PY0 + 220} stroke={INK} strokeWidth={5} />
					{/* counter */}
					<rect x={PX0} y={1080} width={PX1 - PX0} height={PY1 - 1080} fill="#B8875A" />
					<rect x={PX0} y={1070} width={PX1 - PX0} height={22} fill="#D9A877" stroke={INK} strokeWidth={4} />
					<circle cx={PX0 + 120} cy={1040} r={34} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={PX0 + 150} y={1020} width={18} height={30} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
					{/* fridge-freezer, freezer door open */}
					<rect x={600} y={PY0 + 40} width={330} height={790} rx={20} fill="#E8EEF5" stroke={INK} strokeWidth={7} />
					<rect x={620} y={PY0 + 60} width={290} height={300} rx={10} fill="#BFE6FF" stroke={INK} strokeWidth={5} />
					{[0, 1].map((r) => <rect key={r} x={640} y={PY0 + 120 + r * 120} width={250} height={14} fill="#8FB9D9" />)}
					{[0, 1, 2].map((i) => <rect key={i} x={660 + i * 70} y={PY0 + 180} width={52} height={52} rx={8} fill="#F2FBFF" stroke="#7FB2D6" strokeWidth={4} />)}
					<path d={`M600 ${PY0 + 60} L520 ${PY0 + 20} L520 ${PY0 + 400} L600 ${PY0 + 370} Z`} fill="#DCE6F0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
					{/* cold mist rolling out */}
					{Array.from({length: 6}, (_, i) => {
						const t = ((f * 0.02 + i / 6) % 1);
						return <circle key={i} cx={620 - t * 260} cy={PY0 + 330 + t * 120 + Math.sin(i + f / 9) * 10} r={30 + t * 50} fill="#EAF7FF" opacity={0.55 * (1 - t)} />;
					})}
					<rect x={620} y={PY0 + 380} width={290} height={430} rx={10} fill="#F5F8FB" stroke={INK} strokeWidth={5} />
					<rect x={880} y={PY0 + 430} width={16} height={120} rx={8} fill="#9AA6B2" />
				</Frame>
				<HandWindow cx={790} cy={1050} r={150} px={640} py={720} fingers={two(WHITE_C, k, 0.3)} frost={k} id="frzw" />
			</FullSvg>
			<At x={400} y={880}><Character mood={k > 0.5 ? 'shocked' : 'neutral'} size={430} marks={k > 0.5 ? ['cold'] : []} /></At>
			{f >= tW && <Tag x={470} y={540} text="TWO FINGERS: WHITE" bg="#fff" size={46} s={sW} rot={-3} />}
		</div>
	);
};

// ── hose ─────────────────────────────────────────────────────────────────────────────────────────────
const Hose: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tC = cue('clamp', 20), tH = cue('hose', 60);
	const sC = useSpring(tC, 10), sH = useSpring(tH, 9);
	const cl = ramp(f, tC, tC + 18); // vessel squeeze
	const st = ramp(f, tH, tH + 8); // boot stomp
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const flowK = 1 - cl;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 50%'}}>
			<FullSvg>
				<Frame id="hose" fill="#FFF7EE">
					{/* top half: big finger (side view) with a vessel inside */}
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={420} fill="#FCE3D3" />
					<path d={`M${PX0 + 40} 520 L800 520 Q930 520 930 615 Q930 710 800 710 L${PX0 + 40} 710`} fill={mix(SKIN_C, WHITE_C, cl * 0.9)} stroke={INK} strokeWidth={8} />
					<rect x={835} y={548} width={70} height={70} rx={22} fill="#FFE9DF" stroke="#C99" strokeWidth={4} />
					{/* vessel walls squeeze in the middle */}
					<path d={`M${PX0 + 40} 590 C380 590 ${460} ${590 + 28 * cl} 540 ${590 + 32 * cl} S700 590 860 600`} fill="none" stroke="#B3263A" strokeWidth={10} />
					<path d={`M${PX0 + 40} 640 C380 640 ${460} ${640 - 28 * cl} 540 ${640 - 32 * cl} S700 640 860 630`} fill="none" stroke="#B3263A" strokeWidth={10} />
					{Array.from({length: 9}, (_, i) => {
						const p = ((f * 0.012 * (0.2 + flowK) + i / 9) % 1);
						const x = PX0 + 60 + p * 760;
						const block = cl > 0.5 && x > 520; // no cells past the squeeze
						return !block && <ellipse key={i} cx={x} cy={615} rx={16} ry={11} fill="#E43B4F" stroke="#8E1C2C" strokeWidth={3} />;
					})}
					{/* bottom half: garden hose on grass */}
					<rect x={PX0} y={830} width={PX1 - PX0} height={PY1 - 830} fill="#8FD57A" />
					{Array.from({length: 12}, (_, i) => <path key={i} d={`M${PX0 + 40 + i * 75} ${1200 - (i % 3) * 30} l10 -26 l8 22 l10 -30 l8 34`} fill="none" stroke="#4FA34A" strokeWidth={5} strokeLinejoin="round" />)}
					{[[200, 1230, '#FF8FB1'], [860, 1210, '#FFD23F'], [420, 1240, '#fff']].map(([x, y, c], i) => <g key={i}><circle cx={x as number} cy={y as number} r={16} fill={c as string} stroke={INK} strokeWidth={3} /><circle cx={x as number} cy={y as number} r={6} fill={YELLOW} /></g>)}
					<path d={`M${PX0} 1020 Q400 980 560 1020 T880 980`} fill="none" stroke={INK} strokeWidth={60} strokeLinecap="round" />
					<path d={`M${PX0} 1020 Q400 980 560 1020 T880 980`} fill="none" stroke="#3DAA4F" strokeWidth={44} strokeLinecap="round" />
					{/* water spray from the nozzle, stops when stepped on */}
					{Array.from({length: 10}, (_, i) => {
						const t = ((f * 0.05 + i / 10) % 1);
						return <circle key={i} cx={880 + t * 80} cy={980 - Math.sin(t * Math.PI) * 160 + i * 4} r={14} fill="#58B9FF" opacity={(1 - st) * (1 - t)} />;
					})}
					{/* boot coming down */}
					{f >= tH - 8 && <g transform={`translate(560 ${1020 - 200 * (1 - st)})`}>
						<path d="M-70 -150 L20 -150 L20 -40 L100 -30 Q120 -20 110 10 L-80 10 Z" fill="#6B4A2E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
						<rect x={-86} y={0} width={204} height={24} rx={8} fill="#3A2818" stroke={INK} strokeWidth={6} />
					</g>}
				</Frame>
			</FullSvg>
			<Tag x={300} y={470} text="COLD" bg="#BFE6FF" size={50} rot={-3} />
			{f >= tC && <Tag x={560} y={790} text="VESSELS CLAMP SHUT" bg={RED} fg="#fff" size={52} s={sC} rot={2} />}
			{f >= tH && <Tag x={300} y={1150} text="NO FLOW" bg="#fff" size={52} s={sH} rot={-3} />}
		</div>
	);
};

// ── coldoffice ───────────────────────────────────────────────────────────────────────────────────────
const ColdOffice: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const cw = !!v.coworker;
	const tB = cw ? -100 : cue('blue', 20), tO = cue('oxygen', NEVER), tS = cue('say', NEVER), tG = cue('gloves', NEVER);
	const sO = useSpring(tO, 10), sS = useSpring(tS, 10), sG = useSpring(tG, 10);
	const k = ramp(f, tB, tB + 24);
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const laugh = f >= tS ? Math.abs(Math.sin(f / 3)) * 8 : 0;
	const id = cw ? 'cof-c' : 'cof';
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: cw ? '50% 55%' : '35% 60%'}}>
			<FullSvg>
				<Frame id={id} fill="#DDE9F5">
					{/* frosted window with snow outside */}
					<rect x={PX0 + 40} y={PY0 + 40} width={300} height={230} rx={12} fill="#AFC9E6" stroke={INK} strokeWidth={6} />
					<path d={`M${PX0 + 40} ${PY0 + 270} q60 -50 120 -10 q80 -60 180 0 V${PY0 + 270} Z`} fill="#fff" />
					<path d={`M${PX0 + 46} ${PY0 + 46} l90 0 q-40 30 -90 90 Z`} fill="#fff" opacity={0.7} />
					{/* AC vent blowing cold lines */}
					<rect x={600} y={PY0 + 30} width={300} height={70} rx={10} fill="#F4F7FA" stroke={INK} strokeWidth={6} />
					{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={620 + i * 56} y1={PY0 + 50} x2={650 + i * 56} y2={PY0 + 80} stroke="#9AA6B2" strokeWidth={5} />)}
					{[0, 1, 2].map((i) => {
						const t = (f * 0.04 + i / 3) % 1;
						return <path key={i} d={`M${640 + i * 90} ${PY0 + 110 + t * 220} q20 -18 40 0 t40 0 t40 0`} fill="none" stroke="#7FC4FF" strokeWidth={6} strokeLinecap="round" opacity={1 - t} />;
					})}
					{/* wall clock + plant */}
					<circle cx={460} cy={PY0 + 120} r={50} fill="#fff" stroke={INK} strokeWidth={6} />
					<line x1={460} y1={PY0 + 120} x2={460} y2={PY0 + 85} stroke={INK} strokeWidth={5} /><line x1={460} y1={PY0 + 120} x2={490} y2={PY0 + 120} stroke={INK} strokeWidth={5} />
					{/* desk */}
					<rect x={PX0} y={1010} width={PX1 - PX0} height={PY1 - 1010} fill="#A9B6C6" />
					<rect x={PX0} y={990} width={PX1 - PX0} height={30} fill="#C98F5E" stroke={INK} strokeWidth={5} />
					<rect x={cw ? 140 : 560} y={800} width={260} height={180} rx={12} fill="#2C3E5C" stroke={INK} strokeWidth={6} />
					<rect x={cw ? 158 : 578} y={818} width={224} height={140} rx={6} fill="#7FC4FF" />
					<rect x={cw ? 250 : 670} y={980} width={40} height={14} fill={INK} />
					<path d={`M${cw ? 440 : 860} 940 h50 v50 h-50 Z`} fill="#fff" stroke={INK} strokeWidth={5} />
					{/* thermometer */}
					<rect x={cw ? 900 : 380} y={PY0 + 220} width={34} height={150} rx={17} fill="#fff" stroke={INK} strokeWidth={5} />
					<circle cx={cw ? 917 : 397} cy={PY0 + 380} r={26} fill="#4FA3FF" stroke={INK} strokeWidth={5} />
					<rect x={cw ? 909 : 389} y={PY0 + 320} width={16} height={50} fill="#4FA3FF" />
				</Frame>
				{!cw && <HandWindow cx={770} cy={690} r={165} px={420} py={1010} fingers={two(BLUE_C, k, 0.7)} glove id="cofw" bg="#E8F1FA" />}
				{cw && <HandWindow cx={300} cy={660} r={105} fingers={two(BLUE_C, 1, 0.7)} glove id="cofw2" bg="#E8F1FA" />}
			</FullSvg>
			<At x={cw ? 330 : 330} y={940}><Character mood={cw ? 'tired' : k > 0.4 ? 'sad' : 'worried'} size={cw ? 400 : 440} marks={['cold']} /></At>
			{cw && <At x={790} y={930 - laugh}><Character mood="happy" fem={false} shirt="#3F9B6A" glasses={false} size={380} /></At>}
			{!cw && f >= tO && <Tag x={780} y={900} text="LOW OXYGEN" bg={BLUE_C} fg="#fff" size={52} s={sO} rot={3} />}
			{cw && f >= tS && <Bubble x={650} y={560} text="JUST WEAR GLOVES" size={48} s={sS} rot={3} tail="r" />}
			{cw && f >= tG && <>
				<Tag x={540} y={1180} text="ALREADY WEARING THEM" bg={RED} fg="#fff" size={54} s={sG} rot={-3} />
			</>}
		</div>
	);
};

// ── boss ─────────────────────────────────────────────────────────────────────────────────────────────
const Boss: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tW = cue('white', 30), tS = cue('stress', NEVER);
	const sS = useSpring(tS, 9), sN = useSpring(4);
	const k = ramp(f, tW, tW + 18);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const beat = 1 + (f >= tW ? 0.08 * Math.abs(Math.sin(f / 4)) : 0);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '40% 55%'}}>
			<FullSvg>
				<Frame id="boss" fill="#FFE9C9">
					{/* warm sunny office: window with sun, plant, bookshelf */}
					<rect x={PX0 + 470} y={PY0 + 40} width={340} height={260} rx={12} fill="#9ED8FF" stroke={INK} strokeWidth={6} />
					<circle cx={PX0 + 740} cy={PY0 + 100} r={42} fill={YELLOW} stroke="#E9A400" strokeWidth={5} />
					{Array.from({length: 8}, (_, i) => <line key={i} x1={PX0 + 740 + Math.cos(i * 0.785 + f / 30) * 54} y1={PY0 + 100 + Math.sin(i * 0.785 + f / 30) * 54} x2={PX0 + 740 + Math.cos(i * 0.785 + f / 30) * 74} y2={PY0 + 100 + Math.sin(i * 0.785 + f / 30) * 74} stroke="#E9A400" strokeWidth={6} strokeLinecap="round" />)}
					<rect x={PX0 + 40} y={PY0 + 60} width={260} height={220} fill="#C98F5E" stroke={INK} strokeWidth={6} />
					{[0, 1].map((r) => [0, 1, 2, 3, 4, 5].map((c) => <rect key={`${r}${c}`} x={PX0 + 56 + c * 38} y={PY0 + 76 + r * 102} width={30} height={86} fill={['#EF4452', '#3D8BFD', '#3DBE6B', '#FFD23F'][(r + c) % 4]} stroke={INK} strokeWidth={3} />))}
					{/* boss desk */}
					<rect x={PX0} y={1060} width={PX1 - PX0} height={PY1 - 1060} fill="#8B5E3C" />
					<rect x={520} y={930} width={430} height={150} fill="#A8714A" stroke={INK} strokeWidth={6} />
					<rect x={560} y={880} width={110} height={50} rx={6} fill="#fff" stroke={INK} strokeWidth={5} />
					{/* plant */}
					<rect x={PX0 + 40} y={960} width={70} height={90} fill="#D9774B" stroke={INK} strokeWidth={5} />
					{[-30, 0, 30].map((a, i) => <ellipse key={i} cx={PX0 + 75 + a} cy={920 - Math.abs(a) * 0.3} rx={22} ry={50} transform={`rotate(${a} ${PX0 + 75 + a} 920)`} fill="#3DBE6B" stroke={INK} strokeWidth={4} />)}
					{/* heartbeat rings */}
					{f >= tW && [0, 1].map((i) => {
						const t = ((f - tW) / 24 + i / 2) % 1;
						return <circle key={i} cx={330} cy={860} r={80 + t * 170} fill="none" stroke={RED} strokeWidth={6} opacity={0.6 * (1 - t)} />;
					})}
				</Frame>
				<HandWindow cx={300} cy={600} r={125} fingers={two(WHITE_C, k, 0.5)} id="bossw" bg="#FFF1DE" />
			</FullSvg>
			<At x={750} y={850}><Character mood="neutral" fem={false} shirt="#5A6270" glasses={false} size={380} /></At>
			<At x={360} y={950} s={beat}><Character mood={k > 0.3 ? 'worried' : 'neutral'} sweat={k > 0.3} size={420} /></At>
			<Tag x={720} y={560} text="NO COLD ☀️" bg="#fff" size={46} s={Math.min(1, sN)} rot={3} />
			{f >= tS && <Stamp x={560} y={1170} text="STRESS = TRIGGER" s={sS} color={RED} size={64} />}
		</div>
	);
};

// ── colors ───────────────────────────────────────────────────────────────────────────────────────────
const Colors: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tR = cue('red', 4), tw = cue('w', NEVER), tb = cue('b', NEVER), tr = cue('r', NEVER), tSv = cue('save', NEVER);
	const sw = useSpring(tw, 9), sb = useSpring(tb, 9), sr = useSpring(tr, 9), sSv = useSpring(tSv, 9);
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const throb = f >= tR && f < tw ? 1 + 0.06 * Math.abs(Math.sin(f / 3.5)) : 1;
	const cards: [string, string, number, string][] = [['WHITE', WHITE_C, sw, 'NO BLOOD'], ['BLUE', BLUE_C, sb, 'NO OXYGEN'], ['RED', RED_C, sr, 'BLOOD RUSHES BACK']];
	const intro = f < tw; // first part: one big red hand burning
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 50%'}}>
			{intro ? (
				<>
					<FullSvg>
						<Frame id="colr" fill="#FFE3DC">
							<g transform={`translate(540 900) scale(${throb}) translate(-540 -900)`}>
								<Hand x={540} y={900} s={1.35} fingers={fs5([[RED_C, 0.6], [RED_C, 1], [RED_C, 1], [RED_C, 0.8], [RED_C, 0.5]])} id="colh" />
							</g>
							{/* burn / throb lines */}
							{[[300, 560], [780, 560], [250, 800], [830, 800]].map(([x, y], i) => (
								<path key={i} d={`M${x} ${y} q16 -22 0 -44 q-16 -22 0 -44`} fill="none" stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 4 + i))} />
							))}
						</Frame>
					</FullSvg>
					<Tag x={540} y={480} text="BURNING. THROBBING." bg={RED} fg="#fff" size={58} rot={-2} />
				</>
			) : (
				<>
					<FullSvg>
						<Frame id="colc" fill="#FFFFFF">
							<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} fill="#F3F0FF" />
						</Frame>
					</FullSvg>
					{cards.map(([label, col, s, sub], i) => {
						const x = 250 + i * 290;
						return (
							<At key={label} x={x} y={820} s={Math.min(1, s)}>
								<div style={{width: 250, height: 420, background: '#fff', border: `7px solid ${INK}`, borderRadius: 28, boxShadow: `0 8px 0 ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '20px 0'}}>
									<svg width={150} height={240} viewBox="0 0 150 240">
										<rect x={35} y={10} width={80} height={230} rx={40} fill={SKIN_C} stroke={INK} strokeWidth={7} />
										<clipPath id={`cc${i}`}><rect x={35} y={10} width={80} height={230} rx={40} /></clipPath>
										<rect x={35} y={10} width={80} height={125} fill={col} clipPath={`url(#cc${i})`} />
										<rect x={35} y={10} width={80} height={230} rx={40} fill="none" stroke={INK} strokeWidth={7} />
									</svg>
									<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 58, color: label === 'WHITE' ? INK : col, WebkitTextStroke: label === 'WHITE' ? undefined : `2px ${INK}`}}>{label}</div>
									<div style={{fontFamily: FONT, fontWeight: 800, fontSize: 26, color: INK, textAlign: 'center', lineHeight: 1.05, padding: '0 10px'}}>{sub}</div>
								</div>
							</At>
						);
					})}
					{[0, 1].map((i) => f >= [tb, tr][i] && <At key={i} x={395 + i * 290} y={820}><div style={{fontFamily: FONT, fontWeight: 900, fontSize: 60, color: INK}}>➜</div></At>)}
					{f >= tSv && <Tag x={540} y={1170} text="🔖 SAVE THIS" bg={YELLOW} size={64} s={sSv} rot={-3} />}
				</>
			)}
		</div>
	);
};

// ── facts ────────────────────────────────────────────────────────────────────────────────────────────
const Facts: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const t = {teens: cue('teens', 4), harmless: cue('harmless', NEVER), lupus: cue('lupus', NEVER), sores: cue('sores', NEVER)};
	const s = {teens: useSpring(t.teens, 9), harmless: useSpring(t.harmless, 9), lupus: useSpring(t.lupus, 9), sores: useSpring(t.sores, 9)};
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const rows: [keyof typeof t, string, string, string][] = [
		['teens', 'backpack', 'OFTEN STARTS IN YOUR TEENS', INK],
		['harmless', 'check-mark-button', 'USUALLY HARMLESS', GREEN],
		['lupus', 'butterfly', 'CAN BE LINKED TO LUPUS', '#8E44AD'],
		['sores', 'stethoscope', 'FINGERTIP SORES? SEE A DOCTOR', RED],
	];
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 45%'}}>
			<FullSvg>
				<Frame id="facts" fill="#FFFDF4">
					{Array.from({length: 14}, (_, i) => <line key={i} x1={PX0} y1={PY0 + 70 + i * 60} x2={PX1} y2={PY0 + 70 + i * 60} stroke="#BFD8F2" strokeWidth={3} />)}
					<line x1={PX0 + 90} y1={PY0} x2={PX0 + 90} y2={PY1} stroke="#F2A0A8" strokeWidth={4} />
				</Frame>
			</FullSvg>
			{rows.map(([key, icon, text, col], i) => f >= t[key] && (
				<At key={key} x={545} y={520 + i * 165} s={Math.min(1, s[key])}>
					<div style={{display: 'flex', alignItems: 'center', gap: 22, width: 780, background: '#fff', border: `6px solid ${INK}`, borderRadius: 26, padding: '12px 22px', boxShadow: `0 7px 0 ${INK}`}}>
						<Icon name={icon} size={92} />
						<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 44, color: col, lineHeight: 1.05}}>{text}</div>
					</div>
				</At>
			))}
			<At x={845} y={1150}><Character mood={f >= t.sores ? 'worried' : f >= t.harmless ? 'happy' : 'neutral'} size={210} /></At>
		</div>
	);
};

// ── warm ─────────────────────────────────────────────────────────────────────────────────────────────
const Warm: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tW = cue('warm', 6);
	const sW = useSpring(tW, 10);
	const k = 1 - ramp(f, 0, 30); // fingers go back to pink in the first second
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '45% 55%'}}>
			<FullSvg>
				<Frame id="warm" fill="#FFE0B8">
					{/* window with snow outside, warm lamp, radiator, rug */}
					<rect x={PX0 + 40} y={PY0 + 40} width={300} height={240} rx={12} fill="#3E5BA8" stroke={INK} strokeWidth={8} />
					<circle cx={PX0 + 270} cy={PY0 + 100} r={30} fill="#FFF4C2" />
					<path d={`M${PX0 + 40} ${PY0 + 250} q70 -30 150 0 q80 -30 150 0 V${PY0 + 280} H${PX0 + 40} Z`} fill="#fff" />
					<Snow f={f} n={10} y0={PY0 + 40} y1={PY0 + 280} />
					<line x1={PX0 + 190} y1={PY0 + 40} x2={PX0 + 190} y2={PY0 + 280} stroke={INK} strokeWidth={7} /><line x1={PX0 + 40} y1={PY0 + 160} x2={PX0 + 340} y2={PY0 + 160} stroke={INK} strokeWidth={7} />
					<rect x={PX0} y={PY0 + 280} width={360} height={PY1 - PY0 - 280} fill="#FFE0B8" />
					<circle cx={820} cy={PY0 + 150} r={140} fill="#FFD36B" opacity={0.35} />
					<path d={`M760 ${PY0 + 200} L880 ${PY0 + 200} L850 ${PY0 + 120} L790 ${PY0 + 120} Z`} fill="#FFB648" stroke={INK} strokeWidth={6} />
					<line x1={820} y1={PY0 + 200} x2={820} y2={PY0 + 420} stroke={INK} strokeWidth={8} />
					<rect x={620} y={870} width={300} height={170} rx={14} fill="#F4F4F4" stroke={INK} strokeWidth={6} />
					{Array.from({length: 6}, (_, i) => <rect key={i} x={640 + i * 46} y={885} width={30} height={140} rx={10} fill="#fff" stroke="#9AA6B2" strokeWidth={4} />)}
					{[0, 1, 2].map((i) => {
						const t = (f * 0.03 + i / 3) % 1;
						return <path key={i} d={`M${680 + i * 80} ${860 - t * 150} q12 -18 0 -36 q-12 -18 0 -36`} fill="none" stroke="#FF8A3D" strokeWidth={7} strokeLinecap="round" opacity={1 - t} />;
					})}
					<rect x={PX0} y={1080} width={PX1 - PX0} height={PY1 - 1080} fill="#C07A4B" />
					<ellipse cx={420} cy={1150} rx={300} ry={50} fill="#E5533D" opacity={0.85} />
				</Frame>
				<HandWindow cx={790} cy={640} r={120} fingers={two(WHITE_C, k, 0.4)} id="warmw" bg="#FFF1DE" />
			</FullSvg>
			<At x={380} y={930}><Character mood="happy" size={440} /></At>
			<At x={470} y={1010}><Icon name="hot-beverage" size={120} /></At>
			{f >= tW && <Tag x={540} y={1180} text="UNDER CONTROL ✓" bg={GREEN} fg="#fff" size={60} s={sW} rot={-3} />}
		</div>
	);
};

export const RAYNAUDS_KINDS: Record<string, React.FC<P>> = {fingers: Fingers, freezer: Freezer, hose: Hose, coldoffice: ColdOffice, boss: Boss, colors: Colors, facts: Facts, warm: Warm};
