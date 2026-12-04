export const BOT_NAME = 'Rin';
export const INVITE_URL = 'https://discord.com/oauth2/authorize?client_id=1578030647761440878';
export const SUPPORT_URL = 'https://discord.gg/6txD3UU2xR';
export const DEFAULT_PREFIX = '.';
export const FALLBACK_BOT_AVATAR = '/rin-avatar.jpg';

export type TeamRole = 'Owner' | 'Developer' | 'Support Team';

export interface TeamMember {
  role: TeamRole;
  id: string;
  username: string | null;
  globalName: string | null;
  avatar: string | null;
  banner: string | null;
  accentColor?: string | null;
  profileUrl?: string;
  status: 'fetched' | 'failed';
  synced?: boolean;
  live: boolean;
  provider?: string | null;
  fetchedAt?: string;
  error?: string;
}

export interface BotProfile {
  name: string;
  username: string | null;
  globalName: string | null;
  discriminator: string | null;
  avatar: string;
  fallbackAvatar: string;
  banner: string | null;
  accentColor?: string | null;
  status: 'fetched' | 'failed';
  synced?: boolean;
  live: boolean;
  provider?: string | null;
  fetchedAt?: string;
  cached?: boolean;
  error?: string;
}

export interface MusicSourceInfo {
  id: string;
  name: string;
  engine: string;
  accent: string;
}

export const MUSIC_SOURCES: MusicSourceInfo[] = [
  { id: 'ytm', name: 'YouTube Music', engine: 'ytmsearch', accent: 'text-rose-400 border-rose-400/35 bg-rose-500/10' },
  { id: 'yt', name: 'YouTube', engine: 'ytsearch', accent: 'text-red-400 border-red-400/35 bg-red-500/10' },
  { id: 'sp', name: 'Spotify', engine: 'spsearch', accent: 'text-emerald-400 border-emerald-400/35 bg-emerald-500/10' },
  { id: 'am', name: 'Apple Music', engine: 'amsearch', accent: 'text-pink-400 border-pink-400/35 bg-pink-500/10' },
  { id: 'dz', name: 'Deezer', engine: 'dzsearch', accent: 'text-violet-400 border-violet-400/35 bg-violet-500/10' },
  { id: 'js', name: 'JioSaavn', engine: 'jssearch', accent: 'text-teal-400 border-teal-400/35 bg-teal-500/10' },
  { id: 'gn', name: 'Gaana', engine: 'gnsearch', accent: 'text-orange-400 border-orange-400/35 bg-orange-500/10' },
  { id: 'sc', name: 'SoundCloud', engine: 'scsearch', accent: 'text-amber-400 border-amber-400/35 bg-amber-500/10' },
];

export const AUDIO_FILTERS = [
  { id: '8d_but', name: '8D Audio', group: 'Spatial' },
  { id: 'bass_but', name: 'BassBoost', group: 'EQ' },
  { id: 'deepbass_but', name: 'Deep Bass', group: 'EQ' },
  { id: 'treble_but', name: 'Treble Boost', group: 'EQ' },
  { id: 'night_but', name: 'NightCore', group: 'Timescale' },
  { id: 'daycore_but', name: 'Daycore', group: 'Timescale' },
  { id: 'slowed_but', name: 'Slowed + Reverb', group: 'Atmosphere' },
  { id: 'vapo_but', name: 'Vaporwave', group: 'Atmosphere' },
  { id: 'chipmunk_but', name: 'Chipmunk', group: 'Timescale' },
  { id: 'karaoke_but', name: 'Karaoke', group: 'Vocal' },
  { id: 'soft_but', name: 'Soft', group: 'Filter' },
  { id: 'china_but', name: 'China', group: 'Timescale' },
  { id: 'vibrato_but', name: 'Vibrato', group: 'Modulation' },
] as const;

export const MOOD_REGIONS = [
  'Global',
  'English',
  'Hindi',
  'Bollywood',
  'Punjabi',
  'Haryanvi',
  'K-Pop',
  'Spanish',
  'Latin',
] as const;

export const MOOD_VIBES = [
  'Chill / Lofi',
  'Party / Dance',
  'Sad / Emotional',
  'Romance',
] as const;
