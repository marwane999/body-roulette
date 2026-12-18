// Animated explainer diagrams: visuals that TEACH the mechanism (blood flowing then a clot blocking it, cells dying,
// a tube travelling up the body...), so a viewer understands the topic from the animation alone.
// In scenes.json: "visual": {"type": "explain", "kind": "<kind>", "cues": {"<cue>": "<spoken phrase>"}, ...options}
// Cues are word-synced: the animation step happens when that phrase is spoken. Kinds and their cues/options:
//   every    – timer hand sweeping, one person added per lap ("someone every 40 s"). opts: label, max
//   drop     – mascot drops an object that smashes on the floor. cues: fall. opts: icon, mood
//   scramble – mascot + speech bubble whose letters scramble. opts: text, mood, clear (true = words come out right), bx, fs (font px)
//   hippo    – brain with the hippocampus (memory builder) glowing red; greys out and flickers on cue. cues: fail. opts: label, hx, hy (008)
//   vessel   – artery with blood cells flowing to the brain. cues: clot, dissolve, pull. opts: clotted (already blocked)
//   brain    – brain with arteries; a clot blocks one and the area it feeds goes grey. cues: clot. opts: clotted
//   cells    – brain cells dying one by one + a counter. opts: count, unit
//   befast   – B E F A S T tiles light up one by one with an icon per letter. cues: show, b, e, f, a, s, t
//   body     – a tube goes from the leg up to the brain, then pulls the clot back. cues: go, arrive, pull
//   window   – treatment time window bar (works / too late). opts: hours, max
//   months   – calendar flipping months + a slow recovery bar. opts: months, to
//   aura     – shimmering rainbow zigzag arc growing in your vision (migraine aura). opts: mood
//   ripple   – a slow wave front spreads across the brain from the back (spreading depression). opts: rings (pond ripples on repeat)
//   throb    – mascot in pain, red pulse throbbing on ONE side of the head. opts: mood
//   nerve    – nerve branches in the face firing pain pulses + flashing alarm. opts: mood
//   range    – bar from 0 to max hours, stops at min then sweeps to max. cues: min, max. opts: min, max (hours), unit (015: 'years' = plain numbers, no day ticks), icon
//   compare  – two bars side by side (women vs men). opts: a/b {icon, label, value(%)}
//   spine    – vertebrae stack: bends into an S, twists, brace beside it, straightened with rods + screws.
//              cues: bend, twist, straighten, rods, screws. opts: start ('s'), twisted, brace, rods, screws (004)
//   brace    – the rigid back brace alone, big. cues: moon. opts: moon
//   back     – body seen from behind with an S spine. cues: shoulder (one rises), hip (one juts out). opts: shoulder, hip
//   bend     – Adams forward bend test from the side. cues: hump (rib hump rises). opts: hump
//   group    – several people: mascot + classmates / a queue. opts: chars [{x, y, size, mood, shirt, lean, show, pain, zap}]
//   angle    – protractor, needle climbs past the 45° surgery line. cues: pass. opts: deg
//   ruler    – mascot next to a height ruler, grows a little. cues: grow
//   skin     – skin barrier as a brick wall, water under it, germs above. Healthy: germs bounce off. faulty: cracks open,
//              water escapes, germs slip in, immune overreacts. cues: gaps, water, germs, immune. opts: faulty (005)
//   itch     – itch → scratch → flare loop with a ball lapping faster and faster (itch–scratch cycle) (eczema, 006)
//   airway   – the throat as a soft tube with air arrows flowing down. cues: collapse (walls cave in like a wet straw, air
//              stops, red X), open (air pressure pushes the walls back, CPAP). opts: collapsed (start closed) (005 sleep apnea)
//   breath   – sleeping mascot over a breathing monitor. Snoring = big jagged wave. cues: flat (line goes flat + red),
//              jolt (alarm spike, breathing restarts), t10 / t60 (stopwatch counter jumps to 0:10 / 1:00). opts: flat, timer (005)
//   events   – a one-hour track filling with red "stopped breathing" ticks + a counter racing to 30+. opts: n, full (already
//              filled), stampText. cues: stamp (a huge stamp slams onto the track, e.g. the SEVERE verdict) (005)
//   versus   – myth vs reality: the "textbook" patient (old man, snoring) alone, then with `her` a woman slides in and her
//              different symptoms pop up as chips. opts: her, chips [{icon, text}]. cues: her, chips (005)
//   bronchi  – airway cross-section: muscle ring squeezes, lining swells, mucus plugs the hole. opts: from / to =
//              [muscle, swell, mucus] 0..1 (animates at the beat start or cue `go`; reverse it for a rescue inhaler) (007)
//   trap     – lungs: air flows in fine; with `out` the air can't get back out (red X) and the lungs puff up (007)
//   memories – a life album of polaroids (oldest → newest) with a DELETING bar: from the newest back, cards go grey and
//              crumble into "?". opts: items [{icon, label}], from (n already deleted), to (n deleted by the end), keep (icon
//              that is never deleted), vault (the kept card grows, gold frame + lock), bar (false hides the bar). cues: go (008)
//   storm    – brain with calm little sparks; on cue `storm` (or opt on) lightning everywhere + glow + shake (009 epilepsy).
//              SEIZURE SAFETY: never add full-screen flashes; anything that blinks stays under 3 changes per second.
//              opts: label (calm tag), onLabel (storm tag, default ALL AT ONCE!)
//   fall     – mascot standing on a floor line. cues: fall (drops flat + impact), stiff (rigid, RIGID tag), shake (convulsing). opts: down, mood
//   steps    – checklist cards that light up green ✓ one by one (first aid). opts: items [{icon, label, red}], on (already lit).
//              cues: s1, s2, s3… for the items after `on`
//   blood    – big blood vessel: red cells (hemoglobin) flow left → right, each carrying blue O₂ bubbles. cues: drain (cells thin
//              out, go pale, lose their oxygen; LOW OXYGEN tag). opts: low (start drained), fast (flow x2.4), heart (a pounding
//              heart pumps on the left, faster when low), tags (false hides HEMOGLOBIN / OXYGEN labels), lowLabel (010 iron)
//   shower   – bathroom: tiled wall, shower head with running water, steam, soap; the mascot under the water with hair
//              strands falling off and washing into a drain that clogs (pile grows). cues: hands (a hand comes up holding a
//              clump of hair, mood shocked; the pile jumps). opts: mood (before the cue) (010 iron deficiency)
//   mirror   – a big framed mirror with the mascot's reflection inside (glass tint + shine). opts: mood, marks (e.g. pale, circles).
//              cues: circles (a DARK CIRCLES label pops in with an arrow to the eyes), pale (a PALE label) (010)
//              opt labels [{cue, text, x, y, bg, fg, rot}] (016): any tag popping in on its own cue (ACNE, THINNING)
//   stairs   – a staircase; the mascot climbs it step by step over the beat, sweating, puffs of breath, a pounding heart top-right
//              that beats faster as he climbs. opts: mood, steps (default 6), label (heart tag, default HEART RACING) (010)
//   alarm    – live warning alert: a big siren that wobbles, rotating red light beams, pulse rings, a red edge glow and a
//              WARNING tag; the mascot worried at the bottom-left. Everything pulses under 3/s (seizure safety). cues: on
//              (the alarm starts; before it the siren is dark). opts: mood, marks, label (010)
//   pluck, late, hormones, follicles, cysts, rename – 016 PCOS: tweezers at the bathroom mirror, a late period + negative test,
//              insulin → ovary → testosterone, eggs stuck (departures board), ultrasound "cysts" that are follicles, PCOS → PMOS.
//              Options and cues are in the comment above each one.
//   er, sickle, dots – 017 sickle cell: ER waiting room (nurse doubt bubble, racing clock, cast guy called first), round cells →
//              C-shaped sickles that jam a narrowing vessel (and heal), a 365-dot grid with one red dot. Street opts coat/bottle/hospital/tag.
//   street, nose, dish, office, vote – 011 cold myth: winter street, inside-the-nose bouncers, lab dishes, office sneeze,
//              TEAM MOM vs TEAM YOU debate. Options and cues are in the comment above each one.
import React from 'react';
import {interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BLUE, FONT, GREEN, INK, RED, W, YELLOW} from './theme';
import {Character, Mood} from './Character';
import {Icon} from './parts';
import {POTS_KINDS} from './kinds/pots';
import {CELIAC_KINDS} from './kinds/celiac';
import {CF_KINDS} from './kinds/cf';
import {IBD_KINDS} from './kinds/ibd';
import {EOE_KINDS} from './kinds/eoe';
import {HS_KINDS} from './kinds/hs';
import {RAYNAUDS_KINDS} from './kinds/raynauds';
import {PSORIASIS_KINDS} from './kinds/psoriasis';

export type ExplainSpec = {type: 'explain'; kind: string; cues?: Record<string, string>; [k: string]: unknown};
/** `cue(name)` = frame (relative to the beat start) when that cue's phrase is spoken; `dur` = beat length in frames. */
export type P = {v: ExplainSpec; cue: (name: string, fallback?: number) => number; dur: number};

export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], CL);
export const inOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
export const useSpring = (at: number, damping = 11) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: f - at, fps, config: {damping, mass: 0.6, stiffness: 170}});
};
export const CY = 820; // stage centre (px)
export const NEVER = 1e6;

export const Tag: React.FC<{x: number; y: number; text: string; bg?: string; fg?: string; size?: number; s?: number; rot?: number}> = ({x, y, text, bg = '#fff', fg = INK, size = 34, s = 1, rot = 0}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, background: bg, color: fg, fontFamily: FONT, fontWeight: 900, fontSize: size, padding: '4px 18px 6px', borderRadius: 12, border: `4px solid ${INK}`, boxShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap', textTransform: 'uppercase'}}>{text}</div>
);
export const At: React.FC<{x: number; y: number; children: React.ReactNode; s?: number; style?: React.CSSProperties}> = ({x, y, children, s = 1, style}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, ...style}}>{children}</div>
);
export const FullSvg: React.FC<{children: React.ReactNode}> = ({children}) => (
	<svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
/** A red blood cell (side view). */
export const Cell: React.FC<{x: number; y: number; grey?: number}> = ({x, y, grey = 0}) => (
	<g transform={`translate(${x} ${y})`}>
		<ellipse rx={27} ry={19} fill={grey ? '#9A9AAE' : '#E8364B'} stroke={INK} strokeWidth={4} />
		<ellipse rx={13} ry={8} fill={grey ? '#7C7C90' : '#B71F33'} />
	</g>
);
/** A clot: a dark lumpy cluster. */
const Clot: React.FC<{x: number; y: number; s: number; r?: number}> = ({x, y, s, r = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s * r})`}>
		{[[-18, -14, 30], [16, -16, 28], [-12, 18, 28], [20, 14, 30], [0, 0, 32]].map(([cx, cy, rr], i) => (
			<circle key={i} cx={cx} cy={cy} r={rr} fill="#7A1022" stroke={INK} strokeWidth={5} />
		))}
		<circle cx={-6} cy={-8} r={8} fill="#B0303F" />
	</g>
);
/** A little person (for "someone every 40 s"). */
export const Person: React.FC<{x: number; y: number; s: number; color?: string}> = ({x, y, s, color = RED}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle cx={0} cy={-38} r={20} fill={color} stroke={INK} strokeWidth={5} />
		<path d="M-30 30 Q-30 -12 0 -12 Q30 -12 30 30 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
	</g>
);

// ── every: "someone has a stroke every 40 seconds" ──────────────────────────────────────────────
const Every: React.FC<P> = ({v}) => {
	const f = useCurrentFrame();
	const lap = 34; // frames per (sped-up) lap
	const ang = (f / lap) * 360;
	const laps = Math.min(Number(v.max ?? 6), Math.floor(f / lap));
	const R = 190, cx = 540, cy = CY - 70;
	const a = ((ang % 360) * Math.PI) / 180;
	const arc = (deg: number) => {
		const r = (deg * Math.PI) / 180;
		return `M${cx} ${cy} L${cx} ${cy - R + 18} A${R - 18} ${R - 18} 0 ${deg > 180 ? 1 : 0} 1 ${cx + (R - 18) * Math.sin(r)} ${cy - (R - 18) * Math.cos(r)} Z`;
	};
	const slots = Number(v.max ?? 6);
	return (
		<>
			<FullSvg>
				<circle cx={cx} cy={cy} r={R} fill="#fff" stroke={INK} strokeWidth={14} />
				<path d={arc(ang % 360 || 0.01)} fill="#FFCDD3" />
				{new Array(12).fill(0).map((_, i) => {
					const r = (i * 30 * Math.PI) / 180;
					return <line key={i} x1={cx + (R - 30) * Math.sin(r)} y1={cy - (R - 30) * Math.cos(r)} x2={cx + (R - 12) * Math.sin(r)} y2={cy - (R - 12) * Math.cos(r)} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
				})}
				<line x1={cx} y1={cy} x2={cx + (R - 40) * Math.sin(a)} y2={cy - (R - 40) * Math.cos(a)} stroke={RED} strokeWidth={12} strokeLinecap="round" />
				<circle cx={cx} cy={cy} r={16} fill={INK} />
				<rect x={cx - 26} y={cy - R - 46} width={52} height={30} rx={8} fill={INK} />
				{new Array(slots).fill(0).map((_, i) => {
					const s = i < laps ? spring({frame: f - (i + 1) * lap, fps: 30, config: {damping: 10, mass: 0.6, stiffness: 180}}) : 0;
					return <Person key={i} x={540 + (i - (slots - 1) / 2) * 120} y={CY + 250} s={s * 1.15} />;
				})}
			</FullSvg>
			<Tag x={cx} y={cy + 75} text={String(v.label ?? '40 s')} bg={INK} fg={YELLOW} size={44} />
		</>
	);
};

// ── drop: the mug slips and smashes ────────────────────────────────────────────────────────────
const Drop: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tf = cue('fall', 8);
	const k = ramp(f, tf, tf + 11);
	const y = 700 + (k ** 2) * 400;
	const smash = useSpring(tf + 11, 8);
	const landed = f >= tf + 11;
	return (
		<>
			<At x={400} y={CY}><Character mood={(v.mood as Mood) ?? (landed ? 'shocked' : 'neutral')} size={440} /></At>
			<FullSvg><line x1={120} y1={1160} x2={960} y2={1160} stroke={INK} strokeWidth={10} strokeLinecap="round" /></FullSvg>
			{!landed && <At x={760} y={y} style={{transform: `translate(-50%,-50%) rotate(${k * 160}deg)`}}><Icon name={String(v.icon ?? 'hot-beverage')} size={150} /></At>}
			{landed && <>
				<At x={760} y={1100} s={smash * 1.3}><Icon name="collision" size={190} /></At>
				{[-1, 1, -0.5, 0.6].map((d, i) => (
					<At key={i} x={760 + d * 120 * smash} y={1110 - Math.sin(smash * Math.PI) * 60 * (i % 2 ? 1 : 0.6)} style={{transform: `translate(-50%,-50%) rotate(${d * 80 * smash}deg)`}}>
						<div style={{width: 26, height: 18, background: '#F4F4F4', border: `4px solid ${INK}`, borderRadius: 4}} />
					</At>
				))}
			</>}
		</>
	);
};

// ── scramble: you try to speak, the words come out jumbled ─────────────────────────────────────
const Scramble: React.FC<P> = ({v}) => {
	const f = useCurrentFrame();
	const text = String(v.text ?? 'HELP!');
	const p = useSpring(2, 10);
	const step = Math.floor(f / 3);
	const pool = (text + '?#@%&').split('');
	const letters = v.clear ? text.split('').map((c) => (c === ' ' ? ' ' : c)) : text.split('').map((c, i) => (c === ' ' ? ' ' : pool[Math.floor(random(`sc${step}-${i}`) * pool.length)]));
	return (
		<>
			<At x={360} y={CY + 80}><Character mood={(v.mood as Mood) ?? 'confused'} size={430} sweat /></At>
			<div style={{position: 'absolute', left: (v.bx as number) ?? (v.clear ? 450 : 560), top: 560, transform: `scale(${p})`, transformOrigin: '10% 100%'}}>
				<div style={{position: 'relative', background: '#fff', border: `8px solid ${INK}`, borderRadius: 40, padding: '18px 40px 26px', boxShadow: `0 8px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: (v.fs as number) ?? (v.clear ? 64 : 96), color: v.clear ? INK : RED, whiteSpace: 'nowrap', minWidth: 330, textAlign: 'center'}}>
					{letters.map((c, i) => <span key={i} style={{display: 'inline-block', transform: v.clear ? undefined : `rotate(${(random(`r${step}-${i}`) - 0.5) * 40}deg) translateY(${(random(`y${step}-${i}`) - 0.5) * 18}px)`}}>{c}</span>)}
					<svg width={70} height={60} style={{position: 'absolute', left: 30, bottom: -52}}><path d="M4 0 L66 0 L8 56 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={8} y={-8} width={56} height={10} fill="#fff" /></svg>
				</div>
			</div>
		</>
	);
};

// ── vessel: blood cells flow through an artery to the brain; a clot stops them ─────────────────
const Vessel: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const x0 = 60, x1 = 800, cy = CY, h = 150, clotX = 470, vel = 7, N = 13;
	const L = x1 - x0 + 160, startX = x0 - 80;
	const tClot = v.clotted ? -400 : cue('clot', NEVER);
	const tPull = cue('pull', NEVER);
	const tRel = Math.min(cue('dissolve', NEVER) + 10, tPull + 14);
	const wrap = (x: number) => startX + ((((x - startX) % L) + L) % L);
	const free = (i: number, t: number) => wrap(startX + i * (L / N) + random(`c${i}`) * 20 + vel * t);
	const blockedAmt = f < tClot ? 0 : f < tRel ? ramp(f, tClot, tClot + 40) : 1 - ramp(f, tRel, tRel + 30);
	// clot
	const clotPop = useSpring(tClot, 9);
	const dissolve = 1 - ramp(f, cue('dissolve', NEVER), cue('dissolve', NEVER) + 24);
	const tubeIn = ramp(f, tPull - 20, tPull), tubeOut = ramp(f, tPull, tPull + 26);
	const tipX = startX - 60 + (clotX - 70 - (startX - 60)) * inOut(tubeIn) - (clotX - 70 - (startX - 160)) * inOut(tubeOut);
	const clotXNow = f >= tPull ? tipX + 70 : clotX;
	const showClot = f >= tClot && dissolve > 0.01 && clotXNow > startX;
	// cells
	const ats = new Array(N).fill(0).map((_, i) => free(i, tClot));
	const up = ats.map((x, i) => [x, i] as const).filter(([x]) => x < clotX).sort((a, b) => b[0] - a[0]).map(([, i]) => i);
	const cells = new Array(N).fill(0).map((_, i) => {
		if (f < tClot) return free(i, f);
		const rank = up.indexOf(i);
		if (rank >= 0) {
			const slot = clotX - 74 - rank * 50;
			const held = Math.min(ats[i] + vel * (Math.min(f, tRel) - tClot), slot);
			return f < tRel ? held : wrap(held + vel * (f - tRel));
		}
		const x = ats[i] + vel * (f - tClot);
		if (f < tRel) return x;
		return wrap(startX - (i % 4) * 60 + vel * (f - tRel));
	});
	const downColor = interpolate(blockedAmt, [0, 1], [0, 1]);
	return (
		<>
			<FullSvg>
				<defs><clipPath id="vin"><rect x={x0} y={cy - h / 2} width={x1 - x0} height={h} rx={h / 2} /></clipPath></defs>
				<rect x={x0} y={cy - h / 2} width={x1 - x0} height={h} rx={h / 2} fill="#FFD9DD" />
				<rect x={clotX} y={cy - h / 2} width={x1 - clotX} height={h} fill="#DADAE6" opacity={downColor} clipPath="url(#vin)" />
				<g clipPath="url(#vin)">
					{cells.map((x, i) => <Cell key={i} x={x} y={cy + (random(`cy${i}`) - 0.5) * 60} />)}
					{f >= tPull - 20 && <>
						<line x1={startX - 200} y1={cy} x2={tipX} y2={cy} stroke="#4A4F6A" strokeWidth={14} strokeLinecap="round" />
						<circle cx={tipX} cy={cy} r={12} fill="#2F3348" />
					</>}
					{showClot && <Clot x={clotXNow} y={cy} s={clotPop} r={dissolve} />}
				</g>
				<rect x={x0} y={cy - h / 2} width={x1 - x0} height={h} rx={h / 2} fill="none" stroke={INK} strokeWidth={10} />
				<line x1={x0 + 60} y1={cy - h / 2 + 18} x2={x1 - 60} y2={cy - h / 2 + 18} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
				{/* flow arrow */}
				<path d={`M${x0 + 70} ${cy + h / 2 + 50} L${x1 - 90} ${cy + h / 2 + 50}`} stroke={blockedAmt > 0.5 ? '#9A9AAE' : RED} strokeWidth={10} strokeLinecap="round" strokeDasharray="22 18" strokeDashoffset={blockedAmt > 0.5 ? 0 : -f * 3} />
				<path d={`M${x1 - 100} ${cy + h / 2 + 32} L${x1 - 70} ${cy + h / 2 + 50} L${x1 - 100} ${cy + h / 2 + 68}`} fill="none" stroke={blockedAmt > 0.5 ? '#9A9AAE' : RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
			</FullSvg>
			<Tag x={x0 + 150} y={cy - h / 2 - 40} text="artery" size={30} />
			<At x={920} y={cy} style={{filter: `grayscale(${blockedAmt})`}}><Icon name="brain" size={200} anim={blockedAmt > 0.5 ? undefined : 'pulse'} /></At>
		</>
	);
};

// ── brain: arteries feed the brain; a clot blocks one and that area goes grey ──────────────────
const Brain: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tClot = v.clotted ? -600 : cue('clot', NEVER);
	const pop = useSpring(tClot, 9);
	const dmg = f < tClot ? 0 : ramp(f, tClot + 6, tClot + 110);
	const S = 600, bx = 540, by = CY - 30; // brain box
	const trunk = `M540 ${by + 330} L540 ${by + 140}`;
	const branches = [`M540 ${by + 140} Q430 ${by + 60} 380 ${by - 40}`, `M540 ${by + 140} Q545 ${by} 530 ${by - 150}`, `M540 ${by + 140} Q650 ${by + 70} 720 ${by - 20}`];
	const flowing = (d: string, i: number, stopped: boolean) => (
		<g key={i}>
			<path d={d} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
			<path d={d} fill="none" stroke={stopped ? interpolateGrey(dmg) : '#E2475A'} strokeWidth={22} strokeLinecap="round" />
			<path d={d} fill="none" stroke="#FFB1BA" strokeWidth={8} strokeLinecap="round" strokeDasharray="12 30" strokeDashoffset={stopped && f >= tClot ? -tClot * 3 : -f * 3} opacity={stopped ? 1 - dmg : 1} />
		</g>
	);
	return (
		<>
			<At x={bx} y={by}><Icon name="brain" size={S} /></At>
			{/* the area fed by the blocked artery dies: grey patch masked to the brain's shape */}
			<div style={{position: 'absolute', left: bx - S / 2, top: by - S / 2, width: S, height: S, WebkitMaskImage: `url(${staticFile('icons/brain.svg')})`, maskImage: `url(${staticFile('icons/brain.svg')})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%'}}>
				<div style={{position: 'absolute', left: 430 - 200 * dmg, top: 230 - 200 * dmg, width: 400 * dmg, height: 400 * dmg, borderRadius: '50%', background: 'rgba(70,70,95,0.6)'}} />
			</div>
			<FullSvg>
				<path d={trunk} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
				<path d={trunk} fill="none" stroke="#E2475A" strokeWidth={22} strokeLinecap="round" />
				<path d={trunk} fill="none" stroke="#FFB1BA" strokeWidth={8} strokeLinecap="round" strokeDasharray="12 30" strokeDashoffset={-f * 3} />
				{branches.map((d, i) => flowing(d, i, i === 2))}
				{f >= tClot && <Clot x={612} y={by + 92} s={pop * 0.75} />}
			</FullSvg>
		</>
	);
};
const interpolateGrey = (k: number) => (k > 0.5 ? '#9A9AAE' : '#E2475A');

// ── cells: brain cells die one by one, with a running counter ──────────────────────────────────
const Cells: React.FC<P> = ({v, dur}) => {
	const f = useCurrentFrame();
	const S = 560, bx = 540, by = CY - 40;
	const cols = 13, rows = 11, gap = S / (cols + 1);
	const count = Number(v.count ?? 2000000);
	const prog = ramp(f, 4, Math.max(8, dur - 6));
	const dots: React.ReactNode[] = [];
	for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
		const i = r * cols + c;
		const dieAt = random(`d${i}`) * 0.95;
		const dead = ramp(prog, dieAt, dieAt + 0.04);
		dots.push(<circle key={i} cx={gap * (c + 1) + (r % 2) * gap / 2 - gap / 4} cy={gap * (r + 1.2)} r={13 * (1 - 0.45 * dead)} fill={dead > 0.5 ? '#8A8AA0' : '#FF7FA8'} stroke={INK} strokeWidth={3} />);
	}
	return (
		<>
			<At x={bx} y={by}><div style={{opacity: 0.35}}><Icon name="brain" size={S} /></div></At>
			<div style={{position: 'absolute', left: bx - S / 2, top: by - S / 2, width: S, height: S, WebkitMaskImage: `url(${staticFile('icons/brain.svg')})`, maskImage: `url(${staticFile('icons/brain.svg')})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%'}}>
				<svg width={S} height={S}>{dots}</svg>
			</div>
			<At x={880} y={590}><Icon name="stopwatch" size={150} anim="shake" /></At>
			<Tag x={540} y={1180} text={`-${Math.round(count * prog).toLocaleString('en-US')} ${String(v.unit ?? 'brain cells')}`} bg={RED} fg="#fff" size={50} />
		</>
	);
};

// ── befast: the stroke warning signs, one letter at a time ─────────────────────────────────────
const BF = [
	{k: 'b', l: 'B', word: 'BALANCE', icon: 'person-walking'},
	{k: 'e', l: 'E', word: 'EYES', icon: 'eye'},
	{k: 'f', l: 'F', word: 'FACE DROOPING', char: 'sick' as Mood},
	{k: 'a', l: 'A', word: 'ARM WEAK', icon: 'flexed-biceps', cross: true},
	{k: 's', l: 'S', word: 'SPEECH SLURRED', icon: 'speaking-head'},
	{k: 't', l: 'T', word: 'TIME: CALL 911', icon: 'telephone-receiver'},
];
const BeFast: React.FC<P> = ({cue}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const show = cue('show', 0);
	const times = BF.map((b) => cue(b.k, NEVER));
	let active = -1;
	times.forEach((t, i) => { if (f >= t) active = i; });
	const T = 135, G = 15, x0 = (W - (6 * T + 5 * G)) / 2 + T / 2;
	const panel = useSpring(active >= 0 ? times[active] : show, 10);
	const a = active >= 0 ? BF[active] : null;
	const idle = useSpring(show + 10, 10);
	return (
		<>
			{BF.map((b, i) => {
				const p = spring({frame: f - show - i * 3, fps, config: {damping: 11, mass: 0.6, stiffness: 170}});
				const lit = f >= times[i];
				const big = i === active ? 1 + 0.15 * spring({frame: f - times[i], fps, config: {damping: 8, mass: 0.5, stiffness: 200}}) : 1;
				const isT = b.k === 't';
				return (
					<At key={b.k} x={x0 + i * (T + G)} y={600} s={p * big}>
						<div style={{width: T, height: T, borderRadius: 24, border: `7px solid ${INK}`, boxShadow: `0 7px 0 ${INK}`, background: lit ? (isT ? RED : YELLOW) : '#fff', color: lit && isT ? '#fff' : INK, fontFamily: FONT, fontWeight: 900, fontSize: 92, lineHeight: `${T - 14}px`, textAlign: 'center'}}>{b.l}</div>
					</At>
				);
			})}
			{a && (
				<>
					<At x={540} y={900} s={panel}>{a.char ? <Character mood={a.char} size={360} /> : <Icon name={a.icon!} size={300} anim={a.k === 't' ? 'shake' : 'pulse'} cross={a.cross} />}</At>
					<Tag x={540} y={1170} text={a.word} bg={a.k === 't' ? RED : '#fff'} fg={a.k === 't' ? '#fff' : INK} size={56} s={panel} />
				</>
			)}
			{!a && <At x={540} y={900} s={idle}><Character mood="worried" size={360} /></At>}
		</>
	);
};

// ── body: a thin tube goes from the leg up to the brain, then pulls the clot out ───────────────
const PATH: [number, number][] = [[588, 1160], [588, 960], [566, 860], [548, 760], [540, 680], [540, 640], [556, 588]];
const segLen = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1]));
const total = segLen.reduce((a, b) => a + b, 0);
const upTo = (k: number): [number, number][] => {
	let left = k * total;
	const out: [number, number][] = [PATH[0]];
	for (let i = 0; i < segLen.length; i++) {
		if (left >= segLen[i]) { out.push(PATH[i + 1]); left -= segLen[i]; continue; }
		const r = left / segLen[i];
		out.push([PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * r, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * r]);
		break;
	}
	return out;
};
const Body: React.FC<P> = ({cue}) => {
	const f = useCurrentFrame();
	const go = cue('go', 6), arrive = Math.max(go + 20, cue('arrive', go + 50)), pull = cue('pull', NEVER);
	const k = inOut(ramp(f, go, arrive)) * (1 - inOut(ramp(f, pull, pull + 36)));
	const pts = upTo(k);
	const tip = pts[pts.length - 1];
	const pulled = f >= pull;
	const clot = pulled ? tip : PATH[PATH.length - 1];
	const line = (p: [number, number][]) => p.map((q) => q.join(',')).join(' ');
	return (
		<>
			<FullSvg>
				{/* body outline */}
				<g fill="#fff" stroke={INK} strokeWidth={9} strokeLinejoin="round">
					<path d="M470 980 L455 1200 L520 1200 L540 1010 L560 1200 L625 1200 L610 980 Z" />
					<path d="M430 700 Q540 660 650 700 L700 900 L660 910 L630 800 L625 990 L455 990 L450 800 L420 910 L380 900 Z" />
					<rect x={515} y={650} width={50} height={50} rx={10} />
					<circle cx={540} cy={570} r={92} />
				</g>
				<polyline points={line(PATH)} fill="none" stroke="#F28B96" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
				{k > 0.001 && <polyline points={line(pts)} fill="none" stroke="#3A3F58" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
				{k > 0.001 && <circle cx={tip[0]} cy={tip[1]} r={11} fill={YELLOW} stroke={INK} strokeWidth={4} />}
				{(!pulled || k > 0.02) && <Clot x={clot[0] + (pulled ? 0 : 6)} y={clot[1] - (pulled ? 0 : 8)} s={0.42} />}
			</FullSvg>
			<At x={540} y={545}><div style={{opacity: 0.9}}><Icon name="brain" size={120} /></div></At>
			<Tag x={760} y={1150} text="leg" size={30} />
			<Tag x={760} y={520} text="brain" size={30} />
		</>
	);
};

// ── window: the drug only works within N hours ─────────────────────────────────────────────────
const Window: React.FC<P> = ({v, dur}) => {
	const f = useCurrentFrame();
	const hours = Number(v.hours ?? 4.5), max = Number(v.max ?? 8);
	const x0 = 110, w = 860, y = 900, h = 80;
	const gx = x0 + (w * hours) / max;
	const p = ramp(f, 6, Math.max(12, dur - 4));
	const mx = x0 + w * p;
	const late = mx > gx;
	const lateP = useSpring(Math.round(6 + ((hours / max) * (Math.max(12, dur - 4) - 6))), 9);
	return (
		<>
			<FullSvg>
				<rect x={x0} y={y - h / 2} width={gx - x0} height={h} rx={20} fill="#BDF0CF" />
				<rect x={gx} y={y - h / 2} width={x0 + w - gx} height={h} rx={20} fill="#FFC2C8" />
				<rect x={x0} y={y - h / 2} width={Math.min(mx, gx) - x0} height={h} rx={20} fill={GREEN} />
				{late && <rect x={gx} y={y - h / 2} width={mx - gx} height={h} fill={RED} />}
				<rect x={x0} y={y - h / 2} width={w} height={h} rx={20} fill="none" stroke={INK} strokeWidth={9} />
				<line x1={gx} y1={y - h / 2 - 30} x2={gx} y2={y + h / 2 + 30} stroke={INK} strokeWidth={9} strokeLinecap="round" />
			</FullSvg>
			<Tag x={(x0 + gx) / 2} y={y - 110} text="it works" bg={GREEN} fg="#fff" size={40} />
			{late && <Tag x={(gx + x0 + w) / 2} y={y - 110} text="too late" bg={RED} fg="#fff" size={40} s={lateP} />}
			<At x={mx} y={y - 10}><Icon name="syringe" size={150} cross={late} /></At>
			<Tag x={x0 + 20} y={y + 110} text="0h" size={34} />
			<Tag x={gx} y={y + 110} text={`${hours}h`} bg={YELLOW} size={44} />
			<Tag x={x0 + w - 20} y={y + 110} text={`${max}h`} size={34} />
		</>
	);
};

// ── months: calendar flips, recovery bar creeps up ─────────────────────────────────────────────
const Months: React.FC<P> = ({v, dur}) => {
	const f = useCurrentFrame();
	const n = Number(v.months ?? 6);
	const p = ramp(f, 4, Math.max(10, dur - 6));
	const m = Math.min(n, 1 + Math.floor(p * n));
	const per = (Math.max(10, dur - 6) - 4) / n;
	const flip = ramp(f, 4 + (m - 1) * per, 4 + (m - 1) * per + 6);
	const rec = Number(v.to ?? 0.6) * p;
	return (
		<>
			<At x={540} y={CY - 60} style={{perspective: 900}}>
				<div style={{width: 400, height: 380, background: '#fff', border: `9px solid ${INK}`, borderRadius: 30, boxShadow: `0 10px 0 ${INK}`, overflow: 'hidden', transform: `rotateX(${(1 - flip) * 80}deg)`, transformOrigin: '50% 0%'}}>
					<div style={{background: RED, height: 100, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 52, textAlign: 'center', lineHeight: '96px'}}>MONTH</div>
					<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 200, color: INK, textAlign: 'center', lineHeight: '270px'}}>{m}</div>
				</div>
			</At>
			<FullSvg>
				<rect x={190} y={1080} width={700} height={56} rx={28} fill="#fff" stroke={INK} strokeWidth={8} />
				<rect x={198} y={1088} width={Math.max(0, 684 * rec)} height={40} rx={20} fill={GREEN} />
			</FullSvg>
			<Tag x={540} y={1190} text="recovery" size={38} />
		</>
	);
};

// ── aura: a shimmering zigzag arc grows in your vision (migraine aura / "fortification spectrum") ──
const Aura: React.FC<P> = ({v, dur}) => {
	const f = useCurrentFrame();
	const grow = ramp(f, 2, Math.max(10, dur));
	const r = 100 + 90 * grow, cx = 560, cy = CY - 190; // stays clear of the clock even with the 1.12 stage scale
	const teeth = 13, amp = 38;
	const flick = 0.65 + 0.35 * (random(`fl${Math.floor(f / 2)}`) > 0.3 ? 1 : 0.2);
	const pts: string[] = [];
	for (let i = 0; i <= teeth * 2; i++) {
		const a = ((-110 + (240 * i) / (teeth * 2)) * Math.PI) / 180;
		const rr = r + (i % 2 ? amp : -amp);
		pts.push(`${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`);
	}
	const cols = ['#FF4D6D', '#FFD23F', '#3DBE6B', '#3D8BFD', '#B06CFF'];
	const shift = Math.floor(f / 3);
	return (
		<>
			<At x={540} y={CY + 250}><Character mood={(v.mood as Mood) ?? 'confused'} size={340} /></At>
			<FullSvg>
				{/* the blind spot inside the arc */}
				<circle cx={cx} cy={cy} r={r - 40} fill="#fff" opacity={0.35 + 0.1 * Math.sin(f / 3)} />
				<g opacity={flick}>
					<polyline points={pts.join(' ')} fill="none" stroke={INK} strokeWidth={24} strokeLinejoin="miter" strokeMiterlimit={10} />
					<polyline points={pts.join(' ')} fill="none" stroke="#fff" strokeWidth={13} strokeLinejoin="miter" strokeMiterlimit={10} />
					{cols.map((c, i) => (
						<polyline key={i} points={pts.join(' ')} fill="none" stroke={cols[(i + shift) % cols.length]} strokeWidth={13} strokeLinejoin="miter" strokeMiterlimit={10}
							strokeDasharray="70 280" strokeDashoffset={-i * 70 - f * 9} />
					))}
				</g>
			</FullSvg>
		</>
	);
};

// ── ripple: a slow electrical wave spreads across the brain (cortical spreading depression) ────────
const Ripple: React.FC<P> = ({v, dur}) => {
	const f = useCurrentFrame();
	const S = 620, bx = 540, by = CY - 20;
	const p = ramp(f, 4, Math.max(14, dur));
	const R = v.rings ? 660 : 40 + 620 * p; // wave front radius, starting at the back of the brain
	const ox = S * 0.86, oy = S * 0.5;
	return (
		<>
			<At x={bx} y={by}><Icon name="brain" size={S} /></At>
			<div style={{position: 'absolute', left: bx - S / 2, top: by - S / 2, width: S, height: S, WebkitMaskImage: `url(${staticFile('icons/brain.svg')})`, maskImage: `url(${staticFile('icons/brain.svg')})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%'}}>
				<svg width={S} height={S}>
					{/* behind the wave the cells go quiet (grey-blue) */}
					<circle cx={ox} cy={oy} r={Math.max(0, R - 50)} fill="rgba(70,90,150,0.45)" />
					{/* the wave front itself */}
					<circle cx={ox} cy={oy} r={R} fill="none" stroke={YELLOW} strokeWidth={38} opacity={0.95} />
					<circle cx={ox} cy={oy} r={R} fill="none" stroke="#fff" strokeWidth={10} opacity={0.8} />
					<circle cx={ox} cy={oy} r={Math.max(0, R - 90)} fill="none" stroke={YELLOW} strokeWidth={10} opacity={0.5} />
					{/* rings: pond-style ripples rolling out again and again */}
					{v.rings ? [0, 1, 2, 3].map((k) => {
						const q = ((f + k * 14) % 56) / 56;
						return <g key={k}><circle cx={ox} cy={oy} r={40 + q * 620} fill="none" stroke={YELLOW} strokeWidth={26 * (1 - q) + 6} opacity={1 - q * 0.8} /><circle cx={ox} cy={oy} r={40 + q * 620} fill="none" stroke="#fff" strokeWidth={8 * (1 - q) + 2} opacity={1 - q} /></g>;
					}) : null}
				</svg>
			</div>
			<FullSvg>
				<path d={`M${bx + 330} ${by + 230} Q${bx + 200} ${by + 300} ${bx + 40} ${by + 260}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeDasharray="20 16" strokeDashoffset={-f * 2} />
				<path d={`M${bx + 70} ${by + 236} L${bx + 34} ${by + 260} L${bx + 72} ${by + 284}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
			</FullSvg>
			<Tag x={bx + 250} y={by + 330} text="slow wave" bg={YELLOW} size={36} />
		</>
	);
};

// ── throb: pain pulses on ONE side of the head, like a heartbeat ───────────────────────────────────
const Throb: React.FC<P> = ({v}) => {
	const f = useCurrentFrame();
	const beat = Math.max(0, Math.sin(f / 4.2)) ** 6;
	const hx = 540, hy = CY - 40; // head centre of a 460px character at the stage centre
	return (
		<>
			<At x={540 + Math.sin(f * 2.1) * 7 * beat} y={CY}><Character mood={(v.mood as Mood) ?? 'pain'} size={460} sweat /></At>
			<FullSvg>
				<defs><radialGradient id="thr"><stop offset="0%" stopColor={RED} stopOpacity={0.85} /><stop offset="100%" stopColor={RED} stopOpacity={0} /></radialGradient></defs>
				<circle cx={hx - 95} cy={hy - 40} r={150 + beat * 40} fill="url(#thr)" opacity={0.45 + beat * 0.55} />
				{[0, 1, 2].map((i) => {
					const rr = 170 + i * 45 + beat * 25;
					return <path key={i} d={`M${hx - 95 - rr * 0.5} ${hy - 40 - rr * 0.87} A${rr} ${rr} 0 0 0 ${hx - 95 - rr * 0.5} ${hy - 40 + rr * 0.87}`} fill="none" stroke={RED} strokeWidth={12 - i * 3} strokeLinecap="round" opacity={(0.9 - i * 0.25) * (0.4 + beat * 0.6)} />;
				})}
			</FullSvg>
			<Tag x={250} y={CY + 290} text="one side" bg={RED} fg="#fff" size={40} rot={-4} />
		</>
	);
};

// ── nerve: a big nerve in the head fires pain signals nonstop, like an alarm ───────────────────────
const NERVE = ['M650 790 Q600 720 520 690', 'M650 790 Q590 800 500 800', 'M650 790 Q610 860 540 900'];
const Nerve: React.FC<P> = ({v}) => {
	const f = useCurrentFrame();
	const flash = Math.floor(f / 6) % 2 === 0;
	return (
		<>
			<At x={540} y={CY + 40}><Character mood={(v.mood as Mood) ?? 'pain'} size={460} /></At>
			<FullSvg>
				{/* trunk going back toward the brainstem */}
				<path d="M650 790 Q700 760 720 700" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
				<path d="M650 790 Q700 760 720 700" fill="none" stroke={YELLOW} strokeWidth={10} strokeLinecap="round" />
				{NERVE.map((d, i) => (
					<g key={i}>
						<path d={d} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
						<path d={d} fill="none" stroke={YELLOW} strokeWidth={9} strokeLinecap="round" />
						<path d={d} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeDasharray="14 46" strokeDashoffset={f * 7 + i * 20} />
					</g>
				))}
				<circle cx={650} cy={790} r={22} fill={YELLOW} stroke={INK} strokeWidth={6} />
				{/* alarm glow */}
				<circle cx={840} cy={560} r={flash ? 120 : 80} fill={RED} opacity={flash ? 0.35 : 0.15} />
			</FullSvg>
			<At x={840} y={560}><Icon name="police-car-light" size={170} anim="shake" /></At>
			<Tag x={330} y={1180} text="pain signals" bg={YELLOW} size={38} rot={-3} />
		</>
	);
};

// ── range: how long an attack can last, from a few hours up to days ────────────────────────────────
const Range: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const lo = Number(v.min ?? 4), hi = Number(v.max ?? 72);
	const x0 = 110, w = 860, y = 900, h = 80;
	const tMin = cue('min', 6), tMax = cue('max', tMin + 30);
	const k = f < tMax ? ramp(f, 2, tMin + 4) * (lo / hi) : lo / hi + (1 - lo / hi) * inOut(ramp(f, tMax, tMax + 24));
	const pMin = useSpring(tMin, 9), pMax = useSpring(tMax, 9);
	const mx = x0 + w * k;
	return (
		<>
			<FullSvg>
				<rect x={x0} y={y - h / 2} width={w} height={h} rx={20} fill="#fff" />
				<rect x={x0} y={y - h / 2} width={Math.max(0, mx - x0)} height={h} rx={20} fill={RED} />
				<rect x={x0} y={y - h / 2} width={w} height={h} rx={20} fill="none" stroke={INK} strokeWidth={9} />
				{!!v.unit && Array.from({length: hi - 1}, (_, i) => <g key={`u${i}`}><line x1={x0 + (w * (i + 1)) / hi} y1={y - h / 2} x2={x0 + (w * (i + 1)) / hi} y2={y + h / 2} stroke={INK} strokeWidth={4} opacity={0.35} /></g>)}
				{!!v.unit && Array.from({length: hi}, (_, i) => <text key={`n${i}`} x={x0 + (w * (i + 0.5)) / hi} y={y + h / 2 + 34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={INK} opacity={0.5}>{i + 1}</text>)}
				{!v.unit && [1, 2].map((d) => <line key={d} x1={x0 + (w * d * 24) / hi} y1={y - h / 2} x2={x0 + (w * d * 24) / hi} y2={y + h / 2} stroke={INK} strokeWidth={5} opacity={0.4} />)}
			</FullSvg>
			<At x={mx} y={y - 140}><Icon name={(v.icon as string) ?? 'hourglass-done'} size={150} anim="pulse" /></At>
			{f >= tMin && <Tag x={x0 + (w * lo) / hi + 60} y={y + 110} text={v.unit ? `${lo} ${v.unit}` : `${lo} hours`} bg={YELLOW} size={v.unit ? 56 : 44} s={pMin} rot={-3} />}
			{f >= tMax && <Tag x={x0 + w - (v.unit ? 170 : 110)} y={y + 110} text={v.unit ? `${hi} ${v.unit}` : `${hi / 24} days`} bg={RED} fg="#fff" size={v.unit ? 66 : 52} s={pMax} rot={3} />}
		</>
	);
};

// ── compare: two groups side by side with growing bars (e.g. women vs men) ─────────────────────────
type Side = {icon: string; label: string; value: number; text?: string};
const Compare: React.FC<P> = ({v, dur}) => {
	const a = v.a as Side, b = v.b as Side;
	const f = useCurrentFrame();
	const p = inOut(ramp(f, 6, Math.min(dur - 4, 40)));
	const top = Math.max(a.value, b.value), base = 1180, H = 380;
	const col = (s: Side, x: number, c: string, i: number) => {
		const hh = (H * s.value * p) / top;
		return (
			<React.Fragment key={i}>
				<FullSvg><rect x={x - 90} y={base - hh} width={180} height={hh} rx={18} fill={c} stroke={INK} strokeWidth={8} /></FullSvg>
				<At x={x} y={base - hh - 110}><Icon name={s.icon} size={170} /></At>
				<Tag x={x} y={base + 60} text={s.label} size={38} />
				{p > 0.6 && <Tag x={x} y={base - hh / 2} text={s.text ?? `${s.value}%`} bg="#fff" size={44} />}
			</React.Fragment>
		);
	};
	// opt board (017): the chart sits on a hospital whiteboard (grid, marker tray, magnets) instead of the bare gradient
	const board = v.board ? <FullSvg>
		<Frame id="cmpb" fill="#FFFFFF">
			{Array.from({length: 18}, (_, i) => <line key={`gx${i}`} x1={PX0 + i * 50} y1={PY0} x2={PX0 + i * 50} y2={PY1} stroke="#E4ECF7" strokeWidth={3} />)}
			{Array.from({length: 18}, (_, i) => <line key={`gy${i}`} x1={PX0} y1={PY0 + i * 50} x2={PX1} y2={PY0 + i * 50} stroke="#E4ECF7" strokeWidth={3} />)}
			<line x1={PX0 + 60} y1={base} x2={PX1 - 60} y2={base} stroke={INK} strokeWidth={6} />
			<text x={540} y={PY0 + 90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#3D8BFD">{(v.boardTitle as string) ?? 'TIME TO SEE A DOCTOR'}</text>
			<rect x={PX0 + 200} y={PY1 - 30} width={460} height={22} rx={8} fill="#C9D3E6" stroke={INK} strokeWidth={4} />
			<rect x={PX0 + 260} y={PY1 - 44} width={70} height={16} rx={6} fill={RED} /><rect x={PX0 + 360} y={PY1 - 44} width={70} height={16} rx={6} fill="#3D8BFD" />
		</Frame>
		{[[PX0 + 40, PY0 + 40], [PX1 - 40, PY0 + 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={i ? '#3D8BFD' : RED} stroke={INK} strokeWidth={4} />)}
	</FullSvg> : null;
	return <>{board}{col(a, 340, RED, 0)}{col(b, 740, BLUE, 1)}</>;
};

// ════ 004 scoliosis ════════════════════════════════════════════════════════════════════════════════
const BONE = '#FBF7EE';
const SKIN_B = '#F6C7A0';
const HAIR_B = '#6B3B1E';
const STEEL = '#9AA4B8';

/** Rigid plastic back brace (front view), centred on (x, y), `w` wide. */
const BraceShape: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
	const s = w / 220;
	return (
		<g transform={`translate(${x - 110 * s} ${y - 150 * s}) scale(${s})`}>
			<path d="M20 290 L10 70 Q14 18 70 12 L150 12 Q206 18 210 70 L200 290 Q110 306 20 290 Z" fill="#F4F7FF" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
			<path d="M110 20 L110 294" stroke="#D5DBEA" strokeWidth={8} />
			{[80, 160, 240].map((yy) => (
				<g key={yy}>
					<rect x={8} y={yy - 12} width={204} height={24} rx={8} fill={BLUE} stroke={INK} strokeWidth={6} />
					<circle cx={182} cy={yy} r={9} fill="#C9CED9" stroke={INK} strokeWidth={4} />
				</g>
			))}
		</g>
	);
};

// ── spine: a stack of vertebrae that bends into an S, twists, gets braced, then straightened with rods + screws ──
//   cues: bend (straight -> S), twist (vertebrae rotate), straighten (S -> almost straight), rods (2 rods draw in), screws (pop in)
//   opts: start ('straight' | 's', default 'straight'), twisted, brace (brace drawn beside the spine), rods, screws (already shown)
const Spine: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const N = 13, top = 560, gap = 44, AMP = 95;
	const startS = v.start === 's';
	const tBend = cue('bend'), tTwist = cue('twist'), tStr = cue('straighten'), tRods = cue('rods'), tScrews = cue('screws');
	let amp = startS ? AMP : AMP * inOut(ramp(f, tBend, tBend + 22));
	amp = amp - (amp - 22) * inOut(ramp(f, tStr, tStr + 22));
	const tw = v.twisted ? 1 : inOut(ramp(f, tTwist, tTwist + 20));
	const rods = v.rods ? 1 : ramp(f, tRods, tRods + 20);
	const braceX = v.brace ? 800 : 0;
	const cx = v.brace ? 400 : 540;
	const pts = Array.from({length: N}, (_, i) => {
		const u = i / (N - 1);
		const x = cx + amp * Math.sin(u * Math.PI * 2);
		const slope = (amp * Math.PI * 2 * Math.cos(u * Math.PI * 2)) / ((N - 1) * gap);
		return {x, y: top + i * gap, rot: (-Math.atan(slope) * 180) / Math.PI * 0.3, ph: Math.sin(u * Math.PI * 2 + f / 14)};
	});
	const rodPath = (dx: number) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x + dx} ${p.y}`).join(' ');
	return (
		<FullSvg>
			{pts.map((p, i) => {
				const wf = 1 - 0.38 * tw * Math.abs(p.ph);
				const w = 124 * wf, h = 30;
				return (
					<g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
						<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={BONE} stroke={INK} strokeWidth={7} />
						{tw > 0 && <rect x={-w / 2 + 6 + (p.ph > 0 ? w * 0.5 : 0)} y={-h / 2 + 6} width={w * 0.5 - 12} height={h - 12} rx={6} fill="#D9CFB8" opacity={tw * Math.abs(p.ph)} />}
					</g>
				);
			})}
			{rods > 0 && [-34, 34].map((dx) => (
				<g key={dx}>
					<path d={rodPath(dx)} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - rods)} />
					<path d={rodPath(dx)} fill="none" stroke={STEEL} strokeWidth={11} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - rods)} />
				</g>
			))}
			{(v.screws || f >= tScrews) && pts.filter((_, i) => i % 2 === 0).map((p, k) => {
				const s = v.screws ? 1 : interpolate(f, [tScrews + k * 3, tScrews + k * 3 + 6], [0, 1], CL);
				return [-34, 34].map((dx) => (
					<g key={`${k}${dx}`} transform={`translate(${p.x + dx} ${p.y}) scale(${s})`}>
						<circle r={15} fill="#C9CED9" stroke={INK} strokeWidth={5} />
						<path d="M-8 0 L8 0 M0 -8 L0 8" stroke={INK} strokeWidth={4} strokeLinecap="round" />
					</g>
				));
			})}
			{braceX > 0 && <BraceShape x={braceX} y={830} w={220} />}
		</FullSvg>
	);
};

// ── brace: the back brace on its own, big (worn up to 23 h a day). opts: moon (a moon appears = even at night) ──
const Brace: React.FC<P> = ({v, cue}) => {
	const pm = useSpring(cue('moon', v.moon ? 4 : NEVER), 10);
	return (
		<>
			<FullSvg><BraceShape x={540} y={CY} w={300} /></FullSvg>
			{pm > 0.01 && <At x={790} y={600} s={pm}><Icon name="crescent-moon" size={150} anim="float" /></At>}
		</>
	);
};

// ── back: the body seen from behind with the S-shaped spine. cues: shoulder (one shoulder rises), hip (one hip juts out) ──
//   opts: shoulder, hip (already shown)
const Back: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const sh = v.shoulder ? 1 : inOut(ramp(f, cue('shoulder'), cue('shoulder') + 14));
	const hp = v.hip ? 1 : inOut(ramp(f, cue('hip'), cue('hip') + 14));
	const r = 46 * sh, h = 48 * hp;
	const body = `M495 640 Q430 646 382 ${672 - r} Q352 ${690 - r} 356 ${730 - r} L404 880 Q${398 - h} ${960} ${400 - h * 0.6} 1010 L410 1075 L670 1075 L680 1010 Q682 950 676 880 L724 730 Q728 690 698 672 Q650 646 585 640 Z`;
	return (
		<FullSvg>
			<path d={body} fill={SKIN_B} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
			<path d="M540 690 Q590 770 540 850 Q490 930 540 1030" fill="none" stroke="#C98B62" strokeWidth={9} strokeLinecap="round" />
			<circle cx={540} cy={585} r={66} fill={HAIR_B} stroke={INK} strokeWidth={9} />
			<path d="M500 560 q14 -12 28 -2 M548 548 q14 -12 28 -2 M520 600 q14 -12 28 -2" fill="none" stroke="#4A2612" strokeWidth={6} strokeLinecap="round" />
			<path d="M352 760 Q318 850 336 930" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
		</FullSvg>
	);
};

// ── bend: Adams forward bend test, seen from the side. cue: hump (a rib hump rises on one side of the back). opts: hump ──
const Bend: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const sp = useSpring(cue('hump'), 9);
	const k = v.hump ? 1 : sp;
	return (
		<FullSvg>
			{[400, 446].map((x) => <path key={x} d={`M${x} 830 L${x - 6} 1070`} stroke={INK} strokeWidth={22} strokeLinecap="round" />)}
			{[700, 734].map((x) => <path key={x} d={`M${x} 830 L${x + 4} ${1010 + Math.sin(f / 12 + x) * 6}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />)}
			<rect x={370} y={750} width={400} height={88} rx={40} fill={SKIN_B} stroke={INK} strokeWidth={9} />
			{k > 0.01 && (
				<g>
					<ellipse cx={560} cy={754} rx={120} ry={62 * k} fill={SKIN_B} stroke={INK} strokeWidth={9} />
					<rect x={436} y={758} width={248} height={70} fill={SKIN_B} />
				</g>
			)}
			<circle cx={820} cy={800} r={56} fill={HAIR_B} stroke={INK} strokeWidth={9} />
		</FullSvg>
	);
};

// ── group: several people on stage (the mascot + classmates / a queue). opts: chars [{x, y, size, mood, shirt, lean, show, pain, zap}]
//   show = cue name for when this person pops in; pain = cue name that switches them to the 'pain' face; zap = cue for a bolt on them
type GChar = {x: number; y?: number; size?: number; mood?: Mood; shirt?: string; lean?: number; show?: string; pain?: string; zap?: string};
const GroupChar: React.FC<{c: GChar; cue: P['cue']}> = ({c, cue}) => {
	const f = useCurrentFrame();
	const tShow = c.show ? cue(c.show) : 0;
	const s = useSpring(tShow, 10);
	const tPain = c.pain ? cue(c.pain) : NEVER, tZap = c.zap ? cue(c.zap) : NEVER;
	const zs = useSpring(tZap, 9);
	const mood: Mood = f >= tPain ? 'pain' : c.mood ?? 'neutral';
	const size = c.size ?? 300;
	return (
		<>
			<At x={c.x} y={c.y ?? CY} s={s} style={{transform: `translate(-50%,-50%) scale(${s}) rotate(${c.lean ?? 0}deg) ${f >= tPain && f < tPain + 12 ? `translateX(${Math.sin(f * 2.4) * 8}px)` : ''}`, transformOrigin: '50% 90%'}}>
				<Character mood={mood} size={size} shirt={c.shirt} />
			</At>
			{zs > 0.01 && <At x={c.x + size * 0.42} y={(c.y ?? CY) + size * 0.25} s={zs}><Icon name="high-voltage" size={size * 0.42} anim="shake" /></At>}
		</>
	);
};
const Group: React.FC<P> = ({v, cue}) => <>{((v.chars as GChar[]) ?? []).map((c, i) => <GroupChar key={i} c={c} cue={cue} />)}</>;

// ── angle: a protractor; the curve's angle needle climbs and passes the 45° surgery line. cue: pass. opts: deg (final, default 52) ──
const Angle: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const fin = Number(v.deg ?? 52), tPass = cue('pass', 30);
	const deg = f < tPass ? 38 * inOut(ramp(f, 2, Math.min(tPass, 24))) : 38 + (fin - 38) * inOut(ramp(f, tPass, tPass + 14));
	const cx = 540, cy = 1010, R = 330;
	const pt = (d: number, r: number) => [cx + r * Math.cos((d * Math.PI) / 180), cy - r * Math.sin((d * Math.PI) / 180)];
	const [nx, ny] = pt(deg, R - 30);
	const [mx, my] = pt(45, R + 10);
	const [lx, ly] = pt(45, R + 70);
	const over = deg > 45;
	return (
		<>
			<FullSvg>
				<path d={`M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} Z`} fill="#FFF3D6" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
				<path d={`M${cx} ${cy} L${pt(45, R)[0]} ${pt(45, R)[1]} A${R} ${R} 0 0 0 ${cx - R} ${cy} Z`} fill={RED} opacity={over ? 0.22 : 0.1} />
				{Array.from({length: 13}, (_, i) => i * 15).map((d) => {
					const [a, b] = pt(d, R), [c2, d2] = pt(d, R - (d % 45 ? 26 : 46));
					return <line key={d} x1={a} y1={b} x2={c2} y2={d2} stroke={INK} strokeWidth={d % 45 ? 5 : 8} />;
				})}
				<line x1={cx} y1={cy} x2={mx} y2={my} stroke={RED} strokeWidth={8} strokeDasharray="18 14" />
				<line x1={cx} y1={cy} x2={nx} y2={ny} stroke={INK} strokeWidth={22} strokeLinecap="round" />
				<line x1={cx} y1={cy} x2={nx} y2={ny} stroke={over ? RED : '#fff'} strokeWidth={10} strokeLinecap="round" />
				<circle cx={cx} cy={cy} r={26} fill={INK} />
			</FullSvg>
			<Tag x={lx} y={ly} text="45°" bg={RED} fg="#fff" size={44} rot={-6} />
			<Tag x={cx} y={cy + 70} text={`${Math.round(deg)}°`} bg={over ? RED : '#fff'} fg={over ? '#fff' : INK} size={48} />
		</>
	);
};

// ── ruler: the mascot next to a height ruler; at the cue he grows a little (height gained after surgery). cue: grow ──
const Ruler: React.FC<P> = ({cue}) => {
	const f = useCurrentFrame();
	const g = inOut(ramp(f, cue('grow', 20), cue('grow', 20) + 18)) * 40;
	const top = 610 - g;
	return (
		<>
			<At x={400} y={CY + 30 - g}><Character mood={g > 20 ? 'happy' : 'neutral'} size={360} /></At>
			<FullSvg>
				<rect x={700} y={500} width={96} height={580} rx={10} fill={YELLOW} stroke={INK} strokeWidth={9} />
				{Array.from({length: 23}, (_, i) => <line key={i} x1={700} y1={530 + i * 24} x2={700 + (i % 4 ? 26 : 50)} y2={530 + i * 24} stroke={INK} strokeWidth={5} />)}
				<path d={`M830 ${top} l40 -26 l0 52 Z`} fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
				<line x1={560} y1={top} x2={700} y2={top} stroke={RED} strokeWidth={6} strokeDasharray="14 10" />
			</FullSvg>
		</>
	);
};

// ── skin: the skin barrier as a brick wall (bricks = cells, mortar = the lipid "glue"). Water drops sit under it, germs above.
//    Healthy: germs bounce off, water stays, green check. Faulty: cracks open in the mortar, water escapes up, germs/irritants
//    slip in, then the immune system overreacts (red glow + zaps). cues: gaps, water, germs, immune. opts: faulty (005) ──
const BRICK = {w: 120, h: 52, m: 10, x0: 200, x1: 880, y0: 740, rows: 5};
const CRACKS = [395, 655];
const Skin: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const faulty = !!v.faulty;
	const gapOpen = faulty ? (v.cues?.gaps ? ramp(f, cue('gaps'), cue('gaps') + 14) : 1) : 0;
	const wTop = BRICK.y0, wBot = BRICK.y0 + BRICK.rows * (BRICK.h + BRICK.m);
	const water = ramp(f, cue('water', NEVER), cue('water', NEVER) + 30);
	const germT = f - cue('germs', NEVER);
	const immune = ramp(f, cue('immune', NEVER), cue('immune', NEVER) + 8);
	const bricks: React.ReactNode[] = [];
	for (let r = 0; r < BRICK.rows; r++) {
		const y = wTop + r * (BRICK.h + BRICK.m);
		const off = r % 2 ? -65 : 0;
		for (let x = BRICK.x0 + off; x < BRICK.x1; x += BRICK.w + BRICK.m) {
			bricks.push(<rect key={`${r}-${x}`} x={x} y={y} width={BRICK.w} height={BRICK.h} rx={6} fill={immune > 0.5 ? '#F08A7A' : '#E9A27A'} stroke={INK} strokeWidth={4} />);
		}
	}
	const crack = (cx: number, k: number) => {
		const pts: string[] = [];
		for (let y = wTop - 4; y <= wBot + 4; y += 31) pts.push(`${cx + ((y / 31) % 2 ? 9 : -9)},${y}`);
		return <polyline key={cx} points={pts.join(' ')} fill="none" stroke="#3A1414" strokeWidth={4 + 16 * k} strokeLinejoin="round" opacity={k} />;
	};
	const germs = [300, 420, 560, 700, 800];
	return (
		<>
			<FullSvg>
				<defs><clipPath id="wallclip"><rect x={BRICK.x0} y={wTop - 6} width={BRICK.x1 - BRICK.x0} height={wBot - wTop + 12} rx={14} /></clipPath></defs>
				{/* inside the body: water reservoir under the wall */}
				<rect x={BRICK.x0} y={wBot + 6} width={BRICK.x1 - BRICK.x0} height={120} rx={18} fill="#BFE3FF" stroke={INK} strokeWidth={6} opacity={1 - 0.5 * (faulty ? water : 0)} />
				<g clipPath="url(#wallclip)">
					<rect x={BRICK.x0} y={wTop - 6} width={BRICK.x1 - BRICK.x0} height={wBot - wTop + 12} fill="#F3EBDD" />
					{bricks}
					{CRACKS.map((cx) => crack(cx, gapOpen))}
				</g>
				<rect x={BRICK.x0} y={wTop - 6} width={BRICK.x1 - BRICK.x0} height={wBot - wTop + 12} rx={14} fill="none" stroke={INK} strokeWidth={8} />
				{immune > 0 && <rect x={BRICK.x0 - 20} y={wTop - 26} width={BRICK.x1 - BRICK.x0 + 40} height={wBot - wTop + 52} rx={30} fill="#FF2E2E" opacity={immune * (0.25 + 0.2 * Math.sin(f / 3))} />}
				{/* water drops: bob in place, or escape up through the cracks when faulty */}
				{[260, 330, 395, 470, 540, 610, 655, 730, 800].map((x, i) => {
					const inCrack = CRACKS.includes(x);
					const rise = faulty && inCrack ? ((water * 60 + f * 0.6 + i * 7) % 60) / 60 : 0;
					const y = faulty && inCrack && water > 0 ? wBot + 50 - rise * (wBot - wTop + 160) : wBot + 66 + Math.sin(f / 8 + i) * 6;
					const op = faulty && inCrack && water > 0 ? 1 - rise ** 2 : faulty ? 1 - 0.6 * water : 1;
					return <path key={i} transform={`translate(${x} ${y})`} d="M0 -26 Q18 0 14 10 Q0 28 -14 10 Q-18 0 0 -26 Z" fill="#3D8BFD" stroke={INK} strokeWidth={4} opacity={op} />;
				})}
			</FullSvg>
			{/* germs / irritants above: bounce off a healthy wall, slip in through the cracks of a faulty one */}
			{germs.map((x, i) => {
				const tt = germT - i * 4;
				const gx = faulty ? CRACKS[i % 2] + (i - 2) * 4 : x;
				let y = 600 + Math.sin(f / 9 + i) * 10;
				if (tt > 0) {
					if (faulty) y = Math.min(600 + tt * 9, wTop + 60 + i * 40);
					else { const p = Math.min(1, tt / 12); y = 600 + 110 * p - (tt > 12 ? Math.min(140, (tt - 12) * 9) : 0); }
				}
				const xx = tt > 0 && faulty ? interpolate(Math.min(1, tt / 12), [0, 1], [x, gx]) : x;
				return <At key={i} x={xx} y={y}><Icon name="microbe" size={76} anim="pulse" /></At>;
			})}
			{!faulty && germT > 22 && <At x={900} y={640} s={Math.min(1, (germT - 22) / 6)}><Icon name="check-mark-button" size={110} /></At>}
			{immune > 0 && [[150, 880], [930, 880]].map(([x, y], i) => <At key={i} x={x} y={y} s={immune}><Icon name="high-voltage" size={120} anim="shake" /></At>)}
		</>
	);
};

// ── itch: the itch–scratch cycle. ITCH → SCRATCH → FLARE → back to ITCH, a ball laps the loop faster and faster and each
//    node lights up as it passes. opts: none (005) ──
const Itch: React.FC<P> = () => {
	const f = useCurrentFrame();
	const R = 250, cx = 540, cy = CY;
	const nodes = [{a: -90, label: 'ITCH', icon: 'raised-back-of-hand'}, {a: 30, label: 'SCRATCH', icon: 'collision'}, {a: 150, label: 'FLARE', icon: 'fire'}];
	const ang = -90 + (f * 4 + f * f * 0.035); // speeds up
	const pt = (a: number, r = R) => [cx + Math.cos((a * Math.PI) / 180) * r, cy + Math.sin((a * Math.PI) / 180) * r];
	const [bx, by] = pt(ang);
	const arc = (a0: number, a1: number) => {
		const [x0, y0] = pt(a0 + 22), [x1, y1] = pt(a1 - 22);
		return `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}`;
	};
	return (
		<>
			<FullSvg>
				{[[-90, 30], [30, 150], [150, 270]].map(([a0, a1], i) => {
					const [x1, y1] = pt(a1 - 22);
					const t = ((a1 - 22 + 90) * Math.PI) / 180;
					return (
						<g key={i}>
							<path d={arc(a0, a1)} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
							<path d={arc(a0, a1)} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
							<path transform={`translate(${x1} ${y1}) rotate(${(t * 180) / Math.PI})`} d="M-22 -18 L10 0 L-22 18 Z" fill={INK} />
						</g>
					);
				})}
				<circle cx={bx} cy={by} r={26} fill={RED} stroke={INK} strokeWidth={6} />
			</FullSvg>
			{nodes.map((n, i) => {
				const d = Math.abs(((((ang - n.a) % 360) + 540) % 360) - 180);
				const lit = d < 30 ? 1 : 0;
				const [x, y] = pt(n.a);
				return (
					<React.Fragment key={i}>
						<At x={x} y={y - 20} s={1 + 0.15 * lit}><Icon name={n.icon} size={130} /></At>
						<Tag x={x} y={y + 64} text={n.label} bg={lit ? RED : '#fff'} fg={lit ? '#fff' : INK} size={36} s={1 + 0.1 * lit} />
					</React.Fragment>
				);
			})}
		</>
	);
};

// ── airway: the throat as a soft tube. Air arrows flow down; at `collapse` the walls cave in and the air stops. ──
const Airway: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const closeAt = v.collapsed ? -100 : cue('collapse', NEVER);
	const openAt = cue('open', NEVER);
	const c = inOut(ramp(f, closeAt, closeAt + 16)) * (1 - inOut(ramp(f, openAt, openAt + 16)));
	const T = 560, B = 1120, M = (T + B) / 2;
	const lx = 430 + 220 * c, rx = 650 - 220 * c; // quadratic control points: c = 1 -> walls meet in the middle
	const wall = (side: number) => {
		const outer = side < 0 ? 280 : 800, inner = side < 0 ? 430 : 650, cx = side < 0 ? lx : rx;
		return <path d={`M${outer} ${T} L${inner} ${T} Q${cx} ${M} ${inner} ${B} L${outer} ${B} Z`} fill="#F49A9A" stroke={INK} strokeWidth={9} strokeLinejoin="round" />;
	};
	const blocked = c > 0.6;
	return (
		<>
			<FullSvg>
				{wall(-1)}{wall(1)}
				{/* flesh texture */}
				{[[330, 700], [350, 900], [320, 1040], [750, 680], [730, 880], [760, 1030]].map(([x, y], i) => <path key={i} d={`M${x - 20} ${y} q20 -12 40 0`} fill="none" stroke="#D46A6A" strokeWidth={6} strokeLinecap="round" />)}
				{/* air chevrons */}
				{Array.from({length: 6}, (_, i) => {
					let y = T - 40 + ((f * 7 + i * 100) % 600);
					if (blocked) y = Math.min(y, M - 120 - (i % 3) * 70);
					const col = blocked ? RED : BLUE;
					return <path key={i} transform={`translate(540 ${y}) translate(${blocked ? Math.sin(f * 1.7 + i) * 6 : 0} 0)`} d="M-46 -20 L0 18 L46 -20" fill="none" stroke={col} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={y > B - 30 ? 0 : 1} />;
				})}
				{blocked && <path transform={`translate(540 ${M}) scale(${ramp(f, closeAt + 10, closeAt + 18)})`} d="M-50 -50 L50 50 M50 -50 L-50 50" stroke={RED} strokeWidth={22} strokeLinecap="round" />}
			</FullSvg>
			<Tag x={540} y={T - 70} text={blocked ? 'NO AIR' : 'AIR'} bg={blocked ? RED : '#fff'} fg={blocked ? '#fff' : INK} size={40} />
		</>
	);
};

// ── breath: sleeping mascot over a breathing monitor; snoring wave → flat line → alarm spike → breathing again. ──
const Breath: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const flatAt = v.flat ? -100 : cue('flat', NEVER);
	const joltAt = cue('jolt', NEVER);
	const flat = f >= flatAt && f < joltAt;
	const amp = f < flatAt ? 70 : f < joltAt ? Math.max(0, 70 * (1 - (f - flatAt) / 6)) : 0;
	const after = f - joltAt; // frames since the jolt
	const X0 = 170, X1 = 910, MID = 960;
	const pts: string[] = [];
	for (let x = X0; x <= X1; x += 6) {
		const k = (x - X0) / (X1 - X0);
		let y = MID;
		if (f < joltAt) y = MID + amp * Math.sin(x / 34 - f * 0.35) * (0.8 + 0.4 * random(`n${Math.floor(x / 6)}-${Math.floor(f / 3)}`) * (f < flatAt ? 1 : 0));
		else {
			// a big gasp spike travelling in from the right, then normal breathing behind it
			const front = X1 - after * 30;
			if (x > front) y = MID + 60 * Math.sin(x / 34 - f * 0.35);
			if (Math.abs(x - front) < 30) y = MID - 150 * (1 - Math.abs(x - front) / 30);
		}
		void k;
		pts.push(`${x},${y.toFixed(1)}`);
	}
	const lineCol = flat ? RED : GREEN;
	// stopwatch
	const t10 = cue('t10', NEVER), t60 = cue('t60', NEVER);
	let sec = interpolate(f, [0, Math.max(1, t10)], [0, 10], CL);
	if (f > t60 - 12) sec = interpolate(f, [t60 - 12, t60 + 4], [10, 60], CL);
	const ss = Math.floor(sec);
	const clock = ss >= 60 ? '1:00' : `0:${String(ss).padStart(2, '0')}`;
	return (
		<>
			<At x={540} y={590}><Character mood={f >= joltAt && after < 20 ? 'shocked' : flat ? 'sick' : 'sleepy'} size={330} sweat={flat} /></At>
			<FullSvg>
				<rect x={140} y={800} width={800} height={320} rx={30} fill={INK} stroke={INK} strokeWidth={8} />
				{[0, 1, 2, 3].map((i) => <line key={i} x1={160} y1={850 + i * 75} x2={920} y2={850 + i * 75} stroke="#33364F" strokeWidth={3} />)}
				<polyline points={pts.join(' ')} fill="none" stroke={lineCol} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
				{flat && f % 20 < 12 && <circle cx={890} cy={830} r={14} fill={RED} />}
			</FullSvg>
			<Tag x={300} y={800} text={flat ? 'NOT BREATHING' : 'BREATHING'} bg={flat ? RED : GREEN} fg="#fff" size={32} />
			{!!v.timer && <><At x={820} y={560}><Icon name="stopwatch" size={150} anim={flat ? 'shake' : undefined} /></At><Tag x={820} y={680} text={clock} bg={RED} fg="#fff" size={56} /></>}
			{f >= joltAt && after < 40 && <At x={240} y={560} s={Math.min(1, after / 5)}><Icon name="police-car-light" size={150} anim="shake" /></At>}
		</>
	);
};

// ── events: a one-hour track filling with red ticks (each = breathing stopped) and a counter racing to 30+. opts: n ──
const Events: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const N = Number(v.n ?? 32);
	const shown = v.full ? N : Math.min(N, Math.floor(f / 1.6));
	const stampAt = cue('stamp', NEVER);
	const st = useSpring(stampAt, 9);
	const X0 = 170, X1 = 910, Y0 = 930;
	return (
		<>
			<At x={540} y={600} s={1 + (f % 3 === 0 && shown < N ? 0.03 : 0)}><Character mood={shown % 4 < 2 ? 'sick' : 'sleepy'} size={300} /></At>
			<FullSvg>
				<rect x={X0 - 20} y={Y0 - 90} width={X1 - X0 + 40} height={180} rx={26} fill="#fff" stroke={INK} strokeWidth={8} />
				{Array.from({length: shown}, (_, i) => {
					const x = X0 + ((i + 0.5) / N) * (X1 - X0);
					const h = 50 + 70 * random(`e${i}`);
					return <rect key={i} x={x - 8} y={Y0 + 70 - h} width={16} height={h} rx={5} fill={RED} />;
				})}
			</FullSvg>
			<Tag x={X0 + 60} y={Y0 + 110} text="0 MIN" size={28} />
			<Tag x={X1 - 60} y={Y0 + 110} text="60 MIN" size={28} />
			<Tag x={820} y={600} text={shown >= N ? '30+' : String(shown)} bg={RED} fg="#fff" size={84} rot={-4} />
			{f >= stampAt && <Tag x={540} y={930} text={String(v.stampText ?? 'SEVERE')} bg={RED} fg="#fff" size={120} rot={-8} s={interpolate(st, [0, 1], [2.4, 1])} />}
		</>
	);
};

// ── versus: the textbook patient vs the one who gets missed. ──
type Chip = {icon: string; text: string};
const Versus: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const her = !!v.her;
	const herAt = her ? cue('her', 0) : NEVER;
	const sh = useSpring(herAt, 12);
	const slide = her ? interpolate(sh, [0, 1], [0, 1]) : 0;
	const chipsAt = cue('chips', herAt + 8);
	const chips = (v.chips as Chip[] | undefined) ?? [];
	const manX = interpolate(slide, [0, 1], [540, 280]), manS = interpolate(slide, [0, 1], [1, 0.62]);
	return (
		<>
			<At x={manX} y={CY - 20} s={manS} style={{filter: slide > 0.5 ? 'grayscale(0.6)' : undefined}}>
				<Icon name="old-man" size={360} anim={her ? undefined : 'float'} />
			</At>
			<Tag x={manX} y={CY + 170 * manS + 30} text="the textbook case" size={34 * Math.max(0.8, manS)} />
			{!her && f % 24 < 16 && <At x={760} y={CY - 200}><Icon name="zzz" size={130} /></At>}
			{her && (
				<>
					<At x={interpolate(slide, [0, 1], [1300, 720])} y={CY - 40}><Icon name="woman" size={340} /></At>
					{chips.map((c, i) => {
						const p = useSpring(chipsAt + i * 7, 10);
						return (
							<At key={i} x={720 + (i - 1) * 10} y={CY + 180 + i * 92} s={p}>
								<div style={{display: 'flex', alignItems: 'center', gap: 12, background: '#fff', border: `5px solid ${INK}`, borderRadius: 16, boxShadow: `0 5px 0 ${INK}`, padding: '4px 18px 4px 8px'}}>
									<Icon name={c.icon} size={62} />
									<span style={{fontFamily: FONT, fontWeight: 900, fontSize: 36, color: INK, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{c.text}</span>
								</div>
							</At>
						);
					})}
				</>
			)}
		</>
	);
};


// ════ 007 asthma ═══════════════════════════════════════════════════════════════════════════════════
type Air3 = [number, number, number]; // [muscle squeeze, lining swelling, mucus] each 0..1
/** bronchi: cross-section of an airway. A striped muscle ring squeezes, the pink lining swells, yellow mucus plugs
 *  what is left, until only a straw-sized hole remains. opts: from / to = [muscle, swell, mucus] (0..1), animated
 *  at the start of the beat (or at cue `go`). Tags name each layer as it acts. Reverse it for the rescue inhaler. */
const Bronchi: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const a = (v.from as Air3) ?? [0, 0, 0], b = (v.to as Air3) ?? a;
	const go = cue('go', 4);
	const k = inOut(ramp(f, go, go + 20));
	const [m, sw, mu] = [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k);
	const cx = 540, cy = CY;
	const Ro = 330 - 75 * m;          // outer edge of the muscle ring
	const Rm = Ro - 56;               // inside of the muscle = outside of the lining
	const L = Math.max(40, Rm - 34 - 80 * sw); // open lumen after swelling
	const open = Math.max(16, L * (1 - 0.8 * mu)); // what's left after mucus
	const tight = open < 70;
	const stripes = Array.from({length: 28}, (_, i) => (i / 28) * Math.PI * 2);
	const blobs = Array.from({length: 9}, (_, i) => (i / 9) * Math.PI * 2 + 0.3);
	const squeezing = m > 0.05 && k < 1 ? 1 : 0;
	return (
		<>
			<FullSvg>
				<defs><clipPath id="lumen"><circle cx={cx} cy={cy} r={L} /></clipPath></defs>
				{/* muscle ring */}
				<circle cx={cx} cy={cy} r={Ro + 5} fill={INK} />
				<circle cx={cx} cy={cy} r={Ro - 4} fill="#C9524E" />
				{stripes.map((t, i) => <line key={i} x1={cx + Math.cos(t) * (Rm + 6)} y1={cy + Math.sin(t) * (Rm + 6)} x2={cx + Math.cos(t + 0.06) * (Ro - 10)} y2={cy + Math.sin(t + 0.06) * (Ro - 10)} stroke="#A33A37" strokeWidth={7} strokeLinecap="round" />)}
				{/* lining (swells inward) */}
				<circle cx={cx} cy={cy} r={Rm + 4} fill={INK} />
				<circle cx={cx} cy={cy} r={Rm - 4} fill={sw > 0.3 ? '#F47F86' : '#F6A6A6'} />
				{/* open airway */}
				<circle cx={cx} cy={cy} r={L + 6} fill={INK} />
				<circle cx={cx} cy={cy} r={L} fill="#DDF1FF" />
				{/* mucus creeping in from the walls */}
				<g clipPath="url(#lumen)">
					{blobs.map((t, i) => {
						const r = (L - open) * (0.75 + 0.25 * Math.sin(i * 2.1)) + 4;
						return <circle key={i} cx={cx + Math.cos(t) * L} cy={cy + Math.sin(t) * L} r={r * 1.15} fill="#D6D84B" />;
					})}
					{mu > 0.05 && <circle cx={cx} cy={cy} r={open} fill="#DDF1FF" stroke="#9EA33A" strokeWidth={6} />}
				</g>
				{/* air dots in what's left of the tube */}
				{Array.from({length: tight ? 3 : 8}, (_, i) => {
					const t = f / 9 + i * 2.4;
					const rr = open * 0.6 * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.7)));
					return <circle key={i} cx={cx + Math.cos(t) * rr} cy={cy + Math.sin(t * 1.3) * rr} r={tight ? 7 : 12} fill={tight ? RED : BLUE} />;
				})}
				{/* squeeze arrows while the muscle tightens */}
				{squeezing > 0 && [0, 1, 2, 3].map((i) => {
					const t = (i / 4) * Math.PI * 2 + Math.PI / 4, d = Ro + 70 + Math.sin(f / 2) * 8;
					return <path key={i} transform={`translate(${cx + Math.cos(t) * d} ${cy + Math.sin(t) * d}) rotate(${(t * 180) / Math.PI + 90})`} d="M-34 -16 L0 16 L34 -16" fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />;
				})}
			</FullSvg>
			{m > 0.3 && <Tag x={cx + 250} y={cy - Ro - 30} text="muscle" bg="#C9524E" fg="#fff" rot={4} />}
			{sw > 0.3 && <Tag x={cx - 240} y={cy + Ro + 40} text="swollen lining" bg="#F47F86" rot={-3} />}
			{mu > 0.3 && <Tag x={cx + 230} y={cy + Ro + 40} text="mucus" bg="#D6D84B" rot={3} />}
			{!(m > 0.3) && !(sw > 0.3) && <Tag x={cx} y={cy - Ro - 50} text="your airway" size={40} />}
		</>
	);
};

/** trap: lungs with air flowing IN fine (blue chevrons down); with `out` the air can't get back OUT: red chevrons stall
 *  under a red X and the lungs puff up (air trapping). opts: out */
const Trap: React.FC<P> = ({v}) => {
	const f = useCurrentFrame();
	const out = !!v.out;
	const puff = out ? 1 + 0.16 * inOut(ramp(f, 6, 50)) + 0.02 * Math.sin(f / 3) : 1 + 0.04 * Math.sin(f / 8);
	const cx = 540, top = 430, lungY = CY + 120;
	return (
		<>
			<At x={cx} y={lungY} s={puff}><Icon name="lungs" size={480} /></At>
			<FullSvg>
				<rect x={cx - 34} y={top - 40} width={68} height={lungY - 170 - top + 40} rx={30} fill="#DDF1FF" stroke={INK} strokeWidth={8} />
				{Array.from({length: 3}, (_, i) => {
					if (!out) {
						const y = top + ((f * 6 + i * 70) % 210);
						return <path key={i} transform={`translate(${cx} ${y})`} d="M-26 -12 L0 12 L26 -12" fill="none" stroke={BLUE} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />;
					}
					const y = lungY - 200 - i * 60 + Math.sin(f * 1.4 + i) * 8;
					return <path key={i} transform={`translate(${cx} ${y})`} d="M-26 12 L0 -12 L26 12" fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />;
				})}
				{out && <path transform={`translate(${cx} ${top - 10}) scale(${ramp(f, 8, 16)})`} d="M-46 -46 L46 46 M46 -46 L-46 46" stroke={RED} strokeWidth={22} strokeLinecap="round" />}
			</FullSvg>
			<Tag x={cx + 260} y={top + 20} text={out ? 'air out' : 'air in'} bg={out ? RED : '#5BC27A'} fg="#fff" size={44} rot={out ? -4 : 3} />
		</>
	);
};

// ── memories: a life album being deleted from the newest back; one card can be kept in a vault (008 Alzheimer's) ──
type MemItem = {icon: string; label: string};
const MEM_DEFAULT: MemItem[] = [{icon: 'baby', label: 'baby'}, {icon: 'graduation-cap', label: 'school'}, {icon: 'musical-notes', label: 'your song'}, {icon: 'wedding', label: 'wedding'}, {icon: 'house', label: 'home'}, {icon: 'birthday-cake', label: 'today'}];
const Memories: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const items = (v.items as MemItem[]) ?? MEM_DEFAULT;
	const keep = v.keep as string | undefined;
	const from = (v.from as number) ?? 0;
	const to = Math.min((v.to as number) ?? from, items.filter((it) => it.icon !== keep).length);
	const go = cue('go', 6);
	// deletion order: newest first, skipping the kept card
	const order = items.map((_, i) => i).reverse().filter((i) => items[i].icon !== keep);
	const span = Math.max(1, to - from);
	const gap = Math.max(8, Math.min(18, (dur - go - 16) / span));
	const delAt = (k: number) => (k < from ? -600 : k < to ? go + (k - from) * gap : NEVER);
	const deleted = order.reduce((n, _, k) => n + (f >= delAt(k) ? 1 : 0), 0);
	const pct = Math.round((deleted / items.length) * 100 + (deleted < to ? ramp(f, 0, dur) * 4 : 0));
	const vault = !!v.vault;
	const vk = useSpring(vault ? 4 : NEVER, 10);
	const cols = 3, cw = 230, ch = 270, gx = 265, gy = 315;
	return (
		<>
			{v.bar !== false && (
				<div style={{position: 'absolute', left: 190, top: 470, width: 700}}>
					<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 42, color: '#fff', WebkitTextStroke: `10px ${INK}`, paintOrder: 'stroke', marginBottom: 10, textAlign: 'center'}}>DELETING MEMORIES… {Math.min(99, pct)}%</div>
					<div style={{height: 40, borderRadius: 20, border: `6px solid ${INK}`, background: '#fff', overflow: 'hidden'}}>
						<div style={{width: `${Math.min(100, pct)}%`, height: '100%', background: RED}} />
					</div>
				</div>
			)}
			{items.map((it, i) => {
				const k = order.indexOf(i);
				const t = k < 0 ? NEVER : delAt(k);
				const d = f < t ? 0 : ramp(f, t, t + 14);
				const kept = vault && it.icon === keep;
				const x0 = 540 + ((i % cols) - 1) * gx, y = CY + 90 + (Math.floor(i / cols) - 0.5) * gy;
				// the kept card glides to the centre as it grows, so the 1.35x card never reaches the right rail (judj 2026-12-03)
				const x = vault && it.icon === keep ? x0 + (540 - x0) * vk : x0;
				const s = kept ? 1 + 0.35 * vk : 1 - 0.12 * d;
				const shake = d > 0 && d < 1 ? Math.sin(f * 2.3) * 8 : 0;
				return (
					<div key={i} style={{position: 'absolute', left: x - cw / 2 + shake, top: y - ch / 2, width: cw, height: ch, transform: `scale(${s}) rotate(${((i * 37) % 7) - 3}deg)`, zIndex: kept ? 5 : 1,
						background: d > 0.5 ? '#D9D9E3' : '#fff', border: `${kept ? 10 : 6}px ${d > 0.5 ? 'dashed' : 'solid'} ${kept ? YELLOW : INK}`, borderRadius: 18,
						boxShadow: kept ? `0 0 ${40 + 20 * Math.sin(f / 5)}px ${YELLOW}, 0 8px 0 ${INK}` : `0 8px 0 ${INK}`, opacity: 1 - 0.35 * d}}>
						<div style={{position: 'absolute', left: 25, top: 22, filter: `grayscale(${d}) blur(${d * 6}px)`, opacity: 1 - 0.8 * d}}><Icon name={it.icon} size={180} /></div>
						{d > 0.5 && <div style={{position: 'absolute', left: 0, top: 40, width: cw, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 150, color: '#8A8AA0'}}>?</div>}
						<div style={{position: 'absolute', left: 0, bottom: 14, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 32, color: d > 0.5 ? '#8A8AA0' : INK, textTransform: 'uppercase', textDecoration: d > 0.5 ? 'line-through' : 'none'}}>{it.label}</div>
						{kept && <div style={{position: 'absolute', right: -40, top: -50}}><Icon name="locked" size={110} /></div>}
					</div>
				);
			})}
		</>
	);
};

// ── hippo: the brain with its memory builder (hippocampus) lit up; it flickers and greys out on cue (008) ──
const Hippo: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const S = 520, bx = 540, by = CY - 20;
	const tFail = cue('fail', NEVER);
	const fail = f < tFail ? 0 : ramp(f, tFail, tFail + 24);
	const pulse = 0.5 + 0.5 * Math.sin(f / 4);
	const hx = bx + ((v.hx as number) ?? -10), hy = by + ((v.hy as number) ?? 60);
	const col = fail > 0.5 ? '#9A9AAE' : RED;
	const flick = fail > 0 && fail < 1 && Math.floor(f / 2) % 2 ? 0.25 : 1;
	return (
		<>
			<At x={bx} y={by}><Icon name="brain" size={S} /></At>
			<div style={{position: 'absolute', left: hx - 75, top: hy - 42, width: 150, height: 84, borderRadius: '50%', background: col, border: `7px solid ${INK}`, opacity: flick, boxShadow: fail > 0.5 ? 'none' : `0 0 ${30 + 30 * pulse}px ${RED}`, transform: `rotate(-18deg) scale(${1 + 0.08 * pulse * (1 - fail)})`}} />
			<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><path d={`M${hx} ${hy + 40} L${bx + 40} ${by + 262}`} stroke={INK} strokeWidth={8} strokeLinecap="round" /></svg>
			<Tag x={bx + 40} y={by + 300} text={String(v.label ?? 'memory builder')} bg={fail > 0.5 ? '#9A9AAE' : RED} fg="#fff" size={52} rot={-3} />
		</>
	);
};

// ── storm: the brain's tiny signals (calm sparks), then on cue `storm` they all fire at once: lightning, no flashes (009) ──
const bolt = (seed: string, x0: number, y0: number, len: number) => {
	let x = x0, y = y0, d = `M${x} ${y}`;
	const a = random(seed) * Math.PI * 2;
	for (let i = 0; i < 6; i++) {
		x += Math.cos(a) * (len / 6) + (random(`${seed}x${i}`) - 0.5) * 50;
		y += Math.sin(a) * (len / 6) + (random(`${seed}y${i}`) - 0.5) * 50;
		d += ` L${x.toFixed(0)} ${y.toFixed(0)}`;
	}
	return d;
};
const Storm: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tS = v.on ? -100 : cue('storm', NEVER);
	const on = f >= tS;
	const S = 600, bx = 540, by = CY - 40;
	// seizure safety (WCAG 2.3.1 / Ofcom): no full-screen flashes, and the bolts change at most 3x per second
	const shake = on ? Math.sin(f * 1.3) * 8 : 0;
	const tagPop = useSpring(on ? Math.max(0, tS) : NEVER, 9);
	return (
		<>
			<At x={bx + shake} y={by} style={{filter: on ? `drop-shadow(0 0 ${34 + 10 * Math.sin(f / 6)}px ${YELLOW})` : undefined}}><Icon name="brain" size={S} /></At>
			<FullSvg>
				{on
					? Array.from({length: 11}, (_, i) => {
						const sd = `b${i}-${Math.floor(f / 10)}`;
						const x0 = bx - 220 + random(sd + 'x') * 440, y0 = by - 170 + random(sd + 'y') * 300;
						return <path key={i} d={bolt(sd, x0, y0, 170)} fill="none" stroke={i % 3 ? YELLOW : '#fff'} strokeWidth={i % 3 ? 11 : 7} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${YELLOW})`}} />;
					})
					: Array.from({length: 7}, (_, i) => {
						// calm: little sparks travelling along nerve paths, one at a time
						const p = ((f + i * 9) % 40) / 40;
						const x0 = bx - 200 + random(`c${i}x`) * 400, y0 = by - 150 + random(`c${i}y`) * 260;
						const a = random(`c${i}a`) * Math.PI * 2;
						return (
							<g key={i}>
								<line x1={x0} y1={y0} x2={x0 + Math.cos(a) * 120} y2={y0 + Math.sin(a) * 120} stroke="#fff" strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />
								<circle cx={x0 + Math.cos(a) * 120 * p} cy={y0 + Math.sin(a) * 120 * p} r={13} fill={YELLOW} stroke={INK} strokeWidth={4} />
							</g>
						);
					})}
			</FullSvg>
			{on
				? <Tag x={bx} y={by + 380} text={String(v.onLabel ?? 'ALL AT ONCE!')} bg={RED} fg="#fff" size={60} s={tagPop} rot={-3} />
				: <Tag x={bx} y={by + 380} text={String(v.label ?? 'normal signals')} bg="#fff" size={50} rot={2} />}
		</>
	);
};

// ── fall: the mascot standing; cue `fall` = he drops to the floor, `stiff` = rigid, `shake` = convulsing (009) ──
const Fall: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const size = (v.size as number) ?? 460, X = 290, FLOOR = CY + 260;
	const tF = v.down ? -100 : cue('fall', 0), tStiff = cue('stiff', NEVER), tShake = cue('shake', NEVER);
	const k = inOut(ramp(f, tF, tF + 8));
	const rigid = f >= tStiff && f < tShake;
	const jerk = f >= tShake ? Math.sin(f * 2.6) * 14 : 0;
	const jerkR = f >= tShake ? Math.sin(f * 3.1) * 3 : 0;
	const impact = f >= tF && f < tF + 14 ? ramp(f, tF + 8, tF + 14) : 1;
	return (
		<>
			<FullSvg><line x1={70} y1={FLOOR} x2={1010} y2={FLOOR} stroke={INK} strokeWidth={10} strokeLinecap="round" /></FullSvg>
			<div style={{position: 'absolute', left: X - size / 2, top: FLOOR - size * 1.1, width: size, height: size * 1.1, transformOrigin: '50% 100%',
				transform: `translate(${jerk}px, ${-k * size * 0.27}px) rotate(${k * 90 + jerkR}deg)`}}>
				<Character mood={f >= tF + 6 ? 'pain' : ((v.mood as Mood) ?? 'neutral')} size={size} still={rigid} />
			</div>
			{f >= tF + 6 && impact < 1 && <At x={X + 150} y={FLOOR - 40} s={1 - impact}><Icon name="collision" size={220} /></At>}
			{f >= tShake && [0, 1, 2, 3].map((i) => (
				<FullSvg key={i}>
					<path d={`M${300 + i * 150} ${FLOOR - 230 - (i % 2) * 30} q 20 -30 40 0 q 20 30 40 0`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={(f + i * 3) % 8 < 5 ? 1 : 0.2} />
				</FullSvg>
			))}
			{rigid && <Tag x={540} y={FLOOR - 330} text="RIGID" bg="#fff" size={52} rot={-3} />}
		</>
	);
};

// ── steps: a checklist of first-aid steps; each one lights up green (✓) when its cue is spoken (009 seizure first aid) ──
//   opts: items [{icon, label, red}], on (n already lit at the start). cues: s1, s2, s3… (one per item, after `on`)
type StepItem = {icon: string; label: string; red?: boolean};
export const StepRow: React.FC<{it: StepItem; y: number; t: number; i: number}> = ({it, y, t, i}) => {
	const f = useCurrentFrame();
	const lit = f >= t;
	const s = useSpring(t, 9);
	const col = it.red ? RED : GREEN;
	return (
		<div style={{position: 'absolute', left: 110, top: y - 75, width: 860, height: 150, background: lit ? '#fff' : '#E4E6F0', border: `8px solid ${lit ? INK : '#9A9AAE'}`, borderRadius: 30, boxShadow: `0 8px 0 ${lit ? INK : '#9A9AAE'}`,
			display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', transform: `scale(${lit ? 0.9 + 0.1 * s : 0.9})`, opacity: lit ? 1 : 0.6}}>
			<div style={{fontFamily: FONT, fontWeight: 900, fontSize: 58, color: lit ? col : '#9A9AAE', width: 50}}>{i + 1}</div>
			<div style={{filter: lit ? undefined : 'grayscale(1)'}}><Icon name={it.icon} size={110} anim={lit && it.red ? 'shake' : undefined} /></div>
			<div style={{flex: 1, fontFamily: FONT, fontWeight: 900, fontSize: it.label.length > 13 ? 50 : 60, color: lit ? (it.red ? RED : INK) : '#9A9AAE', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{it.label}</div>
			{lit && <div style={{transform: `scale(${s})`, width: 86, height: 86, borderRadius: 43, background: col, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 52, color: '#fff'}}>{it.red ? '!' : '✓'}</div>}
		</div>
	);
};
const Steps: React.FC<P> = ({v, cue}) => {
	const items = (v.items as StepItem[]) ?? [];
	const on = (v.on as number) ?? 0;
	const gap = items.length > 3 ? 175 : 200;
	const y0 = CY - ((items.length - 1) * gap) / 2;
	return <>{items.map((it, i) => <StepRow key={i} it={it} i={i} y={y0 + i * gap} t={i < on ? -100 : cue(`s${i + 1 - on}`, NEVER)} />)}</>;
};

// ── blood: red cells carrying oxygen through a vessel; on `drain` they thin out and lose it (010 iron deficiency) ──
const Blood: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tD = v.low ? -100 : cue('drain', NEVER);
	const L = ramp(f, tD, tD + 36); // 0 healthy → 1 iron-poor
	const heart = !!v.heart;
	const x0 = heart ? 300 : 110, x1 = 970, cy = CY + 10, h = 300, N = 7;
	const vel = 5.5 * (v.fast ? 2.4 : 1);
	const span = x1 - x0 + 160, startX = x0 - 80;
	const pos = (i: number) => startX + ((((i * span) / N + vel * f) % span) + span) % span;
	const hb = heart ? 1 + 0.12 * Math.max(0, Math.sin(f * (v.fast || L > 0.5 ? 0.55 : 0.28))) : 1;
	const pale = (c1: string, c2: string) => interpolate(L, [0, 1], [0, 1]) > 0.5 ? c2 : c1;
	const tags = v.tags !== false;
	const lowPop = useSpring(tD + 18);
	return (
		<>
			<FullSvg>
				<defs><clipPath id="bl"><rect x={x0} y={cy - h / 2} width={x1 - x0} height={h} rx={40} /></clipPath></defs>
				<rect x={x0} y={cy - h / 2} width={x1 - x0} height={h} rx={40} fill={pale('#FFD9DD', '#F6E6E8')} stroke={INK} strokeWidth={7} />
				<g clipPath="url(#bl)">
					{new Array(N).fill(0).map((_, i) => {
						const x = pos(i), y = cy + 20 + (random(`by${i}`) - 0.5) * 120;
						const gone = i % 3 !== 0 ? L : 0; // two cells in three disappear
						const o2 = 1 - ramp(L, 0.1 + random(`bo${i}`) * 0.3, 0.6);
						return (
							<g key={i} opacity={1 - gone} transform={`translate(${x} ${y}) scale(2.1)`}>
								<ellipse rx={27} ry={19} fill={L > 0.5 ? '#F29AA6' : '#E8364B'} stroke={INK} strokeWidth={4} />
								<ellipse rx={13} ry={8} fill={L > 0.5 ? '#E07A88' : '#B71F33'} />
								{[[-20, -26], [20, -26]].map(([bx, by], k) => (
									<g key={k} transform={`translate(${bx} ${by}) scale(${o2})`}>
										<circle r={13} fill="#5AA8F0" stroke={INK} strokeWidth={3} />
										<text y={5} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={12} fill="#fff">O₂</text>
									</g>
								))}
							</g>
						);
					})}
				</g>
			</FullSvg>
			{heart && <At x={170} y={cy} s={hb}><Icon name="anatomical-heart" size={230} /></At>}
			{tags && L < 0.5 && <><Tag x={340} y={cy - h / 2 - 56} text="hemoglobin" bg="#E8364B" fg="#fff" size={44} rot={-3} /><Tag x={780} y={cy - h / 2 - 56} text="oxygen" bg="#5AA8F0" fg="#fff" size={44} rot={3} /></>}
			{L >= 0.5 && <Tag x={x0 + (x1 - x0) / 2} y={cy + h / 2 + 60} text={(v.lowLabel as string) ?? 'low oxygen'} bg={RED} fg="#fff" size={44} s={lowPop} rot={-2} />}
		</>
	);
};

// ── shower: hair washing down the drain in the shower; on `hands` a fist full of hair comes up (010 iron deficiency) ──
export const HairStrand: React.FC<{x: number; y: number; rot: number; len?: number; w?: number}> = ({x, y, rot, len = 40, w = 6}) => (
	<path transform={`translate(${x} ${y}) rotate(${rot})`} d={`M0 0 q${len * 0.25} ${len * 0.3} 0 ${len * 0.5} q${-len * 0.25} ${len * 0.25} 0 ${len * 0.5}`} fill="none" stroke="#4A2A18" strokeWidth={w} strokeLinecap="round" />
);
const Shower: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tH = cue('hands', NEVER);
	const hands = f >= tH;
	const pile = ramp(f, 0, 70) * 0.5 + ramp(f, tH, tH + 24) * 0.5; // the drain clogs
	const wx0 = 150, wx1 = 930, wy0 = 430, wy1 = 1250;
	const HX = 700, HY = 510; // shower head
	const clogPop = useSpring(tH + 6);
	return (
		<>
			<FullSvg>
				{/* tiled wall */}
				<rect x={wx0} y={wy0} width={wx1 - wx0} height={wy1 - wy0} rx={30} fill="#E6F4FB" stroke={INK} strokeWidth={7} />
				{Array.from({length: 7}, (_, i) => <line key={`v${i}`} x1={wx0 + (i + 1) * 97.5} y1={wy0 + 4} x2={wx0 + (i + 1) * 97.5} y2={wy1 - 4} stroke="#BFDDEC" strokeWidth={4} />)}
				{Array.from({length: 8}, (_, i) => <line key={`h${i}`} x1={wx0 + 4} y1={wy0 + (i + 1) * 102} x2={wx1 - 4} y2={wy0 + (i + 1) * 102} stroke="#BFDDEC" strokeWidth={4} />)}
				{/* floor + drain */}
				<rect x={wx0} y={1150} width={wx1 - wx0} height={100} rx={0} fill="#CFE6F2" />
				<line x1={wx0} y1={1150} x2={wx1} y2={1150} stroke={INK} strokeWidth={6} />
				<ellipse cx={540} cy={1200} rx={70} ry={22} fill="#6B7390" stroke={INK} strokeWidth={6} />
				{[-40, -20, 0, 20, 40].map((dx) => <line key={dx} x1={540 + dx} y1={1186} x2={540 + dx} y2={1214} stroke="#3A3F57" strokeWidth={5} />)}
				{/* hair piling up on the drain */}
				{Array.from({length: 14}, (_, i) => i / 14 < pile && <HairStrand key={`p${i}`} x={480 + random(`px${i}`) * 120} y={1170 + random(`py${i}`) * 26} rot={60 + random(`pr${i}`) * 240} len={44} />)}
				{/* pipe + head */}
				<path d={`M${wx1 - 10} 470 L${HX + 60} 470 Q${HX + 30} 470 ${HX + 30} 500`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
				<path d={`M${wx1 - 10} 470 L${HX + 60} 470 Q${HX + 30} 470 ${HX + 30} 500`} fill="none" stroke="#B9C2D3" strokeWidth={14} strokeLinecap="round" />
				<path d={`M${HX - 40} ${HY + 30} L${HX + 100} ${HY + 30} L${HX + 60} ${HY - 10} L${HX} ${HY - 10} Z`} fill="#B9C2D3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
				{/* water: streaks falling from the head, spreading */}
				{Array.from({length: 16}, (_, i) => {
					const k = ((f * 0.045 + i * 0.37) % 1);
					const sx = HX - 30 + (i % 8) * 17;
					const x = sx + (sx - (HX + 30)) * k * 2.2;
					const y = HY + 40 + k * 640;
					return <line key={`w${i}`} x1={x} y1={y} x2={x + (sx - (HX + 30)) * 0.08} y2={y + 46} stroke="#5AA8F0" strokeWidth={6} strokeLinecap="round" opacity={0.85 * (1 - k * 0.6)} />;
				})}
				{/* steam */}
				{Array.from({length: 5}, (_, i) => {
					const k = ((f / 90 + i / 5) % 1);
					return <circle key={`s${i}`} cx={230 + i * 140 + Math.sin(k * 6 + i) * 20} cy={700 - k * 340} r={34 + k * 30} fill="#fff" opacity={0.55 * Math.sin(Math.PI * k)} />;
				})}
				{/* falling strands, washing down to the drain */}
				{Array.from({length: 6}, (_, i) => {
					const k = ((f + i * 13) % 60) / 60;
					const x0 = i % 2 ? 640 : 440;
					const x = x0 + (540 - x0) * k + Math.sin(k * 9 + i) * 14, y = 720 + k * 460;
					return <g key={`f${i}`} opacity={k > 0.9 ? (1 - k) * 10 : 1}><HairStrand x={x} y={y} rot={Math.sin(k * 6 + i) * 70} len={46} w={7} /></g>;
				})}
			</FullSvg>
			{/* soap on a shelf */}
			<At x={250} y={640}><div style={{width: 170, height: 14, background: '#9AA3B8', border: `5px solid ${INK}`, borderRadius: 8, position: 'absolute', left: -85, top: 50}} /><Icon name="soap" size={110} /></At>
			<At x={480} y={900}><Character mood={hands ? 'shocked' : ((v.mood as Mood) ?? 'worried')} marks={hands ? ['hairfall', 'clump'] : ['hairfall']} size={400} /></At>
			{hands && <Tag x={540} y={1110} text="clogged drain" bg={INK} fg="#FFD23F" size={40} s={clogPop} rot={-3} />}
		</>
	);
};

// ── mirror: the mascot's reflection in a big framed mirror (010 iron deficiency: pale, dark circles) ──
const Mirror: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tC = cue('circles', NEVER), tP = cue('pale', NEVER);
	const cPop = useSpring(tC), pPop = useSpring(tP);
	const MX = 540, MY = 840, RW = 260, RH = 350; // mirror centre + radii
	const shine = ((f * 6) % 900) - 300;
	return (
		<>
			<FullSvg>
				<defs><clipPath id="mir"><ellipse cx={MX} cy={MY} rx={RW} ry={RH} /></clipPath></defs>
				{/* gold frame */}
				<ellipse cx={MX} cy={MY} rx={RW + 46} ry={RH + 46} fill="#E8B54A" stroke={INK} strokeWidth={8} />
				<ellipse cx={MX} cy={MY} rx={RW + 22} ry={RH + 22} fill="#C98F2A" stroke={INK} strokeWidth={5} />
				{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2; return <circle key={i} cx={MX + Math.cos(a) * (RW + 34)} cy={MY + Math.sin(a) * (RH + 34)} r={9} fill="#FFE08A" stroke={INK} strokeWidth={3} />; })}
				<ellipse cx={MX} cy={MY} rx={RW} ry={RH} fill="#DCEEF7" stroke={INK} strokeWidth={6} />
			</FullSvg>
			{/* the reflection */}
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, clipPath: `ellipse(${RW}px ${RH}px at ${MX}px ${MY}px)`}}>
				<At x={MX} y={MY + ((v.dy as number) ?? 90)}><Character mood={(v.mood as Mood) ?? 'tired'} marks={(v.marks as never) ?? ['pale', 'circles']} size={(v.size as number) ?? 470} /></At>
				<div style={{position: 'absolute', inset: 0, background: 'rgba(170,210,235,0.18)'}} />
				{/* moving glass shine */}
				<div style={{position: 'absolute', left: MX - RW + shine, top: MY - RH - 100, width: 70, height: RH * 2 + 200, background: 'rgba(255,255,255,0.55)', transform: 'rotate(25deg)'}} />
				<div style={{position: 'absolute', left: MX - RW + shine + 100, top: MY - RH - 100, width: 26, height: RH * 2 + 200, background: 'rgba(255,255,255,0.45)', transform: 'rotate(25deg)'}} />
			</div>
			{((v.labels as {cue: string; text: string; x: number; y: number; bg?: string; fg?: string; rot?: number}[]) ?? []).map((l, i) => {
				const t = cue(l.cue, NEVER);
				return f >= t ? <Tag key={`ml${i}`} x={l.x} y={l.y} text={l.text} bg={l.bg ?? RED} fg={l.fg ?? '#fff'} size={50} s={Math.min(1, (f - t) / 6) * 1.04} rot={l.rot ?? -4} /> : null;
			})}
			{f >= tP && <Tag x={230} y={MY + 40} text="pale" bg="#fff" size={52} s={pPop} rot={-6} />}
			{f >= tC && <>
				<svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}><path d={`M800 ${MY + 230} Q760 ${MY + 120} 650 ${MY + 30}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" opacity={cPop} /><path d={`M640 ${MY + 22} l34 2 l-18 30 Z`} fill={INK} opacity={cPop} /></svg>
				<Tag x={760} y={MY + 270} text="dark circles" bg="#6E4E96" fg="#fff" size={48} s={cPop} rot={4} />
			</>}
		</>
	);
};

// ── stairs: the mascot climbs a flight of stairs, out of breath, heart pounding (010 iron deficiency) ──
const Stairs: React.FC<P> = ({v, dur}) => {
	const f = useCurrentFrame();
	const N = (v.steps as number) ?? 6;
	const SW = 145, SH = 100, X0 = 150, Y0 = 1240; // step width/height, bottom-left corner
	const k = ramp(f, 4, Math.max(20, dur - 6)); // progress up the stairs over the beat
	const pos = k * (N - 1);
	const i = Math.floor(pos), fr = pos - i;
	const hop = Math.sin(fr * Math.PI) * 26;
	const cx = X0 + SW * (pos + 0.5), cy = Y0 - SH * (i + Math.min(1, fr * 1.6)) - hop; // steps up early in each stride
	const beat = 1 + 0.16 * Math.max(0, Math.sin(f * (0.3 + k * 0.45)));
	return (
		<>
			<FullSvg>
				{/* staircase */}
				<path d={[`M${X0 - 40} ${Y0 + 40}`, ...Array.from({length: N}, (_, s) => `L${X0 + SW * s} ${Y0 - SH * s} L${X0 + SW * (s + 1)} ${Y0 - SH * s}`), `L${X0 + SW * N} ${Y0 + 40} Z`].join(' ')} fill="#E7C48F" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
				{Array.from({length: N}, (_, s) => <rect key={s} x={X0 + SW * s} y={Y0 - SH * s - 4} width={SW} height={16} fill="#C99A5B" stroke={INK} strokeWidth={4} />)}
				{/* breath puffs */}
				{[0, 1, 2].map((p) => { const q = ((f + p * 8) % 24) / 24; return <circle key={p} cx={cx + 110 + q * 60} cy={cy - 250 - q * 30} r={12 + q * 16} fill="#fff" stroke={INK} strokeWidth={3} opacity={1 - q} />; })}
			</FullSvg>
			<At x={cx} y={cy - 170}><Character mood={(v.mood as Mood) ?? 'pain'} sweat size={300} /></At>
			<At x={250} y={580} s={beat}><Icon name="anatomical-heart" size={210} /></At>
			<Tag x={250} y={740} text={(v.label as string) ?? 'heart racing'} bg={RED} fg="#fff" size={40} rot={4} />
		</>
	);
};

// ── alarm: a live warning alert going off (010 iron deficiency: "your body's loudest warning") ──
const Alarm: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tOn = cue('on', 0);
	const on = f >= tOn;
	const g = f - tOn;
	const SX = 690, SY = 640;
	const pulse = on ? 0.5 + 0.5 * Math.sin(g / 5) : 0; // ~1 pulse per second
	const wob = on ? Math.sin(g / 2.2) * 7 : 0;
	const sPop = useSpring(tOn, 8);
	const tagPop = useSpring(tOn + 6);
	return (
		<>
			{/* red edge glow */}
			{on && <div style={{position: 'absolute', inset: -40, boxShadow: `inset 0 0 ${160 + 80 * pulse}px ${40 + 30 * pulse}px rgba(239,68,82,${0.35 + 0.3 * pulse})`}} />}
			<FullSvg>
				{/* rotating light beams */}
				{on && [0, 1].map((k) => {
					const a = (g * 4 + k * 180) % 360;
					return <path key={k} transform={`rotate(${a} ${SX} ${SY})`} d={`M${SX} ${SY} L${SX + 640} ${SY - 150} L${SX + 640} ${SY + 150} Z`} fill="url(#beam)" />;
				})}
				<defs><radialGradient id="beam" cx="0" cy="0.5" r="1"><stop offset="0" stopColor="#FF3B3B" stopOpacity={0.55} /><stop offset="1" stopColor="#FF3B3B" stopOpacity={0} /></radialGradient></defs>
				{/* pulse rings */}
				{on && [0, 1, 2].map((k) => { const q = ((g + k * 15) % 45) / 45; return <circle key={k} cx={SX} cy={SY} r={130 + q * 260} fill="none" stroke={RED} strokeWidth={12 * (1 - q)} opacity={1 - q} />; })}
			</FullSvg>
			<At x={SX} y={SY} s={on ? 1 + 0.15 * sPop * 0 + 0.06 * pulse : 0.9} style={{transform: `translate(-50%,-50%) rotate(${wob}deg) scale(${on ? 1 + 0.06 * pulse : 0.9})`, filter: on ? `drop-shadow(0 0 ${30 + 30 * pulse}px rgba(255,59,59,0.95))` : 'grayscale(0.6)'}}>
				<Icon name="police-car-light" size={300} />
			</At>
			<At x={300} y={1000}><Character mood={(v.mood as Mood) ?? 'worried'} marks={(v.marks as never) ?? []} size={380} /></At>
			{on && <Tag x={SX} y={SY + 250} text={(v.label as string) ?? 'warning'} bg={RED} fg="#fff" size={64} s={tagPop * (1 + 0.05 * pulse)} rot={-3} />}
		</>
	);
};


// ───────────── 011 cold myth ─────────────
const lerpC = (a: string, b: string, t: number) => {
	const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
	const A = p(a), B = p(b);
	return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * Math.min(1, Math.max(0, t))).toString(16).padStart(2, '0')).join('');
};
/** Rounded scene frame (the "window" every 011 environment is drawn in). */
export const PX0 = 110, PX1 = 970, PY0 = 410, PY1 = 1270;
export const Frame: React.FC<{id: string; children: React.ReactNode; fill?: string}> = ({id, children, fill = '#fff'}) => (
	<>
		<defs><clipPath id={id}><rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={34} /></clipPath></defs>
		<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={34} fill={fill} />
		<g clipPath={`url(#${id})`}>{children}</g>
		<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={34} fill="none" stroke={INK} strokeWidth={8} />
	</>
);
export const Snow: React.FC<{f: number; n?: number; y0?: number; y1?: number}> = ({f, n = 28, y0 = PY0, y1 = PY1}) => (
	<>{Array.from({length: n}, (_, i) => {
		const sp = 0.6 + random(`sn${i}`) * 0.8;
		const k = (f * 0.0045 * sp + random(`sy${i}`)) % 1;
		const x = PX0 + random(`sx${i}`) * (PX1 - PX0) + Math.sin(f / 22 + i) * 16;
		return <circle key={i} cx={x} cy={y0 + k * (y1 - y0)} r={5 + random(`sr${i}`) * 7} fill="#fff" stroke="#9DB6D3" strokeWidth={1.5} />;
	})}</>
);

/** Winter street: brick buildings with lit windows, snow on the roofs, a lamp post, a digital 40°F sign, falling snow,
 *  a snowy sidewalk. `mom` = mom leaning out of a window yelling "WEAR A JACKET!". Exported for the hook (`scene: 'street'`). */
export const StreetScene: React.FC<{mom?: boolean; temp?: string}> = ({mom, temp = '40°F'}) => {
	const f = useCurrentFrame();
	const blink = f % 40 < 26;
	const bld = [
		{x: 110, w: 270, top: 520, c: '#B8573F'},
		{x: 380, w: 300, top: 600, c: '#8592AE'},
		{x: 680, w: 290, top: 470, c: '#C98A4B'},
	];
	return (
		<FullSvg>
			<Frame id="street" fill="#CFE0F0">
				<rect x={PX0} y={PY0} width={PX1 - PX0} height={400} fill="#B7CFE6" />
				{bld.map((b, i) => (
					<g key={i}>
						<rect x={b.x} y={b.top} width={b.w} height={1140 - b.top} fill={b.c} stroke={INK} strokeWidth={6} />
						<rect x={b.x - 6} y={b.top - 16} width={b.w + 12} height={26} rx={13} fill="#fff" stroke={INK} strokeWidth={5} />
						{Array.from({length: 3}, (_, cx) => Array.from({length: 5}, (_, cy) => {
							const wx = b.x + 32 + cx * ((b.w - 64) / 3) + 8, wy = b.top + 50 + cy * 110;
							if (wy > 1060) return null;
							const lit = random(`w${i}${cx}${cy}`) > 0.45;
							return <rect key={`${cx}${cy}`} x={wx} y={wy} width={(b.w - 64) / 3 - 16} height={70} rx={6} fill={lit ? '#FFE28A' : '#5D6A88'} stroke={INK} strokeWidth={4} />;
						}))}
					</g>
				))}
				{/* lamp post */}
				<rect x={176} y={700} width={16} height={440} fill="#3A3F57" />
				<path d="M150 700 L218 700 L206 660 L162 660 Z" fill="#3A3F57" stroke={INK} strokeWidth={4} />
				<circle cx={184} cy={712} r={16} fill="#FFE28A" opacity={0.9} />
				{/* 40°F digital sign */}
				<rect x={826} y={790} width={14} height={350} fill="#3A3F57" />
				<rect x={740} y={690} width={190} height={110} rx={14} fill="#1E2033" stroke={INK} strokeWidth={6} />
				<text x={835} y={767} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={62} fill={blink ? '#FF6B6B' : '#FF9A9A'}>{temp}</text>
				{/* sidewalk + snow piles */}
				<rect x={PX0} y={1140} width={PX1 - PX0} height={140} fill="#DCE3EC" />
				<line x1={PX0} y1={1140} x2={PX1} y2={1140} stroke={INK} strokeWidth={6} />
				{[[200, 1150, 110], [520, 1156, 70], [880, 1150, 120]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={26} fill="#fff" stroke={INK} strokeWidth={4} />)}
				<Snow f={f} />
				{mom && <>
					{/* mom's window, lit, on the left building */}
					<rect x={135} y={735} width={220} height={210} rx={10} fill="#FFE9A8" stroke={INK} strokeWidth={6} />
				</>}
			</Frame>
			{mom && (() => {
				const wag = Math.sin(f / 5) * 6;
				return <foreignObject x={0} y={0} width={1080} height={1920} style={{overflow: 'visible'}}>
					<div style={{position: 'absolute', left: 245, top: 850, transform: `translate(-50%,-50%) rotate(${wag}deg)`}}><Icon name="woman" size={190} /></div>
					<div style={{position: 'absolute', left: 175, top: 640, background: '#fff', border: `7px solid ${INK}`, borderRadius: 30, padding: '8px 22px 12px', boxShadow: `0 7px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: 46, color: RED, whiteSpace: 'nowrap', transform: `rotate(-4deg) scale(${1 + 0.04 * Math.sin(f / 4)})`}}>WEAR A JACKET!</div>
				</foreignObject>;
			})()}
		</FullSvg>
	);
};

/** Puffs of breath drifting from a point. */
export const Puffs: React.FC<{x: number; y: number; f: number; on: boolean}> = ({x, y, f, on}) => (
	<FullSvg>{on && [0, 1, 2].map((i) => {
		const k = ((f + i * 14) % 42) / 42;
		return <ellipse key={i} cx={x + k * 150} cy={y - k * 40} rx={34 + k * 60} ry={22 + k * 32} fill="#fff" stroke="#B7CFE6" strokeWidth={3} opacity={0.95 * (1 - k * 0.8)} />;
	})}</FullSvg>
);

//   street – winter street (StreetScene) + the mascot in a T-shirt, shivering, breath puffs. opts: mood, temp, mom. cues: breath (011)
const Street: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tB = cue('breath', 0);
	const tE = cue('er', NEVER), tW = cue('bottle', 0);
	const tagS = useSpring(6), eP = useSpring(tE, 9), wP = useSpring(tW, 9);
	const coat = !!v.coat; // 017: the hero's own hoodie (draws HER when hero = her); no T-shirt tag
	const tag = v.tag === false ? null : ((v.tag as string) ?? (coat ? null : 'T-shirt only'));
	const bob = Math.sin(f / 7) * 6;
	return (
		<>
			<StreetScene mom={!!v.mom} temp={(v.temp as string) ?? '40°F'} />
			<At x={480} y={930 + (coat ? bob : 0)}>{coat
				? <Character mood={(v.mood as Mood) ?? 'worried'} marks={(v.marks as never) ?? ['cold']} size={400} />
				: <Character mood={(v.mood as Mood) ?? 'worried'} marks={['cold']} shirt="#2A5FE0" glasses size={400} />}</At>
			<Puffs x={510} y={985} f={f} on={f >= tB} />
			{!!v.bottle && f >= tW && <At x={700} y={1060} s={wP} style={{transform: `translate(-50%,-50%) rotate(${(v.bottle === 'empty' ? 18 : -6) + Math.sin(f / 9) * 4}deg) scale(${wP})`}}>
				<div style={{position: 'relative'}}>
					<Icon name="cup-with-straw" size={170} />
					{v.bottle === 'empty' && <div style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%) rotate(-12deg)', background: RED, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 34, padding: '2px 14px 4px', borderRadius: 10, border: `4px solid ${INK}`}}>EMPTY</div>}
				</div>
			</At>}
			{!!v.hospital && f >= tE && <At x={860} y={560} s={eP}>
				<div style={{position: 'relative'}}>
					<Icon name="hospital" size={190} />
					<svg width={190} height={190} style={{position: 'absolute', left: 0, top: 0}}><path d="M20 20 L170 170 M170 20 L20 170" stroke={RED} strokeWidth={20} strokeLinecap="round" /></svg>
				</div>
			</At>}
			{tag && <Tag x={480} y={1225} text={tag} bg="#fff" size={40} s={tagS} rot={-3} />}
		</>
	);
};

/** A "bouncer": a yellow bubble with a stern little face. */
export const Bouncer: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 22, o = 1}) => (
	<g transform={`translate(${x} ${y})`} opacity={o}>
		<circle r={r} fill="#FFE066" stroke={INK} strokeWidth={4} />
		<circle cx={-r * 0.3} cy={-r * 0.05} r={r * 0.13} fill={INK} /><circle cx={r * 0.3} cy={-r * 0.05} r={r * 0.13} fill={INK} />
		<line x1={-r * 0.5} y1={-r * 0.42} x2={-r * 0.12} y2={-r * 0.25} stroke={INK} strokeWidth={4} strokeLinecap="round" />
		<line x1={r * 0.5} y1={-r * 0.42} x2={r * 0.12} y2={-r * 0.25} stroke={INK} strokeWidth={4} strokeLinecap="round" />
		<circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.18} fill="#fff" opacity={0.7} />
	</g>
);
/** A cold virus: green ball with knobs, two eyes and little walking legs. */
export const Virus: React.FC<{x: number; y: number; r?: number; f: number; legs?: boolean; o?: number}> = ({x, y, r = 24, f, legs = true, o = 1}) => {
	const st = Math.sin(f / 2.5) * 9;
	return (
		<g transform={`translate(${x} ${y})`} opacity={o}>
			{legs && <>
				<line x1={-7} y1={r - 4} x2={-7 + st} y2={r + 14} stroke={INK} strokeWidth={5} strokeLinecap="round" />
				<line x1={7} y1={r - 4} x2={7 - st} y2={r + 14} stroke={INK} strokeWidth={5} strokeLinecap="round" />
			</>}
			{Array.from({length: 8}, (_, i) => {
				const a = (i / 8) * Math.PI * 2 + f / 30;
				return <circle key={i} cx={Math.cos(a) * (r + 7)} cy={Math.sin(a) * (r + 7)} r={7} fill="#4FA35A" stroke={INK} strokeWidth={3} />;
			})}
			<circle r={r} fill="#7BCB6E" stroke={INK} strokeWidth={4} />
			<circle cx={-8} cy={-4} r={4.5} fill={INK} /><circle cx={8} cy={-4} r={4.5} fill={INK} />
			<path d="M-8 8 Q0 3 8 8" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
		</g>
	);
};

//   nose – inside the nose: a pink passage (nostril left → inside you right), air flowing in, cold viruses walking in, and
//          yellow "bouncer" bubbles shooting off the walls to grab them. Cold = lining turns blue + frost, a thermometer
//          drops, fewer bouncers, more viruses get past. opts: cold (0..1 start), label (BOUNCERS tag), zoom (camera push to
//          the catch zone), temp (false hides the thermometer), noVirus (no viruses until cue virus). cues: cool (goes cold), invade (most viruses get in, red glow) (011)
const Nose: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tCool = cue('cool', NEVER);
	const tInv = cue('invade', NEVER);
	const c = Math.max((v.cold as number) ?? 0, ramp(f, tCool, tCool + 30));
	const inv = ramp(f, tInv, tInv + 10);
	const rate = Math.max(0.1, 1 - 0.42 * c - 0.55 * inv); // share of viruses caught
	const wall = lerpC('#F09AAE', '#9DBDEB', c), wallD = lerpC('#D9728A', '#6F94CF', c), inside = lerpC('#FFF1F4', '#EAF2FF', c);
	const TOP = 700, BOT = 960; // passage
	const P = 80, NV = 5;
	const tVir = v.noVirus ? cue('virus', NEVER) : -NEVER;
	const items: React.ReactNode[] = [];
	for (let j = 0; j < NV; j++) {
		const g = f + j * (P / NV) + 40;
		const cyc = Math.floor(g / P), k = (g % P) / P;
		const y = TOP + 50 + random(`vy${j}${cyc}`) * (BOT - TOP - 100);
		const spawnF = f - k * P;
		if (spawnF < tVir - 30) continue; const vo = v.noVirus ? ramp(f, tVir, tVir + 6) : 1; // noVirus: viruses only start walking in on cue `virus`
		const rAt = Math.max(0.1, 1 - 0.42 * Math.max((v.cold as number) ?? 0, ramp(spawnF, tCool, tCool + 30)) - 0.55 * ramp(spawnF, tInv, tInv + 10));
		const caught = random(`vc${j}${cyc}`) < rAt;
		const km = 0.35 + random(`vm${j}${cyc}`) * 0.25; // where it gets caught
		const x = PX0 - 40 + k * (PX1 - PX0 + 80);
		if (caught && k > km) {
			const q = (k - km) / (1 - km);
			const xm = PX0 - 40 + km * (PX1 - PX0 + 80);
			const o = q < 0.5 ? 1 : 1 - (q - 0.5) * 2;
			items.push(<g key={`c${j}`}><Virus x={xm + q * 60} y={y - q * 30} f={f} legs={false} o={o} r={28} /><circle cx={xm + q * 60} cy={y - q * 30} r={52} fill="#FFE066" opacity={0.45 * o} stroke={INK} strokeWidth={4} /><Bouncer x={xm + q * 60 + 34} y={y - q * 30 - 34} r={26} o={o} /></g>);
			if (q < 0.25) items.push(<circle key={`p${j}`} cx={xm} cy={y} r={30 + q * 200} fill="none" stroke="#FFC400" strokeWidth={8 * (1 - q * 4)} />);
		} else {
			items.push(<Virus key={`v${j}`} x={x} y={y + Math.sin(f / 4 + j) * 6} f={f + j * 3} r={30} o={vo} />);
			if (caught) {
				// bouncer flying from the wall toward the meeting point
				const lead = 0.12;
				if (k > km - lead) {
					const q = (k - (km - lead)) / lead;
					const xm = PX0 - 40 + km * (PX1 - PX0 + 80);
					const fromTop = j % 2 === 0;
					const wy = fromTop ? TOP - 8 : BOT + 8;
					items.push(<Bouncer key={`b${j}`} x={xm - 40 + 40 * q} y={wy + (y - wy) * q} r={26} />);
				}
			}
		}
	}
	// resting bouncers along the walls: fewer when cold
	const nb = Math.round(16 * (1 - 0.42 * c));
	const rest = Array.from({length: 16}, (_, i) => i < nb && (
		<Bouncer key={`r${i}`} x={PX0 + 50 + (i % 8) * 108 + (i > 7 ? 54 : 0)} y={(i > 7 ? BOT + 34 : TOP - 34) + Math.sin(f / 9 + i) * 5} r={25} />
	));
	const zoom = (v.zoom as number) ?? 1;
	const zk = 1 + (zoom - 1) * inOut(ramp(f, 0, Math.max(20, dur - 10)));
	const thermo = 0.78 - 0.4 * c;
	const labPop = useSpring(cue('label', 4));
	const invPop = useSpring(tInv + 4);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '45% 43%'}}>
			<FullSvg>
				<Frame id="nose" fill={inside}>
					{/* lining walls with folds */}
					<path d={`M${PX0} ${PY0} L${PX1} ${PY0} L${PX1} ${TOP - 40} ` + Array.from({length: 9}, (_, i) => `Q${PX1 - i * 100 - 50} ${TOP + 30} ${PX1 - (i + 1) * 100} ${TOP - 40}`).join(' ') + ` L${PX0} ${TOP - 40} Z`} fill={wall} stroke={INK} strokeWidth={6} />
					<path d={`M${PX0} ${PY1} L${PX1} ${PY1} L${PX1} ${BOT + 40} ` + Array.from({length: 9}, (_, i) => `Q${PX1 - i * 100 - 50} ${BOT - 30} ${PX1 - (i + 1) * 100} ${BOT + 40}`).join(' ') + ` L${PX0} ${BOT + 40} Z`} fill={wall} stroke={INK} strokeWidth={6} />
					{Array.from({length: 14}, (_, i) => <circle key={`d${i}`} cx={PX0 + 40 + random(`dx${i}`) * 780} cy={i % 2 ? PY0 + 40 + random(`dy${i}`) * 200 : BOT + 80 + random(`dy${i}`) * 200} r={8 + random(`dr${i}`) * 8} fill={wallD} opacity={0.6} />)}
					{/* frost when cold */}
					{c > 0.05 && Array.from({length: 18}, (_, i) => {
						const x = PX0 + 30 + random(`fx${i}`) * 800, y = i % 2 ? PY0 + 30 + random(`fy${i}`) * 220 : BOT + 70 + random(`fy${i}`) * 220;
						return <g key={`fr${i}`} opacity={c} transform={`translate(${x} ${y})`}>{[0, 60, 120].map((a) => <line key={a} x1={-14} y1={0} x2={14} y2={0} transform={`rotate(${a})`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}</g>;
					})}
					{/* air flowing in */}
					{Array.from({length: 5}, (_, i) => {
						const k = ((f * 0.02 + i / 5) % 1);
						return <path key={`a${i}`} d={`M${PX0 + k * 860} ${TOP + 40 + (i % 3) * 90} l26 18 l-26 18`} fill="none" stroke={c > 0.5 ? '#7FA9E6' : '#F3B9C6'} strokeWidth={7} strokeLinecap="round" opacity={Math.sin(Math.PI * k)} />;
					})}
					{rest}
					{items}
					{/* "inside you" glow on the right: turns red when viruses get in */}
					<rect x={PX1 - 70} y={TOP} width={70} height={BOT - TOP} fill={RED} opacity={0.15 + 0.5 * inv * (0.6 + 0.4 * Math.sin(f / 5))} />
				</Frame>
				{/* labels on the openings */}
				{zoom === 1 && <><text x={PX0 + 26} y={PY1 - 24} fontFamily={FONT} fontWeight={900} fontSize={34} fill={INK}>NOSTRIL</text>
				<text x={PX1 - 26} y={PY1 - 24} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={34} fill={INK}>INSIDE YOU →</text></>}
				{/* thermometer */}
				{v.temp !== false && <g transform={`translate(${PX1 - 80} ${PY0 + 40})`}>
					<rect x={-20} y={0} width={40} height={190} rx={20} fill="#fff" stroke={INK} strokeWidth={6} />
					<rect x={-10} y={10 + 170 * (1 - thermo)} width={20} height={170 * thermo} rx={10} fill={lerpC('#EF4452', '#3D8BFD', c)} />
					<circle cx={0} cy={210} r={32} fill={lerpC('#EF4452', '#3D8BFD', c)} stroke={INK} strokeWidth={6} />
				</g>}
			</FullSvg>
			{!!v.label && <Tag x={330} y={PY0 + 150} text={(v.label as string)} bg="#FFE066" size={52} s={labPop} rot={-4} />}
			{tInv < NEVER && f >= tInv && <Tag x={700} y={PY1 - 120} text="GETTING IN" bg={RED} fg="#fff" size={54} s={invPop} rot={3} />}
		</div>
	);
};

//   dish – lab test: a lab bench with a microscope and two petri dishes of nose tissue full of yellow bouncers: WARM vs
//          COLD. cues: cold (the right dish frosts over, bouncers pop away to 58%), stamp (a big −42% stamp slams on).
//          opts: cold (start frosted), stamp (start stamped), stampText (011)
const Dish: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tC = v.cold ? -100 : cue('cold', NEVER);
	const tS = v.stamp ? -100 : cue('stamp', NEVER);
	const c = ramp(f, tC, tC + 24);
	const sp = useSpring(tS, 9);
	const N = 24, keep = Math.round(N * 0.58);
	const dish = (cx: number, cold: number, lost: number) => (
		<g>
			<circle cx={cx} cy={830} r={175} fill={lerpC('#FBD3DC', '#D3E4FA', cold)} stroke={INK} strokeWidth={8} />
			<circle cx={cx} cy={830} r={150} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
			{Array.from({length: N}, (_, i) => {
				const a = random(`da${i}`) * Math.PI * 2, r = 25 + random(`dr${i}`) * 110;
				const gone = i >= keep ? lost : 0;
				return <Bouncer key={i} x={cx + Math.cos(a) * r + Math.sin(f / 10 + i) * 5} y={830 + Math.sin(a) * r * 0.9 + Math.cos(f / 12 + i) * 5} r={17 * (1 - gone)} o={1 - gone} />;
			})}
			{cold > 0 && Array.from({length: 8}, (_, i) => {
				const a = (i / 8) * Math.PI * 2;
				return <g key={`fz${i}`} opacity={cold} transform={`translate(${cx + Math.cos(a) * 165} ${830 + Math.sin(a) * 165})`}>{[0, 60, 120].map((d) => <line key={d} x1={-16} x2={16} y1={0} y2={0} transform={`rotate(${d})`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />)}</g>;
			})}
			<path d={`M${cx - 120} ${700} Q${cx - 60} ${670} ${cx} ${680}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
		</g>
	);
	return (
		<>
			<FullSvg>
				<Frame id="lab" fill="#DDF3EE">
					{Array.from({length: 8}, (_, i) => <line key={i} x1={PX0 + (i + 1) * 107} y1={PY0} x2={PX0 + (i + 1) * 107} y2={1080} stroke="#C2E6DE" strokeWidth={4} />)}
					{/* shelf with flasks */}
					<rect x={PX0} y={520} width={PX1 - PX0} height={16} fill="#9AA3B8" stroke={INK} strokeWidth={4} />
					{[[200, '#7BCB6E'], [300, '#5AA8F0'], [820, '#F59E5B'], [900, '#B983FF']].map(([x, col], i) => <g key={i}><path d={`M${(x as number) - 18} 450 L${(x as number) - 18} 475 L${(x as number) - 40} 518 L${(x as number) + 40} 518 L${(x as number) + 18} 475 L${(x as number) + 18} 450 Z`} fill={col as string} stroke={INK} strokeWidth={4} /></g>)}
					{/* bench */}
					<rect x={PX0} y={1080} width={PX1 - PX0} height={200} fill="#B9C2D3" />
					<line x1={PX0} y1={1080} x2={PX1} y2={1080} stroke={INK} strokeWidth={6} />
				</Frame>
				{dish(330, 0, 0)}
				{dish(750, c, c)}
			</FullSvg>
			<At x={175} y={1150}><Icon name="microscope" size={140} /></At>
			<Tag x={330} y={620} text="warm nose" bg="#FF8A5B" fg="#fff" size={46} rot={-3} s={useSpring(2)} />
			<Tag x={750} y={620} text="cold nose" bg="#3D8BFD" fg="#fff" size={46} rot={3} s={useSpring(Math.max(2, tC))} />
			{f >= tS && <div style={{position: 'absolute', left: 620, top: 1120, transform: `translate(-50%,-50%) rotate(-6deg) scale(${2.2 - 1.4 * sp})`, opacity: Math.min(1, sp * 1.5), fontFamily: FONT, fontWeight: 900, fontSize: 150, color: RED, border: `12px solid ${RED}`, borderRadius: 30, padding: '0 30px 10px', background: 'rgba(255,255,255,0.88)', whiteSpace: 'nowrap', boxShadow: `0 8px 0 ${INK}`}}>{(v.stampText as string) ?? '−42%'}</div>}
		</>
	);
};

//   office – open office: wall, a snowy window, wall clock, plant, desks with laptops, a mug. A sick coworker (left) and
//            you (right). cues: sneeze (coworker snaps forward, ACHOO! bubble, droplet spray flies into your face). (011)
const Office: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tS = cue('sneeze', 20);
	const g = f - tS;
	const back = g < 0 ? -9 * ramp(f, tS - 14, tS) : 12 * Math.max(0, 1 - g / 12);
	const bub = useSpring(tS);
	const hit = g > 18;
	const ang = (f * 3) % 360;
	return (
		<>
			<FullSvg>
				<Frame id="office" fill="#F6E7C8">
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={40} fill="#E9D3A9" />
					{/* window with snow outside */}
					<rect x={380} y={470} width={320} height={260} rx={12} fill="#B7CFE6" stroke={INK} strokeWidth={7} />
					<g><clipPath id="owin"><rect x={384} y={474} width={312} height={252} /></clipPath><g clipPath="url(#owin)">
						<rect x={384} y={640} width={312} height={90} fill="#8592AE" />
						{Array.from({length: 14}, (_, i) => { const k = (f * 0.006 + random(`ow${i}`)) % 1; return <circle key={i} cx={390 + random(`ox${i}`) * 300} cy={474 + k * 260} r={5} fill="#fff" />; })}
					</g></g>
					<line x1={540} y1={470} x2={540} y2={730} stroke={INK} strokeWidth={6} />
					<line x1={380} y1={600} x2={700} y2={600} stroke={INK} strokeWidth={6} />
					{/* wall clock */}
					<circle cx={850} cy={530} r={56} fill="#fff" stroke={INK} strokeWidth={7} />
					<line x1={850} y1={530} x2={850} y2={494} stroke={INK} strokeWidth={6} strokeLinecap="round" />
					<line x1={850} y1={530} x2={850 + 34 * Math.cos((ang * Math.PI) / 180)} y2={530 + 34 * Math.sin((ang * Math.PI) / 180)} stroke={RED} strokeWidth={4} strokeLinecap="round" />
					{/* poster */}
					<rect x={160} y={480} width={150} height={190} rx={8} fill="#FFD23F" stroke={INK} strokeWidth={6} />
					<path d="M185 620 L230 560 L260 600 L285 540" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
					{/* floor */}
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#C9B48E" />
				</Frame>
			</FullSvg>
			{/* coworker (sick) + you */}
			<At x={300} y={960} style={{transform: `translate(-50%,-50%) rotate(${back}deg)`, transformOrigin: '50% 90%'}}><Character mood="sick" shirt="#E0833B" size={330} /></At>
			<At x={790} y={960}><Character mood={hit ? 'shocked' : 'neutral'} size={330} /></At>
			{/* desks in front */}
			<FullSvg>
				<rect x={PX0 + 4} y={1070} width={PX1 - PX0 - 8} height={40} fill="#A9764A" stroke={INK} strokeWidth={6} />
				<rect x={150} y={1110} width={24} height={150} fill="#7E5634" /><rect x={906} y={1110} width={24} height={150} fill="#7E5634" />
				{[300, 790].map((x, i) => <g key={i}><path d={`M${x - 85} 1068 L${x - 70} 1010 L${x + 70} 1010 L${x + 85} 1068 Z`} fill="#3A3F57" stroke={INK} strokeWidth={5} /><rect x={x - 60} y={1018} width={120} height={8} fill="#6FC3FF" opacity={0.6} /></g>)}
				{/* spray */}
				{g >= 0 && Array.from({length: 36}, (_, i) => {
					const sp = 0.7 + random(`sp${i}`) * 0.6;
					const q = Math.min(1.3, (g / 22) * sp);
					if (q > 1.25) return null;
					const ang2 = (random(`sa${i}`) - 0.5) * 0.7;
					const x = 360 + q * 430, y = 880 + Math.tan(ang2) * q * 300 + q * q * 30;
					const isV = i % 6 === 0;
					return isV ? <circle key={i} cx={x} cy={y} r={11} fill="#7BCB6E" stroke={INK} strokeWidth={3} opacity={1 - Math.max(0, q - 1) * 4} />
						: <circle key={i} cx={x} cy={y} r={5 + random(`ss${i}`) * 7} fill="#8FC8FF" stroke="#3D8BFD" strokeWidth={2} opacity={0.9 - Math.max(0, q - 1) * 3.5} />;
				})}
			</FullSvg>
			<At x={940} y={1035}><Icon name="hot-beverage" size={90} /></At>
			{g >= 0 && <Tag x={330} y={735} text="ACHOO!" bg="#fff" fg={RED} size={68} s={bub} rot={-6} />}
		</>
	);
};

//   vote – split screen debate: TEAM MOM (left, warm) vs TEAM YOU (right, blue, the mascot), a big VS, and a tug-of-war
//          bar that keeps fighting around 50% (opt still: locked at 50/50). cues: mom, you (that side jumps), comment (a comment bubble pops) (011)
const Vote: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tM = cue('mom', 6), tY = cue('you', 14), tC = cue('comment', NEVER);
	const jm = useSpring(tM, 8), jy = useSpring(tY, 8), cm = useSpring(tC), sayP = useSpring(2);
	const split = v.still ? 0.5 + 0.008 * Math.sin(f / 4) : 0.5 + 0.08 * Math.sin(f / 9) + 0.04 * Math.sin(f / 3.7);
	const vsP = 1 + 0.06 * Math.sin(f / 5);
	// opt zoom (013): slow push-in + drift across the beat so the camera never sits still
	const zk = v.zoom ? 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur))) : 1; // 013 judj: 1.12 pushed DIAGNOSED under the TikTok right rail
	const dx = v.zoom ? -30 + 10 * Math.sin(f / 40) : 0; // drift stays left of centre (right rail)
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${dx}px) scale(${zk})`, transformOrigin: '50% 55%'}}>
			<FullSvg>
				<Frame id="vote" fill="#CFE3FF">
					<path d={`M${PX0} ${PY0} L600 ${PY0} L480 ${PY1} L${PX0} ${PY1} Z`} fill="#FFD1DC" />
					<line x1={600} y1={PY0} x2={480} y2={PY1} stroke={INK} strokeWidth={8} />
					{Array.from({length: 10}, (_, i) => <circle key={i} cx={PX0 + 40 + random(`vl${i}`) * 380} cy={PY0 + 40 + random(`vt${i}`) * 780} r={8} fill="#FF9DB4" opacity={0.6} />)}
					{Array.from({length: 10}, (_, i) => <circle key={`r${i}`} cx={620 + random(`vr${i}`) * 330} cy={PY0 + 40 + random(`vu${i}`) * 780} r={8} fill="#8DB8F5" opacity={0.6} />)}
				</Frame>
				{/* tug bar */}
				<rect x={160} y={1140} width={760} height={64} rx={32} fill="#3D8BFD" stroke={INK} strokeWidth={7} />
				<rect x={164} y={1144} width={752 * split} height={56} rx={28} fill="#FF6F91" />
				<circle cx={164 + 752 * split} cy={1172} r={30} fill="#fff" stroke={INK} strokeWidth={6} />
			</FullSvg>
			<At x={300} y={830} s={0.9 + 0.1 * jm}><Icon name={(v.leftIcon as string) ?? 'woman'} size={270} /></At>
			{v.rightIcon ? <At x={v.labelSize ? 750 : 790} y={850} s={0.9 + 0.1 * jy}><Icon name={v.rightIcon as string} size={270} /></At> : <At x={790} y={850} s={0.9 + 0.1 * jy}><Character mood="confused" size={330} /></At>}
			<Tag x={300} y={1050} text={(v.leftLabel as string) ?? 'team mom'} bg="#FF6F91" fg="#fff" size={(v.labelSize as number) ?? 52} s={jm} rot={-4} />
			<Tag x={v.labelSize ? 720 : 790} y={1060} text={(v.rightLabel as string) ?? 'team you'} bg="#3D8BFD" fg="#fff" size={(v.labelSize as number) ?? 52} s={jy} rot={4} />
			<div style={{position: 'absolute', left: 545, top: 800, transform: `translate(-50%,-50%) rotate(-6deg) scale(${vsP})`, fontFamily: FONT, fontWeight: 900, fontSize: 120, color: YELLOW, WebkitTextStroke: `12px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 8px 0 ${INK}`}}>VS</div>
			{!!v.say && f < tC && <Tag x={540} y={560} text={v.say as string} bg="#fff" size={54} s={sayP} rot={-3} />}
			{f >= tC && <At x={540} y={560} s={cm}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', border: `7px solid ${INK}`, borderRadius: 30, padding: '8px 26px 12px', boxShadow: `0 7px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: 54, color: INK, whiteSpace: 'nowrap'}}><Icon name="speech-balloon" size={70} />{(v.ask as string) ?? 'PICK A SIDE'}</div></At>}
		</div>
	);
};

// ───────────── 012 type 1 diabetes ─────────────
/** A golden key (insulin). */
export const KeyShape: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; grey?: boolean}> = ({x, y, s = 1, rot = 0, o = 1, grey}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
		<circle cx={-34} cy={0} r={24} fill={grey ? '#A3A3B5' : '#FFC93C'} stroke={INK} strokeWidth={6} />
		<circle cx={-34} cy={0} r={9} fill={grey ? '#7C7C90' : '#E59E00'} />
		<rect x={-12} y={-8} width={66} height={16} rx={5} fill={grey ? '#A3A3B5' : '#FFC93C'} stroke={INK} strokeWidth={5} />
		<rect x={30} y={4} width={10} height={18} fill={grey ? '#A3A3B5' : '#FFC93C'} stroke={INK} strokeWidth={4} />
		<rect x={44} y={4} width={10} height={13} fill={grey ? '#A3A3B5' : '#FFC93C'} stroke={INK} strokeWidth={4} />
	</g>
);
/** A sugar cube with a sparkle. */
const Cube: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number}> = ({x, y, s = 1, o = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
		<rect x={-22} y={-22} width={44} height={44} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
		<path d="M-22 -10 L10 -10 L22 -22" fill="none" stroke="#C9D3E6" strokeWidth={4} />
		<circle cx={-8} cy={6} r={3} fill="#C9D3E6" /><circle cx={8} cy={10} r={3} fill="#C9D3E6" />
	</g>
);

/** Bedroom: window (sunrise or night sky), nightstand + lamp, picture frame, bed. The mascot sits up in bed.
 *  Shared by `scan` and `thirst`. */
export const Bedroom: React.FC<{id: string; night?: boolean; f: number}> = ({id, night, f}) => (
	<Frame id={id} fill={night ? '#2B2F5E' : '#FDE3C2'}>
		{/* window */}
		<rect x={600} y={470} width={300} height={280} rx={14} fill={night ? '#141633' : '#FFD9A0'} stroke={INK} strokeWidth={7} />
		{night ? <>
			<circle cx={820} cy={540} r={36} fill="#FFF3B0" />
			<circle cx={838} cy={530} r={32} fill="#141633" />
			{Array.from({length: 9}, (_, i) => <circle key={i} cx={620 + random(`st${i}`) * 260} cy={490 + random(`sy${i}`) * 230} r={3 + (i % 3)} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 25 + i))} />)}
		</> : <>
			<rect x={604} y={474} width={292} height={150} fill="#9AD0FF" />
			<circle cx={720} cy={650 - Math.min(40, f * 0.6)} r={48} fill="#FFB648" />
			<rect x={604} y={680} width={292} height={66} fill="#F59E5B" opacity={0.5} />
		</>}
		<line x1={750} y1={470} x2={750} y2={750} stroke={INK} strokeWidth={6} />
		<line x1={600} y1={610} x2={900} y2={610} stroke={INK} strokeWidth={6} />
		{/* picture frame */}
		<rect x={170} y={500} width={150} height={120} rx={8} fill={night ? '#5D6A88' : '#9FD8B5'} stroke={INK} strokeWidth={6} />
		<path d="M185 600 L230 550 L260 585 L300 540 L305 600 Z" fill={night ? '#3A4560' : '#3DBE6B'} />
		{/* floor */}
		<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill={night ? '#1E2246' : '#D9A877'} />
		{/* nightstand + lamp */}
		<rect x={820} y={1000} width={140} height={190} fill={night ? '#4A3B5C' : '#B27A4A'} stroke={INK} strokeWidth={6} />
		<line x1={830} y1={1090} x2={950} y2={1090} stroke={INK} strokeWidth={5} />
		<rect x={876} y={940} width={14} height={60} fill={INK} />
		<path d="M840 945 L926 945 L908 885 L858 885 Z" fill="#FFE28A" stroke={INK} strokeWidth={5} />
		{night && <circle cx={883} cy={930} r={120} fill="#FFE28A" opacity={0.18} />}
		{/* headboard */}
		<rect x={250} y={760} width={500} height={300} rx={30} fill={night ? '#5B4A86' : '#8E6FD6'} stroke={INK} strokeWidth={7} />
		<rect x={290} y={800} width={420} height={60} rx={20} fill={night ? '#6E5D9C' : '#A88BEA'} />
	</Frame>
);
/** The bed's blanket + pillow edge, drawn OVER the mascot. */
export const Blanket: React.FC<{night?: boolean}> = ({night}) => (
	<FullSvg>
		<path d="M170 1080 Q540 1040 830 1080 L830 1250 L170 1250 Z" fill={night ? '#3C6BB8' : '#5AA8F0'} stroke={INK} strokeWidth={7} />
		<path d="M200 1110 Q540 1080 800 1110" fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} />
		{[300, 450, 600, 740].map((x) => <circle key={x} cx={x} cy={1180} r={10} fill="#fff" opacity={0.45} />)}
	</FullSvg>
);
/** Phone with a glucose screen. mode: ok (green, value + →), low (red LOW ↓, rings), rise (green ↑). */
export const Phone: React.FC<{x: number; y: number; mode: 'ok' | 'low' | 'rise' | 'off'; f: number; value?: string; rot?: number}> = ({x, y, mode, f, value = '112', rot = 0}) => {
	const pulse = 0.5 + 0.5 * Math.sin(f / 5);
	const scr = mode === 'low' ? lerpC('#C81E36', '#FF5A6E', pulse) : mode === 'off' ? '#1E2033' : '#20B26B';
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot})`}>
			{mode === 'low' && [0, 1, 2].map((k) => { const q = ((f + k * 10) % 30) / 30; return <rect key={k} x={-60 - q * 60} y={-100 - q * 60} width={120 + q * 120} height={200 + q * 120} rx={30 + q * 20} fill="none" stroke={RED} strokeWidth={8 * (1 - q)} opacity={1 - q} />; })}
			<rect x={-60} y={-100} width={120} height={200} rx={22} fill={INK} />
			<rect x={-50} y={-86} width={100} height={172} rx={12} fill={scr} />
			{mode === 'low' && <><text x={0} y={-10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#fff">LOW</text><text x={0} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#fff">↓</text></>}
			{mode === 'ok' && <><text x={0} y={-4} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#fff">{value}</text><text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#fff">mg/dL →</text></>}
			{mode === 'rise' && <text x={0} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill="#fff">↑</text>}
		</g>
	);
};

//   scan – bedroom (sunrise or night): the mascot sits up in bed with a round glucose sensor on his arm; on cue `scan` the
//          phone moves to the sensor, scan rings, and a big reading pops up (green, in range). opts: night, mode ('alarm' =
//          3 AM: the phone on the nightstand screams LOW ↓ and vibrates, mascot jolts awake; 'sip' = half-asleep mascot
//          drinking a juice box, phone shows ↑), value (reading, default 112), mood. cues: scan, wake (012 type 1 diabetes)
const Scan: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const mode = (v.mode as string) ?? 'scan';
	const night = !!v.night || mode !== 'scan';
	const tS = cue('scan', 10), tW = cue('wake', 6);
	const reach = inOut(ramp(f, tS - 12, tS));
	const read = useSpring(tS + 4);
	const beepP = useSpring(2);
	const sensP = useSpring(3);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const SX = 418, SY = 1036; // sensor on his arm
	const woke = f >= tW;
	const mood: Mood = (v.mood as Mood) ?? (mode === 'alarm' ? (woke ? 'shocked' : 'sleepy') : mode === 'sip' ? 'sleepy' : 'neutral');
	const jolt = mode === 'alarm' && woke ? Math.max(0, 1 - (f - tW) / 10) * -30 : 0;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: mode === 'scan' ? '42% 52%' : '60% 50%'}}>
			<FullSvg><Bedroom id={`bed${mode}`} night={night} f={f} /></FullSvg>
			<At x={540} y={905 + jolt}><Character mood={mood} size={380} /></At>
			<Blanket night={night} />
			<FullSvg>
				{/* the sensor: white disc on the upper arm */}
				<circle cx={SX} cy={SY} r={34} fill="#fff" stroke={INK} strokeWidth={7} />
				<circle cx={SX} cy={SY} r={12} fill="#C9D3E6" />
				{mode === 'scan' && <>
					{f >= tS && [0, 1].map((k) => { const q = ((f - tS + k * 9) % 18) / 18; return <circle key={k} cx={SX} cy={SY} r={30 + q * 80} fill="none" stroke="#20B26B" strokeWidth={7 * (1 - q)} opacity={f - tS < 40 ? 1 - q : 0} />; })}
					<Phone x={700 - 230 * reach} y={1060 - 20 * reach} mode={f >= tS ? 'ok' : 'off'} f={f} value={(v.value as string) ?? '112'} rot={-10 + 10 * reach} />
				</>}
				{mode === 'alarm' && <Phone x={800} y={850} mode="low" f={f} rot={Math.sin(f * 1.3) * 5} />}
				{mode === 'sip' && <Phone x={800} y={850} mode="rise" f={f} />}
			</FullSvg>
			{mode === 'sip' && <At x={600} y={985 + Math.sin(f / 7) * 6} style={{transform: `translate(-50%,-50%) rotate(-12deg)`}}><Icon name="beverage-box" size={150} /></At>}
			{mode === 'scan' && <Tag x={300} y={1150} text="sensor" bg="#fff" size={38} s={sensP} rot={-6} />}
			{mode === 'scan' && f >= tS + 4 && <Tag x={700} y={760} text={`${(v.value as string) ?? '112'} mg/dL`} bg="#20B26B" fg="#fff" size={60} s={read} rot={-3} />}
			{mode === 'alarm' && <Tag x={640} y={690} text="BEEP BEEP BEEP" bg={RED} fg="#fff" size={54} s={beepP} rot={-4} />}
		</div>
	);
};

//   pancreas – inside the body: the pancreas with glowing insulin factories (islets) popping out golden keys. On cue `attack`
//              immune cells with angry eyes swarm in and the factories go grey and stop making keys. opts: label (012),
//              calm (014 type 2: no attack, the factories keep working; `note` = a green tag on top, e.g. "still making insulin")
const Pancreas: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tA = v.calm ? NEVER : cue('attack', 20);
	const noteP = useSpring(10);
	const isl = [[300, 860], [440, 820], [580, 860], [720, 820], [840, 870]];
	const zk = 1 + 0.14 * inOut(ramp(f, 0, Math.max(30, dur)));
	const lbl = useSpring(4), atk = useSpring(tA + 22);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 47%'}}>
			<FullSvg>
				<Frame id="panc" fill="#FFE1E4">
					{Array.from({length: 12}, (_, i) => <circle key={i} cx={PX0 + random(`pb${i}`) * 860} cy={PY0 + random(`pc${i}`) * 860} r={30 + random(`pr${i}`) * 50} fill="#FFC9D0" opacity={0.6} />)}
				</Frame>
				{/* pancreas: a long lumpy organ */}
				<path d="M200 900 Q180 780 320 770 Q460 740 600 770 Q760 740 880 800 Q960 850 900 930 Q820 980 660 950 Q500 990 360 960 Q220 990 200 900 Z" fill="#F7A072" stroke={INK} strokeWidth={8} />
				{Array.from({length: 16}, (_, i) => <circle key={i} cx={240 + (i % 8) * 85 + (i > 7 ? 40 : 0)} cy={i > 7 ? 920 : 820} r={22} fill="#F28C5B" opacity={0.7} />)}
				{isl.map(([x, y], i) => {
					const hit = ramp(f, tA + 14 + i * 4, tA + 26 + i * 4);
					const glow = (1 - hit) * (0.6 + 0.4 * Math.sin(f / 6 + i));
					// keys rising out of each working factory
					const keys = [0, 1].map((k) => {
						const ph = ((f + i * 11 + k * 22) % 44) / 44;
						const born = f - ph * 44;
						if (born > tA + 14 + i * 4) return null; // no new keys once it is hit
						return <KeyShape key={k} x={x + 10 * Math.sin(ph * 6 + i)} y={y - 40 - ph * 200} s={0.55} rot={-30} o={1 - ph} />;
					});
					return (
						<g key={i}>
							{keys}
							<circle cx={x} cy={y} r={46 + 8 * glow} fill="#FFE066" opacity={0.35 * glow} />
							<circle cx={x} cy={y} r={38} fill={lerpC('#FFD23F', '#9A9AAE', hit)} stroke={INK} strokeWidth={6} />
							{[[-12, -10], [12, -8], [0, 12]].map(([dx, dy], k) => <circle key={k} cx={x + dx} cy={y + dy} r={7} fill={lerpC('#E59E00', '#7C7C90', hit)} />)}
							{hit > 0.6 && <path d={`M${x - 20} ${y - 26} L${x - 4} ${y - 4} L${x - 14} ${y + 6} L${x + 6} ${y + 28}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
						</g>
					);
				})}
				{/* immune cells swarming in */}
				{f >= tA && isl.map(([x, y], i) => {
					const from = [[PX0 - 60, 500], [PX0 - 60, 1200], [540, PY1 + 60], [PX1 + 60, 520], [PX1 + 60, 1180]][i];
					const q = inOut(ramp(f, tA + i * 4, tA + 16 + i * 4));
					const jx = q >= 1 ? Math.sin(f * 0.9 + i) * 6 : 0;
					const cx = from[0] + (x + (i % 2 ? 34 : -34) - from[0]) * q + jx, cy = from[1] + (y - 40 - from[1]) * q;
					return (
						<g key={`im${i}`} transform={`translate(${cx} ${cy})`}>
							<circle r={36} fill="#F4F1FF" stroke={INK} strokeWidth={6} />
							{[0, 1, 2, 3, 4].map((k) => { const a = (k / 5) * Math.PI * 2 + f / 15; return <circle key={k} cx={Math.cos(a) * 36} cy={Math.sin(a) * 36} r={9} fill="#D9D2FF" stroke={INK} strokeWidth={3} />; })}
							<line x1={-18} y1={-14} x2={-4} y2={-6} stroke={INK} strokeWidth={5} strokeLinecap="round" />
							<line x1={18} y1={-14} x2={4} y2={-6} stroke={INK} strokeWidth={5} strokeLinecap="round" />
							<circle cx={-10} cy={2} r={5} fill={INK} /><circle cx={10} cy={2} r={5} fill={INK} />
							<path d="M-10 18 Q0 10 10 18" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
						</g>
					);
				})}
			</FullSvg>
			<Tag x={540} y={1060} text={(v.label as string) ?? 'pancreas'} bg="#F7A072" size={50} s={lbl} rot={-2} />
			{f >= tA + 22 && <Tag x={540} y={560} text="your own immune system" bg={RED} fg="#fff" size={46} s={atk} rot={-3} />}
			{!!v.note && <Tag x={540} y={560} text={v.note as string} bg={GREEN} fg="#fff" size={48} s={noteP} rot={-3} />}
		</div>
	);
};

//   key – insulin as a key: a body cell with a locked door on its left, sugar cubes in the blood bumping against it. On cue
//         `key` a golden INSULIN key flies in, unlocks the door, and the sugar streams inside; the cell lights up. (012)
//         rusty (014 type 2): rusty door + lock; the key arrives but only jiggles, the door never opens, more sugar piles up
//         outside (LOCKED tag). cue `rust` = rust flakes fall + an INSULIN RESISTANCE tag. on = key already at the door.
const KeyLock: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const rusty = !!v.rusty;
	const tK = v.on ? -40 : cue('key', 10), tR = rusty ? cue('rust', NEVER) : NEVER;
	const fly = inOut(ramp(f, tK, tK + 16));
	const open = rusty ? 0 : ramp(f, tK + 20, tK + 30);
	const jig = rusty && f >= tK + 16 ? Math.sin((f - tK) / 2.2) * 16 : 0;
	const lockP = useSpring(tK + 24), rustP = useSpring(tR, 9);
	const CX = 730, CY0 = 840, DX = 505;
	const kx = 150 + (DX - 70 - 150) * fly, ky = 520 + (CY0 - 520) * fly;
	const lit = rusty ? 0 : ramp(f, tK + 34, tK + 50);
	const cellP = useSpring(4), keyP = useSpring(tK + 4), litP = useSpring(tK + 42);
	const cubes = Array.from({length: rusty ? 12 : 9}, (_, i) => {
		if (open <= 0 || f < tK + 30) {
			// waiting outside, bumping against the door
			const x = 185 + (i % 3) * 100 + Math.max(0, Math.sin(f / 6 + i)) * 40 * (i % 3 === 2 ? 1 : 0.3);
			const y = 720 + Math.floor(i / 3) * 110 + Math.sin(f / 9 + i) * 10;
			return <Cube key={i} x={x} y={y} s={1.5} rot={Math.sin(f / 10 + i) * 12} />;
		}
		const k = ((f - tK - 30) / 40 + i / 9) % 1;
		const x = 160 + k * (CX - 160), y = CY0 + Math.sin(k * 6 + i) * 70 * (1 - k);
		return <Cube key={i} x={x} y={y} s={1.5 * (1 - 0.4 * Math.max(0, (k - 0.6) / 0.4))} o={k > 0.85 ? (1 - k) / 0.15 : 1} rot={k * 200} />;
	});
	return (
		<>
			<FullSvg>
				<Frame id="key" fill="#FFD3DA">
					{Array.from({length: 7}, (_, i) => { const x = PX0 + ((f * 2 + i * 140) % 960) - 60; return <g key={i} transform={`translate(${x} ${PY0 + 100 + (i % 4) * 230})`}><ellipse rx={30} ry={20} fill="#F28C9B" opacity={0.55} /></g>; })}
				</Frame>
				{/* the cell */}
				<circle cx={CX} cy={CY0} r={250 + 10 * lit * Math.sin(f / 6)} fill={lerpC('#FFF4D6', '#FFE58A', lit)} stroke={INK} strokeWidth={10} />
				{lit > 0 && <circle cx={CX} cy={CY0} r={300} fill="#FFE066" opacity={0.25 * lit} />}
				<circle cx={CX + 60} cy={CY0 - 30} r={70} fill="#F7C6A0" stroke={INK} strokeWidth={6} />
				{/* the door in the cell wall */}
				<rect x={DX - 30} y={CY0 - 80} width={60} height={160} rx={10} fill={rusty ? '#8A4A2B' : '#A4723F'} stroke={INK} strokeWidth={6} transform={`rotate(${-75 * open} ${DX - 30} ${CY0 - 80})`} />
				{rusty && [[-14, -50, 9], [10, -20, 12], [-8, 20, 10], [14, 54, 8], [-16, 62, 7]].map(([dx, dy, r], i) => <circle key={i} cx={DX + dx} cy={CY0 + dy} r={r} fill="#D2691E" opacity={0.85} />)}
				{open < 0.5 && <g transform={`translate(${DX} ${CY0})`}><rect x={-16} y={-8} width={32} height={26} rx={5} fill={rusty ? '#B5651D' : '#FFC93C'} stroke={INK} strokeWidth={4} /><path d="M-10 -8 Q-10 -26 0 -26 Q10 -26 10 -8" fill="none" stroke={INK} strokeWidth={5} /></g>}
				{rusty && f >= tR && Array.from({length: 10}, (_, i) => { const q = ((f - tR + i * 5) % 30) / 30; const fx = DX - 30 + random(`rf${i}`) * 60, fy = CY0 - 60 + q * 220; return <rect key={`fl${i}`} x={fx} y={fy} width={11} height={8} rx={2} fill={i % 2 ? '#D2691E' : '#8A4A2B'} opacity={1 - q} transform={`rotate(${q * 300 + i * 40} ${fx} ${fy})`} />; })}
				{cubes}
				{f >= tK && open < 1 && <KeyShape x={kx} y={ky} s={1.4} rot={-20 * (1 - fly) + jig} />}
			</FullSvg>
			<Tag x={CX} y={CY0 + 300} text="your cell" bg="#fff" size={44} s={cellP} rot={2} />
			{f >= tK && f < tR && <Tag x={300} y={540} text="insulin = key" bg="#FFC93C" size={52} s={keyP} rot={-4} />}
			{lit > 0.3 && <Tag x={CX} y={560} text="energy!" bg={GREEN} fg="#fff" size={50} s={litP} rot={3} />}
			{rusty && f >= tK + 24 && f < tR && <Tag x={CX} y={560} text="locked" bg={RED} fg="#fff" size={56} s={lockP} rot={3} />}
			{rusty && f >= tR && <Tag x={600} y={560} text="insulin resistance" bg={RED} fg="#fff" size={54} s={rustP} rot={-3} />}
		</>
	);
};

//   kitchen – morning kitchen: cabinets, sunny window, fridge, coffee maker, a counter with toast on a plate. The mascot
//             behind the counter; a CARBS counter ticks up over the toast (cue count), then on cue `inject` an insulin pen
//             comes to his belly with a click ring. opts: carbs (final number, default 30) (012)
//             coffee (014): no carbs/pen; tired mascot with a steaming mug, a low battery "8 HRS OF SLEEP" tag; cue `blame`
//             = the mug shakes and an "IT'S THE COFFEE... RIGHT?" tag pops. opts: mood
const Kitchen: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const cof = !!v.coffee;
	const tC = cof ? NEVER : cue('count', 4), tI = cof ? NEVER : cue('inject', 40);
	const tB = cof ? cue('blame', NEVER) : NEVER;
	const batP = useSpring(3), blP = useSpring(tB, 9);
	const zk = cof ? 1 + 0.12 * inOut(ramp(f, 0, 90)) : 1;
	const n = Math.round(((v.carbs as number) ?? 30) * ramp(f, tC, tC + 26));
	const pen = inOut(ramp(f, tI - 10, tI + 2));
	const click = f - tI - 2;
	const carbP = useSpring(tC), clickP = useSpring(tI + 2);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '38% 55%'}}>
			<FullSvg>
				<Frame id="kit" fill="#FFF0D9">
					{/* tiles */}
					{Array.from({length: 8}, (_, i) => <line key={i} x1={PX0} y1={830 + i * 30} x2={PX1} y2={830 + i * 30} stroke="#F2DDBA" strokeWidth={3} />)}
					{/* upper cabinets */}
					{[140, 330].map((x) => <g key={x}><rect x={x} y={440} width={170} height={200} rx={8} fill="#6FC3B2" stroke={INK} strokeWidth={6} /><circle cx={x + 150} cy={600} r={7} fill={INK} /></g>)}
					{/* window */}
					<rect x={540} y={450} width={220} height={210} rx={12} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					<circle cx={700} cy={510} r={34} fill="#FFD23F" />
					<line x1={650} y1={450} x2={650} y2={660} stroke={INK} strokeWidth={5} />
					{/* fridge */}
					<rect x={800} y={480} width={180} height={720} rx={18} fill="#E8EEF7" stroke={INK} strokeWidth={6} />
					<line x1={800} y1={720} x2={980} y2={720} stroke={INK} strokeWidth={5} />
					<rect x={820} y={620} width={14} height={70} rx={7} fill={INK} /><rect x={820} y={740} width={14} height={90} rx={7} fill={INK} />
					<rect x={880} y={520} width={50} height={40} fill="#FF8A5B" stroke={INK} strokeWidth={3} transform="rotate(6 905 540)" />
				</Frame>
			</FullSvg>
			<At x={370} y={930}><Character mood={cof ? ((v.mood as Mood) ?? 'tired') : f >= tI ? 'neutral' : 'confused'} size={360} /></At>
			<FullSvg>
				{/* counter */}
				<rect x={PX0 + 4} y={1080} width={690} height={186} fill="#E7B77A" stroke={INK} strokeWidth={6} />
				<rect x={PX0 - 4} y={1062} width={706} height={30} rx={8} fill="#C98A4B" stroke={INK} strokeWidth={6} />
				{[200, 420].map((x) => <rect key={x} x={x} y={1120} width={180} height={120} rx={8} fill="none" stroke={INK} strokeWidth={4} />)}
				{/* coffee maker */}
				<rect x={150} y={940} width={90} height={122} rx={10} fill="#3A3F57" stroke={INK} strokeWidth={5} />
				<rect x={170} y={1000} width={50} height={50} rx={6} fill="#8FC8FF" opacity={0.7} />
				{/* plate */}
				<ellipse cx={610} cy={1058} rx={110} ry={22} fill="#fff" stroke={INK} strokeWidth={5} />
				{/* pen */}
				{f >= tI - 10 && <g transform={`translate(${700 - 240 * pen} ${980 + 60 * pen}) rotate(${-50 + 20 * pen})`}>
					<rect x={-14} y={-90} width={28} height={160} rx={10} fill="#3D8BFD" stroke={INK} strokeWidth={5} />
					<rect x={-14} y={-110} width={28} height={30} rx={8} fill="#FFD23F" stroke={INK} strokeWidth={5} />
					<rect x={-8} y={-40} width={16} height={36} rx={4} fill="#DDEBFF" stroke={INK} strokeWidth={3} />
					<line x1={0} y1={70} x2={0} y2={92} stroke="#9AA3B8" strokeWidth={4} />
				</g>}
				{click >= 0 && click < 16 && <circle cx={460} cy={1040} r={20 + click * 5} fill="none" stroke={YELLOW} strokeWidth={10 * (1 - click / 16)} />}
			</FullSvg>
			{!cof && <At x={610} y={1010}><Icon name="bread" size={130} /></At>}
			{!cof && <Tag x={700} y={890} text={`carbs: ${n} g`} bg="#fff" size={50} s={carbP} rot={-3} />}
			{f >= tI && <Tag x={420} y={1180} text="click" bg={YELLOW} size={44} s={clickP} rot={4} />}
			{cof && <>
				{/* steam + the mug in his hand */}
				<FullSvg>{[0, 1, 2].map((k) => { const q = ((f + k * 12) % 36) / 36; return <path key={k} d={`M${560 + k * 26} ${960 - q * 90} q12 -18 0 -36 q-12 -18 0 -36`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.9 * (1 - q)} />; })}</FullSvg>
				<At x={585} y={1015} style={{transform: `translate(-50%,-50%) rotate(${f >= tB ? Math.sin(f * 1.4) * 8 * Math.max(0, 1 - (f - tB) / 24) : 0}deg)`}}><Icon name="hot-beverage" size={170} /></At>
				<At x={720} y={640} s={batP}><div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#fff', border: `6px solid ${INK}`, borderRadius: 22, padding: '6px 22px 8px', boxShadow: `0 6px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: 44, color: INK, whiteSpace: 'nowrap'}}><Icon name="low-battery" size={70} />8 HRS OF SLEEP</div></At>
				{f >= tB && <Tag x={540} y={790} text="it's the coffee... right?" bg={YELLOW} size={46} s={blP} rot={-4} />}
			</>}
		</div>
	);
};

//   meeting – conference room: whiteboard chart, window, wall clock, long table with laptops, two coworkers and the mascot in
//             the middle. cues: shake (the mascot trembles, worried), sweat (sweat + coworkers turn and stare), faint (he slides off the chair to the
//             floor; coworkers shocked), call (the right coworker holds up a phone: CALLING 911). opts: fainted (start on the floor) (012)
const Meeting: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tF = v.fainted ? -100 : cue('faint', NEVER), tC = cue('call', NEVER);
	// 013 interrupt mode (opt calm): no shaking; cues talk (left coworker presents, speech bubble), hold (mascot bobs, lips
	// pressed: holding it in), interrupt (mascot pops up with a huge bubble, the coworker's bubble breaks, both coworkers stare)
	const calm = !!v.calm;
	const tS = v.fainted ? -100 : calm ? NEVER : cue('shake', 20), tW = v.fainted ? -100 : calm ? NEVER : cue('sweat', tS + 15);
	const tTalk = cue('talk', calm ? 2 : NEVER), tHold = cue('hold', NEVER), tI = cue('interrupt', NEVER);
	const talkP = useSpring(tTalk), intP = useSpring(tI, 8);
	const fall = inOut(ramp(f, tF, tF + 12));
	const callP = useSpring(tC);
	const sh = f >= tS && fall === 0 ? Math.sin(f * 1.9) * 7 : 0;
	const hold = f >= tHold && f < tI ? Math.abs(Math.sin(f / 2.6)) * -12 : 0;
	const pop = f >= tI ? -50 * intP : 0;
	const zk = calm ? 1 + 0.18 * inOut(ramp(f, 0, Math.max(30, dur))) : 1 + 0.16 * inOut(ramp(f, tS, Math.max(tS + 30, dur)));
	const ang = (f * 2) % 360;
	const shakyP = useSpring(tS);
	const stare = f >= tI;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: calm ? (v.focus === 'you' ? '50% 52%' : '35% 50%') : '50% 48%'}}>
			<FullSvg>
				<Frame id="meet" fill="#E3ECFF">
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={36} fill="#C9D7F5" />
					{/* whiteboard with a chart */}
					<rect x={160} y={470} width={380} height={240} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
					{[[200, 80], [260, 130], [320, 100], [380, 170], [440, 150]].map(([x, h], i) => <rect key={i} x={x} y={680 - h} width={40} height={h} fill={[BLUE, GREEN, '#FF8A5B', BLUE, GREEN][i]} stroke={INK} strokeWidth={4} />)}
					{/* window */}
					<rect x={620} y={470} width={190} height={240} rx={10} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					<rect x={624} y={620} width={182} height={86} fill="#8592AE" />
					{[640, 690, 750].map((x, i) => <rect key={i} x={x} y={560 + i * 15} width={40} height={150} fill="#5D6A88" stroke={INK} strokeWidth={3} />)}
					{/* wall clock */}
					<circle cx={890} cy={540} r={50} fill="#fff" stroke={INK} strokeWidth={6} />
					<line x1={890} y1={540} x2={890} y2={506} stroke={INK} strokeWidth={6} strokeLinecap="round" />
					<line x1={890} y1={540} x2={890 + 30 * Math.cos((ang * Math.PI) / 180)} y2={540 + 30 * Math.sin((ang * Math.PI) / 180)} stroke={RED} strokeWidth={4} />
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#9AA3B8" />
				</Frame>
			</FullSvg>
			<At x={230} y={950}><Character mood={f >= tF || stare ? 'shocked' : f >= tW ? 'worried' : 'neutral'} shirt="#E0833B" glasses={false} size={280} /></At>
			<At x={850} y={950 - 40 * callP}><Character mood={f >= tF || stare ? 'shocked' : f >= tW ? 'confused' : 'happy'} shirt="#7BCB6E" glasses={false} size={280} /></At>
			{fall < 1 && <At x={540 + sh} y={920 + 120 * fall + hold + pop} style={{transform: `translate(-50%,-50%) rotate(${-80 * fall}deg)`, opacity: 1 - fall}}><Character mood={stare ? 'happy' : f >= tHold ? 'worried' : f >= tW ? 'pain' : f >= tS ? 'worried' : 'neutral'} sweat={f >= tW || (f >= tHold && !stare)} size={340} /></At>}
			<FullSvg>
				<rect x={PX0 + 4} y={1070} width={PX1 - PX0 - 8} height={44} rx={10} fill="#A9764A" stroke={INK} strokeWidth={6} />
				<rect x={180} y={1114} width={22} height={150} fill="#7E5634" /><rect x={880} y={1114} width={22} height={150} fill="#7E5634" />
				{[230, 540, 850].map((x, i) => <g key={i}><path d={`M${x - 75} 1068 L${x - 62} 1015 L${x + 62} 1015 L${x + 75} 1068 Z`} fill="#3A3F57" stroke={INK} strokeWidth={5} /><rect x={x - 52} y={1023} width={104} height={8} fill="#6FC3FF" opacity={0.6} /></g>)}
			</FullSvg>
			{fall > 0 && <At x={540} y={1185 - 60 * (1 - fall)} style={{transform: `translate(-50%,-50%) rotate(${-90 + 10 * (1 - fall)}deg)`, opacity: fall}}><Character mood="sleepy" size={260} /></At>}
			{f >= tC && <At x={900} y={760} s={callP} style={{transform: `translate(-50%,-50%) rotate(${8 + Math.sin(f / 4) * 3}deg) scale(${callP})`}}><Icon name="mobile-phone" size={130} /></At>}
			{f >= tC && <Tag x={700} y={640} text="calling 911" bg={RED} fg="#fff" size={46} s={callP} rot={4} />}
			{f >= tS && fall === 0 && <Tag x={540} y={640} text="shaky" bg="#fff" fg={RED} size={50} s={shakyP} rot={-5} />}
			{f >= tTalk && f < tI + 6 && <Bubble x={350} y={730} text={'so, the Q3 numbers' + '.'.repeat(1 + (Math.floor(f / 8) % 3))} size={34} tail="l" s={f >= tI ? talkP * (1 - ramp(f, tI, tI + 6)) : talkP} />}
			{f >= tI && <Bubble x={560} y={660} text="oh! also—!" size={72} fg={RED} rot={-4} s={intP} />}
		</div>
	);
};

//   candy – candy store: shelves of colourful jars, a striped awning, a counter piled with candy; the mascot behind it.
//           cue `cross`: a huge red X slams over the candy pile. opts: mood (012: "it's not from eating candy")
const Candy: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const tX = cue('cross', 20);
	const xP = useSpring(tX, 9);
	const jars = ['#FF6F91', '#FFD23F', '#7BCB6E', '#5AA8F0', '#B983FF', '#FF8A5B'];
	return (
		<>
			<FullSvg>
				<Frame id="candy" fill="#FFF1F6">
					{/* awning */}
					{Array.from({length: 9}, (_, i) => <path key={i} d={`M${PX0 + i * 96} ${PY0} L${PX0 + (i + 1) * 96} ${PY0} L${PX0 + (i + 1) * 96} ${PY0 + 70} Q${PX0 + i * 96 + 48} ${PY0 + 100} ${PX0 + i * 96} ${PY0 + 70} Z`} fill={i % 2 ? '#fff' : '#FF6F91'} stroke={INK} strokeWidth={4} />)}
					{/* two shelves of jars */}
					{[640, 820].map((y, r) => <g key={r}>
						<rect x={PX0} y={y} width={PX1 - PX0} height={16} fill="#C98A4B" stroke={INK} strokeWidth={4} />
						{Array.from({length: 7}, (_, i) => { const x = PX0 + 70 + i * 122; const c = jars[(i + r * 3) % jars.length]; return <g key={i}>
							<rect x={x - 38} y={y - 100} width={76} height={100} rx={16} fill="#E8F4FF" stroke={INK} strokeWidth={4} opacity={0.95} />
							{[0, 1, 2, 3].map((k) => <circle key={k} cx={x - 18 + (k % 2) * 36} cy={y - 24 - Math.floor(k / 2) * 30} r={14} fill={c} stroke={INK} strokeWidth={2} />)}
							<rect x={x - 30} y={y - 112} width={60} height={16} rx={5} fill={c} stroke={INK} strokeWidth={3} />
						</g>; })}
					</g>)}
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#F7C6D9" />
				</Frame>
			</FullSvg>
			<At x={300} y={990}><Character mood={(v.mood as Mood) ?? 'confused'} size={340} /></At>
			<FullSvg>
				<rect x={PX0 + 4} y={1090} width={PX1 - PX0 - 8} height={176} fill="#FF9DB4" stroke={INK} strokeWidth={6} />
				<rect x={PX0 - 4} y={1072} width={PX1 - PX0 + 8} height={30} rx={8} fill="#fff" stroke={INK} strokeWidth={6} />
			</FullSvg>
			<At x={640} y={1010}><Icon name="candy" size={150} /></At>
			<At x={790} y={985}><Icon name="lollipop" size={170} /></At>
			<At x={900} y={1020}><Icon name="candy" size={120} /></At>
			{f >= tX && <FullSvg><g transform={`translate(770 1000) scale(${2 - xP})`} opacity={Math.min(1, xP * 1.5)}>
				<line x1={-170} y1={-130} x2={170} y2={130} stroke={RED} strokeWidth={34} strokeLinecap="round" />
				<line x1={170} y1={-130} x2={-170} y2={130} stroke={RED} strokeWidth={34} strokeLinecap="round" />
			</g></FullSvg>}
		</>
	);
};

//   thirst – night bedroom: the mascot sits in bed gulping a big glass of water (the level keeps dropping and refilling);
//            on cue `pee` a BATHROOM TRIPS counter with a toilet ticks up. opts: trips (final count, default 4) (012),
//            dawn (014: sunrise window + day blanket, for a 7 AM "peed all night" beat), tag (default "so thirsty")
const Thirst: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const night = !v.dawn;
	const tP = cue('pee', 30);
	const lvl = 1 - ((f % 36) / 36);
	const trips = Math.min((v.trips as number) ?? 4, 1 + Math.floor(Math.max(0, f - tP) / 9));
	const zk = 1 + 0.08 * inOut(ramp(f, 0, Math.max(30, dur)));
	const thP = useSpring(4), peeP = useSpring(tP);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 50%'}}>
			<FullSvg><Bedroom id={`bedthirst${night ? '' : 'd'}`} night={night} f={f} /></FullSvg>
			<At x={540} y={905}><Character mood="tired" size={380} /></At>
			<Blanket night={night} />
			<FullSvg>
				{/* big glass of water at his mouth */}
				<g transform={`translate(640 980) rotate(${-20 - 10 * Math.sin(f / 6)})`}>
					<path d="M-45 -90 L45 -90 L35 90 L-35 90 Z" fill="#E6F4FF" stroke={INK} strokeWidth={6} />
					<path d={`M${-35 - 10 * lvl} ${90 - 170 * lvl} L${35 + 10 * lvl} ${90 - 170 * lvl} L35 86 L-35 86 Z`} fill="#5AA8F0" opacity={0.85} />
				</g>
			</FullSvg>
			<Tag x={360} y={700} text={(v.tag as string) ?? 'so thirsty'} bg="#5AA8F0" fg="#fff" size={48} s={thP} rot={-4} />
			{f >= tP && <At x={540} y={560} s={peeP}>
				<div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, padding: '8px 26px 10px', boxShadow: `0 7px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: 50, color: INK, whiteSpace: 'nowrap'}}>
					<Icon name="toilet" size={80} />BATHROOM TRIPS: <span style={{color: RED, fontSize: 66}}>{trips}</span>
				</div>
			</At>}
		</div>
	);
};

// ───────────── 013 ADHD ─────────────
/** Speech/thought bubble as a white pill with a tail. */
export const Bubble: React.FC<{x: number; y: number; text: string; s?: number; size?: number; fg?: string; rot?: number; tail?: 'l' | 'r' | 'c'}> = ({x, y, text, s = 1, size = 48, fg = INK, rot = 0, tail = 'c'}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`}}>
		<div style={{position: 'relative', background: '#fff', color: fg, fontFamily: FONT, fontWeight: 900, fontSize: size, padding: '10px 28px 14px', borderRadius: 34, border: `6px solid ${INK}`, boxShadow: `0 6px 0 ${INK}`, whiteSpace: 'nowrap', textTransform: 'uppercase'}}>
			{text}
			<div style={{position: 'absolute', bottom: -26, left: tail === 'l' ? '22%' : tail === 'r' ? '72%' : '46%', width: 0, height: 0, borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderTop: `26px solid ${INK}`}} />
		</div>
	</div>
);

//   hunt – front hallway, morning: front door with a sunny window, coat hooks with a jacket, a round mirror, a side table
//          with an EMPTY key bowl, a plant, sunbeams across the floor. The mascot twists left/right while stuff (sock,
//          cushion, paper) flies over his shoulder. cues: keys (KEYS? tag + bowl wobble), phone (PHONE? tag + dashed phone
//          outline where it should be), gone (mood shocked, sweat). (013 ADHD)
const Hunt: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tK = cue('keys', 6), tP = cue('phone', 30), tG = cue('gone', tP + 12);
	const kP = useSpring(tK), pP = useSpring(tP);
	const D = Math.max(30, dur);
	const zk = 1 + 0.12 * inOut(ramp(f, 0, D));
	const pan = 40 - 80 * inOut(ramp(f, 0, D));
	const turn = Math.sin(f / 4.5) * 9;
	const wob = f >= tK ? Math.sin((f - tK) * 1.3) * 9 * Math.max(0, 1 - (f - tK) / 26) : 0;
	const things = ['#FF6F91', '#fff', '#7BCB6E', '#5AA8F0'];
	return (
		<div style={{position: 'absolute', inset: 0, transform: `translateX(${pan}px) scale(${zk})`, transformOrigin: '50% 50%'}}>
			<FullSvg>
				<Frame id="hunt" fill="#FFF1DA">
					{/* wallpaper stripes */}
					{Array.from({length: 10}, (_, i) => <rect key={i} x={PX0 + i * 90} y={PY0} width={40} height={780} fill="#FBE6C4" />)}
					{/* sunbeams from the door window */}
					<path d={`M770 560 L860 560 L560 ${PY1} L260 ${PY1} Z`} fill="#FFE9A8" opacity={0.35 + 0.08 * Math.sin(f / 15)} />
					{/* coat hooks + jacket */}
					<rect x={150} y={500} width={230} height={18} rx={6} fill="#A4723F" stroke={INK} strokeWidth={5} />
					{[190, 265, 340].map((x) => <circle key={x} cx={x} cy={530} r={8} fill={INK} />)}
					{/* round mirror */}
					<circle cx={540} cy={560} r={78} fill="#CFE7FF" stroke="#C98A4B" strokeWidth={14} />
					<path d="M500 520 L540 500" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
					{/* front door */}
					<rect x={740} y={500} width={200} height={690} rx={10} fill="#8E5A3A" stroke={INK} strokeWidth={7} />
					<rect x={775} y={540} width={130} height={110} rx={8} fill="#FFE29A" stroke={INK} strokeWidth={5} />
					<line x1={840} y1={540} x2={840} y2={650} stroke={INK} strokeWidth={4} />
					<rect x={775} y={700} width={130} height={180} rx={8} fill="none" stroke="#6E4329" strokeWidth={6} />
					<rect x={775} y={920} width={130} height={200} rx={8} fill="none" stroke="#6E4329" strokeWidth={6} />
					<circle cx={775} cy={880} r={13} fill="#FFC93C" stroke={INK} strokeWidth={4} />
					{/* floor + rug */}
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#C9935E" />
					{[300, 520, 740].map((x) => <line key={x} x1={x} y1={1180} x2={x - 40} y2={PY1} stroke="#A9764A" strokeWidth={4} />)}
					<ellipse cx={520} cy={1225} rx={250} ry={34} fill="#5AA8F0" stroke={INK} strokeWidth={5} />
				</Frame>
			</FullSvg>
			<At x={520} y={930} style={{transform: `translate(-50%,-50%) rotate(${turn}deg)`}}><Character mood={f >= tG ? 'shocked' : 'confused'} sweat={f >= tG} size={360} /></At>
			<FullSvg>
				{/* side table + empty key bowl */}
				<rect x={150} y={1000} width={240} height={22} rx={6} fill="#A4723F" stroke={INK} strokeWidth={6} />
				<rect x={170} y={1022} width={18} height={160} fill="#7E5634" /><rect x={352} y={1022} width={18} height={160} fill="#7E5634" />
				<g transform={`rotate(${wob} 250 985)`}><path d="M195 970 Q250 1010 305 970 Z" fill="#7BCB6E" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
				{f >= tP && <rect x={325} y={920} width={44} height={76} rx={10} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="10 8" opacity={pP} />}
				{/* stuff flying over his shoulder */}
				{Array.from({length: 6}, (_, i) => {
					const t0 = i * 13 + 4, q = (f - t0) / 22;
					if (q < 0 || q > 1) return null;
					const dir = i % 2 ? 1 : -1;
					const x = 520 + dir * q * 430, y = 760 - 330 * q + 420 * q * q;
					return <rect key={i} x={x - 26} y={y - 16} width={52} height={32} rx={i % 3 === 1 ? 4 : 14} fill={things[i % 4]} stroke={INK} strokeWidth={5} transform={`rotate(${q * 400 * dir} ${x} ${y})`} />;
				})}
			</FullSvg>
			<At x={880} y={1060}><Icon name="potted-plant" size={150} /></At>
			<At x={265} y={630} style={{transform: `translate(-50%,-50%) rotate(${Math.sin(f / 12) * 2}deg)`, transformOrigin: '50% 5%'}}><Icon name="coat" size={190} /></At>
			{f >= tK && <Tag x={320} y={880} text="keys?" bg={YELLOW} size={58} s={kP} rot={-6} />}
			{f >= tP && <Tag x={700} y={760} text="phone?" bg="#fff" fg={RED} size={58} s={pP} rot={5} />}
		</div>
	);
};

//   tabs – office desk at 9 AM: window, shelf with books, wall clock; a big monitor with a browser whose tab strip keeps
//          filling (tabs shrink as they multiply) while the page flips between a blank REPORT, email, a chat and an octopus
//          video. Red TABS counter. cues: done (a big "0 DONE" stamp; the page freezes on the blank report), add (one more
//          tab pops in, counter +1). opts: from (start count, default 3), to (count after the fill, default 47),
//          fill (frames, default 50), mood (013 ADHD)
const Tabs: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const from = (v.from as number) ?? 3, to = (v.to as number) ?? 47, fill = (v.fill as number) ?? 50;
	const tD = cue('done', NEVER), tA = cue('add', NEVER);
	const dP = useSpring(tD, 9), aP = useSpring(tA, 8), cP = useSpring(2);
	const n = Math.round(from + (to - from) * inOut(ramp(f, 2, 2 + fill))) + (f >= tA ? 1 : 0);
	const D = Math.max(30, dur);
	const zk = 1 + 0.14 * inOut(ramp(f, 0, D));
	const page = f >= tD ? 0 : Math.floor(f / 8) % 4;
	const MX0 = 330, MX1 = 940, MY0 = 470, MY1 = 930, TS = MY0 + 24, TH = 46;
	const tw = (MX1 - MX0 - 40) / Math.max(n, 7);
	const ang = (f * 2) % 360;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '62% 48%'}}>
			<FullSvg>
				<Frame id="tabsroom" fill="#E8F1FF">
					{/* window with daylight + city */}
					<rect x={140} y={470} width={160} height={200} rx={10} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					{[150, 195, 245].map((x, i) => <rect key={x} x={x} y={580 - i * 20} width={36} height={90 + i * 20} fill="#7C8DB5" />)}
					<line x1={220} y1={470} x2={220} y2={670} stroke={INK} strokeWidth={5} />
					{/* shelf with books */}
					<rect x={140} y={730} width={160} height={14} fill="#A4723F" stroke={INK} strokeWidth={4} />
					{['#FF6F91', '#FFD23F', '#5AA8F0', '#7BCB6E'].map((c, i) => <rect key={i} x={150 + i * 34} y={660 + (i % 2) * 10} width={28} height={70 - (i % 2) * 10} fill={c} stroke={INK} strokeWidth={3} />)}
					{/* wall clock */}
					<circle cx={220} cy={830} r={46} fill="#fff" stroke={INK} strokeWidth={6} />
					<line x1={220} y1={830} x2={220} y2={798} stroke={INK} strokeWidth={6} strokeLinecap="round" />
					<line x1={220} y1={830} x2={220 + 28 * Math.cos((ang * Math.PI) / 180)} y2={830 + 28 * Math.sin((ang * Math.PI) / 180)} stroke={RED} strokeWidth={4} />
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#9AA3B8" />
				</Frame>
				{/* monitor */}
				<rect x={MX0} y={MY0} width={MX1 - MX0} height={MY1 - MY0} rx={22} fill={INK} />
				<rect x={MX0 + 16} y={MY0 + 16} width={MX1 - MX0 - 32} height={MY1 - MY0 - 32} rx={10} fill="#F4F6FB" />
				{/* tab strip */}
				<rect x={MX0 + 16} y={MY0 + 16} width={MX1 - MX0 - 32} height={TH + 12} fill="#C9D3E6" />
				{Array.from({length: n}, (_, i) => {
					const born = f >= tA && i === n - 1;
					const s = born ? aP : 1;
					return <rect key={i} x={MX0 + 22 + i * tw} y={TS + (1 - s) * 30} width={Math.max(4, tw - 3)} height={TH} rx={Math.min(10, tw / 3)} fill={born ? YELLOW : i === n - 1 ? '#fff' : ['#E6ECF7', '#DCE4F3'][i % 2]} stroke={INK} strokeWidth={tw > 12 ? 3 : 1.5} />;
				})}
				{/* page */}
				{page === 0 && <g>
					<text x={MX0 + 60} y={MY0 + 140} fontFamily={FONT} fontWeight={900} fontSize={44} fill={INK}>REPORT</text>
					{Math.floor(f / 10) % 2 === 0 && <rect x={MX0 + 60} y={MY0 + 170} width={6} height={50} fill={INK} />}
					{[0, 1, 2, 3].map((k) => <rect key={k} x={MX0 + 60} y={MY0 + 250 + k * 40} width={0} height={14} fill="#C9D3E6" />)}
				</g>}
				{page === 1 && <g>{[0, 1, 2, 3, 4].map((k) => <g key={k}><rect x={MX0 + 50} y={MY0 + 100 + k * 62} width={MX1 - MX0 - 100} height={50} rx={8} fill={k === 0 ? '#FFE3E3' : '#fff'} stroke="#C9D3E6" strokeWidth={3} /><rect x={MX0 + 70} y={MY0 + 118 + k * 62} width={200} height={14} fill="#9AA3B8" /></g>)}</g>}
				{page === 2 && <g><rect x={MX0 + 60} y={MY0 + 120} width={300} height={70} rx={30} fill="#5AA8F0" /><rect x={MX1 - 380} y={MY0 + 220} width={300} height={70} rx={30} fill="#E6ECF7" stroke="#C9D3E6" strokeWidth={3} /><rect x={MX0 + 60} y={MY0 + 320} width={220} height={70} rx={30} fill="#5AA8F0" /></g>}
				{page === 3 && <g><rect x={MX0 + 16} y={MY0 + 74} width={MX1 - MX0 - 32} height={MY1 - MY0 - 90} fill="#1E2A4A" /><path d={`M${(MX0 + MX1) / 2 + 120} ${MY0 + 420} l40 24 l-40 24 Z`} fill="#fff" /></g>}
				{/* stand */}
				<rect x={(MX0 + MX1) / 2 - 30} y={MY1} width={60} height={120} fill="#3A3F57" stroke={INK} strokeWidth={5} />
			</FullSvg>
			{page === 1 && <At x={MX1 - 120} y={MY0 + 360}><Icon name="e-mail" size={130} /></At>}
			{page === 3 && <At x={(MX0 + MX1) / 2} y={MY0 + 290}><Icon name="octopus" size={220} /></At>}
			<At x={230} y={1010}><Character mood={(v.mood as Mood) ?? (f >= tD ? 'shocked' : 'confused')} sweat={f >= tD} size={300} /></At>
			<FullSvg>
				{/* desk + keyboard + mug */}
				<rect x={PX0 + 4} y={1070} width={PX1 - PX0 - 8} height={44} rx={10} fill="#A9764A" stroke={INK} strokeWidth={6} />
				<rect x={180} y={1114} width={22} height={150} fill="#7E5634" /><rect x={880} y={1114} width={22} height={150} fill="#7E5634" />
				<rect x={520} y={1040} width={260} height={30} rx={8} fill="#E6ECF7" stroke={INK} strokeWidth={5} />
				{Array.from({length: 9}, (_, i) => <rect key={i} x={532 + i * 27} y={1047} width={20} height={14} rx={3} fill="#9AA3B8" />)}
			</FullSvg>
			<At x={870} y={1025}><Icon name="hot-beverage" size={90} /></At>
			<Tag x={720} y={1175} text={`tabs: ${n}`} bg={RED} fg="#fff" size={58} s={cP} rot={3} />
			{f >= tD && <div style={{position: 'absolute', left: 635, top: 720, transform: `translate(-50%,-50%) rotate(-8deg) scale(${2.2 - 1.2 * dP})`, opacity: Math.min(1, dP * 1.5), fontFamily: FONT, fontWeight: 900, fontSize: 130, color: RED, border: `12px solid ${RED}`, borderRadius: 28, padding: '0 30px 10px', background: 'rgba(255,255,255,0.9)', whiteSpace: 'nowrap', boxShadow: `0 8px 0 ${INK}`}}>0 DONE</div>}
		</div>
	);
};

//   clinic – doctor's office: eye chart, cabinet with jars, window, plant, exam table. The mascot sits on the table, a doctor
//            (white coat, stethoscope) stands beside him. mode 'dx': cue `dx` = the doctor's clipboard flies to the centre:
//            DIAGNOSIS: ADHD / AGE: ADULT. mode 'treat': cue `help` = THERAPY, COACHING, MEDS chips pop in turn (NIMH's list);
//            cue `pro` = the doctor nods (badge DOCTOR); cue `tiktok` = a phone slams in and gets a red X. (013 ADHD)
const Clinic: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const mode = (v.mode as string) ?? 'dx';
	const tDx = cue('dx', NEVER), tH = cue('help', NEVER), tPro = cue('pro', NEVER), tT = cue('tiktok', NEVER);
	// opts (013): on (chips already lit, for the 2nd beat of the same scene), note (a tag shown before the dx cue),
	// focus 'you' (camera pushes toward the mascot instead of the centre)
	const tHc = v.on ? -100 : tH;
	// 014: dx / dxLabel / dx2 / dx2Label = the clipboard text; tube = a test tube + tag (e.g. "A1C TEST") on cue `test`
	const tTb = cue('test', 6), tbP = useSpring(tTb);
	// 015: say = the doctor's speech bubble on cue `say` (e.g. "JUST A BAD PERIOD"); youMood = your mood after it
	const tSay = cue('say', NEVER), sayP = useSpring(tSay, 10);
	const dxP = useSpring(tDx, 10), c1 = useSpring(tHc), c2 = useSpring(tHc + 7), c3 = useSpring(tHc + 14), proP = useSpring(tPro), tP = useSpring(tT, 9), xP = useSpring(tT + 6, 9), noteP = useSpring(4);
	const D = Math.max(30, dur);
	const zk = 1 + 0.12 * inOut(ramp(f, 0, D));
	const fly = inOut(ramp(f, tDx, tDx + 14));
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: v.focus === 'you' ? '35% 55%' : '50% 52%'}}>
			<FullSvg>
				<Frame id={`clinic${mode}`} fill="#E3F5F1">
					<rect x={PX0} y={PY0} width={PX1 - PX0} height={36} fill="#C7EAE2" />
					{/* eye chart */}
					<rect x={160} y={470} width={150} height={220} rx={8} fill="#fff" stroke={INK} strokeWidth={6} />
					{[[62, 0], [44, 1], [32, 2], [22, 3]].map(([s, i]) => <text key={i} x={235} y={530 + i * 46} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} fill={INK}>{['E', 'F P', 'T O Z', 'L P E D'][i]}</text>)}
					{/* window */}
					<rect x={400} y={470} width={230} height={200} rx={10} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					<line x1={515} y1={470} x2={515} y2={670} stroke={INK} strokeWidth={5} />
					<circle cx={590} cy={520} r={26} fill="#FFD23F" />
					{/* cabinet with jars */}
					<rect x={720} y={470} width={220} height={260} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
					<line x1={720} y1={600} x2={940} y2={600} stroke={INK} strokeWidth={5} />
					{[760, 820, 880].map((x, i) => <rect key={x} x={x - 18} y={545 - (i % 2) * 10} width={36} height={50 + (i % 2) * 10} rx={8} fill={['#7BCB6E', '#FF8A5B', '#5AA8F0'][i]} stroke={INK} strokeWidth={3} />)}
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#B8D8D0" />
				</Frame>
			</FullSvg>
			<At x={360} y={960}><Character mood={f >= tSay && v.youMood ? (v.youMood as Mood) : mode === 'treat' ? 'happy' : f >= tDx ? 'shocked' : 'neutral'} size={330} /></At>
			<At x={790} y={950} style={{transform: `translate(-50%,-50%) rotate(${f >= tPro ? Math.sin((f - tPro) / 3) * 4 * Math.max(0, 1 - (f - tPro) / 20) : 0}deg)`}}><Character mood={(v.docMood as Mood) ?? "happy"} shirt="#FFFFFF" glasses={false} size={330} /></At>
			<FullSvg>
				{/* stethoscope on the doctor */}
				<path d="M740 1010 Q740 1080 790 1080 Q840 1080 840 1010" fill="none" stroke={INK} strokeWidth={7} />
				<circle cx={790} cy={1086} r={14} fill="#9AA3B8" stroke={INK} strokeWidth={4} />
				{/* exam table */}
				<rect x={170} y={1080} width={400} height={50} rx={14} fill="#5AA8F0" stroke={INK} strokeWidth={6} />
				<rect x={200} y={1130} width={24} height={130} fill="#9AA3B8" /><rect x={516} y={1130} width={24} height={130} fill="#9AA3B8" />
				<rect x={180} y={1070} width={380} height={16} rx={8} fill="#fff" opacity={0.8} />
			</FullSvg>
			<At x={950} y={1110}><Icon name="potted-plant" size={120} /></At>
			{!!v.say && f >= tSay && <At x={540} y={620} s={sayP} style={{transform: `translate(-50%,-50%) rotate(-3deg) scale(${sayP})`}}>
				<div style={{background: '#fff', border: `7px solid ${INK}`, borderRadius: 40, padding: '16px 34px 20px', fontFamily: FONT, fontWeight: 900, fontSize: 50, color: INK, whiteSpace: 'nowrap', boxShadow: `0 8px 0 ${INK}`}}>{v.say as string}</div>
			</At>}
			{!!v.say && f >= tSay && <FullSvg><path d="M700 668 L790 770 L640 678" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" opacity={Math.min(1, sayP)} /></FullSvg>}
			{!!v.note && f < tDx && <Tag x={540} y={560} text={v.note as string} bg={YELLOW} size={46} s={noteP} rot={-3} />}
			{!!v.tube && f >= tTb && f < tDx && <At x={560} y={760} s={tbP} style={{transform: `translate(-50%,-50%) rotate(${Math.sin(f / 5) * 6}deg) scale(${tbP})`}}><Icon name="test-tube" size={200} /></At>}
			{!!v.tube && f >= tTb && f < tDx && <Tag x={560} y={560} text={v.tube as string} bg="#fff" size={52} s={tbP} rot={-3} />}
			{mode === 'dx' && f >= tDx - 4 && <div style={{position: 'absolute', left: 900 - 360 * fly, top: 1100 - 420 * fly, transform: `translate(-50%,-50%) rotate(${8 - 12 * fly}deg) scale(${0.3 + 0.7 * fly})`}}>
				<div style={{background: '#C98A4B', border: `7px solid ${INK}`, borderRadius: 20, padding: 18, boxShadow: `0 8px 0 ${INK}`}}>
					<div style={{background: '#fff', border: `4px solid ${INK}`, borderRadius: 10, padding: '18px 34px', fontFamily: FONT, fontWeight: 900, color: INK, fontSize: 40, lineHeight: 1.25, textAlign: 'left', whiteSpace: 'nowrap'}}>
						{(v.dxLabel as string) ?? 'DIAGNOSIS'}: <span style={{color: RED, fontSize: 56}}>{(v.dx as string) ?? 'ADHD'}</span><br />{(v.dx2Label as string) ?? 'AGE'}: <span style={{color: BLUE}}>{(v.dx2 as string) ?? 'ADULT'}</span>
					</div>
				</div>
			</div>}
			{mode === 'treat' && <>
				{f >= tHc && <Tag x={250} y={560} text="therapy" bg={GREEN} fg="#fff" size={50} s={c1} rot={-5} />}
				{f >= tHc + 7 && <Tag x={540} y={500} text="coaching" bg={GREEN} fg="#fff" size={50} s={c2} rot={3} />}
				{f >= tHc + 14 && <Tag x={830} y={560} text="meds" bg={GREEN} fg="#fff" size={50} s={c3} rot={-3} />}
				{f >= tPro && f < tT && <Tag x={790} y={760} text="doctor" bg="#fff" size={44} s={proP} rot={4} />}
				{f >= tT && <At x={560} y={760} s={tP} style={{transform: `translate(-50%,-50%) rotate(-8deg) scale(${tP})`}}><Icon name="mobile-phone" size={230} /></At>}
				{f >= tT + 6 && <FullSvg><g transform={`translate(560 760) scale(${2 - xP})`} opacity={Math.min(1, xP * 1.5)}>
					<line x1={-130} y1={-130} x2={130} y2={130} stroke={RED} strokeWidth={30} strokeLinecap="round" />
					<line x1={130} y1={-130} x2={-130} y2={130} stroke={RED} strokeWidth={30} strokeLinecap="round" />
				</g></FullSvg>}
			</>}
		</div>
	);
};

//   classroom – chalkboard, windows, a clock, two desks. A boy (left) bounces in his seat; a girl (right) gazes quietly out of
//               the window. The room is dim; a teacher's spotlight sweeps and locks on the boy (NOTICED). cue `missed`: the
//               girl, still in the shadow, gets a red MISSED tag. (013 ADHD; NIMH: girls' symptoms are especially likely to be
//               missed in childhood. The picture shows who gets noticed, it doesn't claim why.)
const Classroom: React.FC<P> = ({cue, dur}) => {
	const f = useCurrentFrame();
	const tM = cue('missed', 24);
	const mP = useSpring(tM), nP = useSpring(16);
	const D = Math.max(30, dur);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, D));
	const sx = 760 - 460 * inOut(ramp(f, 0, 14)), sy = 900;
	const bounce = Math.abs(Math.sin(f / 3)) * -22;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '60% 55%'}}>
			<FullSvg>
				<Frame id="class" fill="#FFF4DE">
					{/* chalkboard */}
					<rect x={150} y={460} width={470} height={230} rx={10} fill="#2F5D50" stroke="#A4723F" strokeWidth={12} />
					<text x={190} y={540} fontFamily={FONT} fontWeight={800} fontSize={48} fill="#fff" opacity={0.85}>2 + 2 =</text>
					<path d="M190 600 Q260 570 330 600 T470 600" fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} />
					{/* window */}
					<rect x={690} y={460} width={250} height={250} rx={10} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					<circle cx={880} cy={520} r={30} fill="#FFD23F" />
					<path d="M690 650 Q760 610 830 650 T940 640 L940 710 L690 710 Z" fill="#7BCB6E" />
					<line x1={815} y1={460} x2={815} y2={710} stroke={INK} strokeWidth={5} />
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#D9A877" />
				</Frame>
			</FullSvg>
			<At x={300} y={900 + bounce}><Icon name="boy" size={230} /></At>
			<At x={760} y={900} style={{transform: `translate(-50%,-50%) rotate(${8 + Math.sin(f / 20) * 2}deg)`}}><Icon name="girl" size={230} /></At>
			{/* her quiet daydream cloud: nobody is looking at it */}
			<FullSvg><g transform={`translate(880 ${770 + Math.sin(f / 10) * 6})`}>
				<circle cx={-40} cy={10} r={30} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-10} r={40} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={42} cy={10} r={30} fill="#fff" stroke={INK} strokeWidth={5} />
				<rect x={-40} y={8} width={82} height={32} fill="#fff" />
				<circle cx={-70} cy={70} r={10} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-90} cy={100} r={6} fill="#fff" stroke={INK} strokeWidth={3} />
			</g></FullSvg>
			<FullSvg>
				{[300, 760].map((x) => <g key={x}><rect x={x - 150} y={1030} width={300} height={34} rx={8} fill="#C98A4B" stroke={INK} strokeWidth={6} /><rect x={x - 130} y={1064} width={20} height={190} fill="#7E5634" /><rect x={x + 110} y={1064} width={20} height={190} fill="#7E5634" /></g>)}
				{/* a light cone from a ceiling lamp lands on one kid (no darkening: a dimmed face reads as a different skin tone) */}
				<g clipPath="url(#class)">
					<path d={`M${sx - 40} ${PY0} L${sx + 40} ${PY0} L${sx + 190} ${1180} L${sx - 190} ${1180} Z`} fill="#FFF3B0" opacity={0.45} />
					<ellipse cx={sx} cy={1180} rx={190} ry={30} fill="#FFE066" opacity={0.6} />
				</g>
				<rect x={sx - 60} y={PY0} width={120} height={26} rx={8} fill="#3A3F57" stroke={INK} strokeWidth={5} />
			</FullSvg>
			{f >= 16 && <Tag x={300} y={680} text="noticed" bg={YELLOW} size={52} s={nP} rot={-5} />}
			{f >= tM && <Tag x={760} y={700} text="missed" bg={RED} fg="#fff" size={60} s={mP} rot={5} />}
		</div>
	);
};

//   couch – living room at 6 PM: dusk window (orange → purple), floor lamp glowing, TV, framed picture, rug, sofa. The mascot
//           sits on the sofa; a thought bubble holds THE IMPORTANT THING (a glowing memo with a "!"). cue `gone`: the bubble
//           bursts into pieces and an empty bubble with a big "?" floats up; mood confused. (013 ADHD)
const Couch: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tG = cue('gone', 50);
	const close = v.focus === 'bubble'; // opt focus 'bubble': second, tighter shot on the thought (bubble already there)
	const thP = useSpring(close ? -20 : 6), qP = useSpring(tG + 6);
	const D = Math.max(30, dur);
	const zk = close ? 1.2 + 0.18 * inOut(ramp(f, 0, D)) : 1 + 0.16 * inOut(ramp(f, 0, D));
	const g = f - tG;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: close ? '55% 40%' : '50% 45%'}}>
			<FullSvg>
				<Frame id="couch" fill="#F3E3F7">
					{/* dusk window */}
					<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B4A86" /><stop offset="0.6" stopColor="#FF8A5B" /><stop offset="1" stopColor="#FFC56E" /></linearGradient></defs>
					<rect x={160} y={470} width={260} height={230} rx={10} fill="url(#dusk)" stroke={INK} strokeWidth={6} />
					<circle cx={330} cy={640} r={34} fill="#FFD23F" opacity={0.9} />
					<line x1={290} y1={470} x2={290} y2={700} stroke={INK} strokeWidth={5} />
					{/* framed picture */}
					<rect x={480} y={490} width={140} height={110} rx={8} fill="#9FD8B5" stroke={INK} strokeWidth={6} />
					<path d="M495 585 L535 540 L565 570 L605 530 L605 585 Z" fill="#3DBE6B" />
					{/* floor lamp */}
					<rect x={872} y={620} width={12} height={540} fill={INK} />
					<path d="M820 630 L936 630 L912 540 L844 540 Z" fill="#FFE28A" stroke={INK} strokeWidth={5} />
					<circle cx={878} cy={650} r={150} fill="#FFE28A" opacity={0.22 + 0.04 * Math.sin(f / 9)} />
					<rect x={PX0} y={1180} width={PX1 - PX0} height={100} fill="#B48AC9" />
					<ellipse cx={520} cy={1230} rx={300} ry={36} fill="#FF9DB4" stroke={INK} strokeWidth={5} />
				</Frame>
			</FullSvg>
			{/* sofa back */}
			<FullSvg><rect x={190} y={880} width={640} height={200} rx={50} fill="#5AA8F0" stroke={INK} strokeWidth={7} /></FullSvg>
			<At x={510} y={960}><Character mood={g >= 0 ? 'confused' : 'neutral'} size={330} /></At>
			<FullSvg>
				<rect x={160} y={1040} width={700} height={110} rx={40} fill="#3D8BFD" stroke={INK} strokeWidth={7} />
				<rect x={140} y={960} width={90} height={190} rx={40} fill="#3D8BFD" stroke={INK} strokeWidth={7} />
				<rect x={790} y={960} width={90} height={190} rx={40} fill="#3D8BFD" stroke={INK} strokeWidth={7} />
				<rect x={200} y={1150} width={20} height={40} fill={INK} /><rect x={800} y={1150} width={20} height={40} fill={INK} />
				{/* thought dots */}
				{[[560, 770, 12], [585, 725, 18]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth={4} opacity={g < 0 || g > 6 ? 1 : 0} />)}
				{/* burst pieces */}
				{g >= 0 && g < 18 && Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2, q = g / 18; return <circle key={i} cx={600 + Math.cos(a) * 160 * q} cy={590 + Math.sin(a) * 110 * q} r={22 * (1 - q)} fill="#fff" stroke={INK} strokeWidth={4} />; })}
			</FullSvg>
			{g < 0 && <At x={600} y={590} s={thP}>
				<div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: `7px solid ${INK}`, borderRadius: 60, padding: '16px 34px', boxShadow: `0 7px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: INK, whiteSpace: 'nowrap', transform: `scale(${1 + 0.04 * Math.sin(f / 5)})`}}>
					<Icon name="memo" size={90} />THE IMPORTANT<br />THING <span style={{color: RED, fontSize: 60}}>!</span>
				</div>
			</At>}
			{g >= 6 && <At x={600} y={600 - 20 * qP} s={qP}>
				<div style={{background: '#fff', border: `7px solid ${INK}`, borderRadius: 60, padding: '6px 60px 14px', boxShadow: `0 7px 0 ${INK}`, fontFamily: FONT, fontWeight: 900, fontSize: 110, color: RED}}>?</div>
			</At>}
		</div>
	);
};

// ───────────── 014 type 2 diabetes ─────────────
//   foot – office at 1 PM: window, wall calendar, desk with laptop; the worried mascot at the left looks at a big round
//          CLOSE-UP bubble of his foot (top view, toes) with a red cut that glows (slow pulse) and a peeling bandage. A DAY
//          counter ticks 1 → `days` (default 14) over the beat; cue `heal` = STILL NOT HEALED tag. The camera pushes into the
//          close-up. opts: days, label (014)
const Foot: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const D = Math.max(30, dur);
	const tH = cue('heal', Math.round(D * 0.6));
	const days = (v.days as number) ?? 14;
	const n = 1 + Math.floor(ramp(f, 4, D - 8) * (days - 1));
	const zk = 1 + 0.14 * inOut(ramp(f, 0, D));
	const bubP = useSpring(0, 13), dayP = useSpring(6), hP = useSpring(tH, 9);
	const pulse = 0.5 + 0.5 * Math.sin(f / 8); // ~0.6 Hz, seizure-safe
	const BX = 640, BY = 900, BR = 270;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '60% 52%'}}>
			<FullSvg>
				<Frame id="foot" fill="#E6EEFF">
					{/* window */}
					<rect x={700} y={450} width={230} height={190} rx={10} fill="#9AD0FF" stroke={INK} strokeWidth={6} />
					<circle cx={880} cy={500} r={28} fill="#FFD23F" />
					<line x1={815} y1={450} x2={815} y2={640} stroke={INK} strokeWidth={5} />
					{/* desk */}
					<rect x={PX0} y={1040} width={PX1 - PX0} height={36} rx={8} fill="#A9764A" stroke={INK} strokeWidth={6} />
					<rect x={160} y={1076} width={24} height={200} fill="#7E5634" /><rect x={900} y={1076} width={24} height={200} fill="#7E5634" />
					<path d="M780 1040 L796 975 L940 975 L956 1040 Z" fill="#3A3F57" stroke={INK} strokeWidth={5} />
					<rect x={PX0} y={1200} width={PX1 - PX0} height={70} fill="#9AA3B8" />
				</Frame>
			</FullSvg>
			{/* wall calendar */}
			<At x={250} y={560} s={dayP}>
				<div style={{background: '#fff', border: `6px solid ${INK}`, borderRadius: 16, boxShadow: `0 6px 0 ${INK}`, overflow: 'hidden', textAlign: 'center', fontFamily: FONT, fontWeight: 900, width: 200}}>
					<div style={{background: RED, color: '#fff', fontSize: 34, padding: '4px 0'}}>DAY</div>
					<div style={{fontSize: 92, color: INK, lineHeight: 1.05, padding: '2px 0 6px'}}>{n}</div>
				</div>
			</At>
			<At x={250} y={980}><Character mood={(v.mood as Mood) ?? 'worried'} size={280} /></At>
			<FullSvg>
				{/* pointer from the mascot to the close-up */}
				<path d={`M330 1030 L${BX - BR + 20} ${BY + 140}`} stroke={INK} strokeWidth={6} strokeDasharray="14 12" opacity={bubP} />
				<g transform={`translate(${BX} ${BY}) scale(${bubP})`}>
					<circle r={BR} fill="#FFF6EC" stroke={INK} strokeWidth={10} />
					<clipPath id="footclip"><circle r={BR - 6} /></clipPath>
					<g clipPath="url(#footclip)">
						<rect x={-BR} y={150} width={BR * 2} height={140} fill="#C9B8A6" />
						{/* foot, top view, pointing up-right */}
						<g transform="rotate(14)">
							<path d="M-95 240 Q-120 60 -100 -60 Q-90 -150 0 -160 Q95 -150 105 -60 Q120 60 90 240 Z" fill="#F6C7A0" stroke={INK} strokeWidth={8} />
							{[[-78, -150, 26], [-30, -186, 30], [18, -180, 26], [58, -166, 22], [90, -140, 18]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 1.2} fill="#F6C7A0" stroke={INK} strokeWidth={7} />)}
							{[[-78, -162], [-30, -200], [18, -194], [58, -178], [90, -150]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={9 - i} ry={7 - i * 0.6} fill="#FFE7D6" />)}
							{/* the cut + slow red glow */}
							<ellipse cx={0} cy={20} rx={70 + 14 * pulse} ry={44 + 10 * pulse} fill="#FF4D5E" opacity={0.18 + 0.14 * pulse} />
							<path d="M-48 34 L-24 14 L-6 30 L16 6 L40 18" fill="none" stroke="#B3122B" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
							<path d="M-48 34 L-24 14 L-6 30 L16 6 L40 18" fill="none" stroke="#FF6B7A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
							{/* bandage peeling off */}
							<g transform={`translate(70 100) rotate(${-30 + 6 * Math.sin(f / 10)})`}>
								<rect x={-70} y={-24} width={140} height={48} rx={22} fill="#F2B988" stroke={INK} strokeWidth={6} />
								<rect x={-26} y={-16} width={52} height={32} rx={6} fill="#FBE2C8" stroke={INK} strokeWidth={3} />
							</g>
						</g>
					</g>
					<circle r={BR} fill="none" stroke={INK} strokeWidth={10} />
				</g>
			</FullSvg>
			<Tag x={BX} y={BY - BR - 10} text={(v.label as string) ?? 'close-up'} bg="#fff" size={40} s={bubP} rot={-3} />
			{f >= tH && <Tag x={BX} y={BY + BR - 40} text="still not healed" bg={RED} fg="#fff" size={56} s={hP} rot={-4} />}
		</div>
	);
};


// ── 015 endometriosis ─────────────────────────────────────────────────────────────────────────────────
/** Pain marks: little red zigzags around a point, pulsing ~1/s (seizure-safe). */
export const PainMarks: React.FC<{x: number; y: number; f: number; r?: number}> = ({x, y, f, r = 170}) => {
	const p = 0.55 + 0.45 * Math.sin(f / 5);
	return (
		<g opacity={p}>
			{[-1, 1].map((d) => [0, 1].map((k) => (
				<path key={`${d}${k}`} d={`M${x + d * (r + k * 30)} ${y - 60 + k * 80} l${d * 30} -20 l${-d * 6} 34 l${d * 32} -16`} fill="none" stroke={RED} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
			)))}
		</g>
	);
};
/** Knees pulled up + arms hugging them, drawn OVER a sitting Character at (cx, floor). */
export const CurledLegs: React.FC<{cx: number; floor: number}> = ({cx, floor}) => (
	<g>
		{/* shins + knees (jeans) */}
		{[-52, 52].map((d) => <path key={d} d={`M${cx + d - 46} ${floor} L${cx + d - 40} ${floor - 120} Q${cx + d} ${floor - 190} ${cx + d + 40} ${floor - 120} L${cx + d + 46} ${floor} Z`} fill="#3B5BA9" stroke={INK} strokeWidth={7} strokeLinejoin="round" />)}
		{[-52, 52].map((d) => <path key={`s${d}`} d={`M${cx + d - 14} ${floor - 150} q14 -10 28 0`} fill="none" stroke="#6F8FD6" strokeWidth={6} strokeLinecap="round" />)}
		{/* sneakers */}
		{[-56, 56].map((d) => <ellipse key={`f${d}`} cx={cx + d} cy={floor + 2} rx={56} ry={22} fill="#fff" stroke={INK} strokeWidth={6} />)}
		{/* arms (hoodie sleeves) wrapped around the knees, hands meeting in front */}
		{[-1, 1].map((d) => <g key={`a${d}`}>
			<path d={`M${cx + d * 132} ${floor - 118} Q${cx + d * 178} ${floor - 40} ${cx + d * 22} ${floor - 84}`} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" />
			<path d={`M${cx + d * 132} ${floor - 118} Q${cx + d * 178} ${floor - 40} ${cx + d * 22} ${floor - 84}`} fill="none" stroke="#2A56C6" strokeWidth={36} strokeLinecap="round" />
		</g>)}
		<circle cx={cx - 14} cy={floor - 86} r={24} fill="#F8C9A6" stroke={INK} strokeWidth={6} />
		<circle cx={cx + 14} cy={floor - 80} r={24} fill="#F8C9A6" stroke={INK} strokeWidth={6} />
	</g>
);

//   restroom – office restroom: mint tiles, a blue stall with a red OCCUPIED light, sink + mirror + paper towels, wet-floor
//              sign. YOU sit curled up on the floor hugging your knees, in pain (pulsing glow + pain marks, slight sway).
//              cues: call (a speech bubble from someone outside: `say`, default "IT'S JUST CRAMPS"), name (a big tag with
//              `nameText`, e.g. ENDOMETRIOSIS). opts: say, nameText, mood (015 endometriosis)
const Restroom: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tC = cue('call', NEVER), tN = cue('name', NEVER);
	const cP = useSpring(tC, 10), nP = useSpring(tN, 9);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const sway = Math.sin(f / 6) * 3;
	const CX = 520, FLOOR = 1170;
	const mood: Mood = (v.mood as Mood) ?? (f >= tN ? 'sad' : 'pain');
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '48% 62%'}}>
			<FullSvg>
				<Frame id="restroom" fill="#7FD9C4">
					{/* tile grid */}
					{Array.from({length: 10}, (_, i) => <line key={`v${i}`} x1={PX0 + i * 96} y1={PY0} x2={PX0 + i * 96} y2={1120} stroke="#5FC2AB" strokeWidth={4} />)}
					{Array.from({length: 8}, (_, i) => <line key={`h${i}`} x1={PX0} y1={PY0 + i * 96} x2={PX1} y2={PY0 + i * 96} stroke="#5FC2AB" strokeWidth={4} />)}
					{/* ceiling light glow */}
					<ellipse cx={560} cy={PY0} rx={260} ry={90} fill="#FFFBE0" opacity={0.55} />
					{/* stall (left) */}
					<rect x={PX0} y={440} width={190} height={650} fill="#3D7BF0" stroke={INK} strokeWidth={7} />
					<rect x={PX0 + 150} y={760} width={22} height={60} rx={8} fill="#C9D3E6" stroke={INK} strokeWidth={4} />
					<rect x={PX0 + 40} y={480} width={70} height={34} rx={8} fill={INK} />
					<circle cx={PX0 + 75} cy={497} r={11} fill={f % 40 < 30 ? '#FF4A4A' : '#9E1F1F'} />
					{/* mirror + sink + paper towels (right) */}
					<rect x={720} y={470} width={220} height={260} rx={16} fill="#CFEFFF" stroke={INK} strokeWidth={7} />
					<path d="M760 520 l60 -30 M780 560 l90 -46" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
					<path d="M700 800 L960 800 L940 870 Q830 900 720 870 Z" fill="#F4F7FF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
					<path d="M830 800 L830 770 Q830 756 850 756 L880 756" fill="none" stroke="#9AA3B8" strokeWidth={12} strokeLinecap="round" />
					<rect x={760} y={880} width={22} height={240} fill="#9AA3B8" />
					{/* floor */}
					<rect x={PX0} y={1120} width={PX1 - PX0} height={160} fill="#E9EEF5" />
					{Array.from({length: 9}, (_, i) => <rect key={`t${i}`} x={PX0 + i * 96} y={1120 + (i % 2) * 70} width={96} height={70} fill="#C3CEDD" />)}
					<line x1={PX0} y1={1120} x2={PX1} y2={1120} stroke={INK} strokeWidth={6} />
				</Frame>
				{/* wet-floor sign */}
				<g transform="translate(880 1010)">
					<path d="M-55 160 L-30 0 L30 0 L55 160" fill="#FFD23F" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
					<path d="M-14 40 L0 18 L14 40 Z M0 60 l0 40" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
				</g>
				{/* pain glow behind the knees */}
				<ellipse cx={CX} cy={FLOOR - 150} rx={150} ry={90} fill="#FF2E2E" opacity={0.35 + 0.25 * Math.sin(f / 5)} style={{filter: 'blur(14px)'}} />
			</FullSvg>
			<At x={CX} y={FLOOR - 250 + sway} style={{transform: `translate(-50%,-50%) rotate(-5deg)`, transformOrigin: '50% 90%'}}><Character mood={mood} sweat size={390} /></At>
			<FullSvg>
				{/* pain pulse rings from the belly, ~1 per second (seizure-safe), moving from frame 0 */}
				{[0, 1].map((k) => { const q = ((f + 12 + k * 15) % 30) / 30; return <ellipse key={k} cx={CX} cy={FLOOR - 130} rx={90 + q * 190} ry={50 + q * 110} fill="none" stroke="#FF2E2E" strokeWidth={10 * (1 - q) + 2} opacity={0.75 * (1 - q)} />; })}
				<CurledLegs cx={CX} floor={FLOOR} />
				<PainMarks x={CX} y={760 + sway} f={f} r={190} />
			</FullSvg>
			{f >= tC && f < tN && <>
				<At x={600} y={590} s={cP} style={{transform: `translate(-50%,-50%) rotate(3deg) scale(${cP})`}}>
					<div style={{position: 'relative', background: '#fff', border: `7px solid ${INK}`, borderRadius: 40, padding: '18px 36px 22px', fontFamily: FONT, fontWeight: 900, fontSize: 52, color: INK, whiteSpace: 'nowrap', boxShadow: `0 8px 0 ${INK}`}}>
						{(v.say as string) ?? "IT'S JUST CRAMPS"}
					</div>
				</At>
				<FullSvg><path d={`M700 640 L760 720 L650 650`} fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" opacity={Math.min(1, cP)} /></FullSvg>
			</>}
			{f >= tN && <Tag x={540} y={600} text={(v.nameText as string) ?? 'ENDOMETRIOSIS'} bg={RED} fg="#fff" size={78} s={nP} rot={-4} />}
		</div>
	);
};

//   period – bedroom at sunrise: YOU sitting up in bed, a wall calendar. cue `start`: the calendar day gets a red circle +
//            DAY 1, pain hits (mood pain, red glow under the blanket, pain marks). opts: label (calendar tag) (015)
const Period: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tS = cue('start', 12);
	const sP = useSpring(tS, 10);
	const on = f >= tS;
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const circ = ramp(f, tS, tS + 12);
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 60%'}}>
			<FullSvg>
				<Bedroom id="bedperiod" f={f} />
				{/* wall calendar over the picture frame */}
				<g transform="translate(140 470)">
					<rect width={210} height={220} rx={12} fill="#fff" stroke={INK} strokeWidth={7} />
					<rect width={210} height={52} rx={12} fill={RED} stroke={INK} strokeWidth={7} />
					{Array.from({length: 15}, (_, i) => <rect key={i} x={20 + (i % 5) * 36} y={70 + Math.floor(i / 5) * 46} width={26} height={30} rx={5} fill="#E3E8F2" />)}
					<circle cx={141} cy={131} r={26} fill="none" stroke={RED} strokeWidth={8} strokeDasharray={`${163 * circ} 200`} transform="rotate(-90 141 131)" />
				</g>
			</FullSvg>
			<At x={540} y={905 + (on ? Math.sin(f / 6) * 3 : 0)}><Character mood={on ? 'pain' : 'sleepy'} sweat={on} size={380} /></At>
			<Blanket />
			{on && <FullSvg>
				<ellipse cx={540} cy={1120} rx={170} ry={70} fill="#FF2E2E" opacity={0.3 + 0.25 * Math.sin(f / 5)} style={{filter: 'blur(14px)'}} />
				<PainMarks x={540} y={830} f={f} r={180} />
			</FullSvg>}
			{on && <Tag x={245} y={735} text={(v.label as string) ?? 'DAY 1'} bg={RED} fg="#fff" size={46} s={sP} rot={-5} />}
		</div>
	);
};

//   uterus – inside the pelvis: the uterus (lining in dark red) with tubes + ovaries, the bladder in front and the bowel below.
//            cues: grow (patches of lining-like tissue pop up OUTSIDE: ovaries, behind the uterus, bladder, bowel; OUTSIDE tag),
//            bleed (every patch pulses and drips; the uterus lining drains out through the bottom with a green arrow, the patch
//            drops pool where they are, with red swelling glows + `trapLabel` tag). opts: grown (patches already there),
//            bleeding (already bleeding), calm (treatment: patches shrink + dim, green glow, `note` tag) (015)
const Uterus: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tG = v.grown || v.bleeding || v.calm ? -100 : cue('grow', 14);
	const tB = v.bleeding ? -100 : cue('bleed', NEVER);
	const tT = cue('trap', tB + 18);
	const gP = useSpring(tG, 9), lP = useSpring(4), oP = useSpring(tG + 6), tP = useSpring(tT, 9), nP = useSpring(6);
	const calm = !!v.calm;
	const calmK = calm ? inOut(ramp(f, 6, 40)) : 0;
	const zk = 1 + 0.12 * inOut(ramp(f, 0, Math.max(30, dur)));
	const bleeding = f >= tB;
	const pulse = 0.5 + 0.5 * Math.sin(f / 5);
	const PATCH = [[300, 700], [790, 690], [610, 610], [470, 980], [640, 1000], [420, 1150], [680, 1160]];
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 60%'}}>
			<FullSvg>
				{/* body interior backdrop */}
				<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={34} fill="#FFD9DF" stroke={INK} strokeWidth={8} />
				{/* bowel (bottom) */}
				<path d="M200 1220 Q200 1100 330 1110 Q420 1060 540 1100 Q660 1060 750 1110 Q880 1100 880 1220" fill="none" stroke={INK} strokeWidth={96} strokeLinecap="round" />
				<path d="M200 1220 Q200 1100 330 1110 Q420 1060 540 1100 Q660 1060 750 1110 Q880 1100 880 1220" fill="none" stroke="#F2A38C" strokeWidth={80} strokeLinecap="round" />
				{/* bladder (front, lower) */}
				<ellipse cx={555} cy={990} rx={130} ry={72} fill="#FFE38A" stroke={INK} strokeWidth={7} />
				{/* tubes + ovaries */}
				<path d="M450 720 Q380 640 300 690" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
				<path d="M450 720 Q380 640 300 690" fill="none" stroke="#F58FA8" strokeWidth={18} strokeLinecap="round" />
				<path d="M630 720 Q700 630 790 680" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
				<path d="M630 720 Q700 630 790 680" fill="none" stroke="#F58FA8" strokeWidth={18} strokeLinecap="round" />
				<ellipse cx={290} cy={720} rx={54} ry={38} fill="#FBC4D2" stroke={INK} strokeWidth={7} />
				<ellipse cx={800} cy={712} rx={54} ry={38} fill="#FBC4D2" stroke={INK} strokeWidth={7} />
				{/* uterus */}
				<path d="M420 690 Q540 620 660 690 Q680 800 590 880 L580 930 L500 930 L490 880 Q400 800 420 690 Z" fill="#F58FA8" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
				<path d="M455 715 Q540 670 625 715 Q632 790 560 850 L520 850 Q448 790 455 715 Z" fill="#B3123A" opacity={0.85 * lP} />
				{/* the lining's normal exit: drops drain out the bottom + green arrow */}
				{bleeding && !calm && <>
					{[0, 1, 2].map((k) => { const q = ((f - tB + k * 10) % 30) / 30; return <path key={k} d={`M540 ${880 + q * 120} q10 14 0 22 q-10 -8 0 -22 Z`} fill="#C8102E" opacity={1 - q} />; })}
					<path d="M640 940 L640 1010 M622 990 L640 1012 L658 990" fill="none" stroke={GREEN} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
				</>}
				{/* patches outside the uterus */}
				{f >= tG && PATCH.map(([x, y], i) => {
					const s = Math.min(1, Math.max(0, gP * 1.4 - i * 0.06)) * (1 - 0.55 * calmK);
					const sw = bleeding && !calm ? 1 + 0.15 * pulse : 1;
					return (
						<g key={i} transform={`translate(${x} ${y}) scale(${s * sw})`} opacity={1 - 0.5 * calmK}>
							{bleeding && !calm && <circle r={58} fill="#FF3B3B" opacity={0.25 + 0.25 * pulse} style={{filter: 'blur(6px)'}} />}
							<path d="M-26 -6 Q-22 -28 0 -26 Q26 -30 28 -4 Q32 20 8 26 Q-18 30 -28 14 Z" fill="#B3123A" stroke={INK} strokeWidth={4} />
							{bleeding && !calm && <path d={`M4 26 q12 ${12 + 6 * pulse} 0 ${22 + 6 * pulse} q-12 -10 0 -${22 + 6 * pulse} Z`} fill="#C8102E" stroke={INK} strokeWidth={2} />}
						</g>
					);
				})}
				{calm && <ellipse cx={540} cy={860} rx={380} ry={320} fill="#7FE0C0" opacity={0.12 * calmK} />}
			</FullSvg>
			{!(bleeding && f >= tT && !calm) && !(calm && !!v.note) && <Tag x={540} y={560} text="lining" bg="#fff" size={40} s={lP} rot={-3} />}
			{!calm && <Tag x={790} y={1000} text="bladder" bg="#fff" size={34} s={lP} rot={3} />}
			{!calm && <Tag x={540} y={1240} text="bowel" bg="#fff" size={34} s={lP} rot={-2} />}
			{f >= tG && f < tT && !calm && <Tag x={300} y={820} text="outside!" bg={RED} fg="#fff" size={50} s={oP} rot={-5} />}
			{bleeding && f >= tT && !calm && <Tag x={540} y={560} text={(v.trapLabel as string) ?? 'swelling + pain'} bg={RED} fg="#fff" size={50} s={tP} rot={4} />}
			{calm && !!v.note && <Tag x={540} y={560} text={v.note as string} bg={GREEN} fg="#fff" size={52} s={nP} rot={-3} />}
		</div>
	);
};

// ── 016 PCOS ─────────────────────────────────────────────────────────────────────────────────────────
/** Bathroom wall + a big mirror frame; children = what's inside the mirror (clipped). */
export const MirrorWall: React.FC<{id: string; f: number; children: React.ReactNode}> = ({id, f, children}) => {
	const MX0 = 190, MX1 = 890, MY0 = 440, MY1 = 1150;
	const shine = ((f * 7) % 1100) - 300;
	return (
		<>
			<FullSvg>
				<Frame id={id} fill="#9FD8E8">
					{Array.from({length: 10}, (_, i) => <line key={`v${i}`} x1={PX0 + i * 96} y1={PY0} x2={PX0 + i * 96} y2={PY1} stroke="#86C6D8" strokeWidth={4} />)}
					{Array.from({length: 10}, (_, i) => <line key={`h${i}`} x1={PX0} y1={PY0 + i * 96} x2={PX1} y2={PY0 + i * 96} stroke="#86C6D8" strokeWidth={4} />)}
					{/* vanity lights */}
					{[300, 540, 780].map((x) => <g key={x}><circle cx={x} cy={PY0 + 14} r={22} fill="#FFF6C8" stroke={INK} strokeWidth={4} /><circle cx={x} cy={PY0 + 14} r={46} fill="#FFF6C8" opacity={0.35} /></g>)}
				</Frame>
				<rect x={MX0 - 22} y={MY0 - 22} width={MX1 - MX0 + 44} height={MY1 - MY0 + 44} rx={30} fill="#F4F7FF" stroke={INK} strokeWidth={8} />
				<rect x={MX0} y={MY0} width={MX1 - MX0} height={MY1 - MY0} rx={16} fill="#DCEEF7" stroke={INK} strokeWidth={6} />
			</FullSvg>
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, clipPath: `inset(${MY0}px ${W - MX1}px ${1920 - MY1}px ${MX0}px round 16px)`}}>
				{children}
				<div style={{position: 'absolute', inset: 0, background: 'rgba(170,210,235,0.12)'}} />
				<div style={{position: 'absolute', left: MX0 + shine, top: MY0 - 120, width: 80, height: MY1 - MY0 + 240, background: 'rgba(255,255,255,0.22)', transform: 'rotate(24deg)'}} />
				<div style={{position: 'absolute', left: MX0 + shine + 110, top: MY0 - 120, width: 28, height: MY1 - MY0 + 240, background: 'rgba(255,255,255,0.2)', transform: 'rotate(24deg)'}} />
			</div>
			<FullSvg>
				{/* counter + sink edge, a toothbrush cup */}
				<rect x={PX0} y={1170} width={PX1 - PX0} height={100} fill="#F4F7FF" stroke={INK} strokeWidth={6} />
				<rect x={PX0} y={1170} width={PX1 - PX0} height={18} fill="#DDE4F0" />
			</FullSvg>
			<At x={840} y={1150}><Icon name="lotion-bottle" size={120} /></At>
			<At x={230} y={1170}><Icon name="soap" size={100} /></At>
		</>
	);
};

const HAIRS: [number, number, string][] = [[186, 292, 'M0 0 q-5 6 -2 12 q3 5 -3 10'], [204, 298, 'M0 0 q5 6 1 12 q-4 5 2 10'], [222, 290, 'M0 0 q6 5 2 12 q-3 5 3 9']];
/** Big steel tweezers with the tip at (0,0), pointing left, held by a hand coming in from the right (hoodie sleeve). */
export const Tweezers: React.FC<{x: number; y: number; open: number}> = ({x, y, open}) => (
	<g transform={`translate(${x} ${y}) rotate(-12)`}>
		<path d="M300 30 L520 70" fill="none" stroke={INK} strokeWidth={104} strokeLinecap="round" />
		<path d="M300 30 L520 70" fill="none" stroke="#2A56C6" strokeWidth={88} strokeLinecap="round" />
		<path d={`M0 -3 L250 ${-34 - open} L262 ${-8 - open * 0.3} Z`} fill="#D5DCE8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
		<path d={`M0 3 L250 ${34 + open} L262 ${8 + open * 0.3} Z`} fill="#AEB8C8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
		<path d="M50 -8 L200 -26" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
		<ellipse cx={284} cy={6} rx={60} ry={50} fill="#F8C9A6" stroke={INK} strokeWidth={7} />
		<path d="M244 -16 q30 -12 60 0 M246 18 q30 -10 58 2" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.45} />
	</g>
);

//   pluck – bathroom-mirror close-up of YOUR face; a hand with tweezers tugs a dark chin hair and plucks it out (016 PCOS).
//           cues: pull, pull2 (each plucks one hair: it stretches, then pops out), tag (`tagText` tag, e.g. AGE 24), name (big red
//           `nameText` tag). With no pull cues the tweezers come in and keep tugging (the "again" ending). opts: mood, marks
const Pluck: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const plucks = [cue('pull', NEVER), cue('pull2', NEVER)].filter((t) => t < NEVER);
	const tT = cue('tag', NEVER), tN = cue('name', NEVER);
	const tP = useSpring(tT, 9), nP = useSpring(tN, 9);
	const zk = 1 + 0.07 * inOut(ramp(f, 0, Math.max(30, dur)));
	const K = 1.95, CXc = 520, FY = 690;
	const ax = (x: number) => CXc + (x - 200) * K, ay = (y: number) => FY + (y - 200) * K;
	const ORDER = [1, 2, 0];
	const done = plucks.filter((P) => f >= P).length;
	const gone = new Set(ORDER.slice(0, done));
	// tweezers state
	let tip: [number, number], open = 0, held: number | null = null, stretch = 0;
	const next = plucks[done];
	const last = done > 0 ? plucks[done - 1] : null;
	if (last !== null && f < last + 12) {
		// just plucked: tweezers fly off down-right carrying the hair
		const h = HAIRS[ORDER[done - 1]], q = (f - last) / 12;
		tip = [ax(h[0]) + 30 + q * 220, ay(h[1]) + 40 + q * 60]; held = ORDER[done - 1];
	} else if (next !== undefined) {
		const h = HAIRS[ORDER[done]];
		const root: [number, number] = [ax(h[0]), ay(h[1])];
		const from = last !== null ? last + 12 : -6;
		const app = inOut(ramp(f, from, from + 14));
		stretch = ramp(f, next - 12, next) ** 1.5;
		const wob = Math.sin(f * 1.3) * 4 * stretch;
		tip = [root[0] + 14 + (1 - app) * 300 + stretch * 50 + wob, root[1] + 16 + (1 - app) * 40 + stretch * 34];
		open = app < 1 ? 18 : 0;
	} else {
		// no (more) cues: come in and keep tugging at the middle hair
		const h = HAIRS[1];
		const app = inOut(ramp(f, 0, 14));
		stretch = 0.5 + 0.5 * Math.sin(f / 4);
		tip = [ax(h[0]) + 14 + (1 - app) * 300 + stretch * 36, ay(h[1]) + 16 + (1 - app) * 40 + stretch * 24];
		open = app < 1 ? 18 : 0;
	}
	const targetIdx = next !== undefined ? ORDER[done] : plucks.length ? -1 : 1;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 62%'}}>
			<MirrorWall id={`pluck${plucks.length}`} f={f}>
				<At x={CXc} y={FY + 20 * K}><Character mood={f >= tN ? 'neutral' : (v.mood as Mood) ?? 'worried'} marks={(v.marks as never) ?? []} size={400 * K} still /></At>
				<FullSvg>
					{HAIRS.map(([x, y, d], i) => {
						if (gone.has(i) && held !== i) return null;
						if (held === i) return <path key={i} d={`M${tip[0]} ${tip[1]} q-14 10 -10 30 q4 14 -8 24`} fill="none" stroke="#1A0D06" strokeWidth={10} strokeLinecap="round" />;
						if (i === targetIdx && stretch > 0.02) return <path key={i} d={`M${ax(x)} ${ay(y)} Q${(ax(x) + tip[0]) / 2} ${(ay(y) + tip[1]) / 2 + 10} ${tip[0]} ${tip[1]}`} fill="none" stroke="#1A0D06" strokeWidth={10} strokeLinecap="round" />;
						return <path key={i} transform={`translate(${ax(x)} ${ay(y)}) scale(${K})`} d={d} fill="none" stroke="#1A0D06" strokeWidth={5.5} strokeLinecap="round" />;
					})}
					{/* skin tug: a small red pull mark at the root while stretching */}
					{targetIdx >= 0 && stretch > 0.3 && <circle cx={ax(HAIRS[targetIdx][0])} cy={ay(HAIRS[targetIdx][1])} r={10 + 8 * stretch} fill="#FF6B6B" opacity={0.5 * stretch} />}
					<Tweezers x={tip[0]} y={tip[1]} open={open} />
				</FullSvg>
			</MirrorWall>
			{f >= tT && f < tN && <Tag x={790} y={540} text={(v.tagText as string) ?? 'age 24'} bg={YELLOW} size={60} s={tP} rot={5} />}
			{f >= tN && <Tag x={540} y={540} text={(v.nameText as string) ?? 'PCOS'} bg={RED} fg="#fff" size={84} s={nP} rot={-4} />}
		</div>
	);
};

//   late – bedroom at sunrise, YOU sitting up in bed, a wall calendar. cue flip: the calendar flips through two months with no
//          period circled + a `label` tag (default 2 MONTHS LATE); cue test: a pregnancy test pops in with ONE line + a NOT
//          PREGNANT tag. opts: months (3 names, default SEP OCT NOV) (016 PCOS)
const Late: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tF = cue('flip', 10), tX = cue('test', NEVER);
	const lP = useSpring(tF + 22, 10), xP = useSpring(tX, 9), nP = useSpring(tX + 8, 9);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const months = (v.months as string[]) ?? ['SEP', 'OCT', 'NOV'];
	const k = ramp(f, tF, tF + 22) * 2;
	const mi = Math.min(2, Math.floor(k));
	const squish = mi < 2 ? Math.abs(Math.cos(k * Math.PI)) : 1;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 58%'}}>
			<FullSvg>
				<Bedroom id="bedlate" f={f} />
				<g transform="translate(140 470)">
					<rect width={210} height={220} rx={12} fill="#fff" stroke={INK} strokeWidth={7} />
					<g transform={`translate(0 52) scale(1 ${0.15 + 0.85 * squish}) translate(0 -52)`}>
						{Array.from({length: 15}, (_, i) => <rect key={i} x={20 + (i % 5) * 36} y={70 + Math.floor(i / 5) * 46} width={26} height={30} rx={5} fill="#E3E8F2" />)}
						<text x={105} y={190} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#C3CBDA">?</text>
					</g>
					<rect width={210} height={52} rx={12} fill={RED} stroke={INK} strokeWidth={7} />
					<text x={105} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#fff">{months[mi]}</text>
				</g>
			</FullSvg>
			<At x={520} y={905}><Character mood={f >= tX ? 'worried' : 'confused'} size={380} /></At>
			<Blanket />
			{f >= tF + 22 && <Tag x={340} y={745} text={(v.label as string) ?? '2 months late'} bg={RED} fg="#fff" size={42} s={lP} rot={-5} />}
			{f >= tX && <At x={790} y={880} s={xP} style={{transform: `translate(-50%,-50%) rotate(${-14 + Math.sin(f / 6) * 3}deg) scale(${xP})`}}>
				<svg width={120} height={330} viewBox="0 0 120 330">
					<rect x={10} y={10} width={100} height={310} rx={46} fill="#fff" stroke={INK} strokeWidth={7} />
					<rect x={10} y={230} width={100} height={90} rx={40} fill="#8FB8FF" stroke={INK} strokeWidth={7} />
					<rect x={30} y={70} width={60} height={110} rx={12} fill="#EEF2F8" stroke={INK} strokeWidth={5} />
					<rect x={34} y={112} width={52} height={10} rx={4} fill="#E8436E" />
				</svg>
			</At>}
			{f >= tX + 8 && <Tag x={720} y={1110} text="not pregnant" bg="#fff" size={42} s={nP} rot={4} />}
		</div>
	);
};

//   hormones – inside the body. Top: a blood vessel with golden insulin keys streaming through; cue insulin = it floods (TOO
//              MUCH INSULIN tag) and keys pour down into the ovary. Centre: a big ovary; cue trick = it wobbles + glows; cue t =
//              blue T (testosterone) bubbles burst out of it toward 3 chips at the bottom (`targets`, default chin hair / acne /
//              no period) + TESTOSTERONE tag. (016 PCOS; AP/Lancet author: insulin "confuses the ovary to make too much testosterone")
const Hormones: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tI = cue('insulin', 10), tK = cue('trick', tI + 14), tTe = cue('t', tK + 30);
	const iP = useSpring(tI, 9), teP = useSpring(tTe, 9), c1 = useSpring(tTe + 6), c2 = useSpring(tTe + 10), c3 = useSpring(tTe + 14);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const flood = f >= tI;
	const nKeys = flood ? 14 : 5;
	const wob = f >= tK ? Math.sin((f - tK) / 2.2) * 0.05 * Math.max(0.3, 1 - (f - tK) / 40) : 0;
	const OX = 540, OY = 900;
	const targets = (v.targets as string[]) ?? ['chin hair', 'acne', 'no period'];
	const TX = [300, 540, 780], TY = [1195, 1215, 1195];
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 60%'}}>
			<FullSvg>
				<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={34} fill="#FFD9DF" stroke={INK} strokeWidth={8} />
				{/* blood vessel across the top */}
				<rect x={PX0 + 4} y={520} width={PX1 - PX0 - 8} height={110} fill="#E8364B" stroke={INK} strokeWidth={7} />
				<rect x={PX0 + 4} y={536} width={PX1 - PX0 - 8} height={16} fill="#FF7A88" opacity={0.6} />
				{Array.from({length: 7}, (_, i) => { const x = PX0 + ((i * 140 + f * 6) % (PX1 - PX0)); return <ellipse key={`rc${i}`} cx={x} cy={600} rx={22} ry={13} fill="#B71F33" opacity={0.8} />; })}
				{/* branch down into the ovary */}
				<path d={`M${OX} 626 L${OX} ${OY - 190}`} stroke={INK} strokeWidth={62} />
				<path d={`M${OX} 626 L${OX} ${OY - 190}`} stroke="#E8364B" strokeWidth={48} />
			</FullSvg>
			<FullSvg>
				{Array.from({length: nKeys}, (_, i) => {
					const sp = flood ? 9 : 5;
					const x = PX0 + 20 + ((i * (860 / nKeys) + f * sp) % 840);
					return <KeyShape key={`k${i}`} x={x} y={575 + ((i % 2) * 2 - 1) * (flood ? 16 : 6)} s={0.66} rot={10} />;
				})}
				{flood && [0, 1, 2].map((k) => { const q = ((f - tI + k * 9) % 27) / 27; return <KeyShape key={`d${k}`} x={OX} y={640 + q * (OY - 190 - 640)} s={0.5} rot={90} o={1 - q * 0.3} />; })}
				{/* ovary */}
				<g transform={`translate(${OX} ${OY}) scale(${1 + wob})`}>
					{f >= tK && <ellipse rx={300} ry={210} fill="#7FA8FF" opacity={0.25 + 0.15 * Math.sin(f / 4)} style={{filter: 'blur(12px)'}} />}
					<ellipse rx={260} ry={180} fill="#FBC4D2" stroke={INK} strokeWidth={9} />
					{Array.from({length: 9}, (_, i) => { const a = (i / 9) * Math.PI * 2; return <g key={i}><circle cx={Math.cos(a) * 185} cy={Math.sin(a) * 118} r={30} fill="#FFF3C4" stroke={INK} strokeWidth={5} /><circle cx={Math.cos(a) * 185} cy={Math.sin(a) * 118} r={10} fill="#FFB648" /></g>; })}
				</g>
				{/* T bubbles to the targets */}
				{f >= tTe && Array.from({length: 9}, (_, i) => {
					const T = 20, q = ((f - tTe + i * 7) % T) / T, ti = i % 3;
					const x = OX + (TX[ti] - OX) * q, y = OY + (TY[ti] - 60 - OY) * q - Math.sin(q * Math.PI) * 60;
					return <g key={`t${i}`} transform={`translate(${x} ${y})`} opacity={q < 0.9 ? 1 : (1 - q) * 10}><circle r={30} fill="#3D8BFD" stroke={INK} strokeWidth={5} /><text y={13} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#fff">T</text></g>;
				})}
			</FullSvg>
			<Tag x={OX + 230} y={OY - 175} text="ovary" bg="#fff" size={40} s={useSpring(4)} rot={4} />
			{flood && f < tTe && <Tag x={OX} y={470} text="too much insulin" bg={YELLOW} size={50} s={iP} rot={-3} />}
			{f >= tTe && <Tag x={OX} y={470} text="testosterone" bg="#3D8BFD" fg="#fff" size={54} s={teP} rot={-3} />}
			{f >= tTe + 6 && <Tag x={TX[0]} y={TY[0]} text={targets[0]} bg={RED} fg="#fff" size={40} s={c1} rot={-4} />}
			{f >= tTe + 10 && <Tag x={TX[1]} y={TY[1]} text={targets[1]} bg={RED} fg="#fff" size={40} s={c2} rot={2} />}
			{f >= tTe + 14 && <Tag x={TX[2]} y={TY[2]} text={targets[2]} bg={RED} fg="#fff" size={40} s={c3} rot={4} />}
		</div>
	);
};

//   follicles – a big ovary with eggs (follicles) around its rim. cue grow = they swell; cue stuck = the biggest one pushes at
//               the wall, bounces back, red glow + STUCK tag; cue planes = a departures board drops in (EGG 01 DELAYED…) and a
//               little plane sits in each follicle. (016 PCOS; OWH: "the egg may not develop as it should or it may not be released")
const Follicles: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tG = cue('grow', 8), tS = cue('stuck', NEVER), tPl = cue('planes', NEVER);
	const gP = useSpring(tG, 12), sP = useSpring(tS, 9), bP = useSpring(tPl, 12);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const OX = 540, OY = 960, RX = 380, RY = 250;
	const push = f >= tS ? Math.max(0, Math.sin(((f - tS) / 14) * Math.PI)) : 0;
	const rows = (v.rows as string[]) ?? ['EGG 01   DELAYED', 'EGG 02   DELAYED', 'EGG 03   CANCELLED'];
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 62%'}}>
			<FullSvg>
				<rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} rx={34} fill="#FFE3EA" stroke={INK} strokeWidth={8} />
				{Array.from({length: 12}, (_, i) => <circle key={i} cx={PX0 + 40 + random(`fb${i}`) * 780} cy={PY0 + 40 + random(`fc${i}`) * 780} r={10} fill="#F9B8C8" opacity={0.6} />)}
				<ellipse cx={OX} cy={OY} rx={RX} ry={RY} fill="#FBC4D2" stroke={INK} strokeWidth={10} />
				<ellipse cx={OX} cy={OY} rx={RX - 34} ry={RY - 30} fill="none" stroke="#F49AB3" strokeWidth={6} />
				{f >= tS && <ellipse cx={OX + 300} cy={OY - 150} rx={90} ry={70} fill="#FF2E2E" opacity={0.35 * (0.4 + push)} style={{filter: 'blur(10px)'}} />}
				{Array.from({length: 8}, (_, i) => {
					const a = (i / 8) * Math.PI * 2 - Math.PI / 4;
					const big = i === 0;
					const r = (26 + 22 * gP + (big ? 14 * gP : 0)) * (1 + 0.04 * Math.sin(f / 6 + i));
					const out = big ? push * 46 : 0;
					const x = OX + Math.cos(a) * (RX - 95 + out), y = OY + Math.sin(a) * (RY - 75 + out * 0.7);
					return (
						<g key={i}>
							<circle cx={x} cy={y} r={r} fill="#FFF6D6" stroke={INK} strokeWidth={6} />
							{f < tPl ? <circle cx={x} cy={y} r={r * 0.36} fill="#FFB648" stroke={INK} strokeWidth={3} /> : null}
						</g>
					);
				})}
			</FullSvg>
			{f >= tPl && Array.from({length: 8}, (_, i) => {
				const a = (i / 8) * Math.PI * 2 - Math.PI / 4;
				const x = OX + Math.cos(a) * (RX - 95), y = OY + Math.sin(a) * (RY - 75);
				return <At key={i} x={x} y={y + Math.sin(f / 5 + i) * 3} s={Math.min(1, bP)}><Icon name="airplane" size={64} /></At>;
			})}
			<Tag x={OX} y={OY + RY + 30} text="ovary" bg="#fff" size={40} s={useSpring(4)} rot={-2} />
			{f >= tG && f < tPl && <Tag x={340} y={590} text="eggs growing" bg={YELLOW} size={44} s={gP} rot={-4} />}
			{f >= tS && f < tPl && <Tag x={820} y={640} text="stuck!" bg={RED} fg="#fff" size={56} s={sP} rot={5} />}
			{f >= tPl && <div style={{position: 'absolute', left: 540, top: 600 - (1 - Math.min(1, bP)) * 260, transform: 'translate(-50%,-50%)', background: '#15171F', border: `8px solid ${INK}`, borderRadius: 18, padding: '14px 26px 16px', boxShadow: `0 8px 0 ${INK}`, fontFamily: 'monospace', fontWeight: 900, fontSize: 40, lineHeight: 1.35, color: '#FFD23F', whiteSpace: 'pre'}}>
				<div style={{color: '#fff', fontFamily: FONT, fontSize: 34}}>✈ DEPARTURES</div>
				{rows.map((r, i) => <div key={i} style={{opacity: f >= tPl + 6 + i * 6 ? 1 : 0.15, color: r.includes('CANCEL') ? '#FF5A5A' : '#FFD23F'}}>{r}</div>)}
			</div>}
		</div>
	);
};

//   cysts – an ultrasound monitor: dark screen, grey scan fan with moving speckle, an ovary with dark round spots around its
//           edge and a CYSTS? tag. cue not = a red X over CYSTS? + a green `realLabel` tag (default FOLLICLES = EGGS). (016)
const Cysts: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tN = cue('not', NEVER);
	const qP = useSpring(4), xP = useSpring(tN, 9), rP = useSpring(tN + 8, 9);
	const zk = 1 + 0.12 * inOut(ramp(f, 0, Math.max(30, dur)));
	const AX = 540, AY = 470, R = 760, A = 0.62;
	const OX = 540, OY = 900;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '50% 60%'}}>
			<FullSvg>
				<Frame id="cysts" fill="#141826">
					<path d={`M${AX} ${AY} L${AX - Math.sin(A) * R} ${AY + Math.cos(A) * R} A${R} ${R} 0 0 0 ${AX + Math.sin(A) * R} ${AY + Math.cos(A) * R} Z`} fill="#3A3F4E" />
					{Array.from({length: 90}, (_, i) => {
						const ang = (random(`ua${i}`) * 2 - 1) * A, rr = 60 + random(`ur${i}`) * (R - 80);
						const tw = 0.25 + 0.5 * Math.abs(Math.sin(f / 7 + i));
						return <circle key={i} cx={AX + Math.sin(ang) * rr} cy={AY + Math.cos(ang) * rr} r={2 + random(`us${i}`) * 5} fill="#B9BECC" opacity={tw} />;
					})}
					<ellipse cx={OX} cy={OY} rx={240} ry={165} fill="#8A90A0" opacity={0.9} />
					<ellipse cx={OX} cy={OY} rx={240} ry={165} fill="none" stroke="#C9CED9" strokeWidth={5} opacity={0.8} />
					{Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={OX + Math.cos(a) * 178} cy={OY + Math.sin(a) * 112} r={26 + (i % 3) * 5} fill="#1C1F2A" stroke="#5A6070" strokeWidth={3} />; })}
					{/* monitor overlay text + depth ruler */}
					<text x={150} y={470} fontFamily="monospace" fontWeight={900} fontSize={30} fill="#9FE6B0">OVARY  L</text>
					<text x={150} y={510} fontFamily="monospace" fontSize={24} fill="#9FE6B0">12.4 MHz</text>
					{Array.from({length: 8}, (_, i) => <line key={i} x1={930} y1={500 + i * 90} x2={950} y2={500 + i * 90} stroke="#9FE6B0" strokeWidth={4} />)}
				</Frame>
			</FullSvg>
			<Tag x={OX} y={630} text={(v.label as string) ?? 'cysts?'} bg="#fff" size={60} s={qP} rot={-3} />
			{f >= tN && <FullSvg><g transform={`translate(${OX} 630) scale(${2 - Math.min(1, xP)})`} opacity={Math.min(1, xP * 1.5)}>
				<line x1={-150} y1={-60} x2={150} y2={60} stroke={RED} strokeWidth={22} strokeLinecap="round" />
				<line x1={150} y1={-60} x2={-150} y2={60} stroke={RED} strokeWidth={22} strokeLinecap="round" />
			</g></FullSvg>}
			{f >= tN + 8 && <Tag x={OX} y={1160} text={(v.realLabel as string) ?? 'follicles = eggs'} bg={GREEN} fg="#fff" size={54} s={rP} rot={3} />}
		</div>
	);
};

//   rename – a big medical name card: PCOS / polycystic ovary syndrome. cue year = a NEW NAME · 2026 tag; cue rename = a red line
//            strikes the old name, then PMOS slams in (polyendocrine metabolic ovarian syndrome). opts: oldName, oldFull,
//            newName, newFull (2 lines, split with |), yearText (016 PCOS; renamed May 2026, The Lancet)
const Rename: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tY = cue('year', NEVER), tR = cue('rename', NEVER);
	const yP = useSpring(tY, 10), nP = useSpring(tR + 10, 8), cP = useSpring(2);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const strike = ramp(f, tR, tR + 8);
	const swapped = f >= tR + 10;
	const shake = f >= tR + 10 && f < tR + 20 ? Math.sin(f * 2.2) * 6 * (1 - (f - tR - 10) / 10) : 0;
	const newFull = ((v.newFull as string) ?? 'polyendocrine metabolic|ovarian syndrome').split('|');
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk}) translateX(${shake}px)`, transformOrigin: '50% 55%'}}>
			<FullSvg>
				<Frame id="rename" fill="#DDE7FF">
					{Array.from({length: 14}, (_, i) => <circle key={i} cx={PX0 + 40 + random(`rn${i}`) * 780} cy={PY0 + 40 + random(`ro${i}`) * 780} r={9} fill="#B9CBF5" opacity={0.7} />)}
				</Frame>
			</FullSvg>
			<At x={540} y={830} s={0.85 + 0.15 * cP}>
				<div style={{width: 780, background: '#fff', border: `9px solid ${INK}`, borderRadius: 30, boxShadow: `0 12px 0 ${INK}`, overflow: 'hidden', fontFamily: FONT, fontWeight: 900, color: INK, textAlign: 'center'}}>
					<div style={{background: '#3D8BFD', color: '#fff', fontSize: 40, padding: '14px 0 16px', borderBottom: `7px solid ${INK}`}}>MEDICAL NAME</div>
					<div style={{position: 'relative', height: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
						{!swapped ? <>
							<div style={{fontSize: 190, lineHeight: 1}}>{(v.oldName as string) ?? 'PCOS'}</div>
							<div style={{fontSize: 38, marginTop: 14, color: '#5A6070', textTransform: 'uppercase'}}>{(v.oldFull as string) ?? 'polycystic ovary syndrome'}</div>
							{f >= tR && <div style={{position: 'absolute', left: 60, top: 150, width: 660 * strike, height: 26, background: RED, borderRadius: 13, transform: 'rotate(-8deg)', transformOrigin: 'left center'}} />}
						</> : <div style={{transform: `scale(${2.2 - 1.2 * Math.min(1, nP)})`, opacity: Math.min(1, nP * 1.6)}}>
							<div style={{fontSize: 190, lineHeight: 1, color: RED}}>{(v.newName as string) ?? 'PMOS'}</div>
							<div style={{fontSize: 34, marginTop: 10, lineHeight: 1.2, color: '#5A6070', textTransform: 'uppercase'}}>{newFull.map((l, i) => <div key={i}>{l}</div>)}</div>
						</div>}
					</div>
				</div>
			</At>
			{f >= tY && <Tag x={540} y={1190} text={(v.yearText as string) ?? 'new name · 2026'} bg={YELLOW} size={52} s={yP} rot={-3} />}
		</div>
	);
};

// ── 017 sickle cell ──────────────────────────────────────────────────────────────────────────────────
//   er – ER waiting room: red EMERGENCY sign, wall clock, blue plastic chairs, a vending machine, a triage desk with a nurse
//        (teal scrubs) + clipboard. YOU hunched in a chair in pain (glow + pain marks). A man with an arm cast waits next to you.
//        cues: doubt (the nurse side-eyes you + thought bubble `say`, default JUST WANTS DRUGS?), wait (the clock hands race +
//        a WAITING timer counts up), call (NEXT! bubble; the cast guy gets up and walks off to the right, first).
//        opts: say, guy (false hides the cast guy), doubt (true = bubble already up at frame 0) (017)
const ErRoom: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tD = v.doubt ? -100 : cue('doubt', NEVER), tW = cue('wait', NEVER), tC = cue('call', NEVER);
	const dP = useSpring(tD, 10), cP = useSpring(tC, 10), wP = useSpring(tW, 10);
	const zk = 1 + 0.1 * inOut(ramp(f, 0, Math.max(30, dur)));
	const sway = Math.sin(f / 6) * 3;
	const speed = f >= tW ? 14 : 1.2; // clock hand degrees per frame
	const minA = f * speed * 1.0, hrA = f * speed / 12;
	const waitMin = f >= tW ? Math.floor(ramp(f, tW, tW + 70) * 167) : 0;
	const walk = ramp(f, tC + 8, tC + 40);
	const guy = v.guy !== false;
	const CX = 420, SEAT = 1030;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: '42% 58%'}}>
			<FullSvg>
				<Frame id="er" fill="#BFE6E0">
					{/* wall panels + handrail */}
					{Array.from({length: 6}, (_, i) => <rect key={i} x={PX0 + i * 150} y={PY0} width={8} height={700} fill="#A6D6CF" />)}
					<rect x={PX0} y={880} width={PX1 - PX0} height={16} fill="#8FC4BC" stroke={INK} strokeWidth={3} />
					{/* EMERGENCY sign */}
					<rect x={300} y={440} width={330} height={84} rx={14} fill={RED} stroke={INK} strokeWidth={6} />
					<text x={465} y={498} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#fff">EMERGENCY</text>
					{/* wall clock */}
					<g transform="translate(200 600)">
						<circle r={62} fill="#fff" stroke={INK} strokeWidth={7} />
						{Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-50} x2={0} y2={-42} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
						<line x1={0} y1={0} x2={0} y2={-30} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${hrA + 90})`} />
						<line x1={0} y1={0} x2={0} y2={-46} stroke={RED} strokeWidth={5} strokeLinecap="round" transform={`rotate(${minA})`} />
						<circle r={6} fill={INK} />
					</g>
					{/* vending machine (left edge) */}
					<rect x={PX0 - 10} y={640} width={110} height={420} rx={10} fill="#E8364B" stroke={INK} strokeWidth={6} />
					<rect x={PX0 + 6} y={670} width={70} height={250} rx={6} fill="#CFEFFF" stroke={INK} strokeWidth={4} />
					{[0, 1, 2, 3].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={PX0 + 14 + c * 32} y={690 + r * 58} width={22} height={40} rx={4} fill={['#FFD23F', '#5AA8F0', '#7BCB6E', '#FF8A3D'][(r + c) % 4]} />))}
					{/* triage desk (right) */}
					<rect x={690} y={860} width={290} height={230} fill="#F4F7FF" stroke={INK} strokeWidth={7} />
					<rect x={680} y={840} width={310} height={34} rx={8} fill="#DCE3EC" stroke={INK} strokeWidth={6} />
					<text x={835} y={980} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#3D8BFD">TRIAGE</text>
					{/* floor */}
					<rect x={PX0} y={1090} width={PX1 - PX0} height={190} fill="#E9EEF5" />
					{Array.from({length: 9}, (_, i) => <rect key={`t${i}`} x={PX0 + i * 96} y={1090 + (i % 2) * 90} width={96} height={90} fill="#D2DBE7" />)}
					<line x1={PX0} y1={1090} x2={PX1} y2={1090} stroke={INK} strokeWidth={6} />
					{/* row of blue chairs */}
					{[0, 1, 2].map((i) => <g key={`c${i}`} transform={`translate(${250 + i * 175} ${SEAT})`}>
						<rect x={-70} y={-150} width={140} height={150} rx={18} fill="#3D7BF0" stroke={INK} strokeWidth={6} />
						<rect x={-78} y={-10} width={156} height={34} rx={10} fill="#2F64D0" stroke={INK} strokeWidth={6} />
						<line x1={-60} y1={24} x2={-60} y2={70} stroke={INK} strokeWidth={8} /><line x1={60} y1={24} x2={60} y2={70} stroke={INK} strokeWidth={8} />
					</g>)}
				</Frame>
				{/* pain glow behind you */}
				<ellipse cx={CX} cy={SEAT - 120} rx={150} ry={120} fill="#FF2E2E" opacity={0.3 + 0.2 * Math.sin(f / 5)} style={{filter: 'blur(16px)'}} />
			</FullSvg>
			{/* nurse behind the desk */}
			<At x={835} y={740}><Character mood={f >= tD ? 'confused' : 'neutral'} shirt="#2BB3A0" size={300} /></At>
			<At x={930} y={820} style={{transform: 'translate(-50%,-50%) rotate(12deg)'}}><Icon name="clipboard" size={110} /></At>
			{/* the cast guy (waits, then gets called first) */}
			{guy && walk < 1 && <At x={640 + walk * 520} y={SEAT - 200 - Math.sin(walk * Math.PI * 6) * 10 * (walk > 0 ? 1 : 0)} style={{opacity: 1 - ramp(walk, 0.7, 1)}}>
				<div style={{position: 'relative'}}>
					<Character mood={walk > 0 ? 'happy' : 'tired'} shirt="#FF8A3D" size={270} />
					<div style={{position: 'absolute', left: 190, top: 150, transform: 'rotate(-25deg)'}}><Icon name="bone" size={90} /></div>
				</div>
			</At>}
			{guy && f < tC && <Tag x={660} y={SEAT - 420} text="broken arm" bg="#fff" size={36} rot={3} />}
			{/* YOU, hunched in pain */}
			<At x={CX} y={SEAT - 200 + sway} style={{transform: `translate(-50%,-50%) rotate(${-6 + sway * 0.4}deg)`, transformOrigin: '50% 90%'}}><Character mood="pain" sweat size={360} /></At>
			<FullSvg>
				{[0, 1].map((k) => { const q = ((f + 10 + k * 15) % 30) / 30; return <ellipse key={k} cx={CX} cy={SEAT - 10} rx={70 + q * 150} ry={26 + q * 50} fill="none" stroke="#FF2E2E" strokeWidth={9 * (1 - q) + 2} opacity={0.7 * (1 - q)} />; })}
				<PainMarks x={CX - 20} y={760 + sway} f={f} r={100} />
			</FullSvg>
			{/* thought bubble from the nurse */}
			{f >= tD && <>
				<FullSvg>{[0, 1, 2].map((i) => <circle key={i} cx={790 - i * 30} cy={700 - i * 22} r={10 + i * 5} fill="#fff" stroke={INK} strokeWidth={5} opacity={Math.min(1, dP)} />)}</FullSvg>
				<At x={610} y={600} s={dP} style={{transform: `translate(-50%,-50%) rotate(-3deg) scale(${dP})`}}>
					<div style={{background: '#fff', border: `7px solid ${INK}`, borderRadius: 44, padding: '16px 34px 20px', fontFamily: FONT, fontWeight: 900, fontSize: 50, color: RED, whiteSpace: 'nowrap', boxShadow: `0 8px 0 ${INK}`}}>{(v.say as string) ?? 'JUST WANTS DRUGS?'}</div>
				</At>
			</>}
			{f >= tW && <Tag x={360} y={1205} text={`waiting ${Math.floor(waitMin / 60)}h ${String(waitMin % 60).padStart(2, '0')}m`} bg={YELLOW} size={44} s={wP} rot={-3} />}
			{f >= tC && f < tC + 45 && <Tag x={835} y={600} text="NEXT!" bg="#fff" fg={INK} size={60} s={cP} rot={4} />}
		</div>
	);
};

/** One red blood cell seen face-on: round disc (m = 0) → hard C-shaped sickle (m = 1). */
export const SickleCell: React.FC<{m: number; r?: number; rot?: number}> = ({m, r = 48, rot = 0}) => (
	<g transform={`rotate(${rot})`}>
		<g opacity={1 - m} transform={`scale(${1 - 0.25 * m})`}>
			<circle r={r} fill="#E8364B" stroke={INK} strokeWidth={5} />
			<circle r={r * 0.48} fill="#F27080" />
		</g>
		<g opacity={m} transform={`scale(${0.75 + 0.25 * m})`}>
			<path d={`M ${r * 0.35} ${-r * 0.94} A ${r} ${r} 0 1 0 ${r * 0.35} ${r * 0.94} A ${r * 1.1} ${r * 1.1} 0 0 1 ${r * 0.35} ${-r * 0.94} Z`} fill="#A3182C" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
			<path d={`M ${-r * 0.62} ${-r * 0.4} Q ${-r * 0.82} 0 ${-r * 0.62} ${r * 0.4}`} fill="none" stroke="#D9485C" strokeWidth={7} strokeLinecap="round" />
		</g>
	</g>
);

//   sickle – a blood vessel (wide on the left, narrowing into a tiny vessel on the right) with round red cells flowing.
//            cues: shape (cells turn into hard, dark C-shaped sickles + HARD · STICKY tag), jam (they pile up where the vessel
//            narrows, the flow stops, the vessel beyond goes empty + BLOCKED tag, slight push-in to the jam), heal (cells turn
//            round again and flow through + `healLabel` tag, default CURED). opts: sickled, jammed (start state), healLabel (017)
const Sickle: React.FC<P> = ({v, cue, dur}) => {
	const f = useCurrentFrame();
	const tS = v.sickled ? -100 : cue('shape', NEVER), tJ = v.jammed ? -100 : cue('jam', NEVER), tH = cue('heal', NEVER);
	const m = ramp(f, tS, tS + 18) * (1 - ramp(f, tH, tH + 18));
	const jam = ramp(f, tJ, tJ + 34) * (1 - ramp(f, tH + 8, tH + 40));
	const sP = useSpring(tS + 10), jP = useSpring(tJ + 24), hP = useSpring(tH + 16), rP = useSpring(4);
	const zk = 1 + 0.12 * inOut(ramp(f, Math.max(0, tJ), Math.max(0, tJ) + 40)) * (f < tH ? 1 : 1 - ramp(f, tH, tH + 30));
	const N = 11, x0 = 110, x1 = 970, JX = 720, cy = CY + 20;
	const span = x1 - x0 + 200, vel = 5;
	const flow = (i: number, ff: number) => x0 - 100 + ((((i * span) / N + vel * ff) % span) + span) % span;
	const tFreeze = Math.max(0, Math.min(f, tJ));
	// vessel outline: 320 px tall on the left, narrowing to 120 px from x 760
	const vPath = `M${x0} ${cy - 160} L640 ${cy - 160} C700 ${cy - 160} 720 ${cy - 60} 780 ${cy - 60} L${x1} ${cy - 60} L${x1} ${cy + 60} L780 ${cy + 60} C720 ${cy + 60} 700 ${cy + 160} 640 ${cy + 160} L${x0} ${cy + 160} Z`;
	return (
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zk})`, transformOrigin: `${(JX / W) * 100}% ${(cy / 1920) * 100}%`}}>
			<FullSvg>
				<Frame id="sk" fill="#FDE3D8">
					{/* tissue texture */}
					{Array.from({length: 18}, (_, i) => <circle key={i} cx={PX0 + random(`sk${i}`) * 860} cy={PY0 + random(`sl${i}`) * 860} r={18 + random(`sm${i}`) * 26} fill="#F8CFC2" />)}
				</Frame>
				<defs><clipPath id="skv"><path d={vPath} /></clipPath></defs>
				<path d={vPath} fill={jam > 0.5 ? '#F7D6DA' : '#FFC9D0'} />
				<g clipPath="url(#skv)">
					{/* downstream goes empty/grey when jammed */}
					<rect x={JX + 40} y={cy - 70} width={x1 - JX} height={140} fill="#D9D5DC" opacity={jam * 0.9} />
					{Array.from({length: N}, (_, i) => {
						const fx = flow(i, f < tJ || f >= tH + 8 ? f : tFreeze);
						// jam pile: cells stack up behind the narrowing
						const row = i % 4, colI = Math.floor(i / 4);
						const jx = JX - 30 - colI * 80 - row * 18, jy = cy - 105 + row * 70;
						const x = interpolate(jam, [0, 1], [fx, jx]);
						const yFlow = cy + Math.sin(i * 1.7) * (interpolate(fx, [x0, 640, 780, x1], [90, 90, 10, 10], CL));
						const y = interpolate(jam, [0, 1], [yFlow, jy]);
						const rot = (i * 47 + f * (jam > 0.5 ? 0 : 2)) % 360;
						const rr = interpolate(fx, [x0, 640, 780, x1], [48, 48, 40, 40], CL);
						return <g key={i} transform={`translate(${x} ${y})`}><SickleCell m={m} r={rr} rot={rot} /></g>;
					})}
				</g>
				<path d={vPath} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
				{/* flow arrow / stop X */}
				{jam < 0.5 ? <path d={`M${x1 - 120} ${cy - 110} l60 0 l-18 -16 M${x1 - 60} ${cy - 110} l-18 16`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={0.6} />
					: <path d={`M${JX + 70} ${cy - 50} l100 100 M${JX + 170} ${cy - 50} l-100 100`} stroke={RED} strokeWidth={18} strokeLinecap="round" opacity={jP > 1 ? 1 : jP} />}
				<text x={x0 + 30} y={cy + 230} fontFamily={FONT} fontWeight={900} fontSize={30} fill={INK} opacity={0.55}>BLOOD VESSEL</text>
				<text x={780} y={cy + 120} fontFamily={FONT} fontWeight={900} fontSize={26} fill={INK} opacity={0.55}>TINY VESSEL</text>
			</FullSvg>
			{f >= tS && f < tJ && f < tH && <Tag x={430} y={cy - 250} text="hard · sticky" bg={RED} fg="#fff" size={50} s={sP} rot={-3} />}
			{f >= tJ + 20 && f < tH && <Tag x={JX + 60} y={cy - 220} text="blocked" bg={RED} fg="#fff" size={58} s={jP} rot={4} />}
			{f < tS && !v.sickled && <Tag x={430} y={cy - 250} text="healthy = round" bg="#fff" size={46} s={rP} rot={-2} />}
			{f >= tH + 10 && <Tag x={540} y={cy - 250} text={(v.healLabel as string) ?? 'cured'} bg={GREEN} fg="#fff" size={58} s={hP} rot={-3} />}
		</div>
	);
};

//   dots – a grid of n small dots (default 365) that fills in fast; on cue `hit` ONE dot turns red, grows into a glowing badge
//          with `icon` (default baby) and a `label` tag (default 1 IN 365). opts: n, cols, label, icon, caption (small grey
//          line under the grid) (017)
const Dots: React.FC<P> = ({v, cue}) => {
	const f = useCurrentFrame();
	const n = Number(v.n ?? 365), cols = Number(v.cols ?? 19);
	const rows = Math.ceil(n / cols), gap = 34, gx = 540 - ((cols - 1) * gap) / 2, gy = 530;
	const tH = cue('hit', 20);
	const hP = useSpring(tH, 9), lP = useSpring(tH + 10, 9);
	const HI = Math.min(n - 1, 11 * cols + Math.floor(cols / 2) + 2);
	const hx = gx + (HI % cols) * gap, hy = gy + Math.floor(HI / cols) * gap;
	const fill = ramp(f, 0, 14);
	const pulse = 0.5 + 0.5 * Math.sin(f / 5);
	return (
		<>
			<FullSvg>
				<Frame id="dots" fill="#FFF4E6">{null}</Frame>
				{Array.from({length: n}, (_, i) => {
					const show = i / n <= fill;
					return show && i !== HI ? <circle key={i} cx={gx + (i % cols) * gap} cy={gy + Math.floor(i / cols) * gap} r={11} fill="#C9CFDD" stroke="#9AA3B8" strokeWidth={2} /> : null;
				})}
				{f >= tH && <circle cx={hx} cy={hy} r={(30 + 30 * pulse) * Math.min(1, hP) + 13} fill="#FF2E2E" opacity={0.25} />}
				<circle cx={hx} cy={hy} r={13 + 7 * Math.min(1, hP)} fill={f >= tH ? RED : '#C9CFDD'} stroke={INK} strokeWidth={4} />
				{!!v.caption && <text x={540} y={gy + rows * gap + 12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={INK} opacity={0.55}>{String(v.caption).toUpperCase()}</text>}
			</FullSvg>
			{f >= tH && <At x={hx} y={hy - 150} s={hP}><div style={{background: '#fff', border: `7px solid ${INK}`, borderRadius: '50%', width: 190, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${30 + 20 * pulse}px rgba(255,46,46,0.8)`}}><Icon name={(v.icon as string) ?? 'baby'} size={140} /></div></At>}
			{f >= tH && <Tag x={540} y={470} text={(v.label as string) ?? '1 in 365'} bg={RED} fg="#fff" size={72} s={lP} rot={-3} />}
		</>
	);
};

const KINDS: Record<string, React.FC<P>> = {...POTS_KINDS, ...CELIAC_KINDS, ...CF_KINDS, ...IBD_KINDS, ...EOE_KINDS, ...HS_KINDS, ...RAYNAUDS_KINDS, ...PSORIASIS_KINDS, er: ErRoom, sickle: Sickle, dots: Dots, pluck: Pluck, late: Late, hormones: Hormones, follicles: Follicles, cysts: Cysts, rename: Rename, restroom: Restroom, period: Period, uterus: Uterus, foot: Foot, hunt: Hunt, tabs: Tabs, clinic: Clinic, classroom: Classroom, couch: Couch, candy: Candy, scan: Scan, pancreas: Pancreas, key: KeyLock, kitchen: Kitchen, meeting: Meeting, thirst: Thirst, street: Street, nose: Nose, dish: Dish, office: Office, vote: Vote, alarm: Alarm, mirror: Mirror, stairs: Stairs, shower: Shower, blood: Blood, storm: Storm, fall: Fall, steps: Steps, memories: Memories, hippo: Hippo, versus: Versus, airway: Airway, breath: Breath, events: Events, skin: Skin, itch: Itch, every: Every, drop: Drop, scramble: Scramble, vessel: Vessel, brain: Brain, cells: Cells, befast: BeFast, body: Body, window: Window, months: Months,
	aura: Aura, ripple: Ripple, throb: Throb, nerve: Nerve, range: Range, compare: Compare,
	spine: Spine, brace: Brace, back: Back, bend: Bend, group: Group, angle: Angle, ruler: Ruler, bronchi: Bronchi, trap: Trap};
export const EXPLAIN_KINDS = Object.keys(KINDS);

export const Explain: React.FC<P> = (props) => {
	const K = KINDS[props.v.kind];
	if (!K) return <Tag x={540} y={CY} text={`unknown kind: ${props.v.kind}`} bg={RED} fg="#fff" />;
	return <K {...props} />;
};

