// New explain kinds for 023 HS (hidradenitis suppurativa). Helpers come from ../Explain. Registered in the map at the bottom.
// No pus or drainage on screen anywhere (TikTok graphic-content risk): redness and swelling only.
//   pit      – bathroom mirror: YOU (her) with the right arm raised, red lumps in the armpit + a round close-up window of the
//              skin (3 swollen lumps). Frame 0 ready (no pop-in). cues: cross (red strike over the INGROWN HAIR? tag),
//              scars (red PERMANENT SCARS tag). opts: tagText, calm (ending: calmer face, smaller lumps; cues early →
//              EARLY = BETTER tag, boil → NOT "JUST A BOIL" tag)
//   follicle – skin cross-section (skin / dermis / fat) with 4 hair follicles. cues: clog (keratin plugs fill), burst (the
//              first follicle bursts: red flash + specks fly to the next one), chain (the others swell one by one, lumps
//              rise on the surface, linked). opts: chained (already a chain at frame 0); cues tunnel (dark tunnels link the
//              follicles under the skin), scar (the lumps flatten into a twisted rope scar)
//   purse    – morning bedroom: YOU with the arm held away from the body. cues: purse (a dotted "invisible purse" hangs from
//              the hand + tag), friction (red zigzags in the armpit + FRICTION tag)
//   ew       – office break room: a coworker (ginger hair) + YOU. cue say (EW, MAYBE WASH MORE? bubble, coworker wrinkles
//              her face). opts: facts (camera closer on YOU, cues dirt / contag stamp NOT DIRT ✓ / NOT CONTAGIOUS ✓, a soap
//              icon gets a red X on dirt)
//   spots    – a clinic body chart (plain mannequin, no anatomy detail). cues: same (SAME SPOTS. EVERY TIME. tag), pits,
//              groin, breast (glowing red dots + labels appear at each)
//   date     – night, outside a restaurant with string lights: YOU + the date (red shirt). cues: hug (he leans in with open
//              arms), panic (YOU sweat, shocked), tell (thought bubble TELL HIM? with YES / NO chips = the comment vote)
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FONT, GREEN, INK, RED, YELLOW} from '../theme';
import {Character} from '../Character';
import {Icon} from '../parts';
import {At, Bedroom, Frame, FullSvg, MirrorWall, NEVER, PX0, PX1, PY0, PY1, Tag, inOut, ramp, useSpring} from '../Explain';
import type {P} from '../Explain';

const SKIN_C = '#F2C4A8';

/** Character svg is 400×440 drawn at `size` px wide, centred on (cx, cy): map a point in its own coordinates to stage px. */
const charPt = (cx: number, cy: number, size: number, x: number, y: number) => {
	const k = size / 400;
	return [cx - size / 2 + x * k, cy - (size * 1.1) / 2 + y * k] as const;
};

const Bubble2: React.FC<{x: number; y: number; text: string; s: number; w: number; size?: number; rot?: number; bg?: string; fg?: string}> = ({x, y, text, s, w, size = 52, rot = -2, bg = '#fff', fg = INK}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}}>
		<div style={{width: w, background: bg, border: `7px solid ${INK}`, borderRadius: 40, padding: '14px 26px 18px', fontFamily: FONT, fontWeight: 900, fontSize: size, color: fg, lineHeight: 1.08, textAlign: 'center', boxShadow: `0 8px 0 ${INK}`, textTransform: 'uppercase'}}>{text}</div>
	</div>
);

/** A big stamp ("NOT DIRT ✓"). */
const Stamp: React.FC<{x: number; y: number; text: string; s: number; color?: string; rot?: number}> = ({x, y, text, s, color = GREEN, rot = -6}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s > 0 ? 2.1 - 1.1 * Math.min(1, s) : 0})`, opacity: Math.min(1, s * 1.6), fontFamily: FONT, fontWeight: 900, fontSize: 74, color, border: `10px solid ${color}`, borderRadius: 24, padding: '0 26px 8px', background: 'rgba(255,255,255,0.94)', whiteSpace: 'nowrap', boxShadow: `0 8px 0 ${INK}`}}>{text}</div>
);

/** A red swollen lump (no pus): glow + body + highlight. */
const Lump: React.FC<{x: number; y: number; r: number; glow: number}> = ({x, y, r, glow}) => (
	<g>
		<circle cx={x} cy={y} r={r * 1.9} fill="#FF3B3B" opacity={0.35 * glow} style={{filter: 'blur(6px)'}} />
		<circle cx={x} cy={y} r={r} fill="#E8505A" stroke="#8E2430" strokeWidth={Math.max(3, r * 0.12)} />
		<circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.28} fill="#FFC9CE" />
	</g>
);

// ── pit ──────────────────────────────────────────────────────────────────────────────────────────────
const Pit: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const calm = !!v.calm;
	const tX = cue('cross', NEVER), tS = cue('scars', NEVER), tE = cue('early', NEVER), tB = cue('boil', NEVER), tCa = cue('calms', NEVER);
	const sX = useSpring(tX, 10), sS = useSpring(tS, 10), sE = useSpring(tE, 10), sB = useSpring(tB, 10);
	const zk = 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur)));
	const CX = 440, CY0 = 830, SIZE = 560;
	const [ax, ay] = charPt(CX, CY0, SIZE, 358, 346); // armpit
	const calmK = calm ? ramp(f, tCa, tCa + 30) : 0; // calm: lumps start full and shrink on cue `calms`
	const mood = calm ? (f >= tB ? 'worried' : calmK > 0.5 ? 'neutral' : 'tired') : f >= tS ? 'shocked' : 'pain';
	const lr = (1 + 0.06 * Math.sin(f / 4) * (1 - calmK)) * (1 - 0.4 * calmK); // lumps throb from frame 0 (motion in the first 0.5 s)
	const glow = (0.55 + 0.45 * Math.sin(f / 5)) * (1 - 0.8 * calmK);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: `${(ax / 1080) * 100}% ${(ay / 1920) * 100}%`}}>
			<MirrorWall id={calm ? 'pit-c' : 'pit'} f={f}>
				<At x={CX} y={CY0}><Character mood={mood} size={SIZE} marks={calmK > 0.5 ? ['armup'] : ['armup', 'pits']} /></At>
			</MirrorWall>
			{/* close-up window of the armpit skin */}
			<FullSvg>
				<path d={`M${ax + 10} ${ay} L${790 - 70} ${1010 - 40} L${790 - 40} ${1010 + 60} Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
				<circle cx={ax + 4} cy={ay} r={44} fill="none" stroke={INK} strokeWidth={6} />
				<g transform="translate(790 1010)">
					<clipPath id={calm ? 'pitz-c' : 'pitz'}><circle r={128} /></clipPath>
					<circle r={128} fill={SKIN_C} />
					<g clipPath={`url(#${calm ? 'pitz-c' : 'pitz'})`}>
						{[[-80, -60, 20], [-40, -90, -15], [60, -70, 30], [90, 20, -25], [-90, 40, 10], [20, 90, 35], [-30, 50, -30]].map(([x, y, r], i) => (
							<path key={i} d={`M${x} ${y} q4 -10 ${2} -20`} transform={`rotate(${r} ${x} ${y})`} fill="none" stroke="#6B3A22" strokeWidth={4} strokeLinecap="round" />
						))}
						<Lump x={-30} y={-6} r={38 * lr} glow={glow} />
						<Lump x={42} y={-30} r={28 * lr} glow={glow} />
						<Lump x={30} y={44} r={24 * lr} glow={glow} />
					</g>
					<circle r={128} fill="none" stroke={INK} strokeWidth={9} />
				</g>
			</FullSvg>
			{!calm && <>
				<Tag x={540} y={480} text={(v.tagText as string) ?? 'INGROWN HAIR?'} size={60} rot={-3} />
				{f >= tX && <div style={{position: 'absolute', left: 540, top: 480, width: 470 * Math.min(1, sX), height: 12, background: RED, borderRadius: 6, transform: 'translate(-50%,-50%) rotate(-8deg)', boxShadow: `0 4px 0 ${INK}`}} />}
				{f >= tS && <Tag x={560} y={1195} text="PERMANENT SCARS" bg={RED} fg="#fff" size={58} s={sS} rot={2} />}
			</>}
			{calm && f >= tCa && f < tE && <Tag x={540} y={480} text="FLARES CALM DOWN" bg="#fff" size={54} s={Math.min(1, calmK * 3)} rot={-3} />}
			{calm && f >= tE && <Tag x={540} y={480} text="EARLY = BETTER" bg={GREEN} fg="#fff" size={58} s={sE} rot={-3} />}
			{calm && f >= tB && <Tag x={560} y={1195} text={'NOT "JUST A BOIL"'} bg={RED} fg="#fff" size={56} s={sB} rot={2} />}
		</div>
	);
};

// ── follicle ─────────────────────────────────────────────────────────────────────────────────────────
const FX = [250, 430, 610, 790];
const SURF = 600, FOL_BOT = 930;
const Follicle: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const chained = !!v.chained;
	const tCl = chained ? -200 : cue('clog', NEVER), tBu = chained ? -150 : cue('burst', NEVER), tCh = chained ? -100 : cue('chain', NEVER);
	const tTu = cue('tunnel', NEVER), tSc = cue('scar', NEVER);
	const sCl = useSpring(tCl, 12), sBu = useSpring(tBu, 9), sCh = useSpring(tCh, 12), sTu = useSpring(tTu, 12), sSc = useSpring(tSc, 12);
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const pulse = 0.55 + 0.45 * Math.sin(f / 5);
	const plug = ramp(f, tCl, tCl + 20);
	const burstK = ramp(f, tBu, tBu + 14);
	// follicle i goes red at: 0 on burst, 1..3 staggered after chain
	const redAt = (i: number) => (i === 0 ? tBu : tCh + (i - 1) * 9);
	const swell = (i: number) => ramp(f, redAt(i), redAt(i) + 12);
	const scarK = ramp(f, tSc, tSc + 24);
	const tunK = ramp(f, tTu, tTu + 30);
	const shake = f >= tBu && f < tBu + 14 ? Math.sin(f * 2.4) * 6 * (1 - burstK) : 0;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${shake}px) scale(${zk})`, transformOrigin: '50% 45%'}}>
			<FullSvg>
				<Frame id={chained ? 'fol-c' : 'fol'} fill="#FBE3D6">
					{/* layers: air, epidermis, dermis, fat */}
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={SURF - PY0} fill="#CFE9F7" />
					<rect x={PX0} y={SURF} width={PX1 - PX0} height={60} fill={SKIN_C} />
					<rect x={PX0} y={SURF + 60} width={PX1 - PX0} height={FOL_BOT + 110 - SURF - 60} fill="#F6B9B0" />
					<rect x={PX0} y={FOL_BOT + 110} width={PX1 - PX0} height={PY1 - FOL_BOT - 110} fill="#FFE29A" />
					{Array.from({length: 9}, (_, i) => <circle key={i} cx={PX0 + 50 + i * 100} cy={FOL_BOT + 170 + (i % 2) * 50} r={38} fill="#FFD36B" stroke="#E8B54A" strokeWidth={4} />)}
					{/* tiny vessels */}
					<path d={`M${PX0} 820 Q300 780 480 830 T${PX1} 810`} fill="none" stroke="#E07C86" strokeWidth={6} opacity={0.6} />
					{/* tunnels (under the follicles, dark red, growing left → right) */}
					{tunK > 0 && <path d={`M${FX[0]} ${FOL_BOT} Q${(FX[0] + FX[1]) / 2} ${FOL_BOT + 70} ${FX[1]} ${FOL_BOT} T${FX[2]} ${FOL_BOT} T${FX[3]} ${FOL_BOT}`} fill="none" stroke="#7A1022" strokeWidth={30} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - tunK)} />}
					{tunK > 0 && <path d={`M${FX[0]} ${FOL_BOT} Q${(FX[0] + FX[1]) / 2} ${FOL_BOT + 70} ${FX[1]} ${FOL_BOT} T${FX[2]} ${FOL_BOT} T${FX[3]} ${FOL_BOT}`} fill="none" stroke="#B0303F" strokeWidth={12} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - tunK)} />}
					{FX.map((x, i) => {
						const sw = swell(i);
						const red = sw > 0;
						const w = 34 + 26 * sw * (1 - scarK * 0.6);
						return (
							<g key={i}>
								{red && <ellipse cx={x} cy={(SURF + FOL_BOT) / 2 + 40} rx={w + 40} ry={170} fill="#FF3B3B" opacity={0.28 * pulse * (1 - scarK)} style={{filter: 'blur(10px)'}} />}
								{/* follicle pocket */}
								<path d={`M${x - w} ${SURF + 40} L${x - w} ${FOL_BOT - 40} Q${x - w} ${FOL_BOT} ${x} ${FOL_BOT} Q${x + w} ${FOL_BOT} ${x + w} ${FOL_BOT - 40} L${x + w} ${SURF + 40}`} fill={red ? '#E8505A' : '#FDD9C9'} stroke={INK} strokeWidth={6} />
								{/* keratin plug */}
								{plug > 0 && <rect x={x - w + 8} y={SURF + 50} width={(w - 8) * 2} height={(FOL_BOT - SURF - 100) * plug * (i === 0 && burstK > 0 ? 1 - burstK : 1)} rx={14} fill="#F2C14E" stroke="#B88A1E" strokeWidth={4} />}
								{/* hair */}
								<path d={`M${x} ${FOL_BOT - 20} L${x} ${SURF - 70} q12 -20 0 -40`} fill="none" stroke="#4A2A18" strokeWidth={8} strokeLinecap="round" />
								{/* surface lump */}
								{red && <path d={`M${x - 80 * sw} ${SURF} Q${x} ${SURF - 90 * sw * (1 - scarK)} ${x + 80 * sw} ${SURF}`} fill="#E8505A" stroke={INK} strokeWidth={6} />}
							</g>
						);
					})}
					{/* burst: flash + specks flying to the next follicle */}
					{f >= tBu && burstK < 1 && <circle cx={FX[0]} cy={760} r={40 + 120 * burstK} fill="#FFF1B0" opacity={1 - burstK} />}
					{f >= tBu && !chained && Array.from({length: 7}, (_, k) => {
						const t = ramp(f, tBu + k * 2, tBu + 26 + k * 2);
						return t > 0 && t < 1 ? <circle key={k} cx={FX[0] + (FX[1] - FX[0]) * t} cy={760 + Math.sin(k * 2 + t * 6) * 60} r={9} fill="#F2C14E" stroke={INK} strokeWidth={3} /> : null;
					})}
					{/* rope scar along the surface */}
					{scarK > 0 && <g opacity={scarK}>
						<path d={`M${FX[0] - 70} ${SURF - 4} ${FX.map((x) => `Q${x - 45} ${SURF - 30} ${x} ${SURF - 6} T${x + 90} ${SURF - 6}`).join(' ')}`} fill="none" stroke="#B57B9A" strokeWidth={26} strokeLinecap="round" />
						{Array.from({length: 22}, (_, k) => <line key={k} x1={FX[0] - 60 + k * 30} y1={SURF - 22} x2={FX[0] - 48 + k * 30} y2={SURF + 8} stroke="#7E4C69" strokeWidth={5} strokeLinecap="round" />)}
					</g>}
					{/* chain links between lumps */}
					{sCh > 0.05 && scarK < 0.5 && FX.slice(0, 3).map((x, i) => <line key={i} x1={x + 40} y1={SURF - 30} x2={x + 140 * Math.min(1, swell(i + 1) * 1.2)} y2={SURF - 30} stroke={RED} strokeWidth={8} strokeDasharray="14 10" strokeLinecap="round" />)}
				</Frame>
			</FullSvg>
			<Tag x={905} y={SURF + 30} text="SKIN" size={26} />
			{!chained && f >= tCl && f < tBu && <Tag x={540} y={470} text="CLOGGED" bg={YELLOW} size={58} s={sCl} rot={-3} />}
			{!chained && f >= tBu && f < tCh && <Tag x={540} y={470} text="BURST!" bg={RED} fg="#fff" size={62} s={sBu} rot={3} />}
			{!chained && f >= tCh && <Tag x={540} y={470} text="1 LUMP → A CHAIN" bg={RED} fg="#fff" size={56} s={sCh} rot={-2} />}
			{chained && f >= tTu && f < tSc && <Tag x={540} y={1200} text="TUNNELS UNDER THE SKIN" bg={RED} fg="#fff" size={50} s={sTu} rot={-2} />}
			{chained && f >= tSc && <Tag x={540} y={470} text="ROPE-LIKE SCARS" bg="#7E4C69" fg="#fff" size={58} s={sSc} rot={3} />}
		</div>
	);
};

// ── purse ────────────────────────────────────────────────────────────────────────────────────────────
const Purse: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tP = cue('purse', NEVER), tF = cue('friction', NEVER);
	const sP = useSpring(tP, 10), sF = useSpring(tF, 10);
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const CX = 470, CY0 = 830, SIZE = 400;
	const [hx, hy] = charPt(CX, CY0, SIZE, 410, 482); // hand
	const [px, py] = charPt(CX, CY0, SIZE, 336, 380); // armpit
	const swing = Math.sin(f / 9) * 6;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: `${(px / 1080) * 100}% ${(py / 1920) * 100}%`}}>
			<FullSvg><Bedroom id="purse" f={f} /></FullSvg>
			<At x={CX} y={CY0}><Character mood={f >= tF ? 'pain' : 'tired'} size={SIZE} marks={['armout']} /></At>
			{/* the invisible purse: dotted outline hanging from the hand */}
			{f >= tP && (
				<FullSvg>
					<g transform={`translate(${hx} ${hy}) rotate(${swing}) scale(${Math.min(1, sP)})`} opacity={0.9}>
						<path d="M-34 6 Q0 -60 34 6" fill="none" stroke={INK} strokeWidth={7} strokeDasharray="12 10" strokeLinecap="round" />
						<rect x={-80} y={6} width={160} height={120} rx={22} fill="rgba(255,255,255,0.35)" stroke={INK} strokeWidth={7} strokeDasharray="16 12" />
						{[[-96, 0], [96, 30], [-70, 140], [80, 150]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 14} L${x} ${y + 14} M${x - 14} ${y} L${x + 14} ${y}`} stroke={YELLOW} strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 4 + i)} />)}
					</g>
				</FullSvg>
			)}
			{f >= tP && <Tag x={hx - 330} y={hy + 100} text="INVISIBLE PURSE" bg="#fff" size={40} s={sP} rot={-3} />}
			{f >= tF && (
				<FullSvg>
					<g opacity={Math.min(1, sF)}>
						{[0, 1, 2].map((k) => <path key={k} d={`M${px - 30 + k * 6} ${py - 40 + k * 26} l18 -10 l-8 18 l20 -8 l-8 18 l22 -8`} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.6 + 0.4 * Math.sin(f / 3 + k)} />)}
					</g>
				</FullSvg>
			)}
			{f >= tF && <Tag x={470} y={545} text="FRICTION = PAIN" bg={RED} fg="#fff" size={44} s={sF} rot={3} />}
		</div>
	);
};

// ── ew (break room) ──────────────────────────────────────────────────────────────────────────────────
const Ew: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const facts = !!v.facts;
	const tS = facts ? -100 : cue('say', NEVER), tD = cue('dirt', NEVER), tC = cue('contag', NEVER);
	const sS = useSpring(tS, 10), sD = useSpring(tD, 9), sC = useSpring(tC, 9);
	const zk = facts ? 1.18 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur))) : 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur)));
	const pan = facts ? 120 : -14 + 28 * inOut(ramp(f, 0, Math.max(30, dur)));
	const youMood = facts ? (f >= tC ? 'neutral' : 'worried') : f >= tS ? 'sad' : 'neutral';
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateX(${pan}px) scale(${zk})`, transformOrigin: '42% 55%'}}>
				<FullSvg>
					<Frame id={facts ? 'ew-f' : 'ew'} fill="#DFF1EC">
						<rect x={560} y={450} width={360} height={260} rx={12} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
						{[[590, 560, 60], [660, 520, 100], [770, 580, 40], [820, 540, 80]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={710 - y} fill={['#7A8CC2', '#5F6FA8', '#8B9BD0', '#6C7DB8'][i]} />)}
						<line x1={740} y1={450} x2={740} y2={710} stroke={INK} strokeWidth={5} />
						<circle cx={300} cy={530} r={62} fill="#fff" stroke={INK} strokeWidth={6} />
						<line x1={300} y1={530} x2={300} y2={480} stroke={INK} strokeWidth={7} strokeLinecap="round" />
						<line x1={300} y1={530} x2={300} y2={490} stroke={INK} strokeWidth={7} strokeLinecap="round" />
						<rect x={PX0 + 10} y={640} width={130} height={440} rx={10} fill="#F4F7FF" stroke={INK} strokeWidth={6} />
						<line x1={PX0 + 10} y1={800} x2={PX0 + 140} y2={800} stroke={INK} strokeWidth={5} />
						<rect x={PX0} y={1080} width={PX1 - PX0} height={PY1 - 1080} fill="#C9D6E8" />
					</Frame>
				</FullSvg>
				<At x={935} y={1000}><Icon name="potted-plant" size={130} /></At>
				<At x={770} y={930 + (f >= tS && !facts ? Math.abs(Math.sin(f / 4)) * -6 : 0)}><Character mood={f >= tS ? 'confused' : 'neutral'} fem shirt="#2E9E6B" hair="#C2512B" size={320} glasses={false} /></At>
				<At x={380} y={930}><Character mood={youMood} size={340} /></At>
				<FullSvg>
					<rect x={PX0 + 60} y={1080} width={PX1 - PX0 - 120} height={36} rx={10} fill="#E8B27A" stroke={INK} strokeWidth={6} />
					<rect x={PX0 + 110} y={1116} width={24} height={150} fill="#B47647" stroke={INK} strokeWidth={5} />
					<rect x={PX1 - 134} y={1116} width={24} height={150} fill="#B47647" stroke={INK} strokeWidth={5} />
				</FullSvg>
				<At x={600} y={1050}><Icon name="hot-beverage" size={80} /></At>
			</div>
			{!facts && f >= tS && <Bubble2 x={700} y={560} text="EW, MAYBE WASH MORE?" s={sS} w={430} size={52} rot={3} />}
			{facts && <>
				<At x={820} y={620} s={1}><Icon name="soap" size={150} cross={f >= tD} /></At>
				{f >= tD && <Stamp x={540} y={1060} text="NOT DIRT ✓" s={sD} rot={-5} />}
				{f >= tC && <Stamp x={540} y={1190} text="NOT CONTAGIOUS ✓" s={sC} rot={3} />}
			</>}
		</div>
	);
};

// ── spots (body chart) ───────────────────────────────────────────────────────────────────────────────
const SPOTS: Record<string, {pts: [number, number][]; label: string; lx: number; ly: number}> = {
	pits: {pts: [[452, 662], [628, 662]], label: 'ARMPITS', lx: 800, ly: 620},
	breast: {pts: [[490, 760], [590, 760]], label: 'UNDER THE BREASTS', lx: 540, ly: 1205},
	groin: {pts: [[512, 945], [568, 945]], label: 'GROIN', lx: 790, ly: 960},
};
const Spots: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tSm = cue('same', NEVER);
	const t = {pits: cue('pits', NEVER), groin: cue('groin', NEVER), breast: cue('breast', NEVER)} as Record<string, number>;
	const sSm = useSpring(tSm, 10), sPi = useSpring(t.pits, 10), sGr = useSpring(t.groin, 10), sBr = useSpring(t.breast, 10);
	const sp: Record<string, number> = {pits: sPi, groin: sGr, breast: sBr};
	const pulse = 0.55 + 0.45 * Math.sin(f / 5);
	const zk = 1 + 0.06 * inOut(ramp(f, 0, Math.max(30, dur)));
	const body = '#F6DCCB';
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 48%'}}>
			<FullSvg>
				<Frame id="spots" fill="#EAF4FF">
					{Array.from({length: 9}, (_, i) => <line key={`v${i}`} x1={PX0 + i * 107} y1={PY0} x2={PX0 + i * 107} y2={PY1} stroke="#D3E4F7" strokeWidth={3} />)}
					{Array.from({length: 9}, (_, i) => <line key={`h${i}`} x1={PX0} y1={PY0 + i * 107} x2={PX1} y2={PY0 + i * 107} stroke="#D3E4F7" strokeWidth={3} />)}
					{/* plain chart mannequin: head, neck, torso in a tank top, arms slightly out, legs */}
					<g stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
						<path d="M420 650 Q380 760 360 900 Q352 940 372 946 Q392 950 398 910 L440 720 Z" fill={body} />
						<path d="M660 650 Q700 760 720 900 Q728 940 708 946 Q688 950 682 910 L640 720 Z" fill={body} />
						<path d="M470 940 L460 1180 Q462 1220 500 1220 L528 1220 L540 990 L552 1220 L580 1220 Q618 1220 620 1180 L610 940 Z" fill="#5D7FD6" />
						<path d="M420 650 Q470 616 540 616 Q610 616 660 650 L640 820 Q632 900 610 950 L470 950 Q448 900 440 820 Z" fill={body} />
						<path d="M446 690 Q540 660 634 690 L622 860 Q540 880 458 860 Z" fill="#9C7BE0" />
						<rect x={520} y={580} width={40} height={44} fill={body} />
						<circle cx={540} cy={530} r={62} fill={body} />
						<path d="M478 520 Q484 456 540 452 Q600 456 604 520 Q590 488 540 486 Q492 488 478 520 Z" fill="#4A2A18" />
					</g>
					{Object.entries(SPOTS).map(([k, sv]) => f >= t[k] && sv.pts.map(([x, y], i) => (
						<g key={`${k}${i}`} transform={`translate(${x} ${y}) scale(${Math.min(1.2, sp[k])})`}>
							<circle r={42} fill="#FF3B3B" opacity={0.35 * pulse} />
							<circle r={20} fill="#E8505A" stroke={INK} strokeWidth={5} />
						</g>
					)))}
				</Frame>
			</FullSvg>
			{f >= tSm && <Tag x={540} y={470} text="SAME SPOTS. EVERY TIME." bg={RED} fg="#fff" size={50} s={sSm} rot={-2} />}
			{Object.entries(SPOTS).map(([k, sv]) => f >= t[k] && <Tag key={k} x={sv.lx} y={sv.ly} text={sv.label} bg="#fff" size={40} s={sp[k]} rot={k === 'groin' ? 3 : -3} />)}
		</div>
	);
};

// ── date ─────────────────────────────────────────────────────────────────────────────────────────────
const DateNight: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tH = cue('hug', NEVER), tP = cue('panic', NEVER), tT = cue('tell', NEVER);
	const sH = useSpring(tH, 12), sP = useSpring(tP, 10), sT = useSpring(tT, 10);
	const zk = 1 + 0.09 * inOut(ramp(f, 0, Math.max(30, dur)));
	const lean = -14 * Math.min(1, sH);
	const shake = f >= tP ? Math.sin(f * 1.7) * 3 : 0;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '45% 55%'}}>
			<FullSvg>
				<Frame id="date" fill="#1E2450">
					{/* brick wall + warm restaurant window + door */}
					{Array.from({length: 7}, (_, r) => Array.from({length: 10}, (_, c) => <rect key={`${r}-${c}`} x={PX0 + c * 92 + (r % 2) * 46 - 46} y={PY0 + 120 + r * 70} width={88} height={64} rx={6} fill="#2C3368" />))}
					<rect x={600} y={560} width={300} height={260} rx={14} fill="#FFC86B" stroke={INK} strokeWidth={7} />
					<line x1={750} y1={560} x2={750} y2={820} stroke={INK} strokeWidth={6} />
					<circle cx={680} cy={700} r={16} fill="#FFF1B0" /><circle cx={820} cy={700} r={16} fill="#FFF1B0" />
					<rect x={PX0 + 40} y={560} width={190} height={520} rx={12} fill="#7A3B2E" stroke={INK} strokeWidth={7} />
					<circle cx={PX0 + 200} cy={830} r={10} fill={YELLOW} stroke={INK} strokeWidth={3} />
					{/* string lights */}
					<path d={`M${PX0} 470 Q540 560 ${PX1} 470`} fill="none" stroke={INK} strokeWidth={4} />
					{Array.from({length: 11}, (_, i) => {
						const x = PX0 + 40 + i * 78, y = 470 + Math.sin((i / 10) * Math.PI) * 78;
						return <circle key={i} cx={x} cy={y + 14} r={11} fill={['#FFD36B', '#FF8FB1', '#8FE3FF'][i % 3]} opacity={0.7 + 0.3 * Math.sin(f / 7 + i)} />;
					})}
					<rect x={PX0} y={1080} width={PX1 - PX0} height={PY1 - 1080} fill="#3A3F6E" />
				</Frame>
			</FullSvg>
			<At x={720} y={920}><div style={{transform: `rotate(${lean}deg)`, transformOrigin: '50% 90%'}}><Character mood="happy" fem={false} shirt="#D94A4A" glasses={false} size={360} /></div></At>
			<At x={380 + shake} y={930}><Character mood={f >= tP ? 'shocked' : 'happy'} sweat={f >= tP} size={350} /></At>
			{f >= tH && f < tT && <At x={560} y={700} s={sH}><Icon name="red-heart" size={90} /></At>}
			{f >= tT && (
				<>
					<Bubble2 x={400} y={540} text="TELL HIM?" s={sT} w={330} size={58} rot={-3} />
					<Tag x={300} y={1190} text="YES" bg={GREEN} fg="#fff" size={54} s={sT} rot={-4} />
					<Tag x={480} y={1190} text="NO" bg={RED} fg="#fff" size={54} s={sT} rot={4} />
				</>
			)}
			{f >= tP && f < tT && <Tag x={380} y={560} text="PANIC" bg={YELLOW} size={52} s={sP} rot={-3} />}
		</div>
	);
};

export const HS_KINDS: Record<string, React.FC<P>> = {pit: Pit, follicle: Follicle, purse: Purse, ew: Ew, spots: Spots, date: DateNight};
