// Dev only: all moods of the mascot side by side, to compare with brand/profile-image.png.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, HeroContext, Mood} from '../day/Character';
const MOODS: Mood[] = ['neutral', 'happy', 'worried', 'shocked', 'pain', 'sleepy', 'sick', 'sad', 'tired', 'confused'];
export const MoodSheet: React.FC<{hero?: 'him' | 'her'}> = ({hero = 'him'}) => (
	<HeroContext.Provider value={hero}><AbsoluteFill style={{background: 'linear-gradient(#BFE6FB,#8ED0F4)', display: 'grid', gridTemplateColumns: 'repeat(5, 340px)', alignContent: 'center', justifyContent: 'center', gap: 30}}>
		{MOODS.map((m) => <div key={m} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', fontSize: 34, fontFamily: 'sans-serif'}}><Character mood={m} size={330} still />{m}</div>)}
	</AbsoluteFill></HeroContext.Provider>
);
