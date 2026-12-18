// Dev only: 6 profile-picture options for the "Body Wheel" rename (2026-12-12). The user picks one.
// Background = the wheel stage colours (theme.ts `night`: #5552AE → #2C2A6A).
// Render: npx remotion still pfp-<n> ../brand/pfp-options/pfp-<n>.png
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Character} from '../day/Character';

const INK = '#1B1B2F';

const Stage: React.FC<{children: React.ReactNode; spot?: {x: number; y: number; r: number}}> = ({children, spot = {x: 540, y: 470, r: 430}}) => (
	<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 42%, #6A66C9 0%, #5552AE 38%, #2C2A6A 100%)'}}>
		{/* the centre-lamp glow from the wheel stage, so the dark hair separates from the purple */}
		<div style={{position: 'absolute', left: spot.x - spot.r, top: spot.y - spot.r, width: spot.r * 2, height: spot.r * 2, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,240,200,0.55) 0%, rgba(255,240,200,0) 70%)'}} />
		{children}
	</AbsoluteFill>
);

const SLICES = ['#FF5A5F', '#FFC93C', '#3DDC97', '#4DA3FF', '#FF8FC7', '#FF9F43', '#9B7BFF', '#2EC4B6'];
const WHEEL_ICONS = ['brain', 'anatomical-heart', 'lungs', 'microbe', 'drop-of-blood', 'pill', 'tooth', 'bone'];

/** A prize wheel: coloured slices, white dividers, ink rim, hub, pointer on top. `icons` puts a disease icon in each slice. */
const Wheel: React.FC<{x: number; y: number; r: number; rot?: number; icons?: boolean; hub?: string}> = ({x, y, r, rot = -10, icons, hub}) => {
	const n = SLICES.length;
	const pt = (a: number, rr: number) => [Math.cos(a) * rr, Math.sin(a) * rr];
	return (
		<div style={{position: 'absolute', left: x - r - 20, top: y - r - 70, width: r * 2 + 40, height: r * 2 + 90}}>
			<svg viewBox={`${-r - 20} ${-r - 70} ${r * 2 + 40} ${r * 2 + 90}`} width={r * 2 + 40} height={r * 2 + 90} style={{overflow: 'visible'}}>
				<circle r={r + 14} fill={INK} />
				<g transform={`rotate(${rot})`}>
					{SLICES.map((c, i) => {
						const a0 = (i / n) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
						const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r);
						return <path key={i} d={`M0 0 L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={c} stroke="#FFFFFF" strokeWidth={r * 0.03} />;
					})}
					{/* rim studs */}
					{Array.from({length: 16}, (_, i) => {
						const [sx, sy] = pt((i / 16) * Math.PI * 2, r + 1);
						return <circle key={i} cx={sx} cy={sy} r={r * 0.028} fill="#FFF6D6" stroke={INK} strokeWidth={r * 0.01} />;
					})}
				</g>
				<circle r={r * 0.2} fill="#FFFFFF" stroke={INK} strokeWidth={r * 0.035} />
				{hub && <text y={r * 0.075} textAnchor="middle" fontFamily="Arial Black, Arial" fontWeight={900} fontSize={r * 0.22} fill={INK}>{hub}</text>}
				{/* pointer */}
				<path d={`M${-r * 0.13} ${-r - 52} L${r * 0.13} ${-r - 52} L0 ${-r + r * 0.12} Z`} fill="#FF3B47" stroke={INK} strokeWidth={r * 0.03} strokeLinejoin="round" />
			</svg>
			{icons && WHEEL_ICONS.map((ic, i) => {
				const a = ((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2 + (rot * Math.PI) / 180;
				const s = r * 0.3;
				const [ix, iy] = pt(a, r * 0.62);
				return <Img key={ic} src={staticFile(`icons/${ic}.svg`)} style={{position: 'absolute', width: s, height: s, left: r + 20 + ix - s / 2, top: r + 70 + iy - s / 2}} />;
			})}
		</div>
	);
};

/** Close-up framing: the head fills the circle, the hoodie is cut by the bottom edge. */
const CloseUp: React.FC<React.ComponentProps<typeof Character> & {dx?: number; dy?: number; w?: number}> = ({dx = 0, dy = 0, w = 1020, ...p}) => (
	<div style={{position: 'absolute', left: 540 - w / 2 + dx, top: 110 + dy}}>
		<Character size={w} still {...p} />
	</div>
);

export const PfpOptions: React.FC<{v: number}> = ({v}) => {
	switch (v) {
		case 1: // sick face close-up (him)
			return <Stage><CloseUp mood="sick" sweat marks={['thermo']} /></Stage>;
		case 2: // the shocked "it landed on WHAT?" face (him)
			return <Stage><CloseUp mood="shocked" sweat /></Stage>;
		case 3: // him holding the wheel up in front of his chest
			return (
				<Stage spot={{x: 540, y: 360, r: 420}}>
					<div style={{position: 'absolute', left: 540 - 300, top: 75}}><Character size={600} still mood="worried" sweat /></div>
					<Wheel x={540} y={800} r={250} icons />
				</Stage>
			);
		case 4: // wheel only (not recommended at 40 px: shown so the user can compare)
			return <Stage spot={{x: 540, y: 560, r: 480}}><Wheel x={540} y={585} r={400} icons rot={-12} /></Stage>;
		case 5: // sick face close-up (her)
			return <Stage><CloseUp mood="sick" sweat marks={['thermo']} fem /></Stage>;
		case 6: // duo: him + her, both reacting to the wheel
			return (
				<Stage spot={{x: 540, y: 500, r: 470}}>
					<div style={{position: 'absolute', left: -20, top: 320}}><Character size={700} still mood="shocked" sweat /></div>
					<div style={{position: 'absolute', left: 400, top: 320}}><Character size={700} still mood="worried" fem /></div>
				</Stage>
			);
		default:
			return null;
	}
};
