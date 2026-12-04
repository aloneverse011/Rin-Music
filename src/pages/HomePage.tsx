import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  Headphones,
  Heart,
  LifeBuoy,
  ListMusic,
  Mic2,
  Music2,
  Radio,
  Repeat2,
  Search,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Users,
} from 'lucide-react';
import { RoseGraphic, ThemeMode } from '../components/AmbientCanvas';
import { PlayerCard } from '../components/PlayerCard';
import { OwnerCrownIcon } from '../components/TeamIcons';
import {
  AUDIO_FILTERS,
  BOT_NAME,
  BotProfile,
  DEFAULT_PREFIX,
  FALLBACK_BOT_AVATAR,
  INVITE_URL,
  SUPPORT_URL,
} from '../data/botMeta';
import { TOTAL_PUBLIC_COMMANDS, TOTAL_SLASH_COMMANDS } from '../data/commands';
import { AppRoute, getPathForRoute } from '../router';

interface HomePageProps {
  theme: ThemeMode;
  botProfile: BotProfile;
  onNavigate: (route: AppRoute) => void;
}

const featureList = [
  {
    icon: Search,
    title: 'Find the feeling.',
    copy: 'Search across 8 platforms including YouTube Music, Spotify, Apple Music, Deezer, JioSaavn, Gaana, and SoundCloud.',
    tag: 'SEARCH + PLAY',
    iconClass: 'border-amber-400/50 bg-amber-400/15 text-amber-400',
  },
  {
    icon: ListMusic,
    title: 'A queue with a pulse.',
    copy: 'Keep the next song in sight. Skip, skipto, shuffle, loop, grab, clear absent tracks, or hand off smoothly to autoplay.',
    tag: 'QUEUE CONTROL',
    iconClass: 'border-emerald-400/50 bg-emerald-400/15 text-emerald-400',
  },
  {
    icon: Radio,
    title: 'Follow a sound.',
    copy: 'Launch Last.fm-powered artist radio, explore 9 regional mood stations, or pull similar tracks straight from the active song.',
    tag: 'RADIO + MOODS',
    iconClass: 'border-rose-400/50 bg-rose-400/15 text-rose-400',
  },
];

export function HomePage({ theme, botProfile, onNavigate }: HomePageProps) {
  const isLight = theme === 'light';
  const [avatarSrc, setAvatarSrc] = useState(botProfile.avatar);

  useEffect(() => {
    setAvatarSrc(botProfile.avatar || FALLBACK_BOT_AVATAR);
  }, [botProfile.avatar]);

  return (
    <div>
      {/* Hero Section */}
      <section
        id="top"
        className="wrap relative z-20 grid min-h-[640px] items-center gap-10 pb-16 pt-10 md:min-h-[720px] md:grid-cols-[1.15fr_.85fr] md:pb-24 md:pt-12"
      >
        <RoseGraphic
          className={`pointer-events-none absolute -left-16 top-14 h-64 w-52 -rotate-12 ${
            isLight ? 'text-fuchsia-500/15' : 'text-fuchsia-400/15'
          }`}
        />
        <RoseGraphic
          className={`pointer-events-none absolute bottom-10 right-2 hidden h-56 w-44 rotate-12 md:block ${
            isLight ? 'text-purple-500/15' : 'text-purple-300/15'
          }`}
        />

        <div className="relative z-10">
          <div className="reveal mb-5 flex flex-wrap items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#fbbf24] via-[#38bdf8] to-[#a855f7]" />
            <p className="mono eyebrow">A music companion for Discord</p>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${
                botProfile.live
                  ? isLight
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                    : 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                  : isLight
                  ? 'border-slate-300 bg-slate-100 text-slate-700'
                  : 'border-white/15 bg-white/[0.06] text-white/70'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  botProfile.live ? 'bg-emerald-400' : 'bg-slate-400'
                }`}
              />
              {botProfile.live ? 'Current Profile' : 'Fallback Avatar'}
            </span>
          </div>

          <h1 className="hero-title reveal reveal-delay max-w-[820px]">
            Music belongs
            <br />
            in the <span className="hero-neon-text">room.</span>
          </h1>

          <p
            className={`reveal reveal-later mt-6 max-w-[490px] text-[16px] leading-7 sm:text-[18px] ${
              isLight ? 'text-[#4b4770]' : 'text-[#c9cbed]'
            }`}
          >
            {BOT_NAME} brings shared listening straight into your voice channel — with 8 music search sources, 13 real-time sound filters, synced lyrics, Last.fm artist radio, and {TOTAL_PUBLIC_COMMANDS} public commands.
          </p>

          <div className="reveal reveal-later mt-8 flex flex-wrap items-center gap-3">
            <a
              href={INVITE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              data-testid="link-invite-hero"
            >
              Add {BOT_NAME} to Discord <ArrowRight size={16} />
            </a>
            <a
              href={getPathForRoute('commands')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigate('commands');
              }}
              className="btn-outline"
              data-testid="link-hero-commands"
            >
              <Terminal size={15} />
              Browse {TOTAL_PUBLIC_COMMANDS} Commands
            </a>
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              data-testid="link-support-hero"
            >
              <LifeBuoy size={15} />
              Support Server
            </a>
          </div>

          <div
            className={`mt-10 flex flex-wrap items-center gap-4 text-[12px] font-semibold ${
              isLight ? 'text-[#4b4770]' : 'text-[#a5a3cc]'
            }`}
          >
            <span className="flex -space-x-2">
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-amber-400/70 bg-amber-400/20 text-amber-400">
                <Headphones size={14} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-emerald-400/70 bg-emerald-400/20 text-emerald-400">
                <Music2 size={14} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-rose-400/70 bg-rose-400/20 text-rose-400">
                <Mic2 size={14} />
              </span>
            </span>
            <span>One channel. Everyone’s soundtrack.</span>
            <a
              href="#sound"
              className={`inline-flex items-center gap-1 underline-offset-4 hover:underline ${
                isLight ? 'text-purple-700' : 'text-amber-300'
              }`}
              data-testid="link-explore"
            >
              Scroll down <ArrowDown size={13} />
            </a>
          </div>
        </div>

        <div className="relative flex min-h-[420px] items-center justify-center md:min-h-[500px]">
          <div
            className={`orbit absolute left-[3%] top-[10%] hidden h-[106px] w-[106px] items-center justify-center rounded-full border md:flex ${
              isLight
                ? 'border-purple-300/60 bg-white/85'
                : 'border-purple-400/35 bg-[#141130]/80 shadow-[0_0_32px_rgba(139,92,246,0.2)]'
            }`}
          >
            <div className="grid h-[74px] w-[74px] place-items-center rounded-full border border-cyan-400/45 bg-cyan-400/15 text-cyan-400">
              <AudioLines size={32} />
            </div>
          </div>
          <div className="absolute right-[5%] top-[15%] hidden h-12 w-12 rotate-12 items-center justify-center rounded-full border border-fuchsia-400/50 bg-fuchsia-500/20 text-fuchsia-300 shadow-lg md:flex">
            <Music2 size={20} />
          </div>
          <div className="absolute bottom-[14%] left-[6%] hidden h-10 w-10 -rotate-12 items-center justify-center rounded-full border border-amber-400/50 bg-amber-400/15 text-amber-300 md:flex">
            <Sparkles size={16} />
          </div>

          <div className="relative z-10 w-full max-w-[410px] px-2 md:px-0">
            <PlayerCard botAvatar={botProfile.avatar} />
          </div>

          <div
            className={`absolute bottom-2 right-2 rotate-[-4deg] rounded-full border px-4 py-2 mono text-[9px] sm:right-0 ${
              isLight
                ? 'border-purple-300 bg-white/90 text-[#4b4770]'
                : 'border-purple-400/30 bg-[#121026]/90 text-purple-200'
            }`}
          >
            SHARED LISTENING, NOT A SOLO
          </div>
        </div>
      </section>

      {/* Bot Branding Strip (no Client ID exposed) */}
      <section className="wrap relative z-20 pb-14">
        <div
          className={`glass-panel flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
            isLight ? 'border-amber-300/60' : 'border-amber-400/25'
          }`}
          data-testid="card-bot-summary"
        >
          <div className="flex items-center gap-4">
            <div className="rin-avatar-halo shrink-0 rounded-full p-1">
              <img
                src={avatarSrc}
                alt={BOT_NAME}
                onError={() => setAvatarSrc(FALLBACK_BOT_AVATAR)}
                className="h-14 w-14 rounded-full object-cover"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-extrabold tracking-[-.04em]">{BOT_NAME}</h2>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                    isLight
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-amber-400/40 bg-amber-400/15 text-amber-300'
                  }`}
                >
                  <OwnerCrownIcon size={12} /> Verified Discord Profile
                </span>
                <span
                  data-testid="badge-bot-status"
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    botProfile.live
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : isLight
                      ? 'bg-slate-200 text-slate-700'
                      : 'bg-white/10 text-white/70'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${botProfile.live ? 'bg-emerald-400' : 'bg-slate-400'}`} />
                  {botProfile.live ? 'Current' : 'Fallback'}
                </span>
              </div>
              <p className={`mt-1 text-[13px] ${isLight ? 'text-[#4b4770]' : 'text-white/70'}`}>
                Default prefix <code className="code-mono rounded bg-purple-500/20 px-1.5 py-0.5 font-bold">{DEFAULT_PREFIX}</code> ·{' '}
                {TOTAL_SLASH_COMMANDS} slash commands · {TOTAL_PUBLIC_COMMANDS} public commands
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('commands')}
              className="btn-outline !rounded-xl !px-4 !py-2 !text-[12px]"
            >
              <Terminal size={13} />
              View Commands
            </button>
            <a
              href={INVITE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-gold !rounded-xl !px-4 !py-2 !text-[12px]"
            >
              Add {BOT_NAME}
              <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* The Sound Section */}
      <section
        id="sound"
        className={`relative z-20 py-20 sm:py-28 ${
          isLight
            ? 'bg-gradient-to-b from-[#f3f0ff]/85 to-[#ede9fe]/90'
            : 'bg-gradient-to-b from-[#0c0a20]/75 to-[#120d2c]/84'
        }`}
      >
        <div className="wrap">
          <div className="mb-12 grid gap-8 md:grid-cols-[.85fr_1.15fr] md:items-end">
            <div>
              <p className="mono eyebrow mb-4">The sound</p>
              <h2 className="editorial-heading max-w-[480px] text-4xl font-extrabold leading-[1.06] sm:text-5xl">
                Good Music.
                <br />
                <span className="editorial-italic hero-neon-text">Better Together.</span>
              </h2>
            </div>
            <p className={`max-w-[440px] pb-1 text-[15px] leading-7 md:justify-self-end ${isLight ? 'text-[#4b4770]' : 'text-[#b5b8dc]'}`}>
              {BOT_NAME} keeps the listening experience crisp and responsive, so your community can focus on the room.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {featureList.map(({ icon: Icon, title, copy, tag, iconClass }) => (
              <article
                key={tag}
                className="feature-card group flex min-h-[250px] flex-col justify-between p-6 sm:p-7"
                data-testid={`card-feature-${tag.toLowerCase().replace(/[^a-z]+/g, '-')}`}
              >
                <div className="flex items-start justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-full border transition duration-300 group-hover:scale-110 ${iconClass}`}>
                    <Icon size={20} />
                  </span>
                  <RoseGraphic
                    className={`h-10 w-8 opacity-40 transition group-hover:opacity-80 ${
                      isLight ? 'text-fuchsia-500' : 'text-fuchsia-400'
                    }`}
                  />
                </div>
                <div>
                  <p className="mono mb-2 text-[9px] text-purple-400">{tag}</p>
                  <h3 className="text-[22px] font-extrabold tracking-[-.04em]">{title}</h3>
                  <p className={`mt-2 text-[13px] leading-6 ${isLight ? 'text-[#4b4770]' : 'text-[#b5b8dc]'}`}>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Make It Yours Section */}
      <section
        id="details"
        className={`relative z-20 py-20 sm:py-28 ${
          isLight
            ? 'bg-gradient-to-b from-[#ede9fe]/90 to-[#f5f3ff]/96'
            : 'bg-gradient-to-b from-[#120d2c]/84 to-[#0a081a]/90'
        }`}
      >
        <div className="wrap">
          <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="mono eyebrow mb-4">Make it yours</p>
              <h2 className="text-4xl font-extrabold leading-[1.03] tracking-[-.06em] sm:text-5xl">
                Tune the room
                <br />
                to your taste.
              </h2>
              <p className={`mt-5 max-w-[360px] text-[14px] leading-7 ${isLight ? 'text-[#4b4770]' : 'text-[#b5b8dc]'}`}>
                From 13 instant DSP audio filters to 8 selectable search platforms and per-server profile customization, every detail adapts to your server.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('features')}
                  className="btn-outline !text-[13px]"
                >
                  All Features <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="feature-card p-6 sm:col-span-2 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-amber-400/50 bg-amber-400/15 text-amber-400">
                    <SlidersHorizontal size={18} />
                  </span>
                  <span className="mono text-[9px] text-amber-400">FILTER SUITE</span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold tracking-[-.04em]">
                  13 audio filters to color every track.
                </h3>
                <p className={`mt-2 max-w-[480px] text-[13px] leading-6 ${isLight ? 'text-[#4b4770]' : 'text-[#b5b8dc]'}`}>
                  Switch textures on the fly using <code className="code-mono font-semibold">.filter</code> or the Now Playing dropdown.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {AUDIO_FILTERS.slice(0, 7).map((f) => (
                    <span
                      key={f.id}
                      className={`rounded-full px-3 py-1.5 mono text-[9px] ${
                        isLight ? 'bg-purple-100 text-purple-800' : 'bg-purple-500/20 text-purple-200'
                      }`}
                    >
                      {f.name}
                    </span>
                  ))}
                  <span
                    className={`rounded-full px-3 py-1.5 mono text-[9px] ${
                      isLight ? 'bg-amber-100 text-amber-800' : 'bg-amber-400/20 text-amber-300'
                    }`}
                  >
                    +6 More
                  </span>
                </div>
              </div>

              <div className="feature-card min-h-[190px] p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-rose-400/50 bg-rose-400/15 text-rose-400">
                  <Radio size={19} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-[-.04em]">Artist & Mood Radio</h3>
                <p className={`mt-2 text-[12px] leading-6 ${isLight ? 'text-[#4b4770]' : 'text-[#b5b8dc]'}`}>
                  Queue similar artists via Last.fm (<code className="code-mono">.artistradio</code>) or 9 regional mood stations (<code className="code-mono">.mood</code>).
                </p>
              </div>

              <div className="feature-card min-h-[190px] p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-cyan-400/50 bg-cyan-400/15 text-cyan-400">
                  <Headphones size={19} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-[-.04em]">24/7 Voice Persistence</h3>
                <p className={`mt-2 text-[12px] leading-6 ${isLight ? 'text-[#4b4770]' : 'text-[#b5b8dc]'}`}>
                  Keep {BOT_NAME} anchored in your voice room with automatic VoiceHealthMonitor reconnect recovery.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Destination Cards (4 balanced routes: Features, Commands, Team, Support) */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => onNavigate('features')}
              className="feature-card cursor-pointer p-5 text-left"
              data-testid="card-quick-features"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
                  <Sparkles size={18} />
                </span>
                <ArrowRight size={15} className="opacity-60" />
              </div>
              <p className="mt-4 text-lg font-extrabold">Features</p>
              <p className={`mt-1 text-[12px] ${isLight ? 'text-[#4b4770]' : 'text-white/65'}`}>
                8 music engines, 13 DSP filters, mood radio & favorites.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('commands')}
              className="feature-card cursor-pointer p-5 text-left"
              data-testid="card-quick-commands"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-purple-400/40 bg-purple-500/15 text-purple-300">
                  <Terminal size={18} />
                </span>
                <ArrowRight size={15} className="opacity-60" />
              </div>
              <p className="mt-4 text-lg font-extrabold">{TOTAL_PUBLIC_COMMANDS} Public Commands</p>
              <p className={`mt-1 text-[12px] ${isLight ? 'text-[#4b4770]' : 'text-white/65'}`}>
                Search 7 public categories with prefix & slash usage.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="feature-card cursor-pointer p-5 text-left"
              data-testid="card-quick-team"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
                  <Users size={18} />
                </span>
                <ArrowRight size={15} className="opacity-60" />
              </div>
              <p className="mt-4 text-lg font-extrabold">Team Profiles</p>
              <p className={`mt-1 text-[12px] ${isLight ? 'text-[#4b4770]' : 'text-white/65'}`}>
                2 Owners, 3 Developers & 2 Support members synced automatically.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="feature-card cursor-pointer p-5 text-left"
              data-testid="card-quick-support"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-rose-400/40 bg-rose-500/15 text-rose-300">
                  <LifeBuoy size={18} />
                </span>
                <ArrowRight size={15} className="opacity-60" />
              </div>
              <p className="mt-4 text-lg font-extrabold">Support & Setup</p>
              <p className={`mt-1 text-[12px] ${isLight ? 'text-[#4b4770]' : 'text-white/65'}`}>
                Invite links, quick setup guide & Discord support server.
              </p>
            </button>
          </div>

          <div
            className={`mt-16 border-t pt-6 ${
              isLight ? 'border-purple-200' : 'border-purple-400/20'
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="mono text-[9px] text-[#858b94]">THE {BOT_NAME.toUpperCase()} TOOLKIT</p>
              <div className="flex flex-wrap gap-x-5 gap-y-3 text-[11px] font-semibold">
                <span className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-amber-400/50 bg-amber-400/15 text-amber-400">
                    <Search size={12} />
                  </span>
                  Search & play
                </span>
                <span className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-emerald-400/50 bg-emerald-400/15 text-emerald-400">
                    <ListMusic size={12} />
                  </span>
                  Queue controls
                </span>
                <span className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-rose-400/50 bg-rose-400/15 text-rose-400">
                    <Heart size={12} />
                  </span>
                  Favourites
                </span>
                <span className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-cyan-400/50 bg-cyan-400/15 text-cyan-400">
                    <Repeat2 size={12} />
                  </span>
                  Loop + autoplay
                </span>
                <span className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-fuchsia-400/50 bg-fuchsia-400/15 text-fuchsia-400">
                    <Mic2 size={12} />
                  </span>
                  Lyrics
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
