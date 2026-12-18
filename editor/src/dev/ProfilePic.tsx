// Dev only: the TikTok profile picture (brand/profile-image.png), drawn from the real mascot so it always matches the videos.
// v3 (2026-12-05, user): no roulette, the mascot in doctor glasses on a dark-blue gradient, disease icons floating around him.
// Render: npx remotion still profile-pic ../brand/profile-image.png
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Character} from '../day/Character';

// x, y = icon centre on the 1080 canvas; kept inside TikTok's circle crop (radius 540) and clear of the face.
const ICONS: {icon: string; x: number; y: number; s: number; r: number}[] = [
	{icon: 'brain', x: 205, y: 300, s: 150, r: -12},
	{icon: 'anatomical-heart', x: 880, y: 320, s: 150, r: 10},
	{icon: 'microbe', x: 330, y: 135, s: 110, r: 14},
	{icon: 'lungs', x: 745, y: 140, s: 115, r: -8},
	{icon: 'pill', x: 145, y: 560, s: 110, r: 28},
	{icon: 'drop-of-blood', x: 940, y: 580, s: 95, r: -10},
];

const Spark: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30 Z" fill="#BFE3FF" opacity={0.9} />
);

export const ProfilePic: React.FC = () => (
	<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1F4FB8 0%, #0F2A6E 45%, #071640 100%)'}}>
		{/* soft spotlight behind the head so the blue hoodie and dark hair separate from the dark background */}
		<div style={{position: 'absolute', left: 540 - 380, top: 160, width: 760, height: 760, borderRadius: '50%', background: 'radial-gradient(circle, rgba(120,190,255,0.55) 0%, rgba(120,190,255,0) 68%)'}} />
		<svg viewBox="0 0 1080 1080" width={1080} height={1080} style={{position: 'absolute'}}>
			<Spark x={540} y={95} s={0.8} /><Spark x={95} y={420} s={0.6} /><Spark x={985} y={440} s={0.7} /><Spark x={250} y={760} s={0.5} /><Spark x={840} y={770} s={0.55} />
		</svg>
		{ICONS.map((c) => (
			<div key={c.icon} style={{position: 'absolute', left: c.x - c.s / 2, top: c.y - c.s / 2, width: c.s, height: c.s, transform: `rotate(${c.r}deg)`, filter: 'drop-shadow(0 0 18px rgba(140,200,255,0.75))'}}>
				<Img src={staticFile(`icons/${c.icon}.svg`)} style={{width: '100%', height: '100%'}} />
			</div>
		))}
		<div style={{position: 'absolute', left: 540 - 370, top: 300}}>
			<Character mood="neutral" size={740} still glasses />
		</div>
	</AbsoluteFill>
);
