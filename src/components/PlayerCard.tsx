import { useEffect, useRef, useState } from 'react';
import {
  Heart,
  ListMusic,
  Pause,
  Play,
  Repeat2,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { BOT_NAME, FALLBACK_BOT_AVATAR } from '../data/botMeta';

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

export function PlayerCard({ botAvatar }: { botAvatar: string }) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [playNonce, setPlayNonce] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startAtSeconds, setStartAtSeconds] = useState(0);
  const [thumbFailed, setThumbFailed] = useState(false);
  const [avatarSrc, setAvatarSrc] = useState(botAvatar);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const activeTrack = PLAYLIST_TRACKS[trackIndex];
  const hasStarted = playNonce > 0;

  useEffect(() => {
    setAvatarSrc(botAvatar || FALLBACK_BOT_AVATAR);
  }, [botAvatar]);

  useEffect(() => {
    setThumbFailed(false);
  }, [activeTrack.id]);

  const sendYouTubeCommand = (func: 'playVideo' | 'pauseVideo' | 'seekTo', args: unknown[] = []) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*'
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
      aria-label={`Play ${activeTrack.title} by ${activeTrack.artist}`}
      data-testid="card-music-player"
      className="play-card-shadow hover-lift w-full max-w-[390px] rotate-[1.8deg] cursor-pointer rounded-[28px] border border-purple-400/30 bg-[#121026] p-4 text-white transition hover:border-purple-400/65 focus:outline-none focus:ring-2 focus:ring-purple-500 sm:p-5"
    >
      <div className="flex items-center justify-between px-1 pb-4">
        <span className="mono inline-flex items-center gap-2 text-[9px] text-purple-200/75">
          <span className={`h-2 w-2 rounded-full ${isPlaying ? 'animate-pulse bg-emerald-400' : 'bg-amber-300/80'}`} />
          {isPlaying ? 'NOW PLAYING' : hasStarted ? 'PAUSED' : 'READY TO PLAY'}
        </span>
        <span className="mono rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-[8px] text-amber-300">
          {BOT_NAME} AUDIO
        </span>
      </div>

      <div className="relative mb-4 flex aspect-[1.52] items-center justify-center overflow-hidden rounded-[19px] bg-gradient-to-br from-[#1f1947] via-[#171235] to-[#261242]">
        {!thumbFailed && (
          <img
            src={`https://i.ytimg.com/vi/${activeTrack.id}/hqdefault.jpg`}
            alt={`${activeTrack.title} artwork`}
            onError={() => setThumbFailed(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/40" />
        <div className="rin-avatar-halo relative grid h-[108px] w-[108px] place-items-center rounded-full">
          <img
            src={avatarSrc}
            alt={BOT_NAME}
            onError={() => setAvatarSrc(FALLBACK_BOT_AVATAR)}
            className="h-[92px] w-[92px] rounded-full border-2 border-white/80 object-cover"
          />
        </div>
        <span className="absolute bottom-3.5 left-4 mono text-[8px] text-white/95 drop-shadow">
          {BOT_NAME} / PLAYER CARD
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 px-1">
        <div className="min-w-0">
          <p className="truncate text-[15px] font-bold tracking-[-.035em]" data-testid="text-track-title">
            {activeTrack.title}
          </p>
          <p className="mt-1 truncate text-[11px] text-white/60" data-testid="text-track-artist">
            {activeTrack.artist}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rose-400/50 bg-rose-400/15 text-rose-400"
        >
          <Heart size={15} />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3 px-1">
        <span className="mono text-[9px] text-white/75" data-testid="text-playback-elapsed">
          {formatTime(elapsedSeconds)}
        </span>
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
              className="block h-full rounded-full bg-gradient-to-r from-[#38bdf8] via-[#a855f7] to-[#fbbf24] transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            />
            <span
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#c084fc] shadow-md transition-transform group-hover:scale-125"
              style={{ left: `${progressPercent}%` }}
            />
          </div>
        </div>
        <span className="mono text-[9px] text-white/60" data-testid="text-playback-duration">
          {formatTime(activeTrack.duration)}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between px-3">
        <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-300">
          <Shuffle size={14} />
        </span>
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
        <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-300">
          <Repeat2 size={14} />
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/10 px-1 pt-3">
        <span className="flex items-center gap-1.5 text-[9px] text-white/60">
          <span className="grid h-5 w-5 place-items-center rounded-full border border-sky-400/40 bg-sky-400/10 text-sky-300">
            <Volume2 size={11} />
          </span>{' '}
          volume
        </span>
        <span className="flex items-center gap-1.5 text-[9px] text-white/60" data-testid="text-queue-count">
          <span className="grid h-5 w-5 place-items-center rounded-full border border-purple-400/40 bg-purple-400/10 text-purple-300">
            <ListMusic size={11} />
          </span>{' '}
          {PLAYLIST_TRACKS.length} in Q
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
            title={`${BOT_NAME} Player Card - ${activeTrack.title}`}
            allow="autoplay; encrypted-media"
          />
        </div>
      )}
    </div>
  );
}
