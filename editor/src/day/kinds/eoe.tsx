// New explain kinds for 022 EoE (eosinophilic esophagitis). Helpers come from ../Explain. Registered in the map at the bottom.
//   pipe     – x-ray panel: a glowing body outline with the food pipe (mouth → stomach) + YOU small in the corner.
//              cues: stuck (a food chunk drops and stops mid-chest, red pulse + FOOD GETS STUCK tag), react (milk + bread
//              drift in, purple allergy cells swarm the walls, walls go red, ALLERGY ATTACK tag), stiff (the pipe narrows,
//              rings appear, STIFF + NARROW tag + straw), scope (a camera tube comes down and pulls the chunk out), biopsy
//              (a pinch at the wall, a sample flies to a slide, red EoE stamp), heal (walls calm + widen, `healText` tag).
//              opts: stuck (chunk already stuck at frame 0), narrow, inflamed, healText (default MOST PEOPLE FEEL FINE)
//   polaroid – a wall with a tilted childhood polaroid (little YOU with eczema spots, "ME, AGE 6") + lotion and inhaler.
//              cue: tag (ECZEMA SINCE A KID tag, default on the first frames). opts: tagText
//   lunch    – office break room at noon: YOU with a plate of chicken, a coworker across the table. cues: stuck (x-ray
//              callout of the chest with the chunk stuck, YOU freeze), say (coworker laughs "JUST CHEW YOUR FOOD"), chew (a
//              CHEWS counter runs 0 → 30). opts: last (coworker gone, his plate DONE ✓, YOU still eating, clock racing; cue
//              send → turtle + SEND IT TO THEM tag)
//   dinner   – family dinner at night, steak, Mom across the table. cues: stuck (callout, YOU shocked, Mom worried), spit
//              (a drool drop + CAN'T SWALLOW SPIT, slow red edge pulse < 1/s)
//   momtext  – a phone with a chat from MOM: an old grey message, then on cue say a big "CHEW YOUR FOOD!!" bubble + buzz;
//              YOU at the left, unimpressed.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {FONT, GREEN, INK, RED, YELLOW} from '../theme';
import {Character} from '../Character';
import {Icon} from '../parts';
import {At, CL, Frame, FullSvg, NEVER, PX0, PX1, PY0, PY1, Tag, inOut, ramp, useSpring} from '../Explain';
import type {P} from '../Explain';

const mixC = (a: string, b: string, t: number) => {
	const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
	const A = p(a), B = p(b), k = Math.min(1, Math.max(0, t));
	return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * k).toString(16).padStart(2, '0')).join('');
};

const Say: React.FC<{x: number; y: number; text: string; s: number; w: number; size?: number; rot?: number; bg?: string; fg?: string}> = ({x, y, text, s, w, size = 52, rot = -2, bg = '#fff', fg = INK}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}}>
		<div style={{width: w, background: bg, border: `7px solid ${INK}`, borderRadius: 40, padding: '14px 26px 18px', fontFamily: FONT, fontWeight: 900, fontSize: size, color: fg, lineHeight: 1.08, textAlign: 'center', boxShadow: `0 8px 0 ${INK}`, textTransform: 'uppercase'}}>{text}</div>
	</div>
);

/** A chunk of food (chicken / steak) drawn as a lumpy brown nugget. */
const Chunk: React.FC<{x: number; y: number; s?: number; o?: number; glow?: number}> = ({x, y, s = 1, o = 1, glow = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
		{glow > 0 && <circle r={54} fill="#FF2E2E" opacity={0.45 * glow} style={{filter: 'blur(8px)'}} />}
		<path d="M-30 -14 Q-26 -30 -6 -28 Q10 -34 24 -22 Q36 -10 30 8 Q26 26 4 26 Q-18 30 -28 16 Q-38 2 -30 -14 Z" fill="#B8703C" stroke={INK} strokeWidth={5} />
		<path d="M-16 -12 Q-4 -18 8 -12 M-10 6 Q2 0 14 6" fill="none" stroke="#8A4E24" strokeWidth={4} strokeLinecap="round" />
	</g>
);

/** An x-ray callout: a round window with a piece of the food pipe and the stuck chunk, a pointer to (px, py). */
const Callout: React.FC<{x: number; y: number; px: number; py: number; s: number; f: number; label?: string; k?: number}> = ({x, y, px, py, s: s0, f, label = 'MID-CHEST', k = 0.85}) => {
	const s = s0 * k;
	const pulse = 0.5 + 0.5 * Math.sin(f / 6);
	const r = 130;
	return (
		<>
			<FullSvg>
				<g opacity={Math.min(1, s)}>
					<path d={`M${px} ${py} L${x + (px - x) * 0.25 - 18} ${y + (py - y) * 0.25} L${x + (px - x) * 0.25 + 18} ${y + (py - y) * 0.25} Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
					<circle cx={px} cy={py} r={14} fill={RED} stroke={INK} strokeWidth={4} opacity={0.6 + 0.4 * pulse} />
				</g>
				<g transform={`translate(${x} ${y}) scale(${s})`}>
					<circle r={r} fill="#1E2A4A" stroke={INK} strokeWidth={8} />
					<clipPath id="eoe-callout"><circle r={r - 6} /></clipPath>
					<g clipPath="url(#eoe-callout)">
						{Array.from({length: 6}, (_, i) => <line key={i} x1={-r} x2={r} y1={-r + i * 50} y2={-r + i * 50} stroke="#2F3F6B" strokeWidth={3} />)}
						<rect x={-34} y={-r} width={68} height={2 * r} fill="#FF9BAE" opacity={0.35} />
						<line x1={-34} y1={-r} x2={-34} y2={r} stroke="#FF8FA3" strokeWidth={8} />
						<line x1={34} y1={-r} x2={34} y2={r} stroke="#FF8FA3" strokeWidth={8} />
						<Chunk x={0} y={6} s={1.25} glow={pulse} />
					</g>
				</g>
			</FullSvg>
			<Tag x={x} y={y - r * s - 34} text={label} bg={RED} fg="#fff" size={42} s={Math.min(1, s0)} rot={-3} />
		</>
	);
};

// ── pipe ─────────────────────────────────────────────────────────────────────────────────────────────
const Pipe: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tSt = v.stuck ? -100 : cue('stuck', NEVER), tR = v.inflamed ? -100 : cue('react', NEVER), tN = v.narrow ? -100 : cue('stiff', NEVER);
	const tSc = cue('scope', NEVER), tB = cue('biopsy', NEVER), tH = cue('heal', NEVER);
	const sSt = useSpring(tSt + 18, 10), sR = useSpring(tR + 10, 10), sN = useSpring(tN + 10, 10), sSc = useSpring(tSc, 10), sB = useSpring(tB + 22, 9), sH = useSpring(tH + 8, 10);
	const zk = 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur)));
	const X = 560, TOP = 520, BOT = 1090, MID = 800;
	const heal = ramp(f, tH, tH + 24);
	const inflam = ramp(f, tR, tR + 20) * (1 - heal);
	const narrow = ramp(f, tN, tN + 22) * (1 - heal);
	const half = 40 - 20 * narrow;
	const wall = heal > 0 ? mixC('#FF3B3B', '#7CE0A0', heal) : mixC('#FF8FA3', '#FF3B3B', inflam);
	// the chunk: falls on stuck, held mid-chest, pulled up by the scope
	const fall = v.stuck ? 1 : inOut(ramp(f, tSt, tSt + 18));
	const pull = inOut(ramp(f, tSc + 16, tSc + 34));
	const cy = TOP + (MID - TOP) * fall - (MID - 380) * pull;
	const chunkOn = (v.stuck || f >= tSt) && pull < 1;
	const wig = fall >= 1 && pull === 0 ? Math.sin(f / 2.6) * 3 * (1 - ramp(f, tSt + 18, tSt + 40)) : 0;
	const scopeY = TOP - 120 + (MID - 40 - (TOP - 120)) * inOut(ramp(f, tSc, tSc + 16)) - (MID - 40 - (TOP - 120)) * pull;
	const glow = 0.5 + 0.5 * Math.sin(f / 6);
	const youMood = f >= tH ? 'happy' : f >= tSc ? 'worried' : f >= tR ? 'worried' : f >= tSt ? 'shocked' : 'neutral';
	const cells = Array.from({length: 10}, (_, i) => {
		const side = i % 2 ? 1 : -1, y = 600 + i * 46;
		const k = ramp(f, tR + 4 + i * 2, tR + 18 + i * 2) * (1 - heal);
		return {x: X + side * (half + 30) + side * (1 - k) * 160, y: y + Math.sin(f / 7 + i) * 6, k};
	});
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: `${X}px ${MID}px`}}>
			<FullSvg>
				<Frame id="pipe" fill="#16203D">
					{Array.from({length: 18}, (_, i) => <line key={i} x1={PX0} x2={PX1} y1={PY0 + i * 50} y2={PY0 + i * 50} stroke="#22305A" strokeWidth={3} />)}
					{/* glowing body outline: head, neck, shoulders, torso */}
					<g fill="none" stroke="#6FD3FF" strokeWidth={7} opacity={0.55}>
						<ellipse cx={X} cy={430} rx={110} ry={120} />
						<path d={`M${X - 50} 545 L${X - 54} 610 Q${X - 230} 630 ${X - 270} 720 L${X - 290} 1270 M${X + 50} 545 L${X + 54} 610 Q${X + 230} 630 ${X + 270} 720 L${X + 290} 1270`} />
					</g>
					{/* ribs */}
					{[760, 830, 900, 970].map((y, i) => <path key={y} d={`M${X - 70} ${y} Q${X - 200} ${y + 10 + i * 4} ${X - 240} ${y + 60} M${X + 70} ${y} Q${X + 200} ${y + 10 + i * 4} ${X + 240} ${y + 60}`} fill="none" stroke="#6FD3FF" strokeWidth={6} opacity={0.22} />)}
					{/* stomach */}
					<path d={`M${X - 30} ${BOT - 10} Q${X + 150} ${BOT - 40} ${X + 170} ${BOT + 60} Q${X + 160} ${BOT + 160} ${X + 20} ${BOT + 140} Q${X - 70} ${BOT + 120} ${X - 40} ${BOT + 40} Z`} fill="#FFB3C1" fillOpacity={0.5} stroke="#FF8FA3" strokeWidth={7} />
					{/* the food pipe */}
					<rect x={X - half} y={TOP} width={half * 2} height={BOT - TOP} fill={wall} opacity={0.28 + 0.2 * inflam} />
					{inflam > 0 && <rect x={X - half - 14} y={TOP} width={half * 2 + 28} height={BOT - TOP} fill="#FF2E2E" opacity={0.22 * inflam * glow} style={{filter: 'blur(10px)'}} />}
					<line x1={X - half} y1={TOP} x2={X - half} y2={BOT} stroke={wall} strokeWidth={12 + 6 * narrow} strokeLinecap="round" />
					<line x1={X + half} y1={TOP} x2={X + half} y2={BOT} stroke={wall} strokeWidth={12 + 6 * narrow} strokeLinecap="round" />
					{/* stiff rings */}
					{narrow > 0 && Array.from({length: 11}, (_, i) => <ellipse key={i} cx={X} cy={TOP + 30 + i * 50} rx={half + 10} ry={9} fill="none" stroke="#FFD0D8" strokeWidth={5} opacity={narrow} />)}
					{/* allergy cells */}
					{cells.map((c, i) => c.k > 0 && (
						<g key={i} transform={`translate(${c.x} ${c.y})`} opacity={c.k}>
							<circle r={24} fill="#B58CFF" stroke={INK} strokeWidth={4} />
							<circle cx={-7} cy={-4} r={6} fill="#6A3FD1" /><circle cx={8} cy={5} r={6} fill="#6A3FD1" />
						</g>
					))}
					{/* scope */}
					{f >= tSc && pull < 1 && <g opacity={Math.min(1, sSc)}>
						<line x1={X} y1={PY0 - 40} x2={X} y2={scopeY} stroke="#2B2E4A" strokeWidth={16} strokeLinecap="round" />
						<line x1={X} y1={PY0 - 40} x2={X} y2={scopeY} stroke="#5B6188" strokeWidth={6} />
						<circle cx={X} cy={scopeY} r={14} fill="#fff" stroke={INK} strokeWidth={4} />
						<circle cx={X} cy={scopeY + 8} r={30} fill="#FFF7C2" opacity={0.5 * glow} style={{filter: 'blur(6px)'}} />
					</g>}
					{chunkOn && <Chunk x={X + wig} y={cy} s={1.7} glow={fall >= 1 && pull === 0 ? glow : 0} o={1 - ramp(f, tSc + 28, tSc + 34)} />}
					{/* biopsy pinch + sample flight */}
					{f >= tB && !(f >= tH) && <>
						<circle cx={X + half} cy={960} r={10 + 20 * ramp(f, tB, tB + 8)} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - ramp(f, tB + 6, tB + 14)} />
						{(() => {
							const k = inOut(ramp(f, tB + 6, tB + 22));
							return <circle cx={X + half + (860 - X - half) * k} cy={960 - Math.sin(k * Math.PI) * 120 + (1000 - 960) * k} r={13} fill="#FF6F8A" stroke={INK} strokeWidth={4} />;
						})()}
					</>}
				</Frame>
			</FullSvg>
			{/* labels */}
			<Tag x={X} y={TOP - 50 + 0 * cy} text="FOOD PIPE" bg="#6FD3FF" size={34} rot={-2} />
			{f >= tSt && !(f >= tSc) && !v.inflamed && <Tag x={X} y={MID + 120} text="FOOD GETS STUCK" bg={RED} fg="#fff" size={44} s={sSt} rot={-4} />}
			{f >= tR && f < tN && !v.inflamed && <>
				<At x={250} y={560} s={sR}><Icon name="glass-of-milk" size={120} /></At>
				<At x={250} y={720} s={sR}><Icon name="bread" size={110} /></At>
				<Tag x={X} y={MID + 120} text="ALLERGY ATTACK" bg="#B58CFF" size={44} s={sR} rot={-3} />
			</>}
			{f >= tN && !(f >= tH) && !(f >= tSc) && <>
				<Tag x={X} y={MID + 120} text="STIFF + NARROW" bg={YELLOW} size={46} s={sN} rot={-3} />
				<At x={X + 200} y={MID - 90} s={sN}><Icon name="cup-with-straw" size={130} /></At>
			</>}
			{f >= tSc && !(f >= tB) && <Tag x={X} y={MID + 120} text="CAMERA CLEARS IT" bg="#fff" size={42} s={sSc} rot={-3} />}
			{f >= tB && !(f >= tH) && <>
				<div style={{position: 'absolute', left: 860, top: 1010, transform: 'translate(-50%,-50%) rotate(4deg)', width: 190, height: 96, background: '#E8F4FF', border: `6px solid ${INK}`, borderRadius: 10, boxShadow: `0 6px 0 ${INK}`, overflow: 'hidden'}}>
					<div style={{position: 'absolute', left: 30, top: 14, width: 120, height: 56, borderRadius: 28, background: '#FFB3C2', opacity: Math.min(1, sB)}} />
					{[[52, 30], [84, 46], [112, 26], [132, 50], [66, 56]].map(([dx, dy], i) => <div key={i} style={{position: 'absolute', left: dx - 9, top: dy - 9, width: 18, height: 18, borderRadius: 9, background: '#8E5BE8', border: `3px solid ${INK}`, opacity: ramp(f, tB + 20 + i * 3, tB + 24 + i * 3)}} />)}
				</div>
				<div style={{position: 'absolute', left: 790, top: 830, transform: `translate(-50%,-50%) rotate(-10deg) scale(${sB * (1 + 0.6 * (1 - Math.min(1, sB)))})`, opacity: Math.min(1, sB), fontFamily: FONT, fontWeight: 900, fontSize: 120, color: RED, border: `12px solid ${RED}`, borderRadius: 22, padding: '0 30px 8px', background: 'rgba(255,255,255,0.92)'}}>EoE</div>
				<Tag x={860} y={1110} text="BIOPSY" bg="#fff" size={34} s={sB} />
			</>}
			{f >= tH && <Tag x={X + 30} y={MID - 40} text={(v.healText as string) ?? 'MOST PEOPLE FEEL FINE'} bg={GREEN} fg="#fff" size={48} s={sH} rot={-3} />}
			<At x={250} y={1130}><Character mood={youMood} size={260} /></At>
		</div>
	);
};

// ── polaroid ─────────────────────────────────────────────────────────────────────────────────────────
const Polaroid: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tT = cue('tag', 8);
	const sP = useSpring(0, 11), sT = useSpring(tT, 10), sL = useSpring(10, 10), sI = useSpring(18, 10);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const pan = 18 - 36 * inOut(ramp(f, 0, Math.max(30, dur)));
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${pan}px) scale(${zk})`, transformOrigin: '50% 52%'}}>
			<FullSvg>
				<Frame id="polaroid" fill="#FFE9C9">
					{Array.from({length: 12}, (_, i) => <line key={i} x1={PX0 + i * 80} y1={PY0} x2={PX0 + i * 80} y2={PY1} stroke="#F6D6A8" strokeWidth={22} />)}
					{/* dresser */}
					<rect x={PX0} y={1110} width={PX1 - PX0} height={PY1 - 1110} fill="#C98B5B" />
					<line x1={PX0} y1={1110} x2={PX1} y2={1110} stroke={INK} strokeWidth={6} />
					{[1170, 1230].map((y) => <rect key={y} x={300} y={y - 22} width={480} height={44} rx={8} fill="#B47647" stroke={INK} strokeWidth={4} />)}
				</Frame>
			</FullSvg>
			{/* the polaroid */}
			<div style={{position: 'absolute', left: 540, top: 760, transform: `translate(-50%,-50%) rotate(-5deg) scale(${sP})`, width: 470, height: 540, background: '#fff', border: `7px solid ${INK}`, borderRadius: 14, boxShadow: `0 12px 0 ${INK}`}}>
				<div style={{position: 'absolute', left: 28, top: 28, width: 400, height: 380, background: '#9AD0FF', border: `5px solid ${INK}`, overflow: 'hidden'}}>
					<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 90, background: '#7BCB6E'}} />
					<div style={{position: 'absolute', left: '50%', top: 66, transform: 'translateX(-50%)'}}><Character mood="sad" size={300} marks={['rash']} still /></div>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 52, color: INK, transform: `rotate(-1deg) scale(${sL})`}}>ME, AGE 6</div>
			</div>
			{/* tape */}
			<div style={{position: 'absolute', left: 560, top: 488, transform: 'translate(-50%,-50%) rotate(4deg)', width: 160, height: 46, background: 'rgba(255,240,170,0.85)', border: `3px solid ${INK}`}} />
			<At x={230} y={1060} s={sI}><Icon name="lotion-bottle" size={130} /></At>
			<At x={850} y={1060} s={sI}><Icon name="inhaler" size={120} /></At>
			<Tag x={540} y={1150} text={(v.tagText as string) ?? 'ECZEMA SINCE A KID'} bg={RED} fg="#fff" size={52} s={sT} rot={-3} />
		</div>
	);
};

/** Break-room / dining table with a plate. */
const Plate: React.FC<{x: number; y: number; icon?: string; empty?: boolean; s?: number}> = ({x, y, icon = 'poultry-leg', empty, s = 1}) => (
	<At x={x} y={y} s={s}>
		<div style={{position: 'relative', width: 230, height: 80}}>
			<div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: '#fff', border: `6px solid ${INK}`}} />
			<div style={{position: 'absolute', left: 30, top: 12, right: 30, bottom: 12, borderRadius: '50%', border: '4px solid #D8DCE8'}} />
			{!empty && <div style={{position: 'absolute', left: '50%', top: -36, transform: 'translateX(-50%)'}}><Icon name={icon} size={110} /></div>}
		</div>
	</At>
);

// ── lunch ────────────────────────────────────────────────────────────────────────────────────────────
const Lunch: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const last = !!v.last;
	const tSt = cue('stuck', NEVER), tS = cue('say', NEVER), tC = cue('chew', NEVER), tSend = cue('send', NEVER);
	const sSt = useSpring(tSt, 10), sS = useSpring(tS, 10), sC = useSpring(tC, 10), sSend = useSpring(tSend, 10);
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const pan = -16 + 32 * inOut(ramp(f, 0, Math.max(30, dur)));
	const chews = Math.round(30 * ramp(f, tC, tC + 26));
	const chewBob = f >= tC || last ? Math.abs(Math.sin(f / 3)) * 6 : 0;
	const youMood = last ? 'tired' : f >= tC ? 'tired' : f >= tS ? 'sad' : f >= tSt ? 'shocked' : 'neutral';
	const clockA = last ? f * 14 : 0;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${pan}px) scale(${zk})`, transformOrigin: '45% 58%'}}>
			<FullSvg>
				<Frame id={last ? 'lunch-l' : 'lunch'} fill="#DFF1EC">
					{/* window with city */}
					<rect x={560} y={450} width={360} height={260} rx={12} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					{[[590, 560, 60], [660, 520, 100], [770, 580, 40], [820, 540, 80]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={710 - y} fill={['#7A8CC2', '#5F6FA8', '#8B9BD0', '#6C7DB8'][i]} />)}
					<line x1={740} y1={450} x2={740} y2={710} stroke={INK} strokeWidth={5} />
					{/* wall clock */}
					<circle cx={300} cy={530} r={62} fill="#fff" stroke={INK} strokeWidth={6} />
					<line x1={300} y1={530} x2={300} y2={490} stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${clockA} 300 530)`} />
					<line x1={300} y1={530} x2={300} y2={480} stroke={RED} strokeWidth={5} strokeLinecap="round" transform={`rotate(${clockA * 12} 300 530)`} />
					{/* fridge + plant */}
					<rect x={PX0 + 10} y={640} width={130} height={440} rx={10} fill="#F4F7FF" stroke={INK} strokeWidth={6} />
					<line x1={PX0 + 10} y1={800} x2={PX0 + 140} y2={800} stroke={INK} strokeWidth={5} />
					<rect x={PX0 + 116} y={690} width={10} height={70} rx={4} fill={INK} />
					{/* floor */}
					<rect x={PX0} y={1080} width={PX1 - PX0} height={PY1 - 1080} fill="#C9D6E8" />
				</Frame>
			</FullSvg>
			<At x={935} y={1000}><Icon name="potted-plant" size={130} /></At>
			{/* coworker */}
			{!last && <At x={760} y={930 + (f >= tS ? Math.abs(Math.sin(f / 3)) * -8 : 0)}><Character mood="happy" shirt="#2E9E6B" size={320} glasses={false} /></At>}
			{last && <At x={760} y={1000} s={1}><Tag x={0} y={0} text="DONE ✓" bg={GREEN} fg="#fff" size={38} /></At>}
			{/* you */}
			<At x={380} y={930 + chewBob}><Character mood={youMood} size={340} /></At>
			{/* table */}
			<FullSvg>
				<rect x={PX0 + 60} y={1080} width={PX1 - PX0 - 120} height={36} rx={10} fill="#E8B27A" stroke={INK} strokeWidth={6} />
				<rect x={PX0 + 110} y={1116} width={24} height={150} fill="#B47647" stroke={INK} strokeWidth={5} />
				<rect x={PX1 - 134} y={1116} width={24} height={150} fill="#B47647" stroke={INK} strokeWidth={5} />
			</FullSvg>
			<Plate x={390} y={1070} />
			<Plate x={760} y={1070} empty={last} icon="sandwich" />
			{!last && f >= tSt && <Callout x={565} y={800} px={430} py={1030} s={sSt} f={f} k={0.75} />}
			{!last && f >= tS && <Say x={720} y={560} text="JUST CHEW YOUR FOOD" s={sS} w={420} size={50} rot={3} />}
			{!last && f >= tC && <Tag x={560} y={1200} text={`CHEWS: ${chews}`} bg={YELLOW} size={50} s={sC} rot={-2} />}
			{last && <Tag x={390} y={1200} text="STILL EATING" bg={YELLOW} size={46} rot={-2} />}
			{last && f >= tSend && <>
				<At x={720} y={640} s={sSend}><Icon name="turtle" size={190} /></At>
				<Tag x={720} y={790} text="SEND IT TO THEM" bg={RED} fg="#fff" size={46} s={sSend} rot={-3} />
			</>}
		</div>
	);
};

// ── dinner ───────────────────────────────────────────────────────────────────────────────────────────
const Dinner: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tSt = cue('stuck', NEVER), tSp = cue('spit', NEVER);
	const sSt = useSpring(tSt, 10), sSp = useSpring(tSp, 10);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const shake = f >= tSt ? Math.sin((f - tSt) / 2) * 5 * (1 - ramp(f, tSt, tSt + 20)) : 0;
	const edge = f >= tSp ? 0.35 + 0.35 * Math.sin((f - tSp) / 6) : 0; // ~0.8 pulses/s
	const drip = f >= tSp ? ramp(f, tSp, tSp + 30) : 0;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${shake}px) scale(${zk})`, transformOrigin: '38% 60%'}}>
			<FullSvg>
				<Frame id="dinner" fill="#3B2F5C">
					{/* wallpaper stripes */}
					{Array.from({length: 12}, (_, i) => <rect key={i} x={PX0 + i * 80} y={PY0} width={40} height={680} fill="#45376A" />)}
					{/* window with moon */}
					<rect x={640} y={460} width={260} height={230} rx={12} fill="#1C2248" stroke={INK} strokeWidth={6} />
					<circle cx={840} cy={520} r={26} fill="#FFF3C4" /><circle cx={700} cy={600} r={4} fill="#fff" /><circle cx={760} cy={540} r={3} fill="#fff" />
					<line x1={770} y1={460} x2={770} y2={690} stroke={INK} strokeWidth={5} />
					{/* framed picture */}
					<rect x={200} y={480} width={170} height={130} rx={8} fill="#FFD9A8" stroke={INK} strokeWidth={6} />
					<path d="M210 600 L260 540 L300 580 L330 550 L360 600 Z" fill="#7BCB6E" />
					{/* lamp glow */}
					<line x1={540} y1={PY0} x2={540} y2={500} stroke={INK} strokeWidth={5} />
					<path d="M480 500 L600 500 L570 460 L510 460 Z" fill="#FFD23F" stroke={INK} strokeWidth={5} />
					<ellipse cx={540} cy={900} rx={380} ry={300} fill="#FFD27A" opacity={0.13} />
					{/* floor */}
					<rect x={PX0} y={1090} width={PX1 - PX0} height={PY1 - 1090} fill="#2E211B" />
				</Frame>
			</FullSvg>
			{/* mom */}
			<At x={760} y={940}><Character mood={f >= tSt ? 'worried' : 'happy'} shirt="#E36D8C" fem hair="#8A5A3B" size={310} glasses={false} /></At>
			{/* you */}
			<At x={360} y={930}><Character mood={f >= tSp ? 'pain' : f >= tSt ? 'shocked' : 'neutral'} size={340} /></At>
			{f >= tSp && <FullSvg><path d={`M372 ${905 + 60 * drip} q-10 18 0 26 q10 -8 0 -26 Z`} fill="#BFE7FF" stroke={INK} strokeWidth={3} opacity={1 - ramp(f, tSp + 26, tSp + 34)} /></FullSvg>}
			<FullSvg>
				<rect x={PX0 + 40} y={1080} width={PX1 - PX0 - 80} height={40} rx={10} fill="#F4F7FF" stroke={INK} strokeWidth={6} />
				<path d={`M${PX0 + 40} 1120 L${PX0 + 70} 1180 L${PX1 - 70} 1180 L${PX1 - 40} 1120 Z`} fill="#E6E9F5" stroke={INK} strokeWidth={5} />
				{[440, 640].map((x) => <g key={x}><rect x={x - 8} y={1020} width={16} height={60} fill="#fff" stroke={INK} strokeWidth={4} /><path d={`M${x} 1020 q-10 -18 0 -30 q10 12 0 30`} fill="#FFB347" opacity={0.8 + 0.2 * Math.sin(f / 5 + x)} /></g>)}
			</FullSvg>
			<Plate x={360} y={1072} icon="cut-of-meat" />
			<Plate x={760} y={1072} icon="green-salad" />
			{f >= tSt && <Callout x={560} y={700} px={410} py={1020} s={sSt} f={f} label="STUCK." k={0.75} />}
			{f >= tSp && <Tag x={600} y={1210} text="CAN'T SWALLOW SPIT" bg={RED} fg="#fff" size={52} s={sSp} rot={-3} />}
			{edge > 0 && <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 160px 40px rgba(255,40,40,${edge})`, pointerEvents: 'none'}} />}
		</div>
	);
};

// ── momtext ──────────────────────────────────────────────────────────────────────────────────────────
const MomText: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tS = cue('say', 10);
	const sS = useSpring(tS, 9), sP = useSpring(0, 11);
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const buzz = f >= tS && f < tS + 14 ? Math.sin((f - tS) * 2.2) * 6 : 0;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '60% 55%'}}>
			<At x={250} y={1000}><Character mood="tired" size={340} /></At>
			<div style={{position: 'absolute', left: 650 + buzz, top: 820, transform: `translate(-50%,-50%) rotate(4deg) scale(${sP})`, width: 460, height: 780, background: INK, borderRadius: 60, padding: 18, boxShadow: '0 14px 0 #0b0c16'}}>
				<div style={{width: '100%', height: '100%', background: '#F2F4FA', borderRadius: 44, overflow: 'hidden', fontFamily: FONT, fontWeight: 900, color: INK, position: 'relative'}}>
					<div style={{height: 120, background: '#fff', borderBottom: `5px solid #D8DCE8`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontSize: 44}}>
						<div style={{width: 70, height: 70, borderRadius: '50%', background: '#E36D8C', border: `5px solid ${INK}`}} />MOM
					</div>
					<div style={{position: 'absolute', left: 24, top: 170, maxWidth: 300, background: '#fff', border: `4px solid #C9CED9`, borderRadius: 28, padding: '12px 22px', fontSize: 34, color: '#5A6070'}}>did you eat??</div>
					<div style={{position: 'absolute', left: 24, top: 270, maxWidth: 330, background: '#fff', border: `4px solid #C9CED9`, borderRadius: 28, padding: '12px 22px', fontSize: 34, color: '#5A6070'}}>eat slower honey</div>
					{f >= tS && <div style={{position: 'absolute', left: 24, top: 390, width: 370, background: '#5B8DEF', border: `6px solid ${INK}`, borderRadius: 30, padding: '18px 24px 22px', fontSize: 64, lineHeight: 1.02, color: '#fff', transform: `scale(${sS}) rotate(-2deg)`, transformOrigin: '0% 50%', boxShadow: `0 8px 0 ${INK}`}}>CHEW YOUR FOOD!!</div>}
				</div>
			</div>
			{f >= tS && <Tag x={660} y={385} text="FOR YEARS" bg={YELLOW} size={40} s={sS} rot={-3} />}
		</div>
	);
};

export const EOE_KINDS: Record<string, React.FC<P>> = {pipe: Pipe, polaroid: Polaroid, lunch: Lunch, dinner: Dinner, momtext: MomText};
