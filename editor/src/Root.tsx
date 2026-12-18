import React from 'react';
import {Composition, Folder} from 'remotion';
import {calcDayWith, DayWith} from './day/DayWith';
import videos from './videos.json';
import {MoodSheet} from './dev/MoodSheet';
import {ProfilePic} from './dev/ProfilePic';
import {PfpOptions} from './dev/PfpOptions';

// One composition per video folder synced with `node tools/sync-video.mjs videos/<id>`.
export const RemotionRoot: React.FC = () => (
	<>
	<Composition id="mood-sheet" component={MoodSheet} durationInFrames={1} fps={30} width={1920} height={1080} />
	<Composition id="mood-sheet-her" component={MoodSheet} defaultProps={{hero: 'her' as const}} durationInFrames={1} fps={30} width={1920} height={1080} />
	<Composition id="profile-pic" component={ProfilePic} durationInFrames={1} fps={30} width={1080} height={1080} />
	{[1, 2, 3, 4, 5, 6].map((v) => <Composition key={v} id={`pfp-${v}`} component={PfpOptions} defaultProps={{v}} durationInFrames={1} fps={30} width={1080} height={1080} />)}
	<Folder name="videos">
		{(videos as string[]).map((id) => (
			<Composition
				key={id}
				id={`v${id}`}
				component={DayWith}
				calculateMetadata={calcDayWith}
				defaultProps={{id, spec: null, words: [], hasVoice: false}}
				durationInFrames={1900}
				fps={30}
				width={1080}
				height={1920}
			/>
		))}
	</Folder>
	</>
);
