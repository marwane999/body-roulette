import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// Delivery defaults for TikTok (copied from Desktop\video-studio\remotion-lab, 2026-11-27):
// BT.709 gives a standard yuv420p TV-range file (the default yields full-range
// yuvj420p, which some players and platform re-encoders shift in colour).
Config.setColorSpace('bt709');
Config.setCodec('h264');
Config.setCrf(16);

// Low-memory safety for this laptop (Ryzen 5 4650U, 15 GB RAM). With other apps
// open, x264's default 18 threads + 40-frame lookahead failed mid-render
// ("x264 malloc failed" -> EPIPE / write EOF). Capping threads + lookahead cut
// x264 peak memory from ~726 MB to ~404 MB at 1080x1920 with no visible loss.
Config.setConcurrency(3);
Config.overrideFfmpegCommand(({args}) => {
	const i = args.indexOf('libx264');
	if (i === -1 || args.includes('-threads')) {
		return args;
	}
	return [
		...args.slice(0, i + 1),
		'-threads',
		'4',
		'-x264-params',
		'rc-lookahead=20',
		...args.slice(i + 1),
	];
});
