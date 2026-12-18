// Look of the "24 hours with ___" format. Change the palette here, never per video.
import {loadFont} from '@remotion/google-fonts/Poppins';

export const {fontFamily: FONT} = loadFont('normal', {weights: ['700', '800', '900'], subsets: ['latin']});

export const INK = '#1E2033'; // outlines, caption pills, clock badge
export const YELLOW = '#FFD23F'; // highlighted word, clock digits
export const RED = '#EF4452';
export const GREEN = '#3DBE6B';
export const BLUE = '#3D8BFD';
export const SKIN = '#F6C7A0';
export const SHIRT = '#2453C9';

/** Background gradients (top -> bottom). One per beat, picked by name in scenes.json. */
export const BG: Record<string, [string, string]> = {
	blue: ['#BFE6FB', '#8ED0F4'],
	yellow: ['#FFF1A8', '#FFD86E'],
	pink: ['#FFD0E4', '#FFA9CB'],
	mint: ['#C8F5DD', '#8EE3B8'],
	peach: ['#FFD6B8', '#FFB48A'],
	lavender: ['#E3D8FF', '#C2B0FA'],
	lime: ['#E6FBC0', '#BDEE86'],
	sky: ['#D3E3FF', '#A9C6FF'],
	night: ['#5552AE', '#2C2A6A'], // 013: roulette stage (French look: dark purple so the lamp cones read)
};
/** Fixed background for every scene (user decision 2026-11-27: scene changes are new content, not new colours). Set to null to let beats pick `bg` again. */
export const BG_FIXED: string | null = 'blue';
export const BG_ORDER = ['blue', 'yellow', 'pink', 'mint', 'lavender', 'peach', 'sky', 'lime'];

export const STICKER: Record<string, {bg: string; fg: string}> = {
	white: {bg: '#FFFFFF', fg: INK},
	dark: {bg: INK, fg: YELLOW},
	red: {bg: RED, fg: '#FFFFFF'},
	yellow: {bg: YELLOW, fg: INK},
	green: {bg: GREEN, fg: '#FFFFFF'},
	blue: {bg: BLUE, fg: '#FFFFFF'},
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;
/** vertical layout (px) */
export const Y = {dayBar: 150, clock: 255, stage: 820, caption: 1430};
