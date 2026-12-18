// The Body Roulette mascot: the account owner's avatar (brand/profile-image.png), in every video.
// 2026-12-05 redesign ("look American", US 18-35): skin fade + textured crop with a choppy fringe, adult face with a defined jaw,
// thick brows, big dark eyes with a shine, royal-blue hoodie (hood, drawstrings, kangaroo pocket). Other people keep plain tees.
// Keep him consistent: change the look here only, then re-render brand/profile-image.png (composition `profile-pic`) and
// brand/mascot-moods.png (`mood-sheet`). The old curly look is in brand/Character-v1-curly.tsx.bak.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, SHIRT, SKIN} from './theme';

/** 015 endometriosis: who plays "you". 'him' = the owner's avatar (default, every video); 'her' = the female version
 *  (same art style, glasses, royal-blue hoodie; long hair, thinner brows, lashes) for women's-health stories.
 *  Set per video with `"hero": "her"` in scenes.json; the end card always keeps 'him' (the brand). */
export const HeroContext = React.createContext<'him' | 'her'>('him');

export type Mood = 'neutral' | 'happy' | 'worried' | 'shocked' | 'pain' | 'sleepy' | 'sick' | 'sad' | 'tired' | 'confused';
/** Body marks drawn on the mascot (003 mono): throat = red burning glow at the throat, glands = swollen lumps under the jaw,
 *  hand = hand touching the neck, thermo = thermometer in the mouth, rash = red spots on the face, virus = glowing virus hidden in the chest.
 *  (004 scoliosis) brace = rigid white plastic back brace strapped over the torso.
 *  (006 eczema) scratch = hand scratching the cheek fast + scratch lines, patch = red, scaly eczema patch on the neck.
 *  (005 sleep apnea) sensors = nasal airflow tube + chest belt + recorder box (home sleep test), cpap = CPAP mask over
 *  nose and mouth with straps and a hose, little air puffs going in, choke = red squeeze glow at the throat + sweat (choking).
 *  (010 iron deficiency) pale = washed-out skin, no blush; circles = dark under-eye circles; hairfall = hair strands
 *  dropping off the head on a loop; clump = hand raised holding a clump of fallen hair; cold = blue cheeks + nose, shivering.
 *  (016 PCOS) chinhair = 3 dark coarse hairs on the chin; acne = red spots along the jaw; thinning = a widened parting on top
 *  with scalp showing (long-haired 'her' only). */
/** (020 cystic fibrosis) vest = inflatable airway-clearance vest with two hoses (it vibrates: shake the wrapper). */
export type Mark = 'armup' | 'armout' | 'pits' | 'vest' | 'throat' | 'glands' | 'hand' | 'thermo' | 'rash' | 'virus' | 'brace' | 'scratch' | 'patch' | 'sensors' | 'cpap' | 'choke' | 'pale' | 'circles' | 'hairfall' | 'clump' | 'cold' | 'chinhair' | 'acne' | 'thinning';

/** A single wavy hair strand (010). */
const Strand: React.FC<{x: number; y: number; rot: number; len?: number}> = ({x, y, rot, len = 34}) => (
	<path transform={`translate(${x} ${y}) rotate(${rot})`} d={`M0 0 q${len * 0.25} ${len * 0.3} 0 ${len * 0.5} q${-len * 0.25} ${len * 0.25} 0 ${len * 0.5}`} fill="none" stroke={'#4A2A18'} strokeWidth={7} strokeLinecap="round" />
);

const VirusDot: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
	<g transform={`translate(${x} ${y})`}>
		{Array.from({length: 8}, (_, i) => {
			const a = (i / 8) * Math.PI * 2;
			return <g key={i}><line x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * r * 1.45} y2={Math.sin(a) * r * 1.45} stroke={INK} strokeWidth={4} /><circle cx={Math.cos(a) * r * 1.5} cy={Math.sin(a) * r * 1.5} r={r * 0.22} fill="#5BBF4A" stroke={INK} strokeWidth={3} /></g>;
		})}
		<circle r={r} fill="#5BBF4A" stroke={INK} strokeWidth={5} />
		<circle cx={-r * 0.3} cy={-r * 0.2} r={r * 0.2} fill="#3E9A33" /><circle cx={r * 0.35} cy={r * 0.25} r={r * 0.16} fill="#3E9A33" />
	</g>
);

const HAIR = '#4A2A18';
const HAIR_DARK = '#2B160B';
const HAIR_LIGHT = '#6B3E22';
const BROW = '#33190C';
const HOOD = '#173A9E'; // darker shade of SHIRT for the hood, pocket and seams
const S = {stroke: INK, strokeWidth: 8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

// 2026-12-05 redesign (user + TikTok expert: "make him look American"): the most common young-US men's cut,
// a skin fade on the sides + a short, messy textured crop on top with a choppy fringe pushed forward.
// One outlined silhouette for the top, a soft gradient (no outline) for the faded sides, short texture flicks inside.
const HAIR_PATH = [
	'M108 160',
	'C102 128 108 96 128 78', // left side rising into the crop
	'Q126 52 150 54', 'Q154 28 182 40', 'Q194 18 216 34', 'Q236 20 250 42', 'Q272 36 278 60', // choppy tufts, swept up-right
	'Q298 68 294 102',
	'C298 126 296 146 292 160', // right temple
	// front hairline, right to left: a choppy fringe of chunky pieces pushed forward and down
	'C286 140 274 128 258 128', 'L252 110 L240 134',
	'Q224 114 206 126', 'L198 104 L184 136',
	'Q166 116 150 132', 'L146 114 L132 148',
	'C122 148 114 152 108 160 Z',
].join(' ');
const FLICKS = ['M142 96 q8 -20 28 -30', 'M184 84 q10 -22 32 -30', 'M230 86 q12 -18 30 -24', 'M160 116 q8 -14 24 -20', 'M212 108 q10 -12 26 -16', 'M258 104 q8 -12 20 -14'];
const HIGHLIGHTS = ['M172 62 q12 -12 28 -14', 'M222 60 q10 -10 24 -10'];

const Hair: React.FC<{gid: string}> = ({gid}) => (
	<g>
		<defs>
			<linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={HAIR} stopOpacity={0.95} />
				<stop offset="0.55" stopColor={HAIR} stopOpacity={0.45} />
				<stop offset="1" stopColor={HAIR} stopOpacity={0} />
			</linearGradient>
		</defs>
		{/* faded sides: from the crop down to the top of the ears */}
		<path d="M108 150 C105 164 105 178 107 190 L116 190 C114 178 114 164 118 150 Z" fill={`url(#${gid})`} />
		<path d="M292 150 C295 164 295 178 293 190 L284 190 C286 178 286 164 282 150 Z" fill={`url(#${gid})`} />
		<path d={HAIR_PATH} fill={HAIR} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
		{FLICKS.map((d, i) => <path key={i} d={d} fill="none" stroke={HAIR_DARK} strokeWidth={5} strokeLinecap="round" />)}
		{HIGHLIGHTS.map((d, i) => <path key={`h${i}`} d={d} fill="none" stroke={HAIR_LIGHT} strokeWidth={6} strokeLinecap="round" />)}
	</g>
);

// 015: her long hair. Back layer (behind the head, down past the shoulders) + front layer (crown, side-swept fringe, side locks over the ears).
const HerHairBack: React.FC<{c?: string}> = ({c = HAIR}) => (
	<path d="M92 196 C80 96 136 58 200 58 C264 58 320 96 308 196 C312 260 330 330 326 392 Q300 414 266 396 L254 320 L146 320 L134 396 Q100 414 74 392 C70 330 88 260 92 196 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
);
const HerHairFront: React.FC<{c?: string}> = ({c = HAIR}) => (
	<g>
		<path d="M86 300 C70 200 96 82 200 76 C300 80 332 190 314 300 Q300 312 288 300 C292 236 288 176 268 136 C240 140 186 132 150 112 C130 160 120 230 116 300 Q100 312 86 300 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
		{['M120 120 q30 -40 80 -44', 'M210 90 q40 6 66 40', 'M100 220 q-4 40 4 70', 'M300 210 q6 44 -4 78', 'M160 112 q40 16 96 16'].map((d, i) => <path key={i} d={d} fill="none" stroke={HAIR_DARK} strokeWidth={5} strokeLinecap="round" />)}
		{['M170 92 q22 -10 46 -6', 'M108 170 q-2 -24 10 -40'].map((d, i) => <path key={`h${i}`} d={d} fill="none" stroke={HAIR_LIGHT} strokeWidth={6} strokeLinecap="round" />)}
	</g>
);

/** `k` scales the eyes (0.8 when the glasses are on, so each eye sits fully inside its lens). */
const Eyes: React.FC<{mood: Mood; blink: boolean; k?: number; lashes?: boolean}> = ({mood, blink, k = 1, lashes}) => {
	const L = 160, R = 240, y = 200;
	const w = 20 * k;
	const arc = (x: number, up: boolean) => <path d={up ? `M${x - w} ${y + 6 * k} Q${x} ${y - 16 * k} ${x + w} ${y + 6 * k}` : `M${x - w} ${y - 2 * k} Q${x} ${y + 16 * k} ${x + w} ${y - 2 * k}`} fill="none" {...S} />;
	if (mood === 'happy') return <>{arc(L, true)}{arc(R, true)}</>;
	if (mood === 'sleepy' || blink) return <>{arc(L, false)}{arc(R, false)}</>;
	if (mood === 'pain') return <><path d={`M${L - 18 * k} ${y - 14 * k} L${L + 14 * k} ${y} L${L - 18 * k} ${y + 14 * k}`} fill="none" {...S} /><path d={`M${R + 18 * k} ${y - 14 * k} L${R - 14 * k} ${y} L${R + 18 * k} ${y + 14 * k}`} fill="none" {...S} /></>;
	const shocked = mood === 'shocked';
	const rx = (shocked ? 30 : 26) * k, ry = (shocked ? 34 : 30) * k;
	const pr = (shocked ? 11 : 18) * k;
	const dx = mood === 'confused' ? 6 : 3;
	const lid = mood === 'sick' || mood === 'tired';
	return (
		<>
			{[L, R].map((x) => (
				<g key={x}>
					{lashes && <path d={x < 200 ? `M${x - rx + 2} ${y - ry * 0.5} l-12 -10 M${x - rx * 0.55} ${y - ry * 0.85} l-8 -12` : `M${x + rx - 2} ${y - ry * 0.5} l12 -10 M${x + rx * 0.55} ${y - ry * 0.85} l8 -12`} stroke={INK} strokeWidth={5} strokeLinecap="round" />}
					<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" stroke={INK} strokeWidth={6} />
					<circle cx={x + dx} cy={y + 3} r={pr} fill="#111" />
					<circle cx={x + dx + pr * 0.4} cy={y + 3 - pr * 0.45} r={Math.max(4, pr * 0.32)} fill="#fff" />
					{lid && <path d={`M${x - rx - 3} ${y - 2} A${rx + 3} ${ry + 3} 0 0 1 ${x + rx + 3} ${y - 2} Z`} fill={mood === 'sick' ? '#C6E3A4' : SKIN} stroke={INK} strokeWidth={6} />}
					{mood === 'tired' && <path d={`M${x - 16} ${y + 40} Q${x} ${y + 48} ${x + 16} ${y + 40}`} fill="none" stroke="#9B7BC4" strokeWidth={5} strokeLinecap="round" />}
				</g>
			))}
		</>
	);
};

/** Thick dark brows: always visible (part of the look), angle depends on mood. */
const Brows: React.FC<{mood: Mood; thin?: boolean}> = ({mood, thin}) => {
	const y = 156;
	const b = (d: string) => <path d={d} fill="none" stroke={BROW} strokeWidth={thin ? 8 : 13} strokeLinecap="round" />;
	switch (mood) {
		case 'worried': case 'sad': return <>{b(`M136 ${y + 6} Q156 ${y - 2} 180 ${y - 8}`)}{b(`M264 ${y + 6} Q244 ${y - 2} 220 ${y - 8}`)}</>;
		case 'pain': case 'sick': return <>{b(`M136 ${y - 8} Q158 ${y - 4} 180 ${y + 6}`)}{b(`M264 ${y - 8} Q242 ${y - 4} 220 ${y + 6}`)}</>;
		case 'confused': return <>{b(`M136 ${y} L180 ${y}`)}{b(`M220 ${y - 12} Q242 ${y - 26} 266 ${y - 10}`)}</>;
		case 'shocked': return <>{b(`M134 ${y - 14} Q158 ${y - 30} 182 ${y - 16}`)}{b(`M218 ${y - 16} Q242 ${y - 30} 266 ${y - 14}`)}</>;
		default: return <>{b(`M136 ${y} Q158 ${y - 12} 182 ${y - 4}`)}{b(`M218 ${y - 4} Q242 ${y - 12} 264 ${y}`)}</>;
	}
};

const Mouth: React.FC<{mood: Mood}> = ({mood}) => {
	const y = 262;
	switch (mood) {
		case 'happy': return <path d={`M170 ${y - 8} Q200 ${y + 26} 230 ${y - 8} Z`} fill="#8E2F3C" {...S} />;
		case 'shocked': return <ellipse cx={200} cy={y + 4} rx={15} ry={19} fill="#8E2F3C" {...S} />;
		case 'pain': return <path d={`M172 ${y} L184 ${y - 8} L196 ${y} L208 ${y - 8} L220 ${y} L230 ${y - 6}`} fill="none" {...S} />;
		case 'sick': case 'worried': return <path d={`M174 ${y} Q187 ${y - 10} 200 ${y} Q213 ${y + 10} 226 ${y}`} fill="none" {...S} />;
		case 'sad': return <path d={`M178 ${y + 8} Q200 ${y - 10} 222 ${y + 8}`} fill="none" {...S} />;
		case 'sleepy': return <ellipse cx={200} cy={y} rx={8} ry={10} fill="#8E2F3C" {...S} />;
		case 'confused': return <path d={`M180 ${y + 4} L222 ${y - 6}`} {...S} />;
		case 'tired': return <path d={`M182 ${y} L218 ${y}`} {...S} />;
		// default: the avatar's easy, slightly lopsided smile
		default: return <path d={`M174 ${y - 4} Q204 ${y + 14} 230 ${y - 8}`} fill="none" {...S} />;
	}
};

/** 400x440 artboard; `size` is the rendered width. */
/** `shirt` recolours the tee for OTHER people (classmates, a queue); the mascot always keeps SHIRT. */
export const Character: React.FC<{mood?: Mood; size?: number; sweat?: boolean; still?: boolean; marks?: Mark[]; shirt?: string; glasses?: boolean; fem?: boolean; hair?: string}> = ({mood = 'neutral', size = 460, sweat, still, marks = [], shirt = SHIRT, glasses: glassesProp, fem, hair}) => {
	const has = (m: Mark) => marks.includes(m);
	const pulse = 0.55 + 0.45 * Math.sin(useCurrentFrame() / 5);
	const f = useCurrentFrame();
	const bob = still ? 0 : Math.sin(f / 9) * 4;
	const blink = !['happy', 'sleepy', 'pain', 'shocked'].includes(mood) && f % 96 > 91;
	const skin = has('pale') ? '#F3E6DC' : mood === 'sick' ? '#C6E3A4' : SKIN;
	const shiver = has('cold') ? Math.sin(f * 2.6) * 3 : 0;
	const gid = 'hairfade' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
	const ctxHer = React.useContext(HeroContext) === 'her' && shirt === SHIRT; // 015: the female "you"
	const her = fem ?? ctxHer; // 018+: fem forces the female look on other people too (a friend, a mom), fem={false} forces him
	const hoodie = shirt === SHIRT; // the mascot wears his hoodie; other people (classmates, queue) keep plain tees
	const glasses = glassesProp ?? hoodie; // the mascot always wears his glasses (user, 2026-12-05); pass glasses={false} to hide
	return (
		<svg viewBox="0 0 400 440" width={size} height={size * 1.1} style={{overflow: 'visible'}}>
			{hoodie ? (
				<g>
					{/* hoodie: broad shoulders, kangaroo pocket, hood resting around the neck, drawstrings */}
					<path d="M38 446 L42 392 Q50 330 132 314 L268 314 Q350 330 358 392 L362 446 Z" fill={SHIRT} {...S} />
					<path d="M86 446 L92 400 M314 446 L308 400" stroke={HOOD} strokeWidth={6} strokeLinecap="round" />
					<path d="M118 448 L132 414 Q200 406 268 414 L282 448" fill={HOOD} fillOpacity={0.35} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
					<path d="M132 316 Q134 298 168 296 L232 296 Q266 298 268 316 Q262 362 200 368 Q138 362 132 316 Z" fill={HOOD} {...S} />
					<path d="M160 318 Q200 352 240 318" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
					{[[182, 352, 176, 404], [218, 352, 224, 404]].map(([x1, y1, x2, y2], i) => (
						<g key={i}>
							<path d={`M${x1} ${y1} Q${x1 - (i ? -2 : 2)} ${(y1 + y2) / 2} ${x2} ${y2}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
							<path d={`M${x1} ${y1} Q${x1 - (i ? -2 : 2)} ${(y1 + y2) / 2} ${x2} ${y2}`} fill="none" stroke="#F4F7FF" strokeWidth={5} strokeLinecap="round" />
							<rect x={x2 - 5} y={y2} width={10} height={14} rx={3} fill="#C9CED9" stroke={INK} strokeWidth={3} />
						</g>
					))}
				</g>
			) : (
				<g>
					{/* crew-neck tee */}
					<path d="M56 440 L56 392 Q58 324 140 316 L260 316 Q342 324 344 392 L344 440 Z" fill={shirt} {...S} />
					<path d="M160 318 Q200 350 240 318" fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={7} strokeLinecap="round" />
				</g>
			)}
			{has('brace') && (
				<g>
					<path d="M92 446 L88 372 Q92 334 140 330 L260 330 Q308 334 312 372 L308 446 Z" fill="#F4F7FF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
					{[362, 398, 432].map((y) => <rect key={y} x={90} y={y - 8} width={220} height={16} rx={6} fill="#3D8BFD" stroke={INK} strokeWidth={4} />)}
					{[362, 398, 432].map((y) => <circle key={`b${y}`} cx={286} cy={y} r={7} fill="#C9CED9" stroke={INK} strokeWidth={3} />)}
				</g>
			)}
			{has('vest') && (
				<g>
					<path d="M70 446 L66 380 Q72 336 128 328 L272 328 Q328 336 334 380 L330 446 Z" fill="#7C8BA8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
					{[366, 404, 440].map((y) => <path key={y} d={`M76 ${y} Q200 ${y - 14} 324 ${y}`} fill="none" stroke="#5A6886" strokeWidth={6} />)}
					<rect x={186} y={334} width={28} height={112} rx={8} fill="#C9D3E6" stroke={INK} strokeWidth={4} />
					{[352, 388, 424].map((y) => <rect key={`b${y}`} x={180} y={y - 7} width={40} height={14} rx={5} fill="#3D8BFD" stroke={INK} strokeWidth={3} />)}
					{[110, 290].map((x) => <path key={`h${x}`} d={`M${x} 440 q${x < 200 ? -20 : 20} 30 ${x < 200 ? -10 : 10} 70`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />)}
					{[110, 290].map((x) => <path key={`hh${x}`} d={`M${x} 440 q${x < 200 ? -20 : 20} 30 ${x < 200 ? -10 : 10} 70`} fill="none" stroke="#E6ECF5" strokeWidth={12} strokeLinecap="round" />)}
				</g>
			)}
			{has('virus') && <><circle cx={200} cy={392} r={44} fill="#7CE07A" opacity={0.45 * pulse} /><VirusDot x={200} y={392} r={18} /></>}
			<g transform={`translate(${shiver} ${bob})`}>
				{her && <HerHairBack c={hair} />}
				<path d="M174 280 L174 322 Q200 338 226 322 L226 280 Z" fill={skin} {...S} />
				{/* ears */}
				{!her && <ellipse cx={98} cy={212} rx={20} ry={26} fill={skin} {...S} />}
				{!her && <ellipse cx={302} cy={212} rx={20} ry={26} fill={skin} {...S} />}
				{/* head */}
				{/* head: adult proportions, defined jaw and chin (2026-12-05) */}
				<path d="M104 172 Q104 88 200 86 Q296 88 296 172 Q296 250 268 282 Q238 308 200 310 Q162 308 132 282 Q104 250 104 172 Z" fill={skin} {...S} />
				{her ? <HerHairFront c={hair} /> : <Hair gid={gid} />}
				{her && has('thinning') && <g>
					<path d="M172 70 Q190 106 202 136 Q216 106 232 70 Q202 58 172 70 Z" fill="#F6CDB4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
					{['M190 80 q6 14 8 30', 'M214 80 q-4 14 -8 30'].map((d, i) => <path key={i} d={d} fill="none" stroke={HAIR} strokeWidth={4} strokeLinecap="round" />)}
				</g>}
				{!has('pale') && <circle cx={140} cy={244} r={16} fill={has('cold') ? '#7FB8F0' : '#F08F80'} opacity={has('cold') ? 0.7 : 0.42} />}
				{!has('pale') && <circle cx={260} cy={244} r={16} fill={has('cold') ? '#7FB8F0' : '#F08F80'} opacity={has('cold') ? 0.7 : 0.42} />}
				{has('circles') && [160, 240].map((x) => (
					<g key={x}>
						<path d={`M${x - 30} ${226} Q${x} ${252} ${x + 30} ${226} Q${x} ${240} ${x - 30} ${226} Z`} fill="#8A6BB0" opacity={0.55} />
						<path d={`M${x - 28} ${230} Q${x} ${254} ${x + 28} ${230}`} fill="none" stroke="#6E4E96" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
					</g>
				))}
				<Brows mood={mood} thin={her} />
				<Eyes mood={mood} blink={blink} k={glasses ? 0.8 : 1} lashes={her} />
				{glasses && (
					<g>
						{/* doctor-style glasses: thin dark rectangular frames, light lens glare, arms to the ears */}
						<path d="M124 196 L104 190 M276 196 L296 190" stroke={INK} strokeWidth={6} strokeLinecap="round" />
						{[160, 240].map((x) => (
							<g key={x}>
								<rect x={x - 36} y={170} width={72} height={60} rx={14} fill="#DDF1FF" fillOpacity={0.18} stroke={INK} strokeWidth={6} />
								<path d={`M${x - 22} ${186} l14 -6`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
							</g>
						))}
						<path d="M196 198 Q200 190 204 198" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
					</g>
				)}
				{/* small nose */}
				<path d="M202 222 Q194 238 204 240" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
				<Mouth mood={mood} />
				{has('cold') && <>
					<circle cx={201} cy={232} r={11} fill="#7FB8F0" opacity={0.8} />
					{[-1, 1].map((d) => <g key={d}>{[0, 1].map((k) => <path key={k} d={`M${200 + d * (118 + k * 18)} ${170 + k * 30} l${d * 10} 8 l${-d * 10} 8 l${d * 10} 8`} fill="none" stroke="#5AA8F0" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={f % 10 < 6 ? 1 : 0.4} />)}</g>)}
				</>}
				{has('hairfall') && [0, 1, 2, 3, 4, 5, 6].map((i) => {
					const T = 54, k = ((f + i * 23) % T) / T;
					// strands leave from the sides of the head and drift outward, never across the face (judj 010)
					const side = i % 2 ? 1 : -1;
					const x = 200 + side * (108 + (i % 3) * 10 + k * 60) + Math.sin(k * 7 + i) * 8;
					return <g key={`hf${i}`} opacity={k < 0.85 ? 1 : (1 - k) / 0.15}><Strand x={x} y={120 + k * 330} rot={Math.sin(k * 5 + i) * 40} len={46} /></g>;
				})}
				{has('hairfall') && [[150, 330, 30], [250, 338, -40], [205, 352, 70], [120, 360, -20], [285, 356, 50]].map(([x, y, r], i) => <Strand key={`sh${i}`} x={x} y={y} rot={r} len={30} />)}
				{has('clump') && (
					<g>
						<path d="M330 460 Q344 400 300 350" fill="none" stroke={INK} strokeWidth={48} strokeLinecap="round" />
						<path d="M330 460 Q344 400 300 350" fill="none" stroke={SHIRT} strokeWidth={34} strokeLinecap="round" />
						{/* a clump of pulled-out hair hanging down from the fist (judj 010: strands pointing up read as a claw) */}
						{[-22, -12, -4, 4, 12, 22, 30].map((r, i) => <Strand key={`d${i}`} x={286 + i * 5} y={344} rot={r} len={78 + (i % 3) * 12} />)}
						<ellipse cx={300} cy={306} rx={26} ry={10} fill="#4A2A18" stroke={INK} strokeWidth={4} />
						<circle cx={300} cy={330} r={28} fill={skin} stroke={INK} strokeWidth={6} />
					</g>
				)}
				{has('acne') && [[132, 250, 7], [270, 246, 7], [150, 278, 6], [256, 282, 6]].map(([x, y, r], i) => (
					<g key={`ac${i}`}><circle cx={x} cy={y} r={r + 5} fill="#F2848C" opacity={0.55} /><circle cx={x} cy={y} r={r} fill="#E0505A" stroke="#9E2A33" strokeWidth={2.5} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.3} fill="#FFD9DC" /></g>
				))}
				{has('chinhair') && ['M188 300 q-6 8 -2 16 q4 6 -2 12', 'M204 304 q6 8 0 15 q-5 6 2 13', 'M220 298 q7 7 2 15 q-4 6 3 11'].map((d, i) => (
					<path key={`ch${i}`} d={d} fill="none" stroke={HAIR_DARK} strokeWidth={4.5} strokeLinecap="round" />
				))}
				{has('rash') && [[132, 196], [148, 266], [122, 232], [268, 268], [282, 226], [172, 250], [236, 246], [212, 288], [256, 196], [150, 168], [246, 160], [186, 282]].map(([x, y], i) => (
					<circle key={i} cx={x} cy={y} r={8} fill="#E8364B" stroke={INK} strokeWidth={2.5} />
				))}
				{has('thermo') && (
					<g transform="rotate(-14 222 266)">
						<rect x={218} y={258} width={90} height={16} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
						<rect x={262} y={263} width={42} height={6} rx={3} fill="#E8364B" />
						<circle cx={310} cy={266} r={12} fill="#E8364B" stroke={INK} strokeWidth={4} />
					</g>
				)}
				{has('throat') && <ellipse cx={200} cy={314} rx={46} ry={28} fill="#FF2E2E" opacity={0.7 * pulse} style={{filter: 'blur(5px)'}} />}
				{has('glands') && [[160, 304], [240, 304]].map(([x, y], i) => (
					<g key={i}><circle cx={x} cy={y} r={40} fill="#FF3B3B" opacity={0.5 * pulse} /><circle cx={x} cy={y} r={22} fill="#F28C7A" stroke={INK} strokeWidth={6} /></g>
				))}
				{has('hand') && (
					<g>
						<path d="M110 450 Q108 370 140 322" fill="none" stroke={INK} strokeWidth={48} strokeLinecap="round" />
						<path d="M110 450 Q108 370 140 322" fill="none" stroke={SHIRT} strokeWidth={34} strokeLinecap="round" />
						<circle cx={146} cy={308} r={27} fill={skin} stroke={INK} strokeWidth={6} />
					</g>
				)}
				{/* 023 HS: right arm raised (bare arm, short sleeve cap) / held away from the body; pits = red lumps in the armpit */}
				{has('armup') && (
					<g>
						<path d="M318 366 Q392 300 378 150" fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" />
						<path d="M318 366 Q392 300 378 150" fill="none" stroke={skin} strokeWidth={36} strokeLinecap="round" />
						<circle cx={318} cy={352} r={24} fill={SHIRT} stroke={INK} strokeWidth={6} />
						<circle cx={376} cy={132} r={28} fill={skin} stroke={INK} strokeWidth={6} />
					</g>
				)}
				{has('armout') && (
					<g>
						<path d="M318 362 Q392 392 408 468" fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" />
						<path d="M318 362 Q392 392 408 468" fill="none" stroke={SHIRT} strokeWidth={36} strokeLinecap="round" />
						<circle cx={410} cy={482} r={27} fill={skin} stroke={INK} strokeWidth={6} />
					</g>
				)}
				{has('pits') && [[356, 346, 12], [368, 324, 10], [350, 370, 9]].map(([x, y, r], i) => (
					<g key={`pt${i}`}><circle cx={x} cy={y} r={r + 12} fill="#FF3B3B" opacity={0.45 * pulse} /><circle cx={x} cy={y} r={r} fill="#E8505A" stroke="#9E2A33" strokeWidth={3} /><circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.3} fill="#FFC9CE" /></g>
				))}
				{has('choke') && (
					<g>
						<ellipse cx={200} cy={308} rx={60} ry={30} fill="#FF2E2E" opacity={0.6 * pulse} style={{filter: 'blur(6px)'}} />
						{[-1, 1].map((s) => <path key={s} d={`M${200 + s * 58} ${300} l${-s * 16} 8 l${s * 16} 8`} fill="none" stroke="#C21F33" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />)}
					</g>
				)}
				{has('sensors') && (
					<g>
						<path d="M100 222 Q140 262 186 246 M302 222 Q262 262 218 246" fill="none" stroke="#3D8BFD" strokeWidth={6} strokeLinecap="round" />
						<circle cx={192} cy={246} r={6} fill="#3D8BFD" stroke={INK} strokeWidth={3} /><circle cx={212} cy={246} r={6} fill="#3D8BFD" stroke={INK} strokeWidth={3} />
						<rect x={62} y={392} width={276} height={24} rx={10} fill="#3D8BFD" stroke={INK} strokeWidth={5} />
						<rect x={250} y={372} width={70} height={52} rx={10} fill="#F4F7FF" stroke={INK} strokeWidth={5} /><circle cx={300} cy={390} r={6} fill={f % 30 < 15 ? '#3DBE6B' : '#1E2033'} />
					</g>
				)}
				{has('cpap') && (
					<g>
						<path d="M104 214 L150 236 M296 214 L250 236" stroke={INK} strokeWidth={12} strokeLinecap="round" />
						<path d="M104 214 L150 236 M296 214 L250 236" stroke="#7B8496" strokeWidth={6} strokeLinecap="round" />
						<path d="M200 292 Q210 340 260 360 Q330 380 360 450" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
						<path d="M200 292 Q210 340 260 360 Q330 380 360 450" fill="none" stroke="#C9D6E8" strokeWidth={18} strokeLinecap="round" strokeDasharray="6 8" />
						<path d="M150 224 Q200 196 250 224 Q262 262 236 288 Q200 304 164 288 Q138 262 150 224 Z" fill="#DDF1FF" fillOpacity={0.85} stroke={INK} strokeWidth={6} />
						{[0, 1, 2].map((i) => { const k = ((f + i * 8) % 24) / 24; return <circle key={i} cx={200 + (i - 1) * 16} cy={286 - k * 40} r={5 + 3 * k} fill="#fff" opacity={1 - k} />; })}
					</g>
				)}
				{has('patch') && (
					<g>
						<ellipse cx={204} cy={306} rx={40} ry={24} fill="#FF3B3B" opacity={0.35 * pulse} />
						<path d="M176 296 Q186 286 202 292 Q220 286 232 298 Q236 312 220 318 Q200 324 184 316 Q170 308 176 296 Z" fill="#E8364B" stroke={INK} strokeWidth={3} />
						{[[188, 302], [204, 298], [220, 306], [196, 312], [212, 314]].map(([x, y], i) => <path key={i} d={`M${x - 4} ${y} l8 0`} stroke="#9E1028" strokeWidth={3} strokeLinecap="round" />)}
					</g>
				)}
				{has('scratch') && (() => {
					const dy = Math.sin(f * 1.3) * 14;
					return (
						<g>
							<path d={`M96 460 Q78 360 112 ${262 + dy}`} fill="none" stroke={INK} strokeWidth={48} strokeLinecap="round" />
							<path d={`M96 460 Q78 360 112 ${262 + dy}`} fill="none" stroke={SHIRT} strokeWidth={34} strokeLinecap="round" />
							{[-14, 0, 14].map((dx, i) => <path key={i} d={`M${120 + dx * 0.4} ${248 + dy + dx} l26 -8`} stroke={INK} strokeWidth={17} strokeLinecap="round" />)}
							{[-14, 0, 14].map((dx, i) => <path key={`s${i}`} d={`M${120 + dx * 0.4} ${248 + dy + dx} l26 -8`} stroke={skin} strokeWidth={9} strokeLinecap="round" />)}
							<circle cx={114} cy={258 + dy} r={25} fill={skin} stroke={INK} strokeWidth={6} />
							{f % 6 < 4 && [[52, 214], [44, 248], [52, 282]].map(([x, y], i) => <path key={`l${i}`} d={`M${x} ${y} l-30 ${i === 1 ? 0 : (i - 1) * 12}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />)}
						</g>
					);
				})()}
				{sweat && (
					<path d={`M316 ${140 + (f % 40)} q12 18 0 26 q-12 -8 0 -26 Z`} fill="#7CC6FF" stroke={INK} strokeWidth={5} opacity={1 - (f % 40) / 40} />
				)}
			</g>
		</svg>
	);
};
