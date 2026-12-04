import {
  ArrowRight,
  Gift,
  Heart,
  Layers,
  Mic2,
  Palette,
  Radio,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Timer,
} from 'lucide-react';
import { ThemeMode } from '../components/AmbientCanvas';
import {
  AUDIO_FILTERS,
  BOT_NAME,
  INVITE_URL,
  MOOD_REGIONS,
  MOOD_VIBES,
  MUSIC_SOURCES,
} from '../data/botMeta';
import { TOTAL_PUBLIC_COMMANDS } from '../data/commands';
import { AppRoute } from '../router';

interface FeaturesPageProps {
  theme: ThemeMode;
  onNavigate: (route: AppRoute) => void;
}

const FEATURE_BLOCKS = [
  {
    icon: Search,
    badge: 'MULTI-ENGINE SEARCH',
    title: '8 Platforms, Seamless Fallback',
    description:
      'Play direct links or search by track name across YouTube Music, YouTube, Spotify, Apple Music, Deezer, JioSaavn, Gaana, and SoundCloud — with personal default source preferences via /source.',
    accent: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-300',
  },
  {
    icon: SlidersHorizontal,
    badge: 'REAL-TIME DSP',
    title: '13 Audio Filters + Speed Control',
    description:
      'Shape the audio in real time via /filter or the Now Playing dropdown menu: 8D Audio, BassBoost, Deep Bass, Treble Boost, NightCore, Daycore, Slowed + Reverb, Vaporwave, Chipmunk, Karaoke, Soft, China, and Vibrato.',
    accent: 'border-amber-400/45 bg-amber-500/15 text-amber-300',
  },
  {
    icon: Radio,
    badge: 'DISCOVERY & RADIO',
    title: 'Last.fm Artist Radio & Mood Stations',
    description:
      'Queue similar tracks from Last.fm with /artistradio or /similar, or browse 9 regional stations and 4 curated vibes with .mood and smart Autoplay handoff.',
    accent: 'border-rose-400/45 bg-rose-500/15 text-rose-300',
  },
  {
    icon: Heart,
    badge: 'PERSONAL LIBRARY',
    title: 'Favourites & Queue Automation',
    description:
      'Save the active song (.like) or entire queue (.likeall), view your collection (.showliked), replay all favourites (.playliked), clean absent users (.leavecleanup), and set sleep timers (.sleep).',
    accent: 'border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-300',
  },
  {
    icon: Palette,
    badge: 'SERVER CUSTOMIZATION',
    title: 'Server-Owner Profile & Container Builder',
    description:
      'Server owners can customize Rin’s per-server avatar, banner, bio, and display name style with /customize, while administrators can build rich Components V2 embeds using .container.',
    accent: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300',
  },
  {
    icon: Gift,
    badge: 'COMMUNITY CONFIG',
    title: 'Giveaways, Triggers & Server Config',
    description:
      'Run timed giveaways (/gstart, /gend, /greroll), configure custom server prefixes (/setprefix), ignore bot channels (/ignore), enable 24/7 mode (/247), and automate reactions/responses.',
    accent: 'border-blue-400/45 bg-blue-500/15 text-blue-300',
  },
];

export function FeaturesPage({ theme, onNavigate }: FeaturesPageProps) {
  const isLight = theme === 'light';

  return (
    <section className="wrap relative z-20 py-14 sm:py-20" data-testid="page-features">
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mono eyebrow mb-3 inline-flex items-center gap-2">
            <Sparkles size={12} className="text-amber-400" /> VERIFIED BOT CAPABILITIES
          </p>
          <h1 className="editorial-heading text-4xl font-extrabold leading-[1.03] sm:text-6xl">
            Every note, <span className="hero-neon-text">dialed in.</span>
          </h1>
          <p className={`mt-4 max-w-2xl text-[15px] leading-7 ${isLight ? 'text-[#4b4770]' : 'text-[#b8bbe0]'}`}>
            Everything listed here reflects the real features built into {BOT_NAME} — from multi-engine music resolution and real-time Canvas player cards to mood stations, favourites, giveaways, and server customization.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('commands')}
            className="btn-outline !text-[13px]"
          >
            <Terminal size={14} /> Explore {TOTAL_PUBLIC_COMMANDS} Commands
          </button>
          <a href={INVITE_URL} target="_blank" rel="noreferrer" className="btn-primary !text-[13px]">
            Add {BOT_NAME} <ArrowRight size={14} />
          </a>
        </div>
      </div>

      {/* 6 Core Feature Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FEATURE_BLOCKS.map(({ icon: Icon, badge, title, description, accent }) => (
          <article key={badge} className="feature-card flex flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl border ${accent}`}>
                  <Icon size={20} />
                </span>
                <span className={`mono text-[9px] ${isLight ? 'text-purple-700' : 'text-purple-300/80'}`}>
                  {badge}
                </span>
              </div>
              <h2 className="mt-6 text-xl font-extrabold tracking-[-.03em]">{title}</h2>
              <p className={`mt-2.5 text-[13.5px] leading-6 ${isLight ? 'text-[#4b4770]' : 'text-[#b5b8dc]'}`}>
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Music Sources + Filters + Mood Explorer */}
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <div className="glass-panel p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <Layers size={18} className="text-cyan-400" />
              Supported Search Sources ({MUSIC_SOURCES.length})
            </h2>
            <span className="mono text-[10px] text-cyan-400">/source</span>
          </div>
          <p className={`mt-2 text-[13px] ${isLight ? 'text-[#4b4770]' : 'text-white/70'}`}>
            Pick your default search provider per user or play direct playlist and track links.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {MUSIC_SOURCES.map((source) => (
              <div
                key={source.id}
                className={`rounded-xl border px-3 py-2.5 text-center ${
                  isLight
                    ? 'border-purple-200 bg-white text-[#16142b]'
                    : 'border-white/10 bg-white/[0.04] text-white'
                }`}
              >
                <p className="text-[12px] font-bold">{source.name}</p>
                <p className={`code-mono mt-0.5 text-[10px] ${isLight ? 'text-purple-700' : 'text-purple-300/80'}`}>
                  {source.engine}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <Mic2 size={18} className="text-amber-400" />
              Mood Stations & Audio Suite
            </h2>
            <span className="mono text-[10px] text-amber-400">.mood & /filter</span>
          </div>
          <p className={`mt-2 text-[13px] ${isLight ? 'text-[#4b4770]' : 'text-white/70'}`}>
            Combine {MOOD_REGIONS.length} regional catalogs with {MOOD_VIBES.length} curated vibes, or stack {AUDIO_FILTERS.length} DSP presets.
          </p>
          <div className="mt-4">
            <p className={`mono mb-2 text-[10px] ${isLight ? 'text-purple-700' : 'text-purple-300'}`}>REGIONS</p>
            <div className="flex flex-wrap gap-1.5">
              {MOOD_REGIONS.map((r) => (
                <span
                  key={r}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    isLight
                      ? 'border-purple-200 bg-purple-50 text-purple-900'
                      : 'border-purple-400/25 bg-purple-500/15 text-purple-200'
                  }`}
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <p className={`mono mb-2 text-[10px] ${isLight ? 'text-rose-700' : 'text-rose-300'}`}>VIBES & CONTROLS</p>
            <div className="flex flex-wrap gap-1.5">
              {MOOD_VIBES.map((v) => (
                <span
                  key={v}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    isLight
                      ? 'border-rose-200 bg-rose-50 text-rose-800'
                      : 'border-rose-400/30 bg-rose-500/15 text-rose-200'
                  }`}
                >
                  {v}
                </span>
              ))}
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                  isLight
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-amber-400/30 bg-amber-400/15 text-amber-300'
                }`}
              >
                <Timer size={11} /> Sleep Timer
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                  isLight
                    ? 'border-cyan-300 bg-cyan-50 text-cyan-800'
                    : 'border-cyan-400/30 bg-cyan-400/15 text-cyan-300'
                }`}
              >
                <Settings size={11} /> Speed 0.25x–3.0x
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
