import netflix from '../../assets/icons/brands/netflix.svg?url';
import spotify from '../../assets/icons/brands/spotify.svg?url';
import primeVideo from '../../assets/icons/brands/prime-video.svg?url';
import hbo from '../../assets/icons/brands/hbo.svg?url';
import headspace from '../../assets/icons/brands/headspace.svg?url';
import midjourney from '../../assets/icons/brands/midjourney.svg?url';
import youtube from '../../assets/icons/brands/youtube.svg?url';
import disneyPlus from '../../assets/icons/brands/disney-plus.svg?url';
import icloud from '../../assets/icons/brands/icloud.svg?url';

export type Brand =
  | 'netflix'
  | 'spotify'
  | 'prime-video'
  | 'hbo-max'
  | 'duolingo'
  | 'headspace'
  | 'midjourney'
  | 'youtube'
  | 'disney-plus'
  | 'icloud';

export const brandLogos = { netflix, spotify, primeVideo, hbo, headspace, midjourney, youtube, disneyPlus, icloud };

export const brandNames: Record<Brand, string> = {
  netflix: 'Netflix',
  spotify: 'Spotify',
  'prime-video': 'Prime Video',
  'hbo-max': 'HBO Max',
  duolingo: 'Duolingo',
  headspace: 'Headspace',
  midjourney: 'Midjourney',
  youtube: 'YouTube',
  'disney-plus': 'Disney+',
  icloud: 'iCloud+',
};

/** Figma "Sub tile" colours: [thickness from, to], [face from, to] */
export const tileColors: Record<Brand, { thick: [string, string]; face: [string, string] }> = {
  netflix: { thick: ['#000', '#000'], face: ['#262626', '#020202'] },
  spotify: { thick: ['#000', '#000'], face: ['#262626', '#060606'] },
  'prime-video': { thick: ['#0753b0', '#05449a'], face: ['#25a6ff', '#0a6bdd'] },
  'hbo-max': { thick: ['#3f0ea3', '#330b88'], face: ['#a642ff', '#5517d2'] },
  duolingo: { thick: ['#3c9300', '#347f00'], face: ['#6cd619', '#4fb800'] },
  headspace: { thick: ['#d8d1ca', '#cbc4bc'], face: ['#ffffff', '#f0ece7'] },
  midjourney: { thick: ['#cfcfcf', '#c2c2c2'], face: ['#ffffff', '#ebebeb'] },
  /* Figma "arc L 740 / youtube (active)" 2272:8065 */
  youtube: { thick: ['#b20008', '#730005'], face: ['#ff3333', '#d9000d'] },
  /* Figma Sub tile / Disney+ and / iCloud+ (app screens v3) */
  'disney-plus': { thick: ['#0b1440', '#060b26'], face: ['#1f3a93', '#0e1b5c'] },
  icloud: { thick: ['#d8d1ca', '#cbc4bc'], face: ['#ffffff', '#f0ece7'] },
};

/** Flat app-icon backgrounds used inside the phone mock-ups */
export const appIconBg: Record<Brand, string> = {
  netflix: '#000',
  spotify: '#121212',
  'prime-video': '#0f79e8',
  'hbo-max': 'linear-gradient(180deg, #a642ff 0%, #5517d2 100%)',
  duolingo: '#58cc02',
  headspace: '#fff',
  midjourney: '#fff',
  youtube: '#ff0000',
  'disney-plus': '#0e1b5c',
  icloud: '#fff',
};
