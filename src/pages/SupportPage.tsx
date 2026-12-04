import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  HelpCircle,
  LifeBuoy,
  Radio,
  Sparkles,
  Terminal,
  Users,
  Wrench,
} from 'lucide-react';
import { ThemeMode } from '../components/AmbientCanvas';
import {
  BOT_NAME,
  BotProfile,
  DEFAULT_PREFIX,
  FALLBACK_BOT_AVATAR,
  INVITE_URL,
  SUPPORT_URL,
} from '../data/botMeta';
import { TOTAL_PUBLIC_COMMANDS, TOTAL_SLASH_COMMANDS } from '../data/commands';
import { AppRoute } from '../router';

interface SupportPageProps {
  theme: ThemeMode;
  botProfile: BotProfile;
  onNavigate: (route: AppRoute) => void;
}

const SETUP_STEPS = [
  {
    step: '01',
    title: `Invite ${BOT_NAME}`,
    detail: 'Use the official invite link to authorize Rin with Connect, Speak, EmbedLinks, and application slash commands.',
  },
  {
    step: '02',
    title: 'Join Voice & Play',
    detail: `Join any Discord voice channel and type ${DEFAULT_PREFIX}play <song> or /play <song> to start playing immediately.`,
  },
  {
    step: '03',
    title: 'Choose Default Source',
    detail: 'Run /source to pick your favorite music engine (Spotify, YouTube Music, Apple Music, SoundCloud, and more).',
  },
  {
    step: '04',
    title: 'Customize Server Setup',
    detail: 'Admins can run /setprefix to change the prefix (up to 3 chars) or /247 enable to keep Rin in voice.',
  },
];

const FAQ_ITEMS = [
  {
    q: `${BOT_NAME} is stuck or not playing audio in my voice channel. What should I do?`,
    a: `Run ${DEFAULT_PREFIX}forcefix (or /forcefix) while inside your voice channel. It safely destroys stale voice state, reconnects, and clears stage suppression automatically.`,
  },
  {
    q: `How do I customize ${BOT_NAME}’s avatar, banner, or name style for my server?`,
    a: `The server owner can run ${DEFAULT_PREFIX}customize (or /customize) to change Rin’s per-server avatar, banner, bio, display name styling, or sync with the server’s own branding.`,
  },
  {
    q: `Why are prefix commands not responding in a specific channel?`,
    a: `Check if that channel was added to the ignored channels list using ${DEFAULT_PREFIX}ignore list. You can also mention @${BOT_NAME} or use /slash commands.`,
  },
  {
    q: `What permissions are needed for giveaways and server configuration?`,
    a: 'Giveaway commands (/gstart, /gend, /greroll) and /ignore require Manage Channels. /setprefix, .react, and .respond require Manage Server. The .container builder requires Administrator.',
  },
];

export function SupportPage({ theme, botProfile, onNavigate }: SupportPageProps) {
  const isLight = theme === 'light';
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [avatarSrc, setAvatarSrc] = useState(botProfile.avatar);

  useEffect(() => {
    setAvatarSrc(botProfile.avatar || FALLBACK_BOT_AVATAR);
  }, [botProfile.avatar]);

  const handleCopySupport = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_URL);
      setCopiedInvite(true);
      window.setTimeout(() => setCopiedInvite(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section className="wrap relative z-20 py-14 sm:py-20" data-testid="page-support">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mono eyebrow mb-3 inline-flex items-center gap-2 text-rose-400">
            <LifeBuoy size={12} /> SUPPORT & SETUP
          </p>
          <h1 className="editorial-heading text-4xl font-extrabold leading-[1.03] sm:text-6xl">
            Need help with <span className="hero-neon-text">{BOT_NAME}?</span>
          </h1>
          <p className={`mt-4 max-w-2xl text-[15px] leading-7 ${isLight ? 'text-[#4b4770]' : 'text-[#b8bbe0]'}`}>
            Join our official Discord Support Server for fast help from the team, bug reports, setup guidance, and bot announcements.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('team')}
            className="btn-outline !text-[13px]"
          >
            <Users size={14} /> Meet the Team
          </button>
          <button
            type="button"
            onClick={() => onNavigate('commands')}
            className="btn-outline !text-[13px]"
          >
            <Terminal size={14} /> Command List
          </button>
        </div>
      </div>

      {/* Primary CTA Cards */}
      <div className="mb-10 grid gap-5 lg:grid-cols-2">
        {/* Support Server Card */}
        <div
          className="team-card-support rounded-[28px] border p-6 sm:p-8"
          data-testid="card-support-server"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="grid h-13 w-13 place-items-center rounded-2xl border border-rose-400/45 bg-rose-500/20 text-rose-300">
              <LifeBuoy size={24} />
            </span>
            <span className="rounded-full border border-rose-400/40 bg-rose-500/15 px-3 py-1 mono text-[9px] font-bold text-rose-300">
              OFFICIAL DISCORD
            </span>
          </div>
          <h2 className="mt-6 text-2xl font-extrabold tracking-[-.03em]">Join Support Server</h2>
          <p className={`mt-2 text-sm leading-6 ${isLight ? 'text-[#4b4770]' : 'text-white/75'}`}>
            Get direct assistance from our Support Team and Developers, share feature ideas, and stay updated on {BOT_NAME} releases.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="link-support-page-discord"
              className="btn-primary !bg-gradient-to-r !from-rose-500 !to-orange-500 !text-[13px]"
            >
              Open Support Server <ExternalLink size={14} />
            </a>
            <button
              type="button"
              onClick={() => void handleCopySupport()}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-bold transition active:scale-95 ${
                isLight
                  ? 'border-rose-300 bg-white text-rose-900 hover:bg-rose-50'
                  : 'border-rose-400/35 bg-white/[0.06] text-rose-100 hover:bg-rose-500/20'
              }`}
            >
              {copiedInvite ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              {copiedInvite ? 'Link Copied' : 'Copy Invite Link'}
            </button>
          </div>
        </div>

        {/* Invite Bot Card (no Client ID exposed) */}
        <div
          className="team-card-owner rounded-[28px] border p-6 sm:p-8"
          data-testid="card-invite-bot"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={avatarSrc}
                alt={BOT_NAME}
                onError={() => setAvatarSrc(FALLBACK_BOT_AVATAR)}
                className="brand-avatar h-13 w-13 rounded-full object-cover"
              />
              <div>
                <p className={`mono text-[9px] ${isLight ? 'text-amber-700' : 'text-amber-300'}`}>
                  {BOT_NAME.toUpperCase()} MUSIC
                </p>
                <p className="text-xs font-bold">
                  Prefix <code className="code-mono">{DEFAULT_PREFIX}</code> · {TOTAL_SLASH_COMMANDS}/{TOTAL_PUBLIC_COMMANDS} Slash Commands
                </p>
              </div>
            </div>
            <span className="rounded-full border border-amber-400/45 bg-amber-400/15 px-3 py-1 mono text-[9px] font-bold text-amber-300">
              INVITE {BOT_NAME.toUpperCase()}
            </span>
          </div>
          <h2 className="mt-6 text-2xl font-extrabold tracking-[-.03em]">Bring {BOT_NAME} to Your Server</h2>
          <p className={`mt-2 text-sm leading-6 ${isLight ? 'text-[#4b4770]' : 'text-white/75'}`}>
            Authorize {BOT_NAME} with voice, embed, and slash command permissions to start listening together in seconds.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={INVITE_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="link-support-page-invite"
              className="btn-gold !text-[13px]"
            >
              Add {BOT_NAME} to Discord <ArrowRight size={14} />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('features')}
              className="btn-outline !text-[13px]"
            >
              <Sparkles size={14} /> Explore Features
            </button>
          </div>
        </div>
      </div>

      {/* Quick Setup Guide */}
      <div className="mb-10">
        <div className="mb-5 flex items-center gap-2">
          <Wrench size={16} className="text-cyan-400" />
          <h2 className="text-xl font-extrabold">Quick Setup Checklist</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SETUP_STEPS.map((item) => (
            <div key={item.step} className="feature-card p-5">
              <span className="mono text-[11px] font-bold text-amber-400">STEP {item.step}</span>
              <h3 className="mt-2 text-base font-extrabold">{item.title}</h3>
              <p className={`mt-2 text-xs leading-6 ${isLight ? 'text-[#4b4770]' : 'text-white/70'}`}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="glass-panel p-6 sm:p-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-extrabold">
            <HelpCircle size={18} className="text-purple-400" />
            Troubleshooting & FAQ
          </h2>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
            <Sparkles size={13} /> Quick Answers
          </span>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition ${
                  isLight
                    ? 'border-purple-200 bg-white/90'
                    : 'border-white/10 bg-black/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold"
                >
                  <span className="flex items-center gap-2.5">
                    <Radio size={14} className="shrink-0 text-purple-400" />
                    <span>{item.q}</span>
                  </span>
                  {open ? <ChevronUp size={16} className="shrink-0" /> : <ChevronDown size={16} className="shrink-0" />}
                </button>
                {open && (
                  <div
                    className={`border-t px-5 py-3.5 text-[13px] leading-6 ${
                      isLight ? 'border-purple-100 text-[#4b4770]' : 'border-white/10 text-white/75'
                    }`}
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
