import { ComponentType, useEffect, useState } from 'react';
import { Check, Copy, RefreshCw, ShieldAlert, Users } from 'lucide-react';
import { RoseGraphic, ThemeMode } from '../components/AmbientCanvas';
import {
  DeveloperGemIcon,
  OwnerCrownIcon,
  SupportShieldIcon,
} from '../components/TeamIcons';
import { BOT_NAME, TeamMember, TeamRole } from '../data/botMeta';

interface TeamPageProps {
  theme: ThemeMode;
  teamMembers: TeamMember[];
  teamLoading: boolean;
  teamSyncedAt: string | null;
  teamSyncMessage: string | null;
  onRefreshTeam: () => void;
}

interface RoleTheme {
  sectionTitle: string;
  sectionSubtitle: string;
  tierLabel: string;
  badgeText: string;
  cardClass: string;
  bannerGradient: string;
  avatarRingClass: string;
  badgeDark: string;
  badgeLight: string;
  roleTextDark: string;
  roleTextLight: string;
  Icon: ComponentType<{ className?: string; size?: number }>;
}

const ROLE_THEMES: Record<TeamRole, RoleTheme> = {
  Owner: {
    sectionTitle: 'Owners',
    sectionSubtitle: 'Visionary leadership and creative direction behind Rin.',
    tierLabel: 'Royal Gold Stewardship',
    badgeText: 'BOT OWNER',
    cardClass: 'team-card-owner',
    bannerGradient: 'bg-gradient-to-r from-[#78350f] via-[#d97706] to-[#f59e0b]',
    avatarRingClass:
      'border-amber-400 bg-amber-400/20 text-amber-400 shadow-[0_0_26px_rgba(251,191,36,0.44)]',
    badgeDark: 'border-amber-400/50 bg-amber-400/15 text-amber-200',
    badgeLight: 'border-amber-400 bg-amber-100 text-amber-900',
    roleTextDark: 'text-amber-300',
    roleTextLight: 'text-amber-700',
    Icon: OwnerCrownIcon,
  },
  Developer: {
    sectionTitle: 'Developers',
    sectionSubtitle: 'Core audio systems, infrastructure engineering and Discord integration.',
    tierLabel: 'Sapphire Engineering',
    badgeText: 'CORE DEVELOPER',
    cardClass: 'team-card-developer',
    bannerGradient: 'bg-gradient-to-r from-[#1e3a8a] via-[#4f46e5] to-[#0ea5e9]',
    avatarRingClass:
      'border-sky-400 bg-indigo-500/20 text-sky-300 shadow-[0_0_26px_rgba(56,189,248,0.42)]',
    badgeDark: 'border-sky-400/45 bg-gradient-to-r from-sky-500/20 to-purple-500/20 text-sky-200',
    badgeLight: 'border-blue-300 bg-blue-100 text-blue-900',
    roleTextDark: 'text-sky-300',
    roleTextLight: 'text-blue-700',
    Icon: DeveloperGemIcon,
  },
  'Support Team': {
    sectionTitle: 'Support Team',
    sectionSubtitle: 'Community care, setup assistance and server moderation.',
    tierLabel: 'Crimson Shield Support',
    badgeText: 'SUPPORT STAFF',
    cardClass: 'team-card-support',
    bannerGradient: 'bg-gradient-to-r from-[#881337] via-[#e11d48] to-[#fb7185]',
    avatarRingClass:
      'border-rose-400 bg-rose-500/20 text-rose-300 shadow-[0_0_26px_rgba(251,113,133,0.4)]',
    badgeDark: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
    badgeLight: 'border-rose-300 bg-rose-100 text-rose-900',
    roleTextDark: 'text-rose-300',
    roleTextLight: 'text-rose-700',
    Icon: SupportShieldIcon,
  },
};

const ROLE_ORDER: TeamRole[] = ['Owner', 'Developer', 'Support Team'];

function TeamMemberCard({
  member,
  theme,
  copiedId,
  onCopyId,
}: {
  member: TeamMember;
  theme: ThemeMode;
  copiedId: string | null;
  onCopyId: (id: string) => void;
}) {
  const isLight = theme === 'light';
  const style = ROLE_THEMES[member.role];
  const RoleSvgIcon = style.Icon;
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [bannerFailed, setBannerFailed] = useState(false);

  useEffect(() => {
    setAvatarFailed(false);
  }, [member.avatar, member.fetchedAt]);

  useEffect(() => {
    setBannerFailed(false);
  }, [member.banner, member.fetchedAt]);

  const isSynced =
    member.status === 'fetched' && Boolean(member.synced ?? member.live ?? true);
  const showAvatar = isSynced && Boolean(member.avatar) && !avatarFailed;
  const showBanner = isSynced && Boolean(member.banner) && !bannerFailed;
  const displayName =
    isSynced && member.globalName
      ? member.globalName
      : isSynced && member.username
      ? member.username
      : `${member.role} Member`;

  return (
    <article
      data-testid={`card-team-${member.id}`}
      className={`hover-lift relative flex flex-col justify-between overflow-hidden rounded-[26px] border shadow-xl ${style.cardClass}`}
    >
      {/* Profile Banner */}
      <div className="relative h-36 w-full overflow-hidden sm:h-40">
        {showBanner ? (
          <img
            src={member.banner!}
            alt={`${displayName} Discord banner`}
            onError={() => setBannerFailed(true)}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div
            className={`relative h-full w-full ${style.bannerGradient}`}
            style={
              isSynced && member.accentColor
                ? {
                    background: `linear-gradient(135deg, ${member.accentColor}, rgba(15, 13, 35, 0.92))`,
                  }
                : undefined
            }
          >
            <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_25%_25%,white_1px,transparent_1px)] [background-size:18px_18px]" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Sync Status Badge (uses Current / Unavailable — never LIVE) */}
        <div className="absolute right-3.5 top-3.5">
          {isSynced ? (
            <span
              data-testid={`status-team-${member.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-950/80 px-2.5 py-1 text-[10px] font-bold text-emerald-300 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Current
            </span>
          ) : (
            <span
              data-testid={`status-team-${member.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/40 bg-slate-900/85 px-2.5 py-1 text-[10px] font-bold text-slate-300 backdrop-blur-md"
            >
              <ShieldAlert size={11} className="text-amber-300" />
              Unavailable
            </span>
          )}
        </div>

        {/* Role Vector Badge */}
        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/50 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
          <RoleSvgIcon size={14} />
          <span>{member.role}</span>
        </span>
      </div>

      {/* Body */}
      <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="-mt-12 flex items-end justify-between gap-3">
            <div
              className={`grid h-18 w-18 shrink-0 place-items-center overflow-hidden rounded-full border-2 ${style.avatarRingClass}`}
            >
              {showAvatar ? (
                <img
                  src={member.avatar!}
                  alt={displayName}
                  onError={() => setAvatarFailed(true)}
                  data-testid={`img-avatar-${member.id}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <RoleSvgIcon size={30} />
              )}
            </div>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 mono text-[9px] font-bold ${
                isLight ? style.badgeLight : style.badgeDark
              }`}
            >
              <RoleSvgIcon size={13} />
              {style.badgeText}
            </span>
          </div>

          <div className="mt-4">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-xl font-extrabold tracking-[-.03em]" data-testid={`name-team-${member.id}`}>
                {displayName}
              </h3>
              <RoleSvgIcon size={17} className="shrink-0" />
            </div>

            <p className={`mt-1 text-xs font-semibold ${isLight ? style.roleTextLight : style.roleTextDark}`}>
              {isSynced && member.username ? (
                <a
                  href={member.profileUrl || `https://discord.com/users/${member.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  @{member.username}
                </a>
              ) : (
                'Profile lookup unavailable — showing fallback card'
              )}
            </p>
          </div>
        </div>

        {/* Discord User ID Box */}
        <div
          className={`mt-5 flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 ${
            isLight
              ? 'border-black/10 bg-white/80'
              : 'border-white/10 bg-black/35'
          }`}
        >
          <div className="min-w-0">
            <p className={`mono text-[8.5px] ${isLight ? 'text-[#5b5680]' : 'text-white/50'}`}>DISCORD USER ID</p>
            <p
              className={`code-mono mt-0.5 truncate text-[13px] font-bold ${
                isLight ? 'text-[#16142b]' : 'text-white/90'
              }`}
              data-testid={`text-discord-id-${member.id}`}
            >
              {member.id}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onCopyId(member.id)}
            data-testid={`button-copy-team-${member.id}`}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-bold transition active:scale-95 ${
              isLight
                ? 'border-black/15 bg-white text-[#16142b] hover:bg-slate-50'
                : 'border-white/15 bg-white/[0.07] text-white hover:bg-white/[0.14]'
            }`}
          >
            {copiedId === member.id ? (
              <>
                <Check size={12} className="text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy size={12} />
                Copy ID
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function TeamPage({
  theme,
  teamMembers,
  teamLoading,
  teamSyncedAt,
  teamSyncMessage,
  onRefreshTeam,
}: TeamPageProps) {
  const isLight = theme === 'light';
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const syncedCount = teamMembers.filter(
    (m) => m.status === 'fetched' && Boolean(m.synced ?? m.live ?? true)
  ).length;

  return (
    <section
      id="team"
      className="wrap relative z-20 overflow-hidden py-14 sm:py-20"
      data-testid="page-team"
    >
      <RoseGraphic
        className={`pointer-events-none absolute -left-12 top-14 h-72 w-56 -rotate-12 ${
          isLight ? 'text-fuchsia-500/12' : 'text-fuchsia-400/12'
        }`}
      />

      {/* Header */}
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mono eyebrow mb-3 inline-flex items-center gap-2">
            <Users size={12} className="text-amber-400" /> DISCORD TEAM REGISTRY
          </p>
          <h1 className="editorial-heading text-4xl font-extrabold leading-[1.03] sm:text-6xl">
            The team behind <span className="hero-neon-text">{BOT_NAME}.</span>
          </h1>
          <p className={`mt-4 max-w-2xl text-[15px] leading-7 ${isLight ? 'text-[#4b4770]' : 'text-[#b8bbe0]'}`}>
            Discord profiles are fetched server-side with automatic refresh, caching and neutral fallbacks across our 2 Owners, 3 Developers, and 2 Support Team members.
          </p>
        </div>

        <div className="glass-panel flex flex-wrap items-center gap-3 p-4">
          <div className="pr-2">
            <p className={`mono text-[9px] ${isLight ? 'text-[#5b5680]' : 'text-purple-200/60'}`}>SYNC STATUS</p>
            <p className="text-sm font-extrabold" data-testid="text-team-sync-summary">
              <span className={syncedCount > 0 ? 'text-emerald-400' : 'text-amber-400'}>
                {syncedCount}/{teamMembers.length} Synced
              </span>
              {teamSyncedAt && (
                <span className={`ml-2 text-xs font-medium ${isLight ? 'text-[#5b5680]' : 'text-white/55'}`}>
                  · {new Date(teamSyncedAt).toLocaleTimeString()}
                </span>
              )}
            </p>
            {teamSyncMessage && (
              <p
                data-testid="text-team-sync-message"
                className={`mt-1 text-[11px] font-medium ${isLight ? 'text-[#4b4770]' : 'text-purple-100/75'}`}
              >
                {teamSyncMessage}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onRefreshTeam}
            disabled={teamLoading}
            data-testid="button-refresh-team"
            className="btn-primary !rounded-xl !px-4 !py-2 !text-xs disabled:opacity-60"
          >
            <RefreshCw size={13} className={teamLoading ? 'animate-spin' : ''} />
            {teamLoading ? 'Syncing Profiles...' : 'Refresh Profiles'}
          </button>
        </div>
      </div>

      {/* Grouped Role Sections */}
      <div className="space-y-14">
        {ROLE_ORDER.map((role) => {
          const membersInRole = teamMembers.filter((m) => m.role === role);
          const roleMeta = ROLE_THEMES[role];
          const RoleSvgIcon = roleMeta.Icon;

          return (
            <div key={role} data-testid={`section-role-${role.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-extrabold ${
                        isLight ? roleMeta.badgeLight : roleMeta.badgeDark
                      }`}
                    >
                      <RoleSvgIcon size={16} />
                      <span>{roleMeta.sectionTitle}</span>
                    </span>
                    <span className={`mono text-[10px] ${isLight ? 'text-[#5b5680]' : 'text-white/55'}`}>
                      {membersInRole.length} MEMBERS
                    </span>
                  </div>
                  <p className={`mt-2 text-sm ${isLight ? 'text-[#4b4770]' : 'text-white/65'}`}>
                    {roleMeta.sectionSubtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold opacity-85">
                  <RoleSvgIcon size={16} />
                  <span>{roleMeta.tierLabel}</span>
                </div>
              </div>

              <div
                className={`grid gap-5 ${
                  membersInRole.length === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
                }`}
              >
                {membersInRole.map((member) => (
                  <TeamMemberCard
                    key={member.id}
                    member={member}
                    theme={theme}
                    copiedId={copiedId}
                    onCopyId={(id) => void handleCopyId(id)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
