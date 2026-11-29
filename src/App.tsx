import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  Crown,
  Headphones,
  Heart,
  Layers,
  ListMusic,
  Menu,
  Mic2,
  Moon,
  Music2,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Repeat2,
  Search,
  Server,
  ShieldCheck,
  Shuffle,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Volume2,
  X,
  Zap,
} from 'lucide-react';

const INVITE_URL = 'https://discord.com/oauth2/authorize?client_id=1515621539943551097';
const SUPPORT_URL = 'https://discord.gg/raMW3w98yx';
const PLAYER_THUMBNAIL_URL = 'https://i.pinimg.com/736x/0f/0a/81/0f0a810e59dc98d20178e3e59c6193a2.jpg';
const OWNER_DISCORD_ID = '1432748732339720306';
const DEVELOPER_DISCORD_ID = '1430876821645295738';
const OWNER_BANNER_LINK = 'https://pin.it/1JxUOqERY';
const OWNER_BANNER_IMAGE = 'https://i.pinimg.com/736x/78/17/1b/78171b64064c78dbacef63d7af771250.jpg';
const DEVELOPER_BANNER_IMAGE = 'https://cdn.discordapp.com/banners/1430876821645295738/76cfc22eba1a37dca236c05dbeac1af5.webp?size=4096';

const PLAYLIST_TRACKS = [
  { id: 'J-P4zWpfJc4', title: 'Into You', artist: 'Hiten', duration: 198 },
  { id: 'mQbZQKylT2U', title: 'Kalyani', artist: 'ARJN · Shreya Ghoshal', duration: 222 },
  { id: 'NbyHNASFi6U', title: 'Blue Eyes', artist: 'Yo Yo Honey Singh', duration: 220 },
];

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

type ThemeMode = 'dark' | 'light';

type TeamMember = {
  role: string;
  id: string;
  username: string | null;
  globalName: string | null;
  avatar: string | null;
  banner: string | null;
  source: string;
};

const featureList = [
  {
    icon: Search,
    title: 'Find the feeling.',
    copy: 'Search for a track, artist, or album and bring it straight into the channel.',
    tag: 'SEARCH + PLAY',
    iconClass: 'border-amber-400/50 bg-amber-400/15 text-amber-400',
  },
  {
    icon: ListMusic,
    title: 'A queue with a pulse.',
    copy: 'Keep the next song in sight. Skip, shuffle, loop, or let autoplay find the next note.',
    tag: 'QUEUE CONTROL',
    iconClass: 'border-emerald-400/50 bg-emerald-400/15 text-emerald-400',
  },
  {
    icon: Radio,
    title: 'Follow a sound.',
    copy: 'Start an artist radio, pick a mood or genre, and let the room settle into its own rhythm.',
    tag: 'RADIO + MOODS',
    iconClass: 'border-rose-400/50 bg-rose-400/15 text-rose-400',
  },
];

const specsList = [
  {
    icon: Cpu,
    label: 'AUDIO PIPELINE',
    title: 'Low-Latency Voice Streaming',
    value: '48 kHz Opus',
    detail: 'Hardware-friendly stereo playback engineered for crystal-clear Discord voice channels with minimal jitter.',
    iconClass: 'border-cyan-400/50 bg-cyan-400/15 text-cyan-400',
  },
  {
    icon: SlidersHorizontal,
    label: 'DSP FILTERS',
    title: 'Instant Audio Filters',
    value: 'Filter Suite',
    detail: 'Bass Boost, Nightcore, Karaoke, Vaporwave, Tremolo, Vibrato, and custom EQ curves.',
    iconClass: 'border-amber-400/50 bg-amber-400/15 text-amber-400',
  },
  {
    icon: Layers,
    label: 'QUEUE ENGINE',
    title: 'Smart Queue & Autoplay',
    value: 'Unlimited Tracks',
    detail: 'Shuffle, track/queue loop, artist radio branching, and seamless autoplay handoff when the queue ends.',
    iconClass: 'border-emerald-400/50 bg-emerald-400/15 text-emerald-400',
  },
  {
    icon: Server,
    label: 'AVAILABILITY',
    title: '24/7 Persistent Channel Mode',
    value: '99.9% Uptime',
    detail: 'Stay anchored in your community voice room around the clock with automatic reconnect recovery.',
    iconClass: 'border-fuchsia-400/50 bg-fuchsia-400/15 text-fuchsia-400',
  },
  {
    icon: Zap,
    label: 'INTERACTION',
    title: 'Slash Commands & Live Card',
    value: 'Fast Dispatch',
    detail: 'Interactive now-playing buttons, synced lyrics lookup, and instant track search across platforms.',
    iconClass: 'border-rose-400/50 bg-rose-400/15 text-rose-400',
  },
  {
    icon: ShieldCheck,
    label: 'ARCHITECTURE',
    title: 'Isolated Shard Runtime',
    value: 'Node.js 22+',
    detail: 'Lightweight memory footprint with dedicated voice workers so playback stays smooth even under load.',
    iconClass: 'border-violet-400/50 bg-violet-400/15 text-violet-400',
  },
];

function RoseGraphic({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 280" fill="none" aria-hidden="true" className={className}>
      <path
        d="M110 132C94 128 83 114 86 96C89 79 107 70 123 76C139 82 146 101 138 117C131 131 114 136 100 128C88 121 85 104 95 93C104 83 121 85 127 96C132 106 124 118 113 118C105 118 100 110 104 103"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M78 82C65 96 66 123 82 138C96 151 122 153 140 138C158 123 160 94 144 76C129 60 101 58 84 73"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M110 148C109 182 108 220 112 264" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M110 186C91 178 72 182 60 194C76 202 95 200 110 186Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M110 214C129 203 149 205 162 218C146 227 126 226 110 214Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M108 164L99 159M111 200L120 195M109 235L101 231" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const STAR_PALETTE_DARK = [
  { head: 'rgba(56, 189, 248, ', tail: 'rgba(139, 92, 246, 0)' },
  { head: 'rgba(192, 132, 252, ', tail: 'rgba(59, 130, 246, 0)' },
  { head: 'rgba(244, 114, 182, ', tail: 'rgba(168, 85, 247, 0)' },
  { head: 'rgba(251, 191, 36, ', tail: 'rgba(244, 63, 94, 0)' },
  { head: 'rgba(52, 211, 153, ', tail: 'rgba(56, 189, 248, 0)' },
];

const STAR_PALETTE_LIGHT = [
  { head: 'rgba(59, 130, 246, ', tail: 'rgba(139, 92, 246, 0)' },
  { head: 'rgba(147, 51, 234, ', tail: 'rgba(59, 130, 246, 0)' },
  { head: 'rgba(225, 29, 72, ', tail: 'rgba(168, 85, 247, 0)' },
  { head: 'rgba(217, 119, 6, ', tail: 'rgba(236, 72, 153, 0)' },
  { head: 'rgba(16, 185, 129, ', tail: 'rgba(56, 189, 248, 0)' },
];

function AmbientCanvas({ theme }: { theme: ThemeMode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    type Star = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      len: number;
      size: number;
      alpha: number;
      twinkle: number;
      colorIndex: number;
    };

    type TrailParticle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
      hue: number;
    };

    const starCount = Math.min(64, Math.max(32, Math.floor(width / 24)));
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: -0.45 - Math.random() * 0.75,
      vy: 1.05 + Math.random() * 1.75,
      len: 12 + Math.random() * 24,
      size: 1.0 + Math.random() * 1.6,
      alpha: 0.38 + Math.random() * 0.6,
      twinkle: Math.random() * Math.PI * 2,
      colorIndex: i % STAR_PALETTE_DARK.length,
    }));

    const trail: TrailParticle[] = [];

    const spawnTrail = (x: number, y: number) => {
      for (let i = 0; i < 2; i++) {
        trail.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.75,
          vy: (Math.random() - 0.5) * 0.75 + 0.25,
          life: 1,
          maxLife: 22 + Math.random() * 14,
          size: 1.7 + Math.random() * 2.2,
          hue: 200 + Math.random() * 120,
        });
      }
      if (trail.length > 80) {
        trail.splice(0, trail.length - 80);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      spawnTrail(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        spawnTrail(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = themeRef.current === 'light';
      const palette = isLight ? STAR_PALETTE_LIGHT : STAR_PALETTE_DARK;

      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        s.twinkle += 0.05;
        if (s.y > height + 30 || s.x < -30) {
          s.x = Math.random() * (width + 140);
          s.y = -20 - Math.random() * 80;
        }

        const pulse = 0.65 + 0.35 * Math.sin(s.twinkle);
        const alpha = s.alpha * pulse;
        const tailX = s.x - s.vx * s.len * 0.55;
        const tailY = s.y - s.vy * s.len * 0.55;
        const c = palette[s.colorIndex];

        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, `${c.head}${alpha})`);
        grad.addColorStop(1, c.tail);

        ctx.strokeStyle = grad;
        ctx.lineWidth = s.size;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `${c.head}${Math.min(1, alpha + 0.15)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;
        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          trail.splice(i, 1);
          continue;
        }
        const a = (1 - progress) * 0.78;
        ctx.fillStyle = `hsla(${p.hue}, 92%, ${isLight ? 52 : 68}%, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}

function BrandMark({ theme }: { theme: ThemeMode }) {
  return (
    <span className={`flex items-center gap-2.5 ${theme === 'light' ? 'text-[#16142b]' : 'text-[#f5f3ff]'}`}>
      <img src="/rin-avatar.jpg" alt="Rin avatar" className="brand-avatar h-9 w-9 rounded-full object-cover" />
      <span className="text-[17px] font-extrabold tracking-[-.07em]">Rin</span>
    </span>
  );
}

function PlayerCard() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [playNonce, setPlayNonce] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startAtSeconds, setStartAtSeconds] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const activeTrack = PLAYLIST_TRACKS[trackIndex];
  const hasStarted = playNonce > 0;

  const sendYouTubeCommand = (func: 'playVideo' | 'pauseVideo' | 'seekTo', args: unknown[] = []) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= activeTrack.duration) {
          setIsPlaying(false);
          return activeTrack.duration;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeTrack.duration]);

  const handleTap = () => {
    setStartAtSeconds(0);
    setElapsedSeconds(0);
    setIsPlaying(true);
    setPlayNonce((prev) => prev + 1);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const targetSeconds = Math.round(ratio * activeTrack.duration);
    setElapsedSeconds(targetSeconds);
    setIsPlaying(true);
    if (!hasStarted) {
      setStartAtSeconds(targetSeconds);
      setPlayNonce(1);
    } else {
      sendYouTubeCommand('seekTo', [targetSeconds, true]);
      sendYouTubeCommand('playVideo');
    }
  };

  const handleTogglePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasStarted) {
      setStartAtSeconds(0);
      setElapsedSeconds(0);
      setIsPlaying(true);
      setPlayNonce(1);
      return;
    }
    if (isPlaying) {
      setIsPlaying(false);
      sendYouTubeCommand('pauseVideo');
    } else {
      setIsPlaying(true);
      sendYouTubeCommand('playVideo');
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTrackIndex((prev) => (prev - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length);
    setStartAtSeconds(0);
    setElapsedSeconds(0);
    setIsPlaying(true);
    setPlayNonce((prev) => prev + 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTrackIndex((prev) => (prev + 1) % PLAYLIST_TRACKS.length);
    setStartAtSeconds(0);
    setElapsedSeconds(0);
    setIsPlaying(true);
    setPlayNonce((prev) => prev + 1);
  };

  const progressPercent = Math.min(100, Math.max(0, (elapsedSeconds / activeTrack.duration) * 100));

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleTap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTap();
        }
      }}
      aria-label={`Play ${activeTrack.title} by ${activeTrack.artist} from the beginning`}
      data-testid="card-live-player"
      className="play-card-shadow hover-lift w-full max-w-[390px] rotate-[2deg] cursor-pointer rounded-[28px] border border-purple-400/25 bg-[#121026] p-4 text-white transition hover:border-purple-400/60 focus:outline-none focus:ring-2 focus:ring-purple-500 sm:p-5"
    >
      <div className="flex items-center justify-between px-1 pb-4">
        <span className="mono text-[9px] text-purple-200/65">{isPlaying ? 'NOW PLAYING' : hasStarted ? 'PAUSED' : 'READY TO PLAY'}</span>
      </div>
      <div className="relative mb-4 flex aspect-[1.52] items-center justify-center overflow-hidden rounded-[19px] bg-[#1a1636]">
        <img
          src={PLAYER_THUMBNAIL_URL}
          alt="Replace the old background thumbnail with the one from the new URL."
          className="absolute inset-0 h-full w-full object-cover opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/30" />
        <div className="rin-avatar-halo relative grid h-[110px] w-[110px] place-items-center rounded-full">
          <img src="/rin-avatar.jpg" alt="Rin" className="h-[94px] w-[94px] rounded-full border-2 border-white/70 object-cover" />
        </div>
        <span className="absolute bottom-4 left-4 mono text-[8px] text-white/95 drop-shadow">RIN / LIVE CARD</span>
      </div>
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="min-w-0">
          <p className="truncate text-[15px] font-bold tracking-[-.035em]" data-testid="text-track-title">{activeTrack.title}</p>
          <p className="mt-1 truncate text-[11px] text-white/55" data-testid="text-track-artist">{activeTrack.artist}</p>
        </div>
        <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-rose-400/50 bg-rose-400/15 text-rose-400"><Heart size={15} /></span>
      </div>
      <div className="mt-4 flex items-center gap-3 px-1">
        <span className="mono text-[9px] text-white/75" data-testid="text-playback-elapsed">{formatTime(elapsedSeconds)}</span>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Seek playback position"
          aria-valuemin={0}
          aria-valuemax={activeTrack.duration}
          aria-valuenow={elapsedSeconds}
          data-testid="progress-bar-seek"
          onClick={handleSeek}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.stopPropagation();
              const next = Math.min(activeTrack.duration, elapsedSeconds + 5);
              setElapsedSeconds(next);
              if (hasStarted) sendYouTubeCommand('seekTo', [next, true]);
            } else if (e.key === 'ArrowLeft') {
              e.stopPropagation();
              const prev = Math.max(0, elapsedSeconds - 5);
              setElapsedSeconds(prev);
              if (hasStarted) sendYouTubeCommand('seekTo', [prev, true]);
            }
          }}
          className="group relative flex-1 cursor-pointer py-2.5"
        >
          <div className="relative h-[4px] w-full overflow-visible rounded-full bg-white/15">
            <span
              className="block h-full rounded-full bg-gradient-to-r from-[#38bdf8] to-[#c084fc] transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            />
            <span
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#c084fc] shadow-md transition-transform group-hover:scale-125"
              style={{ left: `${progressPercent}%` }}
            />
          </div>
        </div>
        <span className="mono text-[9px] text-white/55" data-testid="text-playback-duration">{formatTime(activeTrack.duration)}</span>
      </div>
      <div className="mt-3 flex items-center justify-between px-3">
        <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-300"><Shuffle size={14} /></span>
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous track"
          data-testid="button-prev-track"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-300 transition hover:scale-110 active:scale-95"
        >
          <SkipBack size={15} fill="currentColor" />
        </button>
        <button
          type="button"
          onClick={handleTogglePlayPause}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          data-testid="button-play-pause"
          className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-purple-300/60 bg-gradient-to-br from-[#38bdf8] to-[#a855f7] text-white shadow-lg transition hover:scale-105 active:scale-95"
        >
          {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next track"
          data-testid="button-next-track"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-300 transition hover:scale-110 active:scale-95"
        >
          <SkipForward size={15} fill="currentColor" />
        </button>
        <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-300"><Repeat2 size={14} /></span>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-white/10 px-1 pt-3">
        <span className="flex items-center gap-1.5 text-[9px] text-white/55">
          <span className="grid h-5 w-5 place-items-center rounded-full border border-sky-400/40 bg-sky-400/10 text-sky-300"><Volume2 size={11} /></span> volume
        </span>
        <span className="flex items-center gap-1.5 text-[9px] text-white/55" data-testid="text-queue-count">
          <span className="grid h-5 w-5 place-items-center rounded-full border border-purple-400/40 bg-purple-400/10 text-purple-300"><ListMusic size={11} /></span> {PLAYLIST_TRACKS.length} in Q
        </span>
      </div>
      {hasStarted && (
        <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
          <iframe
            ref={iframeRef}
            key={`${activeTrack.id}-${playNonce}`}
            width="1"
            height="1"
            src={`https://www.youtube.com/embed/${activeTrack.id}?autoplay=1&start=${startAtSeconds}&enablejsapi=1&rel=0&playsinline=1`}
            title={`Rin Live Card YouTube Player - ${activeTrack.title}`}
            allow="autoplay; encrypted-media"
          />
        </div>
      )}
    </div>
  );
}

function Home() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [navBurst, setNavBurst] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [teamOpen, setTeamOpen] = useState(false);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { role: 'Owner', id: OWNER_DISCORD_ID, username: null, globalName: null, avatar: null, banner: null, source: 'registry' },
    { role: 'Developer', id: DEVELOPER_DISCORD_ID, username: null, globalName: null, avatar: null, banner: null, source: 'registry' },
  ]);
  const [teamLoading, setTeamLoading] = useState(false);
  const [teamSyncedAt, setTeamSyncedAt] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
  }, [theme]);

  const triggerNavAnimation = () => {
    setNavBurst(false);
    requestAnimationFrame(() => {
      setNavBurst(true);
      setTimeout(() => setNavBurst(false), 420);
    });
  };

  const fetchTeam = useCallback(async () => {
    setTeamLoading(true);
    try {
      const response = await fetch('/api/team', { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data.members) && data.members.length > 0) {
          setTeamMembers(data.members);
        }
        setTeamSyncedAt(data.fetchedAt || new Date().toISOString());
      }
    } catch {
      setTeamSyncedAt(new Date().toISOString());
    } finally {
      setTeamLoading(false);
    }
  }, []);

  const handleOpenHome = () => {
    triggerNavAnimation();
    setMenuOpen(false);
    document.getElementById('top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenSpecs = () => {
    triggerNavAnimation();
    setMenuOpen(false);
    setSpecsOpen(true);
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById('specs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    });
  };

  const handleOpenTeam = () => {
    triggerNavAnimation();
    setMenuOpen(false);
    setTeamOpen(true);
    void fetchTeam();
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById('team')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    });
  };

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  useEffect(() => {
    document.title = 'Rin — music belongs in the room';
    const description = 'Bring shared listening to your Discord voice channel with Rin. Search, play, queue, explore moods, and keep the music moving together.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, []);

  const closeMenu = () => {
    triggerNavAnimation();
    setMenuOpen(false);
  };

  const navItems = [
    ['The sound', '#sound'],
    ['Good to know', '#details'],
  ];

  const isLight = theme === 'light';

  return (
    <main className="page-shell aurora-canvas min-h-[100dvh]">
      <AmbientCanvas theme={theme} />

      <header className="relative z-30 pt-5 sm:pt-7">
        <div className="wrap">
          <div
            onPointerDown={triggerNavAnimation}
            className={`nav-pill mx-auto max-w-[1060px] justify-between px-3 py-2.5 sm:px-5 ${navBurst ? 'nav-burst' : ''}`}
            data-testid="navbar-pill"
          >
            <a
              href="#top"
              onClick={(e) => { e.preventDefault(); handleOpenHome(); }}
              aria-label="Rin home"
              className="nav-interactive-item shrink-0"
              data-testid="link-home"
            >
              <BrandMark theme={theme} />
            </a>
            <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
              <button type="button" onClick={handleOpenHome} className="nav-interactive-item nav-link cursor-pointer rounded-full px-2.5 py-1 text-[12px] font-semibold" data-testid="link-nav-home">Home</button>
              <button type="button" onClick={handleOpenSpecs} className="nav-interactive-item nav-link cursor-pointer rounded-full px-2.5 py-1 text-[12px] font-semibold" data-testid="link-nav-specs">Specs</button>
              <button type="button" onClick={handleOpenTeam} className="nav-interactive-item nav-link cursor-pointer rounded-full px-2.5 py-1 text-[12px] font-semibold" data-testid="link-nav-team">Team</button>
              {navItems.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={triggerNavAnimation}
                  className="nav-interactive-item nav-link rounded-full px-2 py-1 text-[12px] font-semibold"
                  data-testid={`link-nav-${href.slice(1)}`}
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="hidden items-center gap-3 md:flex">
              <button
                type="button"
                onClick={() => { triggerNavAnimation(); setTheme(isLight ? 'dark' : 'light'); }}
                aria-label={isLight ? 'Switch to Dark mode' : 'Switch to Light mode'}
                data-testid="button-theme-toggle"
                className={`nav-interactive-item relative inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-bold ${
                  isLight
                    ? 'border-purple-300 bg-purple-50 text-[#1e1b4b] hover:bg-purple-100'
                    : 'border-purple-400/35 bg-purple-500/15 text-[#f5f3ff] hover:bg-purple-500/25'
                }`}
              >
                <span className={`grid h-5 w-5 place-items-center rounded-full border ${isLight ? 'border-indigo-400/50 bg-indigo-500/15 text-indigo-600' : 'border-amber-300/50 bg-amber-300/15 text-amber-300'}`}>
                  {isLight ? <Moon size={11} /> : <Sun size={11} />}
                </span>
                <span>{isLight ? 'Dark' : 'Light'}</span>
              </button>
              <a href={INVITE_URL} target="_blank" rel="noreferrer" onClick={triggerNavAnimation} className="nav-interactive-item btn-dark !px-5 !py-3 !text-[12px]" data-testid="link-invite-nav">Add Rin <ArrowRight size={14} /></a>
            </div>
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => { triggerNavAnimation(); setTheme(isLight ? 'dark' : 'light'); }}
                aria-label={isLight ? 'Switch to Dark mode' : 'Switch to Light mode'}
                data-testid="button-theme-toggle-mobile"
                className={`nav-interactive-item grid h-9 w-9 place-items-center rounded-full border ${
                  isLight ? 'border-purple-300 bg-purple-50 text-indigo-600' : 'border-purple-400/35 bg-purple-500/15 text-amber-300'
                }`}
              >
                {isLight ? <Moon size={15} /> : <Sun size={15} />}
              </button>
              <button
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                onClick={() => { triggerNavAnimation(); setMenuOpen(!menuOpen); }}
                className={`nav-interactive-item grid h-10 w-10 place-items-center rounded-full ${isLight ? 'text-[#16142b] hover:bg-black/5' : 'text-[#f5f3ff] hover:bg-white/10'}`}
                data-testid="button-mobile-menu"
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>
          {menuOpen && (
            <nav className="mobile-nav menu-panel nav-pill z-40 mx-auto flex max-w-[560px] flex-col items-stretch gap-1 md:hidden" aria-label="Mobile navigation">
              <button type="button" onClick={handleOpenHome} className="nav-interactive-item rounded-xl px-4 py-3 text-left text-sm font-semibold" data-testid="link-mobile-home">Home</button>
              <button type="button" onClick={handleOpenSpecs} className="nav-interactive-item rounded-xl px-4 py-3 text-left text-sm font-semibold" data-testid="link-mobile-specs">Specs</button>
              <button type="button" onClick={handleOpenTeam} className="nav-interactive-item rounded-xl px-4 py-3 text-left text-sm font-semibold" data-testid="link-mobile-team">Team</button>
              {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="nav-interactive-item rounded-xl px-4 py-3 text-sm font-semibold" data-testid={`link-mobile-${href.slice(1)}`}>{label}</a>)}
              <a href={INVITE_URL} target="_blank" rel="noreferrer" className="nav-interactive-item btn-primary mt-2" onClick={closeMenu} data-testid="link-invite-mobile">Add Rin to Discord <ArrowRight size={15} /></a>
            </nav>
          )}
        </div>
      </header>

      <section id="top" className="wrap relative z-20 grid min-h-[690px] items-center gap-10 pb-16 pt-20 md:min-h-[760px] md:grid-cols-[1.15fr_.85fr] md:pb-24 md:pt-12">
        <RoseGraphic className={`pointer-events-none absolute -left-16 top-16 h-64 w-52 -rotate-12 ${isLight ? 'text-fuchsia-500/15' : 'text-fuchsia-400/15'}`} />
        <RoseGraphic className={`pointer-events-none absolute right-2 bottom-10 hidden h-56 w-44 rotate-12 md:block ${isLight ? 'text-purple-500/15' : 'text-purple-300/15'}`} />
        <div className="relative z-10">
          <div className="reveal mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#38bdf8] to-[#a855f7]" />
            <p className="mono eyebrow">A music companion for Discord</p>
          </div>
          <h1 className="hero-title reveal reveal-delay max-w-[850px]">Music belongs<br />in the <span className="hero-neon-text">room.</span></h1>
          <p className="reveal reveal-later mt-7 max-w-[440px] text-[16px] leading-7 sm:text-[18px]">
            Rin brings the soundtrack into your voice channel. Pick a song, pass the queue around, and stay in the moment together.
          </p>
          <div className="reveal reveal-later mt-8 flex flex-wrap items-center gap-3">
            <a href={INVITE_URL} target="_blank" rel="noreferrer" className="btn-primary" data-testid="link-invite-hero">Bring Rin to your server <ArrowRight size={16} /></a>
            <a href="#sound" className="btn-outline" data-testid="link-explore">Get to know Rin <ArrowDown size={15} /></a>
          </div>
          <div className={`mt-12 flex items-center gap-3 text-[11px] font-semibold ${isLight ? 'text-[#4b4770]' : 'text-[#a5a3cc]'}`}>
            <span className="flex -space-x-2">
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-amber-400/70 bg-amber-400/20 text-amber-400"><Headphones size={14} /></span>
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-emerald-400/70 bg-emerald-400/20 text-emerald-400"><Music2 size={14} /></span>
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-rose-400/70 bg-rose-400/20 text-rose-400"><Mic2 size={14} /></span>
            </span>
            <span>One channel. Everyone’s soundtrack.</span>
          </div>
        </div>
        <div className="relative flex min-h-[430px] items-center justify-center md:min-h-[520px]">
          <div className="orbit absolute left-[4%] top-[12%] hidden h-[112px] w-[112px] items-center justify-center rounded-full border md:flex">
            <div className="grid h-[78px] w-[78px] place-items-center rounded-full border border-cyan-400/45 bg-cyan-400/15 text-cyan-400"><AudioLines size={34} /></div>
          </div>
          <div className="absolute right-[7%] top-[17%] hidden h-12 w-12 rotate-12 items-center justify-center rounded-full border border-fuchsia-400/50 bg-fuchsia-500/20 text-fuchsia-300 shadow-lg md:flex"><Music2 size={21} /></div>
          <div className="absolute bottom-[14%] left-[8%] hidden h-10 w-10 -rotate-12 items-center justify-center rounded-full border border-amber-400/50 bg-amber-400/15 text-amber-300 md:flex"><Sparkles size={16} /></div>
          <div className="relative z-10 w-full max-w-[420px] px-4 md:px-0"><PlayerCard /></div>
          <div className={`absolute bottom-3 right-2 rotate-[-5deg] rounded-full border px-4 py-2 mono text-[9px] sm:right-0 ${isLight ? 'border-purple-300 bg-white/90 text-[#4b4770]' : 'border-purple-400/30 bg-[#121026]/90 text-purple-200'}`}>
            SHARED LISTENING, NOT A SOLO
          </div>
        </div>
        <a href="#sound" aria-label="Scroll to features" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-purple-300/70 transition hover:text-purple-400 md:block" data-testid="link-scroll-down"><ChevronDown size={20} /></a>
      </section>

      <section id="sound" className="relative z-20 py-24 sm:py-32">
        <div className="wrap">
          <div className="mb-14 grid gap-8 md:grid-cols-[.85fr_1.15fr] md:items-end">
            <div>
              <p className="mono eyebrow mb-5">The sound</p>
              <h2 className="editorial-heading max-w-[480px] text-4xl font-extrabold leading-[1.06] sm:text-6xl">
                Good Music.<br />
                <span className="editorial-italic hero-neon-text">Better Together.</span>
              </h2>
            </div>
            <p className="max-w-[440px] pb-1 text-[15px] leading-7 md:justify-self-end">
              Rin keeps the listening part simple, so your community can get back to being a community.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {featureList.map(({ icon: Icon, title, copy, tag, iconClass }) => (
              <article key={tag} className="feature-card group flex min-h-[255px] flex-col justify-between p-6 sm:p-7" data-testid={`card-feature-${tag.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                <div className="flex items-start justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-full border transition duration-300 group-hover:scale-110 ${iconClass}`}><Icon size={20} /></span>
                  <RoseGraphic className={`h-10 w-8 opacity-40 transition group-hover:opacity-80 ${isLight ? 'text-fuchsia-500' : 'text-fuchsia-400'}`} />
                </div>
                <div>
                  <p className="mono mb-2 text-[9px] text-purple-400">{tag}</p>
                  <h3 className="text-[22px] font-extrabold tracking-[-.055em]">{title}</h3>
                  <p className="mt-2 max-w-[290px] text-[13px] leading-6">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {specsOpen && (
        <section
          id="specs"
          className={`relative z-20 overflow-hidden py-24 sm:py-32 ${isLight ? 'bg-[#ede9fe]/80 text-[#16142b]' : 'bg-[#0b091e]/92 text-[#f5f3ff]'}`}
          data-testid="section-specs"
        >
          <RoseGraphic className={`pointer-events-none absolute -right-10 top-12 h-72 w-56 rotate-12 ${isLight ? 'text-fuchsia-500/12' : 'text-fuchsia-400/12'}`} />
          <div className="wrap relative">
            <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className={`mono mb-4 text-[10px] ${isLight ? 'text-purple-700' : 'text-purple-300'}`}>SPECIFICATIONS / SYSTEM ARCHITECTURE</p>
                <h2 className="max-w-[560px] text-4xl font-extrabold leading-[1.02] tracking-[-.075em] sm:text-6xl">Built for clarity.<br />Tuned for scale.</h2>
              </div>
              <button
                type="button"
                onClick={() => setSpecsOpen(false)}
                className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold transition ${
                  isLight
                    ? 'border-purple-300 bg-white text-[#16142b] hover:bg-purple-50'
                    : 'border-purple-400/30 bg-white/[.05] text-white/80 hover:border-purple-400/60 hover:text-white'
                }`}
                data-testid="button-close-specs"
              >
                <X size={14} /> Close Specs
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {specsList.map(({ icon: Icon, label, title, value, detail, iconClass }) => (
                <article
                  key={label}
                  className={`hover-lift rounded-[24px] border p-6 ${
                    isLight
                      ? 'border-purple-200 bg-white/95 shadow-sm hover:border-purple-400'
                      : 'border-purple-400/20 bg-[#13112e]/90 hover:border-purple-400/55'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`grid h-11 w-11 place-items-center rounded-full border ${iconClass}`}><Icon size={18} /></span>
                    <span className={`rounded-full border px-3 py-1 mono text-[9px] ${isLight ? 'border-purple-200 bg-purple-50 text-purple-700' : 'border-purple-400/30 bg-purple-500/15 text-purple-200'}`}>{value}</span>
                  </div>
                  <p className={`mono mt-6 text-[9px] ${isLight ? 'text-[#5b5680]' : 'text-purple-200/55'}`}>{label}</p>
                  <h3 className="mt-1.5 text-lg font-extrabold tracking-[-.04em]">{title}</h3>
                  <p className={`mt-2 text-[13px] leading-6 ${isLight ? 'text-[#4b4770]' : 'text-white/65'}`}>{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {teamOpen && (
        <section
          id="team"
          className={`relative z-20 overflow-hidden py-24 sm:py-32 ${isLight ? 'bg-[#e9e4fc]/85 text-[#16142b]' : 'bg-[#080718]/95 text-[#f5f3ff]'}`}
          data-testid="section-team"
        >
          <RoseGraphic className={`pointer-events-none absolute -left-10 bottom-8 h-72 w-56 -rotate-12 ${isLight ? 'text-fuchsia-500/15' : 'text-fuchsia-400/15'}`} />
          <div className="wrap relative">
            <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className={`mono mb-4 text-[10px] ${isLight ? 'text-purple-700' : 'text-purple-300'}`}>LEADERSHIP / DISCORD REGISTRY</p>
                <h2 className="max-w-[600px] text-4xl font-extrabold leading-[1.02] tracking-[-.075em] sm:text-6xl">The minds behind<br />Rin’s signature sound.</h2>
                <p className={`mt-4 max-w-[540px] text-[14px] leading-7 ${isLight ? 'text-[#4b4770]' : 'text-white/65'}`}>
                  Crafted with a <span className={`font-semibold ${isLight ? 'text-[#16142b]' : 'text-white'}`}>Premium Professional Ego</span> and celebrated as a <span className={`font-semibold ${isLight ? 'text-purple-700' : 'text-purple-300'}`}>Popular Star</span> across Discord communities.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void fetchTeam()}
                  disabled={teamLoading}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold transition disabled:opacity-60 ${
                    isLight
                      ? 'border-purple-300 bg-purple-100 text-purple-800 hover:bg-purple-200'
                      : 'border-purple-400/35 bg-purple-500/20 text-purple-200 hover:bg-purple-500/30'
                  }`}
                  data-testid="button-refresh-team"
                >
                  <RefreshCw size={13} className={teamLoading ? 'animate-spin' : ''} />
                  {teamLoading ? 'Syncing IDs...' : 'Refresh IDs'}
                </button>
                <button
                  type="button"
                  onClick={() => setTeamOpen(false)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold transition ${
                    isLight
                      ? 'border-purple-300 bg-white text-[#16142b] hover:bg-purple-50'
                      : 'border-white/15 bg-white/[.05] text-white/75 hover:border-white/30 hover:text-white'
                  }`}
                  data-testid="button-close-team"
                >
                  <X size={14} /> Close
                </button>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {teamMembers.map((member) => {
                const isOwner = member.role === 'Owner';
                const RoleIcon = isOwner ? Crown : Code2;
                return (
                  <article
                    key={member.id}
                    data-testid={`card-team-${member.role.toLowerCase()}`}
                    className={`hover-lift relative overflow-hidden rounded-[28px] border shadow-2xl ${
                      isLight
                        ? 'border-purple-200 bg-white/95 hover:border-purple-400'
                        : 'border-purple-400/25 bg-gradient-to-br from-[#161336] via-[#110f29] to-[#0b0a1c] hover:border-purple-400/55'
                    }`}
                  >
                    {isOwner ? (
                      <a
                        href={OWNER_BANNER_LINK}
                        target="_blank"
                        rel="noreferrer"
                        data-testid="link-owner-banner"
                        className="relative block h-48 w-full overflow-hidden transition hover:opacity-95 sm:h-56"
                      >
                        <img
                          src={OWNER_BANNER_IMAGE}
                          alt={`${member.globalName || member.role} banner`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-[center_20%]"
                          data-testid="img-banner-owner"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/45 to-transparent" />
                      </a>
                    ) : (
                      <div className="relative h-48 w-full overflow-hidden sm:h-56">
                        <img
                          src={DEVELOPER_BANNER_IMAGE}
                          alt={`${member.globalName || member.role} banner`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center"
                          data-testid={`img-banner-${member.role.toLowerCase()}`}
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/45 to-transparent" />
                      </div>
                    )}
                    <div className="relative p-7">
                      <div className="relative flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className={`grid h-14 w-14 place-items-center overflow-hidden rounded-full border-2 ${isOwner ? 'border-amber-400/60 bg-amber-400/15 text-amber-400' : 'border-cyan-400/60 bg-cyan-400/15 text-cyan-400'}`}>
                            {member.avatar ? (
                              <img
                                src={member.avatar}
                                alt={member.globalName || member.role}
                                className="h-full w-full object-cover"
                                data-testid={`img-avatar-${member.role.toLowerCase()}`}
                              />
                            ) : (
                              <RoleIcon size={24} />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`mono text-[10px] uppercase tracking-wider ${isLight ? 'text-purple-700' : 'text-purple-300'}`}>{member.role}</span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-500">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
                              </span>
                            </div>
                            <h3 className="mt-1 text-2xl font-extrabold tracking-[-.04em]">
                              {member.globalName || (isOwner ? 'Rin Owner' : 'Rin Lead Developer')}
                            </h3>
                            {member.username && (
                              <p className={`text-[12px] ${isLight ? 'text-[#5b5680]' : 'text-white/55'}`}>@{member.username}</p>
                            )}
                          </div>
                        </div>
                        <span className={`rounded-full border px-3 py-1 mono text-[9px] ${isLight ? 'border-purple-200 bg-purple-50 text-purple-700' : 'border-purple-400/25 bg-purple-500/15 text-purple-200'}`}>
                          {isOwner ? 'POPULAR STAR' : 'CORE ARCHITECT'}
                        </span>
                      </div>

                      <p className={`relative mt-5 text-[13px] leading-6 ${isLight ? 'text-[#4b4770]' : 'text-white/70'}`}>
                        {isOwner
                          ? 'Visionary stewardship with a Premium Professional Ego — setting the standard for a Popular Star music experience on Discord.'
                          : 'Full-stack audio & infrastructure engineering driven by a Premium Professional Ego to keep Rin fast, stable, and unmistakable.'}
                      </p>

                      <div className={`relative mt-6 flex items-center justify-between rounded-2xl border px-4 py-3 ${isLight ? 'border-purple-200 bg-purple-50/70' : 'border-purple-400/20 bg-black/30'}`}>
                        <div>
                          <p className={`mono text-[9px] ${isLight ? 'text-[#5b5680]' : 'text-purple-200/50'}`}>DISCORD USER ID</p>
                          <p className={`mono mt-0.5 text-[14px] font-bold tracking-wide ${isLight ? 'text-[#16142b]' : 'text-purple-100'}`} data-testid={`text-discord-id-${member.role.toLowerCase()}`}>
                            {member.id}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleCopyId(member.id)}
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-semibold transition ${
                            isLight
                              ? 'border-purple-200 bg-white text-[#16142b] hover:bg-purple-50'
                              : 'border-purple-400/25 bg-white/[.06] text-white/85 hover:bg-purple-500/20'
                          }`}
                          data-testid={`button-copy-${member.role.toLowerCase()}`}
                        >
                          {copiedId === member.id ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                          {copiedId === member.id ? 'Copied' : 'Copy ID'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {teamSyncedAt && (
              <p className={`mt-6 mono text-[10px] ${isLight ? 'text-[#5b5680]' : 'text-purple-200/50'}`} data-testid="text-team-synced-at">
                SYNCED AT {new Date(teamSyncedAt).toLocaleTimeString()}
              </p>
            )}
          </div>
        </section>
      )}

      <section id="details" className="relative z-20 py-24 sm:py-32">
        <div className="wrap">
          <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="mono eyebrow mb-5">Make it yours</p>
              <h2 className="text-4xl font-extrabold leading-[1.03] tracking-[-.075em] sm:text-6xl">Tune the room<br />to your taste.</h2>
              <p className="mt-5 max-w-[350px] text-[14px] leading-7">From a soft-focus filter to an artist radio detour, there’s more than one way to set the tone.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="feature-card p-6 sm:col-span-2 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-violet-400/50 bg-violet-400/15 text-violet-400"><SlidersHorizontal size={18} /></span>
                  <span className="mono text-[9px]">FILTER SUITE</span>
                </div>
                <h3 className="mt-7 text-xl font-extrabold tracking-[-.05em]">Thirteen ways to color the audio.</h3>
                <p className="mt-2 max-w-[440px] text-[13px] leading-6">Try audio filters to shift the texture of a track. Keep it clean, or make the sound your own.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {['Bass boost', 'Nightcore', 'Karaoke', 'Vaporwave', 'And more'].map((f) => <span key={f} className="rounded-full px-3 py-1.5 mono text-[9px]">{f}</span>)}
                </div>
              </div>
              <div className="feature-card min-h-[190px] p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-rose-400/50 bg-rose-400/15 text-rose-400"><Radio size={19} /></span>
                <h3 className="mt-6 text-lg font-extrabold tracking-[-.05em]">Artist radio</h3>
                <p className="mt-2 text-[12px] leading-6">Stay with an artist, let the recommendations branch out.</p>
              </div>
              <div className="feature-card min-h-[190px] p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-cyan-400/50 bg-cyan-400/15 text-cyan-400"><Headphones size={19} /></span>
                <h3 className="mt-6 text-lg font-extrabold tracking-[-.05em]">24/7 mode</h3>
                <p className="mt-2 text-[12px] leading-6">Keep music in the channel with Rin’s 24/7 listening mode.</p>
              </div>
            </div>
          </div>
          <div className="mt-20 border-t pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="mono text-[9px] text-[#858b94]">THE RIN TOOLKIT</p>
              <div className="flex flex-wrap gap-x-5 gap-y-3 text-[11px] font-semibold">
                <span className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full border border-amber-400/50 bg-amber-400/15 text-amber-400"><Search size={12} /></span>Search & play</span>
                <span className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full border border-emerald-400/50 bg-emerald-400/15 text-emerald-400"><ListMusic size={12} /></span>Queue controls</span>
                <span className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full border border-rose-400/50 bg-rose-400/15 text-rose-400"><Heart size={12} /></span>Favourites</span>
                <span className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full border border-cyan-400/50 bg-cyan-400/15 text-cyan-400"><Repeat2 size={12} /></span>Loop + autoplay</span>
                <span className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full border border-fuchsia-400/50 bg-fuchsia-400/15 text-fuchsia-400"><Mic2 size={12} /></span>Lyrics</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="wrap relative z-20 flex justify-center py-12">
        <a
          href={SUPPORT_URL}
          target="_blank"
          rel="noreferrer"
          data-testid="link-footer-powered"
          className={`footer-powered-link group relative flex flex-col items-center gap-1.5 overflow-hidden rounded-[24px] border px-8 py-4 text-center ${
            isLight
              ? 'border-purple-300 bg-gradient-to-br from-white via-purple-50 to-indigo-50 text-purple-950'
              : 'border-purple-400/45 bg-gradient-to-br from-[#19143d] via-[#13102e] to-[#231247] text-purple-50'
          }`}
        >
          <span className={`mono rounded-full border border-purple-400/40 bg-purple-500/15 px-3 py-0.5 text-[9px] font-bold tracking-[.16em] ${isLight ? 'text-purple-700' : 'text-purple-300'}`}>
            PREMIUM POWERED BY SILENT ERA
          </span>
          <span className="mono inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[.14em] sm:text-[13px]">
            <span>POWERED BY SILENT ERA</span>
            <ArrowRight size={14} className="text-purple-400 transition-transform group-hover:translate-x-1" />
          </span>
        </a>
      </footer>
    </main>
  );
}

function App() {
  return <Home />;
}

export default App;
