// New explain kinds for 019 celiac. Helpers come from ../Explain (exported there). Registered in the map at the bottom.
//   lunch   – office break room (window, wall clock at 1:00, fridge), a table with a salad bowl full of croutons.
//             A coworker (left, orange tee) with a speech bubble, YOU on the right (worried). cues: say (bubble pops, `say`,
//             default "JUST PICK THE CROUTONS OFF"), pick (the croutons fly off the bowl, tiny crumbs stay behind and glow red,
//             you go shocked), crumbs (a CRUMBS = DAMAGE tag). opts: say, doubt (bubble already up at frame 0, for a cold open),
//             picked (croutons already gone, crumbs glowing), mood (yours before the pick), crumbsText
//   myth    – a big MYTH card (icon + text) gets a red X stamp on cue `bust` and goes grey; on cue `fact` it shrinks away to the
//             top-left and a FACT card slams in. opts: myth, fact, mythIcon, factIcon, factColor, mythLabel (default MYTH,
//             "" = none), factLabel (default FACT), factSub (small line under the fact text)
//   toaster – morning kitchen counter + window: a SHARED toaster with bread crumbs around it, YOU behind the counter at the
//             left. cues: pop (toast pops up), mistake (crumbs glow red, warning sign, GLUTEN CRUMBS tag, you go shocked),
//             plate (a salad bowl + ✓ + `plateText` tag, default NO CROUTONS). opts: own (a new mint toaster with a MINE
//             label, no crumbs, happy), plateText
//   villi   – inside the small intestine: a pink wall with finger-like villi waving, yellow food dots soaking into them,
//             gluten (wheat) drifting in. cues: gluten (GLUTEN tag), attack (angry white immune cells swarm in), hit (they dive
//             onto the villi, which turn red; default attack + 22 f), flat (villi shrink almost flat, food bounces off,
//             DAMAGED tag), soak (SOAK UP FOOD tag), carpet (inset: a shag carpet whose fibres lie down, WORN FLAT).
//             opts: close (5 big villi instead of 8), crumb (one big CRUMB falls in and lands on the villi, no gluten/cells),
//             flat (start flattened), noGluten
//   lowbat  – office desk at noon (window, wall clock at 12): YOU at a laptop, a big battery over your head drains
//             green → red; on cue `drop` your head droops, mood sleepy, zzz. opts: from, to (0..1, default 0.62 → 0.04)
//   known   – 10 figures; `k` of them (default 3) turn green with a ✓ (diagnosed) on cue `hit`, the rest grey with "?"
//             and a red `restText` tag (default 7 IN 10 NOT DIAGNOSED) on cue `rest`. opts: k, title (top tag), restText
import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {FONT, GREEN, INK, RED, YELLOW} from '../theme';
import {Character, Mood} from '../Character';
import {Icon} from '../parts';
import {At, CL, Frame, FullSvg, NEVER, PX0, PX1, PY0, PY1, Person, Tag, inOut, ramp, useSpring} from '../Explain';
import type {P} from '../Explain';

const mixC = (a: string, b: string, t: number) => {
	const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
	const A = p(a), B = p(b), k = Math.min(1, Math.max(0, t));
	return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * k).toString(16).padStart(2, '0')).join('');
};

/** A speech bubble that wraps onto 2 lines (fixed width). */
const Say: React.FC<{x: number; y: number; text: string; s: number; w: number; size?: number; rot?: number; fg?: string}> = ({x, y, text, s, w, size = 52, rot = -2, fg = INK}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}}>
		<div style={{width: w, background: '#fff', border: `7px solid ${INK}`, borderRadius: 40, padding: '14px 26px 18px', fontFamily: FONT, fontWeight: 900, fontSize: size, color: fg, lineHeight: 1.08, textAlign: 'center', boxShadow: `0 8px 0 ${INK}`, textTransform: 'uppercase'}}>{text}</div>
	</div>
);

/** Wall clock with fixed hands (hours 0..12, minutes 0..60), second hand sweeping. */
const WallClock: React.FC<{x: number; y: number; r?: number; h: number; m?: number; f: number}> = ({x, y, r = 54, h, m = 0, f}) => (
	<g transform={`translate(${x} ${y})`}>
		<circle r={r} fill="#fff" stroke={INK} strokeWidth={7} />
		{Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-r + 10} x2={0} y2={-r + 18} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
		<line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
		<line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${m * 6})`} />
		<line x1={0} y1={0} x2={0} y2={-r * 0.8} stroke={RED} strokeWidth={3} strokeLinecap="round" transform={`rotate(${f * 6})`} />
		<circle r={6} fill={INK} />
	</g>
);

// ── lunch ────────────────────────────────────────────────────────────────────────────────────────────
const CROUTONS = [[-80, 962, 20], [-30, 950, -12], [24, 958, 30], [74, 966, -8], [-52, 978, 8], [2, 976, -24], [52, 982, 14]];
const CRUMBS = [[-70, 990], [-36, 972], [-6, 994], [30, 978], [62, 992], [92, 976], [-96, 980], [10, 962]];
const Lunch: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tS = v.doubt ? -100 : cue('say', 4);
	const tP = v.picked ? -100 : cue('pick', NEVER);
	const tC = cue('crumbs', NEVER);
	const sP = useSpring(tS, 10), cP = useSpring(tC, 9);
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const fly = ramp(f, tP, tP + 22);
	const glow = ramp(f, tP + 8, tP + 16);
	const pulse = 0.5 + 0.5 * Math.sin(f / 5); // ~1 pulse/s (seizure-safe)
	const BX = 540;
	const talk = Math.sin(f / 7) * 3;
	const you: Mood = f >= tP + 10 ? 'shocked' : ((v.mood as Mood) ?? 'worried');
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 62%'}}>
			<FullSvg>
				<Frame id="lunch" fill="#F7E3C4">
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={34} fill="#EBCFA3" />
					{/* wainscot */}
					<rect x={PX0} y={880} width={PX1 - PX0} height={400} fill="#9CCFB8" />
					<line x1={PX0} y1={880} x2={PX1} y2={880} stroke={INK} strokeWidth={5} />
					{/* window */}
					<rect x={150} y={450} width={250} height={210} rx={12} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					<circle cx={340} cy={505} r={28} fill="#FFD23F" />
					<path d="M154 640 Q220 600 280 630 Q340 600 396 628 L396 656 L154 656 Z" fill="#7BCB6E" />
					<line x1={275} y1={450} x2={275} y2={660} stroke={INK} strokeWidth={5} />
					{/* wall clock at 1:00 */}
					<WallClock x={735} y={500} h={1} f={f} />
					{/* fridge with magnets */}
					<rect x={800} y={470} width={170} height={640} rx={16} fill="#E8EEF7" stroke={INK} strokeWidth={6} />
					<line x1={800} y1={680} x2={970} y2={680} stroke={INK} strokeWidth={5} />
					<rect x={816} y={600} width={14} height={60} rx={7} fill={INK} /><rect x={816} y={700} width={14} height={80} rx={7} fill={INK} />
					<rect x={880} y={510} width={52} height={40} fill="#FF8A5B" stroke={INK} strokeWidth={3} transform="rotate(-6 906 530)" />
				</Frame>
			</FullSvg>
			{/* coworker (left) + YOU (right) */}
			<At x={290} y={900} style={{transform: `translate(-50%,-50%) rotate(${talk}deg)`, transformOrigin: '50% 90%'}}><Character mood="happy" shirt="#E0833B" size={330} /></At>
			<At x={790} y={910}><Character mood={you} sweat={f >= tP + 10} size={330} /></At>
			<FullSvg>
				{/* table */}
				<rect x={150} y={1060} width={780} height={34} rx={10} fill="#C98A4B" stroke={INK} strokeWidth={6} />
				<rect x={200} y={1094} width={26} height={170} fill="#7E5634" /><rect x={854} y={1094} width={26} height={170} fill="#7E5634" />
				{/* red alarm glow under the bowl once the crumbs glow */}
				{glow > 0 && <ellipse cx={BX} cy={985} rx={170 + 20 * pulse} ry={70 + 10 * pulse} fill="#FF2E2E" opacity={(0.18 + 0.18 * pulse) * glow} style={{filter: 'blur(10px)'}} />}
				<g transform={`translate(${BX} 1062) scale(1.3) translate(${-BX} -1062)`}>
				{/* salad: leaves */}
				{[[-100, 990, 46], [-50, 972, 50], [10, 966, 52], [70, 976, 48], [110, 994, 40], [-20, 990, 50], [40, 996, 46]].map(([dx, y, r], i) => (
					<ellipse key={i} cx={BX + dx} cy={y} rx={r} ry={r * 0.62} fill={i % 2 ? '#5DBB4A' : '#8BD45F'} stroke={INK} strokeWidth={4} />
				))}
				<circle cx={BX - 60} cy={978} r={14} fill="#E8364B" stroke={INK} strokeWidth={3} />
				<circle cx={BX + 86} cy={984} r={12} fill="#E8364B" stroke={INK} strokeWidth={3} />
				{/* crumbs left behind */}
				{CRUMBS.map(([dx, y], i) => (
					<g key={`c${i}`}>
						{glow > 0 && <circle cx={BX + dx} cy={y} r={20 + 6 * pulse} fill="#FF2E2E" opacity={0.5 * glow} />}
						<circle cx={BX + dx} cy={y} r={9} fill={mixC('#C98A2E', '#E0202E', glow)} stroke={INK} strokeWidth={3} />
					</g>
				))}
				{/* croutons (fly away on cue pick) */}
				{CROUTONS.map(([dx, y, rot], i) => {
					const d = i % 2 ? 1 : -1;
					const q = inOut(fly);
					const x = BX + dx + d * q * (240 + i * 30), yy = y - q * (380 + (i % 3) * 60) + q * q * 60;
					const o = 1 - ramp(fly, 0.65, 1);
					if (o <= 0) return null;
					return <rect key={i} x={-19} y={-19} width={38} height={38} rx={8} fill="#E4AE4F" stroke={INK} strokeWidth={4} opacity={o} transform={`translate(${x} ${yy}) rotate(${rot + d * q * 260})`} />;
				})}
				{/* bowl */}
				<path d={`M${BX - 160} 1000 Q${BX - 150} 1062 ${BX} 1062 Q${BX + 150} 1062 ${BX + 160} 1000 Z`} fill="#F4F7FF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
				<path d={`M${BX - 120} 1022 Q${BX} 1040 ${BX + 120} 1022`} fill="none" stroke="#5AA8F0" strokeWidth={8} strokeLinecap="round" />
				</g>
			</FullSvg>
			{/* coworker's bubble */}
			{f >= tS && <>
				<FullSvg><path d="M330 690 L300 770 L392 694" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" opacity={Math.min(1, sP)} /></FullSvg>
				<Say x={420} y={620} text={(v.say as string) ?? 'JUST PICK THE CROUTONS OFF'} s={sP} w={520} size={50} rot={-3} />
			</>}
			{f >= tC && <Tag x={540} y={1170} text={(v.crumbsText as string) ?? 'crumbs = damage'} bg={RED} fg="#fff" size={56} s={cP} rot={-3} />}
		</div>
	);
};

// ── myth ─────────────────────────────────────────────────────────────────────────────────────────────
const Card: React.FC<{label?: string; labelBg: string; icon?: string; text: string; bg: string; fg: string; sub?: string; grey?: number}> = ({label, labelBg, icon, text, bg, fg, sub, grey = 0}) => (
	<div style={{position: 'relative', width: 680, background: bg, border: `8px solid ${INK}`, borderRadius: 40, padding: '34px 30px 30px', boxShadow: `0 10px 0 ${INK}`, textAlign: 'center', fontFamily: FONT, fontWeight: 900, color: fg, filter: grey ? `grayscale(${grey * 0.8})` : undefined}}>
		{!!label && <div style={{position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%) rotate(-3deg)', background: labelBg, color: '#fff', fontSize: 44, padding: '2px 26px 6px', border: `6px solid ${INK}`, borderRadius: 16, whiteSpace: 'nowrap', textTransform: 'uppercase'}}>{label}</div>}
		{!!icon && <div style={{display: 'flex', justifyContent: 'center'}}><Icon name={icon} size={160} /></div>}
		<div style={{fontSize: 76, lineHeight: 1.04, marginTop: 8, textTransform: 'uppercase'}}>{text}</div>
		{!!sub && <div style={{fontSize: 38, marginTop: 10, opacity: 0.85, textTransform: 'uppercase'}}>{sub}</div>}
	</div>
);
const Myth: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tB = cue('bust', 14), tF = cue('fact', NEVER);
	const xP = useSpring(tB, 9), fP = useSpring(tF, 9), inP = useSpring(-3, 12);
	const zk = 1 + 0.03 * inOut(ramp(f, 0, Math.max(30, dur)));
	const mv = inOut(ramp(f, tF, tF + 12));
	const shake = f >= tF && f < tF + 12 ? Math.sin((f - tF) * 2.2) * 10 * (1 - (f - tF) / 12) : 0;
	const bob = Math.sin(f / 9) * 8;
	const fc = (v.factColor as string) ?? GREEN;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${shake}px) scale(${zk})`, transformOrigin: '50% 55%'}}>
			<FullSvg>
				<Frame id="myth" fill="#EAF0FF">
					{Array.from({length: 14}, (_, i) => <text key={i} x={PX0 + 30 + random(`mq${i}`) * 780} y={PY0 + 60 + random(`mr${i}`) * 800} fontFamily={FONT} fontWeight={900} fontSize={60 + random(`ms${i}`) * 40} fill="#C9D6F5" transform={`rotate(${(random(`mt${i}`) - 0.5) * 40} ${PX0 + 30 + random(`mq${i}`) * 780} ${PY0 + 60 + random(`mr${i}`) * 800})`}>?</text>)}
				</Frame>
			</FullSvg>
			{/* myth card: centre, then shrinks to the top-left when the fact lands */}
			<At x={540 - 215 * mv} y={760 + bob * (1 - mv) - 200 * mv} s={(0.9 + 0.1 * inP) * (1 - 0.4 * mv)} style={{transform: `translate(-50%,-50%) rotate(${-8 * mv + (1 - mv) * Math.sin(f / 13) * 1.5}deg) scale(${(0.9 + 0.1 * inP) * (1 - 0.4 * mv)})`}}>
				<div style={{position: 'relative'}}>
					<Card label={v.mythLabel === '' ? undefined : ((v.mythLabel as string) ?? 'myth')} labelBg={INK} icon={v.mythIcon as string | undefined} text={(v.myth as string) ?? 'DIET TREND'} bg="#fff" fg={INK} grey={ramp(f, tB, tB + 8)} />
					{f >= tB && <svg width={680} height={420} viewBox="-340 -210 680 420" style={{position: 'absolute', left: 8, top: '50%', marginTop: -210, overflow: 'visible'}}>
						<g transform={`scale(${2 - Math.min(1, xP)})`} opacity={Math.min(1, xP * 1.5)}>
							<line x1={-200} y1={-150} x2={200} y2={150} stroke={RED} strokeWidth={42} strokeLinecap="round" />
							<line x1={200} y1={-150} x2={-200} y2={150} stroke={RED} strokeWidth={42} strokeLinecap="round" />
						</g>
					</svg>}
				</div>
			</At>
			{f >= tF && <At x={540} y={985} s={1.5 - 0.5 * Math.min(1, fP)} style={{transform: `translate(-50%,-50%) rotate(${3 + Math.sin(f / 11) * 1.2}deg) scale(${1.5 - 0.5 * Math.min(1.05, fP)})`, opacity: Math.min(1, fP * 2)}}>
				<Card label={(v.factLabel as string) ?? 'fact'} labelBg={fc} icon={v.factIcon as string | undefined} text={(v.fact as string) ?? 'AUTOIMMUNE'} sub={v.factSub as string | undefined} bg={fc} fg="#fff" />
			</At>}
		</div>
	);
};

// ── toaster ──────────────────────────────────────────────────────────────────────────────────────────
const TOAST_CRUMBS = Array.from({length: 16}, (_, i) => [525 + random(`tcx${i}`) * 330, 1050 + random(`tcy${i}`) * 26, 5 + random(`tcr${i}`) * 5]);
const Toaster: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const own = !!v.own;
	const tP = cue('pop', 10), tM = own ? NEVER : cue('mistake', NEVER), tPl = cue('plate', NEVER);
	const popP = useSpring(tP, 7), mP = useSpring(tM, 9), lP = useSpring(own ? 6 : 3, 10), plP = useSpring(tPl, 9), wP = useSpring(tM + 6, 8);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const TX = 700, TOP = 900, BOT = 1062;
	const up = f >= tP ? 130 * popP : 0;
	const red = ramp(f, tM, tM + 10);
	const pulse = 0.5 + 0.5 * Math.sin(f / 5);
	const mood: Mood = own ? 'happy' : f >= tM ? 'shocked' : f >= tP ? 'happy' : 'neutral';
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '55% 62%'}}>
			<FullSvg>
				<Frame id={own ? 'toastown' : 'toast'} fill="#FFF0D9">
					{/* backsplash tiles */}
					{Array.from({length: 7}, (_, i) => <line key={i} x1={PX0} y1={720 + i * 50} x2={PX1} y2={720 + i * 50} stroke="#F2DDBA" strokeWidth={4} />)}
					{Array.from({length: 10}, (_, i) => <line key={`v${i}`} x1={PX0 + i * 96} y1={720} x2={PX0 + i * 96} y2={1062} stroke="#F2DDBA" strokeWidth={4} />)}
					{/* window with the morning sun */}
					<rect x={160} y={450} width={300} height={220} rx={12} fill="#FFE29A" stroke={INK} strokeWidth={6} />
					<circle cx={250} cy={560} r={46} fill="#FFB547" />
					<path d="M164 640 Q250 600 330 630 Q400 605 456 630 L456 666 L164 666 Z" fill="#F7A86B" />
					<line x1={310} y1={450} x2={310} y2={670} stroke={INK} strokeWidth={5} />
					{/* upper cabinets */}
					{[560, 760].map((x) => <g key={x}><rect x={x} y={440} width={180} height={210} rx={8} fill="#6FC3B2" stroke={INK} strokeWidth={6} /><circle cx={x + 160} cy={610} r={7} fill={INK} /></g>)}
				</Frame>
			</FullSvg>
			{/* YOU behind the counter */}
			<At x={330} y={900}><Character mood={mood} sweat={f >= tM} size={370} /></At>
			<FullSvg>
				{/* toast slices (behind the toaster body), pop up on cue */}
				{[-62, 62].map((d, i) => (
					<g key={d} transform={`translate(${TX + d} ${TOP - 40 - up * (1 - i * 0.12)}) rotate(${f >= tP ? (i ? 5 : -5) * Math.min(1, popP) : 0})`}>
						<path d="M-50 110 L-50 -10 Q-58 -52 -20 -56 Q0 -66 20 -56 Q58 -52 50 -10 L50 110 Z" fill="#E9B26A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
						<path d="M-36 100 L-36 -6 Q-42 -38 -14 -42 Q0 -50 14 -42 Q42 -38 36 -6 L36 100 Z" fill="#F7D79B" />
					</g>
				))}
				{/* heat waves from the slots */}
				{[0, 1, 2].map((k) => { const q = ((f + k * 12) % 36) / 36; return <path key={k} d={`M${TX - 60 + k * 60} ${TOP - 20 - q * 80} q12 -16 0 -32 q-12 -16 0 -32`} fill="none" stroke={own ? '#fff' : '#FFB547'} strokeWidth={7} strokeLinecap="round" opacity={0.8 * (1 - q)} />; })}
				{/* counter */}
				<rect x={PX0 + 4} y={1080} width={PX1 - PX0 - 8} height={186} fill="#E7B77A" stroke={INK} strokeWidth={6} />
				<rect x={PX0 - 4} y={1062} width={PX1 - PX0 + 8} height={30} rx={8} fill="#C98A4B" stroke={INK} strokeWidth={6} />
				{[180, 420, 660].map((x) => <rect key={x} x={x} y={1120} width={200} height={120} rx={8} fill="none" stroke={INK} strokeWidth={4} />)}
				{/* toaster body */}
				<rect x={TX - 160} y={TOP} width={320} height={BOT - TOP} rx={44} fill={own ? '#7FD9C4' : '#C9D3E6'} stroke={INK} strokeWidth={7} />
				<rect x={TX - 130} y={TOP + 20} width={60} height={110} rx={20} fill="#fff" opacity={0.45} />
				{[-62, 62].map((d) => <rect key={d} x={TX + d - 54} y={TOP - 8} width={108} height={18} rx={9} fill={INK} />)}
				<rect x={TX + 158} y={f >= tP ? TOP + 24 : TOP + 70} width={34} height={20} rx={6} fill={INK} />
				<rect x={TX - 120} y={BOT - 8} width={50} height={14} rx={6} fill={INK} /><rect x={TX + 70} y={BOT - 8} width={50} height={14} rx={6} fill={INK} />
				{/* crumbs (shared toaster only) */}
				{!own && TOAST_CRUMBS.map(([x, y, r], i) => (
					<g key={i}>
						{red > 0 && <circle cx={x} cy={y} r={r + 12 + 5 * pulse} fill="#FF2E2E" opacity={0.4 * red} />}
						<circle cx={x} cy={y} r={r} fill={mixC('#B9822F', '#E0202E', red)} stroke={INK} strokeWidth={2.5} />
					</g>
				))}
				{!own && red > 0 && <ellipse cx={TX} cy={BOT - 60} rx={200 + 14 * pulse} ry={140 + 10 * pulse} fill="none" stroke="#FF2E2E" strokeWidth={8} opacity={0.6 * red} />}
				{/* new-toaster shine */}
				{own && [[TX - 190, TOP - 10], [TX + 200, TOP + 40], [TX + 150, TOP - 70]].map(([x, y], i) => { const s = 0.6 + 0.4 * Math.sin(f / 6 + i * 2); return <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill={YELLOW} stroke={INK} strokeWidth={3} />; })}
			</FullSvg>
			{/* label on the toaster */}
			{own ? <Tag x={TX} y={990} text={(v.mine as string) ?? 'mine'} bg={YELLOW} size={58} s={lP} rot={-5} />
				: <Tag x={TX} y={990} text="shared" bg="#fff" size={44} s={lP} rot={-4} />}
			{f >= tM && <At x={545} y={690} s={wP} style={{transform: `translate(-50%,-50%) rotate(${Math.sin(f / 5) * 6}deg) scale(${wP})`}}><Icon name="warning" size={130} /></At>}
			{f >= tM && <Tag x={600} y={1175} text={(v.crumbText as string) ?? 'gluten crumbs'} bg={RED} fg="#fff" size={56} s={mP} rot={-3} />}
			{f >= tPl && <>
				<At x={470} y={1010} s={plP}><Icon name="green-salad" size={150} /></At>
				<At x={540} y={930} s={plP}><Icon name="check-mark-button" size={80} /></At>
				<Tag x={540} y={1175} text={(v.plateText as string) ?? 'no croutons'} bg={GREEN} fg="#fff" size={52} s={plP} rot={3} />
			</>}
		</div>
	);
};

// ── villi ────────────────────────────────────────────────────────────────────────────────────────────
/** Angry immune cell: white blob with slanted brows. */
const Immune: React.FC<{x: number; y: number; r?: number; f: number; i: number}> = ({x, y, r = 44, f, i}) => {
	const w = (k: number) => r * (1 + 0.06 * Math.sin(f / 4 + i + k));
	const d = `M${-w(0)} 0 Q${-w(1)} ${-w(2)} 0 ${-w(3)} Q${w(4)} ${-w(5)} ${w(6)} 0 Q${w(7)} ${w(0)} 0 ${w(1)} Q${-w(2)} ${w(3)} ${-w(0)} 0 Z`;
	return (
		<g transform={`translate(${x} ${y})`}>
			<path d={d} fill="#fff" stroke={INK} strokeWidth={6} />
			<circle cx={-r * 0.3} cy={-r * 0.05} r={r * 0.13} fill={INK} /><circle cx={r * 0.3} cy={-r * 0.05} r={r * 0.13} fill={INK} />
			<line x1={-r * 0.55} y1={-r * 0.42} x2={-r * 0.12} y2={-r * 0.22} stroke={INK} strokeWidth={6} strokeLinecap="round" />
			<line x1={r * 0.55} y1={-r * 0.42} x2={r * 0.12} y2={-r * 0.22} stroke={INK} strokeWidth={6} strokeLinecap="round" />
			<path d={`M${-r * 0.25} ${r * 0.42} Q0 ${r * 0.22} ${r * 0.25} ${r * 0.42}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
		</g>
	);
};
const Villi: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const close = !!v.close, crumb = !!v.crumb;
	const tA = crumb ? NEVER : cue('attack', NEVER);
	const tHit = crumb ? NEVER : cue('hit', tA + 22);
	const tFl = v.flat ? -100 : cue('flat', crumb ? 26 : NEVER);
	const tCp = cue('carpet', NEVER), tSk = cue('soak', NEVER);
	const tG = cue('gluten', 6);
	const lP = useSpring(3), gP = useSpring(tG, 10), aP = useSpring(tA + 4, 10), dP = useSpring(tFl + 14, 9), cP = useSpring(tCp, 10), skP = useSpring(tSk, 10), crP = useSpring(20, 9);
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const flat = ramp(f, tFl, tFl + 22);
	const hurt = Math.max(ramp(f, tHit, tHit + 14), crumb ? ramp(f, 18, 26) : 0, v.flat ? 1 : 0);
	const n = close ? 5 : 8;
	const BASE = 1090, H0 = close ? 400 : 290, VW = close ? 118 : 74;
	const xs = (i: number) => PX0 + ((PX1 - PX0) * (i + 0.5)) / n;
	const hh = H0 * (1 - 0.8 * flat);
	const ry = Math.min(VW / 2, hh * 0.5);
	const tipY = BASE - hh;
	const swarm = inOut(ramp(f, tA, tA + 18));
	const dive = inOut(ramp(f, tHit - 8, tHit + 6));
	const showGluten = !crumb && !v.noGluten;
	// crumb mode: one big crumb falls onto the middle villi (lands at ~frame 18)
	const crumbY = f < 18 ? interpolate(f, [0, 18], [PY0 + 40, BASE - H0 - 40], {...CL, easing: (x) => x * x}) : tipY - 40;
	const villus = (i: number) => {
		const c = xs(i);
		const sway = Math.sin(f / 12 + i * 0.9) * (5 * (1 - flat) + 1);
		const fill = mixC('#FF9FB2', '#E8364B', hurt * 0.75);
		return (
			<g key={i} transform={`rotate(${sway} ${c} ${BASE})`}>
				<path d={`M${c - VW / 2} ${BASE + 4} L${c - VW / 2} ${tipY + ry} A${VW / 2} ${ry} 0 0 1 ${c + VW / 2} ${tipY + ry} L${c + VW / 2} ${BASE + 4} Z`} fill={fill} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
				{hh > 90 && <path d={`M${c - VW * 0.18} ${BASE} L${c - VW * 0.18} ${tipY + ry + 10} Q${c} ${tipY + 16} ${c + VW * 0.18} ${tipY + ry + 10} L${c + VW * 0.18} ${BASE}`} fill="none" stroke="#C2304A" strokeWidth={5} opacity={0.55} />}
			</g>
		);
	};
	const nFood = close ? 9 : 12;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 70%'}}>
			<FullSvg>
				<Frame id={`villi${close ? 'c' : ''}${crumb ? 'k' : ''}`} fill="#FFE3E8">
					{/* soft lumen texture */}
					{Array.from({length: 12}, (_, i) => <circle key={i} cx={PX0 + random(`vq${i}`) * 860} cy={PY0 + random(`vr${i}`) * 560} r={20 + random(`vs${i}`) * 30} fill="#FFD3DB" />)}
					{/* food dots: soak into the villi, or bounce off once they're flat */}
					{Array.from({length: nFood}, (_, i) => {
						const q = ((f + random(`fd${i}`) * 70) % 70) / 70;
						const sx = xs(i % n) + (random(`fx${i}`) - 0.5) * 30;
						const top = PY0 + 30;
						if (flat < 0.5) {
							const y = top + (tipY + 14 - top) * Math.min(1, q / 0.85);
							const r = 15 * (1 - ramp(q, 0.82, 1));
							return r > 0.5 ? <circle key={i} cx={sx} cy={y} r={r} fill={YELLOW} stroke={INK} strokeWidth={3} /> : null;
						}
						const yHit = tipY - 18;
						const y = q < 0.6 ? top + (yHit - top) * (q / 0.6) : yHit - (q - 0.6) * 2.5 * 260 + ((q - 0.6) * 2.5) ** 2 * 120;
						const x = q < 0.6 ? sx : sx + (q - 0.6) * 2.5 * 180;
						return <circle key={i} cx={x} cy={y} r={15} fill={YELLOW} stroke={INK} strokeWidth={3} opacity={1 - ramp(q, 0.9, 1)} />;
					})}
					{/* intestine wall */}
					{Array.from({length: n}, (_, i) => villus(i))}
					<rect x={PX0} y={BASE} width={PX1 - PX0} height={PY1 - BASE} fill={mixC('#F28BA0', '#D9435E', hurt * 0.6)} />
					<path d={`M${PX0} ${BASE} L${PX1} ${BASE}`} stroke={INK} strokeWidth={6} />
					<text x={540} y={BASE + 110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#fff" opacity={0.9}>YOUR SMALL INTESTINE</text>
					{/* hit sparks on the villi tips */}
					{hurt > 0 && !crumb && Array.from({length: n}, (_, i) => { const s = 0.6 + 0.4 * Math.sin(f / 4 + i); return <path key={`h${i}`} transform={`translate(${xs(i) + (i % 2 ? 26 : -26)} ${tipY + 20}) scale(${s * Math.min(1, hurt)})`} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill={YELLOW} stroke={INK} strokeWidth={3} />; })}
				</Frame>
			</FullSvg>
			{/* gluten pieces drifting in */}
			{showGluten && [[270, 560, 0], [540, 520, 1], [810, 580, 2]].map(([x, y, i]) => (
				<At key={i} x={x + Math.sin(f / 15 + i) * 20} y={y + Math.sin(f / 11 + i * 2) * 14 + (1 - ramp(f, 0, 20)) * -60} style={{transform: `translate(-50%,-50%) rotate(${Math.sin(f / 13 + i) * 18}deg)`}}><Icon name="sheaf-of-rice" size={130} /></At>
			))}
			{showGluten && f >= tG && f < tA + 6 && <Tag x={540} y={455} text="gluten" bg={YELLOW} size={46} s={gP} rot={-3} />}
			{/* immune cells: swarm to the gluten, then dive onto the villi */}
			{f >= tA && <FullSvg>{[[-1, 600, 270], [1, 640, 540], [-1, 700, 810], [1, 560, 400], [-1, 620, 680]].map(([side, sy, gx], i) => {
				const sx0 = side < 0 ? PX0 - 60 : PX1 + 60;
				const gx1 = gx + (i % 2 ? 50 : -50), gy1 = sy - 10;
				const vx = xs(Math.round(((gx - PX0) / (PX1 - PX0)) * n - 0.5)), vy = tipY - 40 + Math.abs(Math.sin(f / 4 + i)) * 16;
				const x = interpolate(swarm, [0, 1], [sx0, gx1]) * (1 - dive) + vx * dive;
				const y = interpolate(swarm, [0, 1], [sy, gy1]) * (1 - dive) + vy * dive;
				return <Immune key={i} x={x} y={y} r={54} f={f} i={i} />;
			})}</FullSvg>}
			{f >= tA + 6 && f < tFl && <Tag x={540} y={460} text="immune attack" bg={RED} fg="#fff" size={52} s={aP} rot={3} />}
			{/* crumb mode */}
			{crumb && <FullSvg><g transform={`translate(540 ${crumbY}) rotate(${f < 18 ? f * 4 : 72}) scale(1.4)`}>
				{[[-20, -10, 30], [18, -14, 26], [0, 16, 28], [-26, 18, 18]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#D69A45" stroke={INK} strokeWidth={5} />)}
				<circle cx={-8} cy={-6} r={8} fill="#F0C27A" />
			</g></FullSvg>}
			{crumb && <Tag x={300} y={crumbY - 40} text="1 crumb" bg="#fff" size={48} s={crP} rot={4} />}
			{/* labels */}
			{f < tFl && !crumb && <Tag x={close ? 540 : xs(1) + 10} y={tipY - (close ? 50 : 46)} text="villi" bg="#fff" size={close ? 56 : 44} s={lP} rot={-3} />}
			{f >= tSk && f < tFl && <Tag x={540} y={470} text="soak up food" bg={YELLOW} size={50} s={skP} rot={2} />}
			{f >= tFl + 12 && f < tCp && <Tag x={540} y={crumb ? 640 : close ? 830 : 800} text={(v.damageText as string) ?? 'damaged'} bg={RED} fg="#fff" size={70} s={dP} rot={-4} />}
			{/* carpet inset: the left half stays plush (NEW), the right half lies down (WORN) */}
			{f >= tCp && <At x={540} y={565} s={cP}>
				<svg width={640} height={270} viewBox="0 0 640 270" style={{overflow: 'visible'}}>
					<rect x={0} y={0} width={640} height={270} rx={28} fill="#fff" stroke={INK} strokeWidth={7} />
					<rect x={22} y={196} width={596} height={52} rx={8} fill="#8A5A3B" />
					<line x1={320} y1={20} x2={320} y2={250} stroke={INK} strokeWidth={4} strokeDasharray="12 10" opacity={0.5} />
					{Array.from({length: 30}, (_, i) => {
						const x = 36 + i * 19.5;
						const worn = x > 320;
						const lay = worn ? inOut(ramp(f, tCp + 6 + (i % 4), tCp + 22 + (i % 4))) : 0;
						const ang = (-8 + (i % 3) * 8 + Math.sin(f / 10 + i) * 3) * (1 - lay) - 76 * lay;
						return <line key={i} x1={x} y1={198} x2={x + Math.sin((ang * Math.PI) / 180) * 140 * (1 - 0.35 * lay)} y2={198 - Math.cos((ang * Math.PI) / 180) * 140 * (1 - 0.35 * lay)} stroke={i % 2 ? '#C77D52' : '#B06A42'} strokeWidth={13} strokeLinecap="round" />;
					})}
					<text x={170} y={44} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={GREEN}>NEW</text>
					<text x={480} y={44} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={RED}>WORN</text>
				</svg>
			</At>}
			{f >= tCp + 14 && <Tag x={540} y={760} text="worn flat" bg={INK} fg={YELLOW} size={46} s={Math.min(1.1, cP)} rot={-3} />}
		</div>
	);
};

// ── lowbat ───────────────────────────────────────────────────────────────────────────────────────────
const LowBat: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const D = Math.max(30, dur);
	const from = Number(v.from ?? 0.62), to = Number(v.to ?? 0.04);
	const lvl = interpolate(f, [0, D * 0.75], [from, to], CL);
	const tD = cue('drop', Math.round(D * 0.4));
	const droop = inOut(ramp(f, tD, tD + 16));
	const bP = useSpring(0, 12);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, D));
	const col = lvl > 0.5 ? GREEN : lvl > 0.22 ? YELLOW : RED;
	const blink = lvl <= 0.22 ? 0.65 + 0.35 * Math.sin(f / 5) : 1;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 60%'}}>
			<FullSvg>
				<Frame id="lowbat" fill="#E4E9F7">
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={34} fill="#D3DAEE" />
					{/* window, noon sun */}
					<rect x={150} y={460} width={240} height={220} rx={12} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					<circle cx={270} cy={500} r={34} fill="#FFD23F" />
					<line x1={270} y1={460} x2={270} y2={680} stroke={INK} strokeWidth={5} />
					<line x1={150} y1={570} x2={390} y2={570} stroke={INK} strokeWidth={5} />
					{/* wall clock at 12 */}
					<WallClock x={860} y={520} h={12} f={f} />
					{/* shelf with binders */}
					<rect x={760} y={640} width={190} height={14} fill="#C98A4B" stroke={INK} strokeWidth={4} />
					{['#5AA8F0', '#FF8A5B', '#7BCB6E', '#FFD23F'].map((c, i) => <rect key={i} x={772 + i * 42} y={570} width={34} height={70} rx={4} fill={c} stroke={INK} strokeWidth={3} />)}
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#B9C3DE" />
				</Frame>
			</FullSvg>
			<At x={540} y={930 + droop * 40} style={{transform: `translate(-50%,-50%) rotate(${-10 * droop + Math.sin(f / 9) * 1.5}deg)`, transformOrigin: '50% 85%'}}><Character mood={f >= tD ? 'sleepy' : 'tired'} size={360} /></At>
			<FullSvg>
				{/* desk + laptop + mug */}
				<rect x={PX0 + 4} y={1070} width={PX1 - PX0 - 8} height={40} fill="#A9764A" stroke={INK} strokeWidth={6} />
				<rect x={170} y={1110} width={24} height={150} fill="#7E5634" /><rect x={886} y={1110} width={24} height={150} fill="#7E5634" />
				<path d="M430 1068 L450 990 L630 990 L650 1068 Z" fill="#3A3F57" stroke={INK} strokeWidth={5} />
				<rect x={462} y={1000} width={156} height={10} fill="#6FC3FF" opacity={0.6} />
				{/* battery */}
				<g transform={`translate(540 560) scale(${bP})`}>
					<rect x={-170} y={-75} width={320} height={150} rx={26} fill="#fff" stroke={INK} strokeWidth={9} />
					<rect x={150} y={-30} width={26} height={60} rx={8} fill={INK} />
					<rect x={-156} y={-61} width={Math.max(14, 292 * lvl)} height={122} rx={16} fill={col} opacity={blink} />
					<text x={-10} y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill={INK}>{Math.round(lvl * 100)}%</text>
				</g>
			</FullSvg>
			<At x={950} y={1030}><Icon name="hot-beverage" size={90} /></At>
			{f >= tD && <At x={720 + Math.sin(f / 8) * 8} y={760 - ramp(f, tD, tD + 40) * 40} s={Math.min(1, ramp(f, tD, tD + 8))}><Icon name="zzz" size={130} /></At>}
		</div>
	);
};

// ── known ────────────────────────────────────────────────────────────────────────────────────────────
const Known: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const k = Number(v.k ?? 3);
	const tH = cue('hit', 8), tR = cue('rest', tH + 18);
	const hP = useSpring(tH, 9), rP = useSpring(tR, 9), tP = useSpring(0, 12);
	const pos = Array.from({length: 10}, (_, i) => [200 + (i % 5) * 170, i < 5 ? 720 : 1010]);
	return (
		<>
			<FullSvg>
				<Frame id="known" fill="#FFF4E6">{null}</Frame>
				{pos.map(([x, y], i) => {
					const s = 2.1 * ramp(f, i * 1.5, i * 1.5 + 6);
					const lit = i < k && f >= tH;
					const glow = lit ? Math.min(1, hP) : 0;
					return (
						<g key={i}>
							{lit && <circle cx={x} cy={y - 20} r={95} fill={GREEN} opacity={0.18 + 0.08 * Math.sin(f / 6)} />}
							<Person x={x} y={y} s={s} color={glow > 0.3 ? GREEN : '#B9BFCD'} />
						</g>
					);
				})}
			</FullSvg>
			{pos.map(([x, y], i) => i < k
				? (f >= tH ? <At key={i} x={x} y={y - 172} s={hP}><Icon name="check-mark-button" size={84} /></At> : null)
				: (f >= tR ? <At key={i} x={x} y={y - 172} s={rP}><div style={{fontFamily: FONT, fontWeight: 900, fontSize: 80, color: '#8A93A8', WebkitTextStroke: `4px ${INK}`, paintOrder: 'stroke fill'}}>?</div></At> : null))}
			<Tag x={540} y={470} text={(v.title as string) ?? 'people with celiac'} bg="#fff" size={46} s={tP} rot={-2} />
			{f >= tR && <Tag x={540} y={1190} text={(v.restText as string) ?? '7 in 10 not diagnosed'} bg={RED} fg="#fff" size={52} s={rP} rot={2} />}
		</>
	);
};

// ── hundred ──────────────────────────────────────────────────────────────────────────────────────────
//   hundred – a big 10×10 grid of dots that fills in fast; on cue `hit` ONE dot turns red, grows a glowing badge with `icon`
//             and a `label` tag (default 1 IN 100). A bigger take on 017's `dots` for small n. opts: n, cols, hitIndex, label, icon
const Hundred: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const n = Number(v.n ?? 100), cols = Number(v.cols ?? 10);
	const rows = Math.ceil(n / cols), gap = Math.min(60, 560 / Math.max(cols - 1, 1)), r = gap * 0.34;
	const gx = 540 - ((cols - 1) * gap) / 2, gy = 1140 - (rows - 1) * gap;
	const tH = cue('hit', 18);
	const hP = useSpring(tH, 9), lP = useSpring(tH + 8, 9);
	const HI = Math.min(n - 1, Number(v.hitIndex ?? 56));
	const hx = gx + (HI % cols) * gap, hy = gy + Math.floor(HI / cols) * gap;
	const fill = ramp(f, 0, 16);
	const pulse = 0.5 + 0.5 * Math.sin(f / 5);
	return (
		<>
			<FullSvg>
				<Frame id="hundred" fill="#FFF4E6">{null}</Frame>
				{Array.from({length: n}, (_, i) => (i / n <= fill && i !== HI
					? <circle key={i} cx={gx + (i % cols) * gap} cy={gy + Math.floor(i / cols) * gap} r={r} fill="#C9CFDD" stroke="#9AA3B8" strokeWidth={3} /> : null))}
				{f >= tH && <circle cx={hx} cy={hy} r={(r * 1.6 + 26 * pulse) * Math.min(1, hP) + r} fill="#FF2E2E" opacity={0.25} />}
				<circle cx={hx} cy={hy} r={r + 8 * Math.min(1, hP)} fill={f >= tH ? RED : '#C9CFDD'} stroke={INK} strokeWidth={5} />
			</FullSvg>
			{f >= tH && <At x={hx + 120} y={hy - 150} s={hP}><div style={{background: '#fff', border: `7px solid ${INK}`, borderRadius: '50%', width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${30 + 20 * pulse}px rgba(255,46,46,0.8)`}}><Icon name={(v.icon as string) ?? 'bread'} size={130} /></div></At>}
			{f >= tH && <FullSvg><line x1={hx + 20} y1={hy - 20} x2={hx + 70} y2={hy - 80} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={Math.min(1, hP)} /></FullSvg>}
			{f >= tH && <Tag x={540} y={470} text={(v.label as string) ?? '1 in 100'} bg={RED} fg="#fff" size={76} s={lP} rot={-3} />}
		</>
	);
};

export const CELIAC_KINDS: Record<string, React.FC<P>> = {lunch: Lunch, myth: Myth, toaster: Toaster, villi: Villi, lowbat: LowBat, known: Known, hundred: Hundred};
