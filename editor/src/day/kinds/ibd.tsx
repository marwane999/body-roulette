// New explain kinds for 021 IBD / Crohn's. Helpers come from ../Explain. Registered in the map at the bottom.
//   store   – corner store: shelves, a counter with a clerk (orange tee) on the right, a RESTROOM door with a no-entry plate at
//             the back, YOU at the left in pain, an URGENCY bar filling red. cues: say (clerk bubble `say`, default
//             "EMPLOYEES ONLY"), law (a scroll card `lawText`, default "LAW IN ~20 STATES"), no (clerk bubble turns to
//             `noText`, default "STILL NO." + red NO stamp). opts: doubt (bubble up at frame 0, for the cold open), say,
//             lawText, lawSub (small line under it), noText, urge (0..1 start of the urgency bar, default 0.55), barLabel ('' = no text on the bar)
//   trips   – sunrise hallway: bed on the left, bathroom door (toilet sign) on the right; YOU dash to the door on each cue, a
//             TRIPS counter ticks up. cues: t1, t2, t3. opts: from (start count, default 1)
//   gut     – a body outline with the whole digestive tract, mouth → the other end. cues: attack (angry immune cells swarm,
//             patches of the tract turn red and catch fire, ATTACK tag), mouth (MOUTH tag + a glow runs down the tract), end
//             (…THE OTHER END tag at the bottom). opts: calm (no fire, tract green), heal (cue: fire fades, `healText` tag,
//             default "CALM FOR MONTHS"), on (fire already lit)
//   crowd   – a counter that rolls up to `n` (default 3,000,000) over a crowd of little people; cue young → an age bar 0–80
//             with 0–30 lit and `youngText` (default "MOST DIAGNOSED BEFORE 30"). opts: label (under the number)
//   diner   – restaurant: tables, a RESTROOM door on the right. cue seat → YOU slide from the middle table to the one next to
//             the restroom door (+ a ✓). opts: night (dim, candles, string lights), atDoor (start at the door table),
//             ask (cue: YOUR bubble `askText`, default "WHERE'S YOUR BATHROOM?"), waiter (a waiter with a menu on the left)
//   follow  – CTA: a big phone with the profile + a red FOLLOW button; cue tap → a hand taps it, it turns FOLLOWING ✓; cue spin
//             → a mini roulette reel spins + `spinText` (default "SPINS AGAIN TOMORROW"); cue comment → a comment bubble
//             `commentText` (default "NEXT DISEASE?"). YOU wave on the left.
import React from 'react';
import {Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {FONT, GREEN, INK, RED, YELLOW} from '../theme';
import {Character, HeroContext, Mood} from '../Character';
import {Icon} from '../parts';
import {At, CL, Frame, FullSvg, NEVER, PX0, PX1, PY0, PY1, Person, Tag, inOut, ramp, useSpring} from '../Explain';
import type {P} from '../Explain';

const mixC = (a: string, b: string, t: number) => {
	const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
	const A = p(a), B = p(b), k = Math.min(1, Math.max(0, t));
	return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * k).toString(16).padStart(2, '0')).join('');
};

/** A speech bubble that wraps (fixed width). tail = 'left' | 'right' | 'none' points down-left / down-right. */
const Say: React.FC<{x: number; y: number; text: string; s: number; w: number; size?: number; rot?: number; bg?: string; fg?: string}> = ({x, y, text, s, w, size = 52, rot = -2, bg = '#fff', fg = INK}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}}>
		<div style={{width: w, background: bg, border: `7px solid ${INK}`, borderRadius: 40, padding: '14px 26px 18px', fontFamily: FONT, fontWeight: 900, fontSize: size, color: fg, lineHeight: 1.08, textAlign: 'center', boxShadow: `0 8px 0 ${INK}`, textTransform: 'uppercase'}}>{text}</div>
	</div>
);

// ── store ────────────────────────────────────────────────────────────────────────────────────────────
const PRODUCTS = ['#FF6B6B', '#FFD23F', '#4FC3F7', '#7BCB6E', '#FF9F43', '#B58CFF', '#FF7EB6'];
const Store: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tS = v.doubt ? -100 : cue('say', 6);
	const tL = cue('law', NEVER), tN = cue('no', NEVER);
	const sS = useSpring(tS, 10), sL = useSpring(tL, 9), sN = useSpring(tN, 9), sN2 = useSpring(tN + 4, 12);
	const zk = 1 + 0.09 * inOut(ramp(f, 0, Math.max(30, dur)));
	const pan = -14 * inOut(ramp(f, 0, Math.max(30, dur)));
	const urge0 = (v.urge as number) ?? 0.55;
	const urge = Math.min(1, urge0 + 0.4 * ramp(f, 0, 75));
	const jig = Math.sin(f / 3.2) * 5; // knees-together bounce (~1.5/s)
	const shake = f >= tN ? Math.sin((f - tN) / 2.2) * 6 * (1 - ramp(f, tN, tN + 24)) : 0;
	const say = f >= tN ? ((v.noText as string) ?? 'STILL NO.') : ((v.say as string) ?? 'EMPLOYEES ONLY');
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${pan}px) scale(${zk})`, transformOrigin: '50% 60%'}}>
			<FullSvg>
				<Frame id="store" fill="#FFF1D6">
					{/* ceiling strip lights */}
					{[260, 540, 820].map((x) => <rect key={x} x={x - 90} y={PY0 + 10} width={180} height={18} rx={9} fill="#FFFDF2" stroke={INK} strokeWidth={4} />)}
					{/* back wall shelves (left) */}
					{[0, 1, 2, 3].map((r) => (
						<g key={r}>
							<rect x={PX0} y={520 + r * 150} width={420} height={16} fill="#B7834F" stroke={INK} strokeWidth={4} />
							{Array.from({length: 7}, (_, i) => {
								const h = 60 + random(`h${r}${i}`) * 50;
								return <rect key={i} x={PX0 + 14 + i * 58} y={520 + r * 150 - h} width={46} height={h} rx={6} fill={PRODUCTS[(i + r * 3) % 7]} stroke={INK} strokeWidth={4} />;
							})}
						</g>
					))}
					{/* restroom door at the back */}
					<rect x={545} y={470} width={190} height={430} rx={8} fill="#5B8DEF" stroke={INK} strokeWidth={7} />
					<rect x={567} y={735} width={146} height={110} rx={10} fill="#fff" stroke={INK} strokeWidth={5} />
					<circle cx={713} cy={650} r={11} fill="#FFD23F" stroke={INK} strokeWidth={4} />
					{/* fridge (right) */}
					<rect x={815} y={460} width={150} height={460} rx={10} fill="#BFE6FF" stroke={INK} strokeWidth={6} />
					{[0, 1, 2].map((r) => <rect key={r} x={830} y={490 + r * 140} width={120} height={110} rx={6} fill="#E8F6FF" stroke={INK} strokeWidth={3} />)}
					{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={842 + c * 36} y={540 + r * 140} width={24} height={52} rx={6} fill={PRODUCTS[(r + c * 2) % 7]} stroke={INK} strokeWidth={3} />))}
					{/* floor */}
					<rect x={PX0} y={1080} width={PX1 - PX0} height={PY1 - 1080} fill="#E6DCCB" />
					{Array.from({length: 9}, (_, i) => <line key={i} x1={PX0 + i * 110} y1={1080} x2={PX0 + i * 110 - 60} y2={PY1} stroke="#CDBFA8" strokeWidth={4} />)}
					<line x1={PX0} y1={1080} x2={PX1} y2={1080} stroke={INK} strokeWidth={6} />
				</Frame>
			</FullSvg>
			{/* padlock + chain across the restroom door */}
			<FullSvg>
				<path d="M555 862 Q640 905 725 862" fill="none" stroke="#6B7280" strokeWidth={9} strokeDasharray="16 8" strokeLinecap="round" />
			</FullSvg>
			<At x={640} y={905} style={{transform: `translate(-50%,-50%) rotate(${Math.sin(f / 6) * 6}deg)`, transformOrigin: '50% 0%'}}><Icon name="locked" size={92} /></At>
			{/* door sign: toilet + no entry */}
			<At x={613} y={790}><Icon name="toilet" size={78} /></At>
			<At x={673} y={795}><Icon name="no-entry" size={64} /></At>
			{/* clerk behind the counter (right) */}
			<At x={835} y={880} style={{transform: `translate(-50%,-50%) translateX(${shake}px)`}}><Character mood="tired" shirt="#E0833B" size={330} fem hair="#C2512B" /></At>
			{/* her gum bubble: grows, pops, grows again (she couldn't care less) */}
			{(() => {
				const cyc = f % 48, g = cyc < 40 ? inOut(cyc / 40) : 0;
				return g > 0.02 && <FullSvg><circle cx={862} cy={885} r={8 + 30 * g} fill="#FF8FC8" stroke={INK} strokeWidth={4} /><ellipse cx={854 - 6 * g} cy={876 - 8 * g} rx={4 + 5 * g} ry={3 + 3 * g} fill="#fff" opacity={0.8} /></FullSvg>;
			})()}
			<FullSvg>
				<rect x={640} y={1010} width={340} height={190} rx={10} fill="#C98A4B" stroke={INK} strokeWidth={7} />
				<rect x={640} y={1000} width={340} height={30} rx={8} fill="#E0A665" stroke={INK} strokeWidth={6} />
				{/* register */}
				<rect x={860} y={940} width={90} height={62} rx={8} fill="#5A6275" stroke={INK} strokeWidth={5} />
				<rect x={872} y={950} width={66} height={22} rx={4} fill="#7CF0A0" />
			</FullSvg>
			{/* YOU (left), knees bouncing */}
			<At x={330} y={930} style={{transform: `translate(-50%,-50%) translateY(${Math.abs(jig) * -1}px) rotate(${jig * 0.4}deg)`, transformOrigin: '50% 90%'}}><Character mood="pain" sweat size={360} /></At>
			{/* urgency bar */}
			<div style={{position: 'absolute', left: 205, top: 1150, width: 400, height: 64, background: '#fff', border: `6px solid ${INK}`, borderRadius: 18, overflow: 'hidden', boxShadow: `0 6px 0 ${INK}`}}>
				<div style={{width: `${urge * 100}%`, height: '100%', background: mixC('#FFB13B', '#FF2E2E', urge), transition: 'none'}} />
				<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 34, color: INK}}>{(v.barLabel as string) ?? 'URGENCY'}</div>
			</div>
			<At x={185} y={1182}><div style={{width: 96, height: 96, borderRadius: 48, background: '#fff', border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 0 ${INK}`}}><Icon name="toilet" size={64} /></div></At>
			{/* clerk's bubble (hidden while the law card is up) */}
			{f >= tS && (f < tL || f >= tN) && <>
				<FullSvg><path d={f >= tN ? "M820 760 L845 800 L790 765" : "M800 690 L830 770 L748 700"} fill={f >= tN ? RED : '#fff'} stroke={INK} strokeWidth={7} strokeLinejoin="round" opacity={Math.min(1, sS)} /></FullSvg>
				<Say x={f >= tN ? 770 : 730} y={f >= tN ? 715 : 620} text={say} s={f >= tN ? 0.85 + 0.15 * sN2 : sS} w={f >= tN ? 330 : 460} size={54} rot={3} bg={f >= tN ? RED : '#fff'} fg={f >= tN ? '#fff' : INK} />
			</>}
			{/* law card */}
			{f >= tL && (
				<div style={{position: 'absolute', left: 380, top: 540, transform: `translate(-50%,-50%) rotate(-4deg) scale(${f >= tN ? sL * 0.86 : sL})`, display: 'flex', alignItems: 'center', gap: 14, background: '#FFF8E1', border: `7px solid ${INK}`, borderRadius: 26, padding: '12px 26px', boxShadow: `0 8px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: 50, color: INK, whiteSpace: 'nowrap'}}>
					<Icon name="scroll" size={80} /><div>{(v.lawText as string) ?? 'LAW IN ~20 STATES'}{!!v.lawSub && <div style={{fontSize: 36, color: '#6B5B3E', marginTop: 2}}>{v.lawSub as string}</div>}</div>
				</div>
			)}
		</div>
	);
};

// ── trips ────────────────────────────────────────────────────────────────────────────────────────────
const Trips: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const ts = [cue('t1', 4), cue('t2', NEVER), cue('t3', NEVER)];
	const from = (v.from as number) ?? 1;
	const n = from + ts.filter((t) => f >= t).length - 1;
	const last = Math.max(...ts.filter((t) => f >= t), -100);
	const bump = useSpring(last, 9);
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	// dash toward the door after each cue, then drift back a little
	const k = ts.reduce((a, t) => a + (f >= t ? inOut(ramp(f, t, t + 10)) - 0.75 * inOut(ramp(f, t + 14, t + 26)) : 0), 0);
	const x = 330 + Math.min(1, k) * 300;
	const run = f >= ts[0] ? Math.sin(f / 2.5) * 6 : 0;
	const doorOpen = ts.some((t) => f >= t + 8 && f < t + 20);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '60% 60%'}}>
			<FullSvg>
				<Frame id="trips" fill="#FFE2C2">
					{/* sunrise window */}
					<rect x={170} y={460} width={230} height={200} rx={12} fill="#FFB36B" stroke={INK} strokeWidth={6} />
					<circle cx={285} cy={640} r={58} fill="#FFE066" />
					<rect x={170} y={630} width={230} height={30} fill="#F28A5B" />
					<line x1={285} y1={460} x2={285} y2={660} stroke={INK} strokeWidth={5} />
					{/* bed */}
					<rect x={PX0} y={960} width={300} height={110} rx={14} fill="#7FB2FF" stroke={INK} strokeWidth={6} />
					<rect x={PX0} y={900} width={40} height={180} rx={10} fill="#8A5A3B" stroke={INK} strokeWidth={6} />
					<rect x={PX0 + 50} y={930} width={110} height={50} rx={20} fill="#fff" stroke={INK} strokeWidth={5} />
					{/* bathroom door */}
					<rect x={720} y={500} width={220} height={580} rx={8} fill={doorOpen ? '#2B2E4A' : '#F6F1EA'} stroke={INK} strokeWidth={7} />
					{!doorOpen && <circle cx={750} cy={800} r={13} fill="#FFD23F" stroke={INK} strokeWidth={4} />}
					{doorOpen && <path d="M720 500 L660 470 L660 1110 L720 1080 Z" fill="#F6F1EA" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
					<rect x={770} y={540} width={120} height={100} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
					{/* floor */}
					<rect x={PX0} y={1080} width={PX1 - PX0} height={PY1 - 1080} fill="#C98A4B" />
					{Array.from({length: 8}, (_, i) => <line key={i} x1={PX0} y1={1100 + i * 24} x2={PX1} y2={1100 + i * 24} stroke="#B0763D" strokeWidth={3} />)}
					<line x1={PX0} y1={1080} x2={PX1} y2={1080} stroke={INK} strokeWidth={6} />
				</Frame>
			</FullSvg>
			<At x={830} y={592}><Icon name="toilet" size={86} /></At>
			<At x={x} y={930} style={{transform: `translate(-50%,-50%) rotate(${run}deg)`, transformOrigin: '50% 90%'}}><Character mood={n >= 2 ? 'pain' : 'tired'} sweat={n >= 2} size={340} /></At>
			{/* trips counter */}
			<div style={{position: 'absolute', left: 540, top: 1180, transform: `translate(-50%,-50%) scale(${f >= ts[0] ? 0.9 + 0.1 * bump : 1}) rotate(-2deg)`, display: 'flex', alignItems: 'center', gap: 18, background: INK, color: '#fff', borderRadius: 24, padding: '10px 30px 14px', fontFamily: FONT, fontWeight: 900, fontSize: 54, boxShadow: '0 8px 0 #0b0c16', whiteSpace: 'nowrap'}}>
				BATHROOM TRIPS <span style={{background: n >= 3 ? RED : YELLOW, color: n >= 3 ? '#fff' : INK, borderRadius: 14, padding: '0 20px', fontSize: 70}}>{Math.max(1, n)}</span>
			</div>
		</div>
	);
};

// ── gut ──────────────────────────────────────────────────────────────────────────────────────────────
// the tract inside a body outline: mouth → esophagus → stomach → small intestine loops → colon frame → the end
const TRACT = 'M540 500 L540 610 Q540 650 560 680 Q640 700 640 760 Q630 830 560 830 Q470 830 470 870 Q470 900 540 900 Q620 900 620 930 Q620 960 540 960 Q460 960 460 990 Q460 1020 540 1020 Q610 1020 610 1045 Q600 1075 540 1080 L540 1160';
const COLON = 'M420 1080 L420 860 Q420 820 460 820 L640 820 Q680 820 680 860 L680 1080 Q680 1120 640 1120 L560 1120';
const FIRES = [[560, 690], [455, 870], [610, 935], [470, 995], [660, 1000], [425, 950]];
const CELLS = [[300, 720], [780, 760], [310, 980], [790, 1040], [360, 1150], [740, 900]];
const Gut: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tA = v.on ? -100 : v.calm ? NEVER : cue('attack', 8);
	const tM = cue('mouth', NEVER), tE = cue('end', NEVER), tH = cue('heal', NEVER);
	const sA = useSpring(tA, 10), sM = useSpring(tM, 10), sE = useSpring(tE, 10), sH = useSpring(tH, 10);
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur))) + 0.22 * inOut(ramp(f, tM, tM + 12)) * (1 - inOut(ramp(f, tE + 10, tE + 26)));
	// camera: zoom on the mouth when it's named, then ride down the tract to the other end
	const fy = 820 - 380 * inOut(ramp(f, tM, tM + 12)) + 720 * inOut(ramp(f, tM + 14, Math.max(tM + 20, tE + 4))) - 340 * inOut(ramp(f, tE + 10, tE + 26));
	const fire = ramp(f, tA + 6, tA + 18) * (1 - ramp(f, tH, tH + 18));
	const calm = v.calm ? 1 : ramp(f, tH, tH + 18);
	const run = ramp(f, tM + 4, tE + 6);
	const tractCol = calm > 0 ? mixC('#FF9BB0', '#7BD88F', calm) : mixC('#FF9BB0', '#FF6A6A', fire);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: `540px ${fy}px`}}>
			<FullSvg>
				{/* body outline */}
				<g>
					<circle cx={540} cy={420} r={110} fill="#FFE3CF" stroke={INK} strokeWidth={8} />
					<path d="M540 520 Q380 540 360 640 L330 1180 Q330 1250 420 1250 L660 1250 Q750 1250 750 1180 L720 640 Q700 540 540 520 Z" fill="#FFE3CF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
					{/* face: mouth */}
					<path d="M505 455 Q540 480 575 455" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
					<circle cx={500} cy={405} r={10} fill={INK} /><circle cx={580} cy={405} r={10} fill={INK} />
				</g>
				{/* tract: soft outline + coloured fill */}
				<path d={COLON} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" />
				<path d={COLON} fill="none" stroke={tractCol} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" />
				<path d="M540 470 L540 500" stroke={INK} strokeWidth={34} strokeLinecap="round" />
				<path d={TRACT} fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
				<path d={TRACT} fill="none" stroke={tractCol} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
				{/* the run, mouth -> the other end */}
				{run > 0 && run < 1 && <>
					<path d={`M540 455 ${TRACT.slice(1)}`} fill="none" stroke="#FFF14A" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${run} 1`} style={{filter: 'drop-shadow(0 0 10px #FFE600)'}} />
				</>}
				{/* inflamed patches (patchy, like Crohn's) */}
				{fire > 0 && FIRES.map(([x, y], i) => (
					<g key={i}>
						<circle cx={x} cy={y} r={44 + 6 * Math.sin(f / 6 + i)} fill="#FF2E2E" opacity={0.35 * fire} style={{filter: 'blur(6px)'}} />
					</g>
				))}
				{/* angry immune cells swarm in */}
				{f >= tA && calm < 1 && CELLS.map(([x0, y0], i) => {
					const [tx, ty] = FIRES[i % FIRES.length];
					const q = inOut(ramp(f, tA + i * 2, tA + 16 + i * 2));
					const x = x0 + (tx - x0) * q * 0.7 + Math.sin(f / 5 + i) * 6, y = y0 + (ty - y0) * q * 0.7 + Math.cos(f / 6 + i) * 6;
					return (
						<g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1, sA) * (1 - calm)})`}>
							<circle r={34} fill="#F4F7FF" stroke={INK} strokeWidth={6} />
							<path d="M-16 -10 L-4 -4 M16 -10 L4 -4" stroke={INK} strokeWidth={5} strokeLinecap="round" />
							<circle cx={-8} cy={2} r={4} fill={INK} /><circle cx={8} cy={2} r={4} fill={INK} />
							<path d="M-9 16 Q0 10 9 16" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
						</g>
					);
				})}
			</FullSvg>
			{fire > 0 && FIRES.map(([x, y], i) => (
				<At key={i} x={x} y={y - 26} s={fire * (0.92 + 0.08 * Math.sin(f / 5 + i * 2))}><Icon name="fire" size={i % 2 ? 78 : 92} /></At>
			))}
			{f >= tA && calm < 1 && f < tM && <Tag x={800} y={600} text="ATTACK!" bg={RED} fg="#fff" size={52} s={sA * (1 - calm)} rot={6} />}
			{f >= tM && <Tag x={330} y={470} text="MOUTH" bg={YELLOW} size={50} s={sM} rot={-5} />}
			{f >= tE && <Tag x={590} y={1215} text="…THE OTHER END" bg={YELLOW} size={46} s={sE} rot={-4} />}
			{f >= tH && <Tag x={540} y={1200} text={(v.healText as string) ?? 'CALM FOR MONTHS'} bg={GREEN} fg="#fff" size={48} s={sH} rot={-3} />}
		</div>
	);
};

// ── crowd ────────────────────────────────────────────────────────────────────────────────────────────
const Crowd: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tY = cue('young', NEVER);
	const sY = useSpring(tY, 10), sN = useSpring(2, 12);
	const N = (v.n as number) ?? 3000000;
	const q = inOut(ramp(f, 2, 34));
	const shown = Math.round(N * q / 1000) * 1000;
	const zk = 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur)));
	const COLS = 12, ROWS = 5;
	const lit = ramp(f, tY, tY + 14);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 50%'}}>
			<FullSvg>
				{Array.from({length: COLS * ROWS}, (_, i) => {
					const c = i % COLS, r = Math.floor(i / COLS);
					const on = ramp(f, 2 + (i / (COLS * ROWS)) * 26, 6 + (i / (COLS * ROWS)) * 26);
					const young = random(`y${i}`) < 0.7;
					const col = lit > 0 && young ? mixC('#FF8A5B', '#FF2E6E', lit) : lit > 0 ? mixC('#FF8A5B', '#B8BCCB', lit) : '#FF8A5B';
					return on > 0 ? <Person key={i} x={170 + c * 67 + (r % 2) * 30} y={700 + r * 96} s={0.9 * on} color={col} /> : null;
				})}
			</FullSvg>
			<div style={{position: 'absolute', left: 540, top: 500, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * sN}) rotate(-2deg)`, textAlign: 'center', fontFamily: FONT, fontWeight: 900}}>
				<div style={{fontSize: 140, color: '#fff', WebkitTextStroke: `14px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 10px 0 ${INK}`, lineHeight: 1}}>{shown.toLocaleString('en-US')}</div>
				<div style={{display: 'inline-block', marginTop: 14, background: INK, color: '#fff', fontSize: 42, padding: '4px 22px 8px', borderRadius: 14, whiteSpace: 'nowrap'}}>{(v.label as string) ?? 'AMERICANS WITH IBD'}</div>
			</div>
			{f >= tY && <Tag x={540} y={1215} text={(v.youngText as string) ?? 'MOST DIAGNOSED BEFORE 30'} bg={RED} fg="#fff" size={48} s={sY} rot={-3} />}
		</div>
	);
};

// ── diner ────────────────────────────────────────────────────────────────────────────────────────────
const Table: React.FC<{x: number; y: number; night?: boolean; f: number}> = ({x, y, night, f}) => (
	<g>
		<ellipse cx={x} cy={y} rx={120} ry={34} fill={night ? '#F7E8D0' : '#fff'} stroke={INK} strokeWidth={6} />
		<rect x={x - 12} y={y + 30} width={24} height={150} fill="#7E5634" />
		<rect x={x - 60} y={y + 170} width={120} height={16} rx={8} fill="#7E5634" />
		{night && <>
			<rect x={x - 8} y={y - 50} width={16} height={40} rx={4} fill="#FFF7E0" stroke={INK} strokeWidth={3} />
			<ellipse cx={x} cy={y - 60 + Math.sin(f / 6) * 1.5} rx={7} ry={12} fill="#FFC23F" />
			<circle cx={x} cy={y - 55} r={34} fill="#FFD23F" opacity={0.25} />
		</>}
	</g>
);
const Diner: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const night = !!v.night;
	const tS = v.atDoor ? -100 : cue('seat', NEVER), tA = cue('ask', NEVER);
	const sA = useSpring(tA, 10), sC = useSpring(tS + 14, 10);
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const pan = 20 - 40 * inOut(ramp(f, 0, Math.max(30, dur)));
	const move = inOut(ramp(f, tS, tS + 16));
	const youX = 400 + (680 - 400) * move;
	const hop = move > 0 && move < 1 ? -Math.sin(move * Math.PI) * 40 : 0;
	const wall = night ? '#3B2F5C' : '#FFD9A8';
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${pan}px) scale(${zk})`, transformOrigin: '55% 60%'}}>
			<FullSvg>
				<Frame id={night ? 'diner-n' : 'diner'} fill={wall}>
					{/* wainscot */}
					<rect x={PX0} y={860} width={PX1 - PX0} height={220} fill={night ? '#5A3A2E' : '#C2553F'} />
					<line x1={PX0} y1={860} x2={PX1} y2={860} stroke={INK} strokeWidth={5} />
					{/* window */}
					<rect x={150} y={470} width={260} height={220} rx={14} fill={night ? '#1C2248' : '#9AD0FF'} stroke={INK} strokeWidth={6} />
					{night ? <><circle cx={350} cy={520} r={24} fill="#FFF3C4" /><circle cx={210} cy={540} r={4} fill="#fff" /><circle cx={260} cy={610} r={3} fill="#fff" /></>
						: <><circle cx={350} cy={525} r={28} fill="#FFD23F" /><path d="M154 650 Q230 610 290 640 Q350 610 406 636 L406 686 L154 686 Z" fill="#7BCB6E" /></>}
					<line x1={280} y1={470} x2={280} y2={690} stroke={INK} strokeWidth={5} />
					{/* string lights (night) */}
					{night && Array.from({length: 9}, (_, i) => {
						const x = PX0 + 40 + i * 100, y = 440 + Math.sin(i * 1.3) * 10 + 14;
						return <circle key={i} cx={x} cy={y} r={11} fill={['#FFD23F', '#FF7EB6', '#7CF0A0'][i % 3]} opacity={0.75 + 0.25 * Math.sin(f / 9 + i)} />;
					})}
					{/* restroom door (right) */}
					<rect x={780} y={520} width={170} height={560} rx={8} fill={night ? '#8C6BD8' : '#5B8DEF'} stroke={INK} strokeWidth={7} />
					<rect x={800} y={550} width={130} height={110} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
					<circle cx={806} cy={820} r={12} fill="#FFD23F" stroke={INK} strokeWidth={4} />
					{/* floor */}
					<rect x={PX0} y={1080} width={PX1 - PX0} height={PY1 - 1080} fill={night ? '#3A2A22' : '#E9D2B2'} />
					{Array.from({length: 10}, (_, i) => <rect key={i} x={PX0 + i * 86} y={1080 + (i % 2) * 60} width={86} height={60} fill={night ? '#2E211B' : '#D9BC97'} />)}
					<line x1={PX0} y1={1080} x2={PX1} y2={1080} stroke={INK} strokeWidth={6} />
				</Frame>
			</FullSvg>
			<At x={865} y={602}><Icon name="toilet" size={86} /></At>
			{/* other diners */}
			{!!v.waiter && <At x={200} y={930}><Character mood="happy" shirt="#2B2E4A" size={300} /></At>}
			<At x={youX} y={930 + hop}><Character mood={f >= tA ? 'worried' : (move >= 1 ? 'neutral' : 'worried')} size={330} /></At>
			<FullSvg>
				<Table x={400} y={1080} night={night} f={f} />
				<Table x={680} y={1080} night={night} f={f} />
			</FullSvg>
			{move >= 1 && !v.atDoor && <At x={760} y={480} s={sC}><Icon name="check-mark-button" size={110} /></At>}
			{f >= tA && <>
				<FullSvg><path d={`M${youX - 20} 730 L${youX - 70} 800 L${youX + 40} 736`} fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" opacity={Math.min(1, sA)} /></FullSvg>
				<Say x={480} y={640} text={(v.askText as string) ?? "WHERE'S YOUR BATHROOM?"} s={sA} w={560} size={56} rot={-3} />
			</>}
		</div>
	);
};

// ── follow ───────────────────────────────────────────────────────────────────────────────────────────
const REEL = ['toilet', 'lungs', 'butterfly', 'drop-of-blood', 'face-with-spiral-eyes', 'raised-back-of-hand', 'bread', 'uterus'];
const Follow: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tT = cue('tap', 6), tS = cue('spin', NEVER), tC = cue('comment', NEVER);
	const sT = useSpring(tT + 6, 9), sS = useSpring(tS, 10), sC = useSpring(tC, 10), sTi = useSpring(2, 10);
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const done = f >= tT + 6;
	const hand = ramp(f, tT - 8, tT) - ramp(f, tT + 10, tT + 20);
	const press = f >= tT && f < tT + 6 ? 0.92 : 1;
	const wave = Math.sin(f / 4) * 10;
	const reelPos = f >= tS ? (f - tS) * 0.9 : 0;
	const dy = v.title ? 100 : 0; // 023: room for the title under TikTok's top bar
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 55%'}}>
			{/* phone */}
			<div style={{position: 'absolute', left: 615, top: 840 + dy, transform: 'translate(-50%,-50%) rotate(3deg) scale(1.15)', width: 440, height: 760, background: INK, borderRadius: 60, padding: 18, boxShadow: '0 14px 0 #0b0c16'}}>
				<div style={{width: '100%', height: '100%', background: '#fff', borderRadius: 44, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 40, fontFamily: FONT, fontWeight: 900, color: INK}}>
					{/* 2026-12-15: the real TikTok profile (Body Wheel, @bodyroulette, 3D duo + wheel pfp) */}
					<Img src={staticFile('brand/pfp.png')} style={{width: 170, height: 170, borderRadius: '50%', border: `6px solid ${INK}`, objectFit: 'cover'}} />
					<div style={{fontSize: 44, marginTop: 14}}>Body Wheel</div>
					<div style={{fontSize: 28, marginTop: 2, color: '#6B6F86', fontWeight: 700}}>@bodyroulette</div>
					<div style={{marginTop: 30, transform: `scale(${press * (done ? 0.9 + 0.1 * sT : 1 + 0.04 * Math.sin(f / 4))})`, background: done ? '#E9ECF5' : RED, color: done ? INK : '#fff', fontSize: 46, padding: '12px 34px 16px', whiteSpace: 'nowrap', borderRadius: 20, border: `6px solid ${INK}`, boxShadow: `0 6px 0 ${INK}`}}>{done ? 'FOLLOWING ✓' : '+ FOLLOW'}</div>
					{/* mini reel */}
					<div style={{marginTop: 36, width: 300, height: 130, borderRadius: 24, background: '#24204A', border: `6px solid ${INK}`, overflow: 'hidden', position: 'relative'}}>
						{[-1, 0, 1, 2].map((k) => {
							const i = Math.floor(reelPos) + k;
							const off = (k - (reelPos % 1)) * 120;
							return <div key={k} style={{position: 'absolute', left: 89, top: 4 + off}}><Icon name={REEL[((i % REEL.length) + REEL.length) % REEL.length]} size={110} /></div>;
						})}
					</div>
				</div>
			</div>
			{/* tapping hand */}
			{hand > 0 && <div style={{position: 'absolute', left: 700, top: 770 + dy + 80 * (1 - hand), opacity: hand, transform: 'translate(-50%,-10%) rotate(-12deg)'}}><Icon name="backhand-index-pointing-up" size={130} /></div>}
			{/* YOU wave */}
			<At x={210} y={1000 + dy} style={{transform: `translate(-50%,-50%) rotate(${wave * 0.3}deg)`, transformOrigin: '50% 90%'}}><Character mood="happy" size={320} /></At>
			{/* 023: title = big silent CTA text at the top (replaces the spin tag) */}
			{v.title ? (
				<div style={{position: 'absolute', left: 540, top: 330, width: 900, whiteSpace: 'pre-line', transform: `translate(-50%,-50%) scale(${(0.6 + 0.4 * Math.min(1, sTi)) * (1 + 0.03 * Math.sin(f / 5))}) rotate(-3deg)`, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 112, lineHeight: 1.0, color: '#fff', WebkitTextStroke: `16px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 10px 0 ${INK}`, textTransform: 'uppercase'}}>{v.title as string}</div>
			) : f >= tS && <Tag x={560} y={330} text={(v.spinText as string) ?? 'SPINS AGAIN TOMORROW'} bg={YELLOW} size={54} s={sS} rot={-3} />}
			{f >= tC && <Say x={300} y={640} text={(v.commentText as string) ?? 'NEXT DISEASE?'} s={sC} w={360} size={52} rot={-4} />}
		</div>
	);
};

export const IBD_KINDS: Record<string, React.FC<P>> = {store: Store, trips: Trips, gut: Gut, crowd: Crowd, diner: Diner, follow: Follow};
