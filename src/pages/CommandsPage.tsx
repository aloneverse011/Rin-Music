import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Gift,
  Heart,
  Info,
  Lock,
  Mic,
  Music2,
  Search,
  Settings,
  Slash,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';
import { ThemeMode } from '../components/AmbientCanvas';
import { AUDIO_FILTERS, BOT_NAME, DEFAULT_PREFIX } from '../data/botMeta';
import {
  BotCommand,
  CATEGORY_COUNTS,
  COMMAND_CATEGORIES,
  CommandCategory,
  PUBLIC_COMMANDS,
  TOTAL_PUBLIC_COMMANDS,
  TOTAL_SLASH_COMMANDS,
} from '../data/commands';

interface CommandsPageProps {
  theme: ThemeMode;
}

const CATEGORY_ICONS: Record<CommandCategory, typeof Music2> = {
  Config: Settings,
  Favourite: Heart,
  Filters: SlidersHorizontal,
  Giveaway: Gift,
  Information: Info,
  Music: Music2,
  Utility: Wrench,
};

const CATEGORY_STYLES: Record<
  CommandCategory,
  {
    badgeDark: string;
    badgeLight: string;
    cardIdleDark: string;
    cardActiveDark: string;
    cardActiveLight: string;
    iconBoxDark: string;
    iconBoxLight: string;
  }
> = {
  Music: {
    badgeDark: 'border-purple-400/35 bg-purple-500/15 text-purple-200',
    badgeLight: 'border-purple-200 bg-purple-50 text-purple-800',
    cardIdleDark: 'border-purple-400/20 bg-gradient-to-br from-[#171336]/90 to-[#0e0c22]/95 hover:border-purple-400/50',
    cardActiveDark: 'border-purple-400 bg-gradient-to-br from-purple-600/25 via-indigo-600/20 to-[#110e2b] shadow-[0_0_32px_rgba(168,85,247,0.3)]',
    cardActiveLight: 'border-purple-600 bg-gradient-to-br from-purple-50 to-indigo-50 shadow-md',
    iconBoxDark: 'border-purple-400/45 bg-purple-500/20 text-purple-200',
    iconBoxLight: 'border-purple-200 bg-purple-100 text-purple-800',
  },
  Filters: {
    badgeDark: 'border-amber-400/40 bg-amber-400/15 text-amber-300',
    badgeLight: 'border-amber-300 bg-amber-50 text-amber-800',
    cardIdleDark: 'border-amber-400/20 bg-gradient-to-br from-[#231910]/90 to-[#120e1e]/95 hover:border-amber-400/55',
    cardActiveDark: 'border-amber-400 bg-gradient-to-br from-amber-500/22 via-purple-600/15 to-[#141022] shadow-[0_0_32px_rgba(251,191,36,0.28)]',
    cardActiveLight: 'border-amber-500 bg-gradient-to-br from-amber-50 to-orange-50 shadow-md',
    iconBoxDark: 'border-amber-400/45 bg-amber-400/20 text-amber-300',
    iconBoxLight: 'border-amber-300 bg-amber-100 text-amber-900',
  },
  Favourite: {
    badgeDark: 'border-rose-400/40 bg-rose-500/15 text-rose-300',
    badgeLight: 'border-rose-300 bg-rose-50 text-rose-800',
    cardIdleDark: 'border-rose-400/20 bg-gradient-to-br from-[#241122]/90 to-[#110d22]/95 hover:border-rose-400/50',
    cardActiveDark: 'border-rose-400 bg-gradient-to-br from-rose-500/22 via-purple-600/18 to-[#140d24] shadow-[0_0_32px_rgba(244,63,94,0.28)]',
    cardActiveLight: 'border-rose-500 bg-gradient-to-br from-rose-50 to-pink-50 shadow-md',
    iconBoxDark: 'border-rose-400/45 bg-rose-500/20 text-rose-200',
    iconBoxLight: 'border-rose-200 bg-rose-100 text-rose-800',
  },
  Config: {
    badgeDark: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300',
    badgeLight: 'border-cyan-300 bg-cyan-50 text-cyan-800',
    cardIdleDark: 'border-cyan-400/20 bg-gradient-to-br from-[#0e1e34]/90 to-[#0e0d24]/95 hover:border-cyan-400/50',
    cardActiveDark: 'border-cyan-400 bg-gradient-to-br from-cyan-500/22 via-blue-600/18 to-[#0e1228] shadow-[0_0_32px_rgba(56,189,248,0.28)]',
    cardActiveLight: 'border-cyan-600 bg-gradient-to-br from-cyan-50 to-sky-50 shadow-md',
    iconBoxDark: 'border-cyan-400/45 bg-cyan-500/20 text-cyan-200',
    iconBoxLight: 'border-cyan-200 bg-cyan-100 text-cyan-900',
  },
  Information: {
    badgeDark: 'border-blue-400/40 bg-blue-500/15 text-blue-300',
    badgeLight: 'border-blue-300 bg-blue-50 text-blue-800',
    cardIdleDark: 'border-blue-400/20 bg-gradient-to-br from-[#101a38]/90 to-[#0d0c24]/95 hover:border-blue-400/50',
    cardActiveDark: 'border-blue-400 bg-gradient-to-br from-blue-500/24 via-indigo-600/18 to-[#0e1129] shadow-[0_0_32px_rgba(59,130,246,0.28)]',
    cardActiveLight: 'border-blue-600 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md',
    iconBoxDark: 'border-blue-400/45 bg-blue-500/20 text-blue-200',
    iconBoxLight: 'border-blue-200 bg-blue-100 text-blue-900',
  },
  Giveaway: {
    badgeDark: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
    badgeLight: 'border-emerald-300 bg-emerald-50 text-emerald-800',
    cardIdleDark: 'border-emerald-400/20 bg-gradient-to-br from-[#0e2220]/90 to-[#0d0e22]/95 hover:border-emerald-400/50',
    cardActiveDark: 'border-emerald-400 bg-gradient-to-br from-emerald-500/22 via-teal-600/16 to-[#0d1724] shadow-[0_0_32px_rgba(16,185,129,0.28)]',
    cardActiveLight: 'border-emerald-600 bg-gradient-to-br from-emerald-50 to-teal-50 shadow-md',
    iconBoxDark: 'border-emerald-400/45 bg-emerald-500/20 text-emerald-200',
    iconBoxLight: 'border-emerald-200 bg-emerald-100 text-emerald-900',
  },
  Utility: {
    badgeDark: 'border-amber-400/40 bg-amber-400/15 text-amber-200',
    badgeLight: 'border-orange-300 bg-orange-50 text-orange-800',
    cardIdleDark: 'border-indigo-400/20 bg-gradient-to-br from-[#191538]/90 to-[#0e0c22]/95 hover:border-amber-400/50',
    cardActiveDark: 'border-amber-400/80 bg-gradient-to-br from-amber-500/18 via-indigo-600/20 to-[#110f2a] shadow-[0_0_32px_rgba(251,191,36,0.24)]',
    cardActiveLight: 'border-orange-500 bg-gradient-to-br from-amber-50 to-orange-50 shadow-md',
    iconBoxDark: 'border-amber-400/45 bg-amber-500/15 text-amber-200',
    iconBoxLight: 'border-orange-200 bg-orange-100 text-orange-900',
  },
};

export function CommandsPage({ theme }: CommandsPageProps) {
  const isLight = theme === 'light';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | CommandCategory>('All');
  const [onlySlash, setOnlySlash] = useState(false);
  const [onlyVoice, setOnlyVoice] = useState(false);
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredCommands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PUBLIC_COMMANDS.filter((cmd) => {
      if (selectedCategory !== 'All' && cmd.category !== selectedCategory) return false;
      if (onlySlash && !cmd.hasSlash) return false;
      if (onlyVoice && !cmd.requirements.some((r) => r.includes('Voice'))) return false;
      if (!q) return true;
      return (
        cmd.name.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q) ||
        cmd.prefixUsage.toLowerCase().includes(q) ||
        cmd.aliases.some((a) => a.toLowerCase().includes(q)) ||
        cmd.examples.some((ex) => ex.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory, onlySlash, onlyVoice]);

  const toggleExpand = (name: string) => {
    setExpandedMap((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 1700);
    } catch {
      // Clipboard unavailable
    }
  };

  const formatCommandUsage = (cmd: BotCommand) => `${DEFAULT_PREFIX}${cmd.prefixUsage}`;

  return (
    <section className="wrap relative z-20 py-12 sm:py-16" data-testid="page-commands">
      {/* 1. Clean Commands Heading (no top statistics card) */}
      <div className="mb-8">
        <p className="mono eyebrow mb-3 inline-flex items-center gap-2">
          <Terminal size={12} className="text-amber-400" /> PUBLIC COMMAND DIRECTORY
        </p>
        <h1 className="editorial-heading text-4xl font-extrabold leading-[1.04] sm:text-6xl">
          {BOT_NAME} <span className="hero-neon-text">Commands</span>
        </h1>
        <p className={`mt-3 max-w-2xl text-[15px] leading-7 ${isLight ? 'text-[#4b4770]' : 'text-[#b8bbe0]'}`}>
          Browse all <span className="font-bold" data-testid="text-total-command-count">{TOTAL_PUBLIC_COMMANDS}</span> public commands across 7 categories. Use default prefix{' '}
          <code className="code-mono rounded bg-purple-500/20 px-1.5 py-0.5 font-bold">{DEFAULT_PREFIX}</code>, mention{' '}
          <code className="code-mono rounded bg-purple-500/20 px-1.5 py-0.5 font-bold">@{BOT_NAME}</code>, or invoke{' '}
          <code className="code-mono rounded bg-cyan-500/20 px-1.5 py-0.5 font-bold">/slash</code> across {TOTAL_SLASH_COMMANDS} commands.
        </p>
      </div>

      {/* 2. Search Bar Immediately Below Heading + 3. Category Filters */}
      <div
        className={`glass-panel mb-8 overflow-hidden p-4 sm:p-5 ${
          isLight
            ? 'border-purple-200/90 shadow-md'
            : 'border-purple-400/30 bg-gradient-to-br from-[#16133a]/90 via-[#110f2a]/95 to-[#151232]/90 shadow-[0_18px_50px_rgba(12,8,38,0.5)]'
        }`}
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${
                isLight ? 'text-purple-600' : 'text-amber-300'
              }`}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${TOTAL_PUBLIC_COMMANDS} commands by name, alias, usage, or description...`}
              aria-label="Search public commands"
              data-testid="input-command-search"
              className={`w-full rounded-xl border py-3.5 pl-11 pr-10 text-sm font-medium outline-none transition focus:ring-2 focus:ring-purple-500 ${
                isLight
                  ? 'border-purple-200 bg-white text-[#16142b] placeholder:text-[#6f6a91]'
                  : 'border-purple-400/35 bg-black/40 text-white placeholder:text-white/45 focus:border-amber-400/60'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 opacity-70 hover:opacity-100"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlySlash((prev) => !prev)}
              data-testid="filter-slash-only"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-3 text-xs font-bold transition active:scale-95 ${
                onlySlash
                  ? isLight
                    ? 'border-cyan-600 bg-cyan-50 text-cyan-800'
                    : 'border-cyan-400 bg-cyan-500/25 text-cyan-200 shadow-[0_0_18px_rgba(56,189,248,0.22)]'
                  : isLight
                  ? 'border-purple-200 bg-white text-[#4b4770] hover:bg-purple-50'
                  : 'border-white/15 bg-white/[0.04] text-white/75 hover:bg-white/[0.09]'
              }`}
            >
              <Slash size={13} /> Slash Ready
            </button>

            <button
              type="button"
              onClick={() => setOnlyVoice((prev) => !prev)}
              data-testid="filter-voice-only"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-3 text-xs font-bold transition active:scale-95 ${
                onlyVoice
                  ? isLight
                    ? 'border-purple-600 bg-purple-50 text-purple-800'
                    : 'border-purple-400 bg-purple-500/25 text-purple-200 shadow-[0_0_18px_rgba(168,85,247,0.25)]'
                  : isLight
                  ? 'border-purple-200 bg-white text-[#4b4770] hover:bg-purple-50'
                  : 'border-white/15 bg-white/[0.04] text-white/75 hover:bg-white/[0.09]'
              }`}
            >
              <Mic size={13} /> Voice Channel
            </button>
          </div>
        </div>

        {/* Category Filter Pills + Match Count */}
        <div
          className={`mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5 ${
            isLight ? 'border-purple-100' : 'border-white/10'
          }`}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', ...COMMAND_CATEGORIES.map((c) => c.id)] as const).map((cat) => {
              const active = selectedCategory === cat;
              const count = cat === 'All' ? TOTAL_PUBLIC_COMMANDS : CATEGORY_COUNTS[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-bold transition-all duration-200 active:scale-95 ${
                    active
                      ? isLight
                        ? 'border-purple-600 bg-purple-600 text-white shadow-sm'
                        : 'border-amber-400/70 bg-gradient-to-r from-amber-400/25 to-purple-500/25 text-amber-200 shadow-[0_0_18px_rgba(251,191,36,0.2)]'
                      : isLight
                      ? 'border-purple-200 bg-white text-[#4b4770] hover:bg-purple-50'
                      : 'border-white/10 bg-white/[0.04] text-white/75 hover:border-purple-400/40 hover:bg-white/10'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <p className={`mono text-[10px] ${isLight ? 'text-[#5b5680]' : 'text-amber-300/80'}`} data-testid="text-filtered-count">
            SHOWING {filteredCommands.length} OF {TOTAL_PUBLIC_COMMANDS} COMMANDS
          </p>
        </div>
      </div>

      {/* 4. Premium Command Category Cards */}
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="mono text-[11px] font-bold tracking-[.12em]">CATEGORIES</h2>
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                isLight
                  ? 'border-purple-200 bg-white text-purple-700 hover:bg-purple-50'
                  : 'border-purple-400/30 bg-white/[0.06] text-purple-200 hover:bg-purple-500/20'
              }`}
            >
              <X size={12} /> Show All ({TOTAL_PUBLIC_COMMANDS})
            </button>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {COMMAND_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const style = CATEGORY_STYLES[cat.id];
            const isSelected = selectedCategory === cat.id;
            const count = CATEGORY_COUNTS[cat.id];

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory((prev) => (prev === cat.id ? 'All' : cat.id))}
                data-testid={`card-category-${cat.id.toLowerCase()}`}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-1 active:scale-[0.98] ${
                  isSelected
                    ? isLight
                      ? style.cardActiveLight
                      : style.cardActiveDark
                    : isLight
                    ? 'border-purple-200/80 bg-white/95 hover:border-purple-400 hover:shadow-md'
                    : style.cardIdleDark
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl border transition-transform duration-200 group-hover:scale-110 ${
                      isLight ? style.iconBoxLight : style.iconBoxDark
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-extrabold ${
                      isLight ? style.badgeLight : style.badgeDark
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-[14px] font-extrabold tracking-[-.02em]">{cat.title}</p>
                  <p
                    className={`mt-1 line-clamp-2 text-[11px] leading-4 ${
                      isLight ? 'text-[#5b5680]' : 'text-white/60'
                    }`}
                  >
                    {cat.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters Highlight Banner when Filters category selected */}
      {selectedCategory === 'Filters' && (
        <div
          className={`mb-8 rounded-2xl border p-5 ${
            isLight
              ? 'border-amber-300 bg-amber-50/90 text-amber-950'
              : 'border-amber-400/35 bg-gradient-to-r from-amber-500/12 via-purple-500/10 to-blue-500/10 text-amber-100'
          }`}
        >
          <p className="flex items-center gap-2 text-sm font-extrabold">
            <Sparkles size={15} className="text-amber-400" />
            13 Sound Filters Available Inside <code className="code-mono">{DEFAULT_PREFIX}filter</code> /{' '}
            <code className="code-mono">/filter</code>
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {AUDIO_FILTERS.map((f) => (
              <span
                key={f.id}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                  isLight
                    ? 'border-amber-300 bg-white text-amber-900'
                    : 'border-amber-400/30 bg-black/30 text-amber-200'
                }`}
              >
                {f.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 5. Actual Public Command Listings */}
      {filteredCommands.length === 0 ? (
        <div className="glass-panel p-12 text-center">
          <p className="text-lg font-extrabold">No matching public commands found</p>
          <p className={`mt-2 text-sm ${isLight ? 'text-[#4b4770]' : 'text-white/65'}`}>
            Try clearing your search filter or switching back to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setOnlySlash(false);
              setOnlyVoice(false);
            }}
            className="btn-primary mt-5 !text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredCommands.map((cmd) => {
            const catStyle = CATEGORY_STYLES[cmd.category];
            const CatIcon = CATEGORY_ICONS[cmd.category];
            const isExpanded = Boolean(expandedMap[cmd.name]);
            const usageStr = formatCommandUsage(cmd);
            const copyId = `cmd-${cmd.name}`;

            return (
              <article
                key={cmd.name}
                data-testid={`card-command-${cmd.name}`}
                className={`group rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                  isLight
                    ? 'border-purple-200/90 bg-white/95 shadow-sm hover:border-purple-400 hover:shadow-md'
                    : 'border-purple-400/20 bg-gradient-to-br from-[#151233]/92 to-[#0e0c22]/96 hover:border-purple-400/55 hover:shadow-[0_14px_36px_rgba(88,28,135,0.22)]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="code-mono text-lg font-bold tracking-tight">
                        {DEFAULT_PREFIX}
                        {cmd.name}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                          isLight ? catStyle.badgeLight : catStyle.badgeDark
                        }`}
                      >
                        <CatIcon size={10} />
                        {cmd.category}
                      </span>
                      {cmd.hasSlash ? (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                            isLight
                              ? 'border-cyan-300 bg-cyan-50 text-cyan-800'
                              : 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300'
                          }`}
                        >
                          /{cmd.name}
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                            isLight
                              ? 'border-slate-200 bg-slate-100 text-slate-700'
                              : 'border-white/15 bg-white/[0.05] text-white/60'
                          }`}
                        >
                          Prefix only
                        </span>
                      )}
                    </div>

                    <p className={`mt-2 text-[13.5px] leading-6 ${isLight ? 'text-[#4b4770]' : 'text-white/75'}`}>
                      {cmd.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleCopyText(copyId, usageStr)}
                      aria-label={`Copy ${usageStr}`}
                      data-testid={`button-copy-cmd-${cmd.name}`}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-bold transition active:scale-95 ${
                        isLight
                          ? 'border-purple-200 bg-purple-50 text-purple-900 hover:bg-purple-100'
                          : 'border-purple-400/30 bg-white/[0.06] text-purple-100 hover:border-amber-400/50 hover:bg-purple-500/20'
                      }`}
                    >
                      {copiedKey === copyId ? (
                        <>
                          <Check size={12} className="text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          Copy
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleExpand(cmd.name)}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Hide' : 'Show'} details for ${cmd.name}`}
                      data-testid={`button-expand-cmd-${cmd.name}`}
                      className={`grid h-8 w-8 cursor-pointer place-items-center rounded-xl border transition active:scale-95 ${
                        isLight
                          ? 'border-purple-200 bg-white text-[#16142b] hover:bg-purple-50'
                          : 'border-white/15 bg-white/[0.05] text-white/80 hover:bg-white/10'
                      }`}
                    >
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>
                  </div>
                </div>

                {/* Quick Usage Row */}
                <div
                  className={`mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 ${
                    isLight ? 'border-purple-100 bg-purple-50/60' : 'border-white/10 bg-black/30'
                  }`}
                >
                  <code className={`code-mono text-[12px] font-semibold ${isLight ? 'text-purple-900' : 'text-amber-300'}`}>
                    {usageStr}
                  </code>
                  {cmd.aliases.length > 0 && (
                    <span className={`text-[11px] ${isLight ? 'text-[#5b5680]' : 'text-white/55'}`}>
                      Aliases: {cmd.aliases.slice(0, 3).join(', ')}
                      {cmd.aliases.length > 3 ? ` +${cmd.aliases.length - 3}` : ''}
                    </span>
                  )}
                </div>

                {/* Expandable Details */}
                {isExpanded && (
                  <div
                    className={`mt-4 space-y-3 border-t pt-4 text-[12.5px] ${
                      isLight ? 'border-purple-100 text-[#3c3861]' : 'border-white/10 text-white/80'
                    }`}
                  >
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div>
                        <p className="mono mb-1 text-[9px] text-purple-400">PREFIX USAGE</p>
                        <code
                          className={`code-mono block rounded-lg px-2.5 py-1.5 text-[12px] ${
                            isLight ? 'bg-purple-100/80 text-purple-950' : 'bg-black/30 text-purple-100'
                          }`}
                        >
                          {DEFAULT_PREFIX}
                          {cmd.prefixUsage}
                        </code>
                      </div>
                      <div>
                        <p className="mono mb-1 text-[9px] text-cyan-400">SLASH COMMAND</p>
                        <code
                          className={`code-mono block rounded-lg px-2.5 py-1.5 text-[12px] ${
                            isLight ? 'bg-cyan-50 text-cyan-950' : 'bg-black/30 text-cyan-100'
                          }`}
                        >
                          {cmd.slashUsage || 'Prefix command only'}
                        </code>
                      </div>
                    </div>

                    {cmd.aliases.length > 0 && (
                      <div>
                        <p className="mono mb-1.5 text-[9px] text-amber-400">ALL ALIASES</p>
                        <div className="flex flex-wrap gap-1.5">
                          {cmd.aliases.map((alias) => (
                            <span
                              key={alias}
                              className={`code-mono rounded-md border px-2 py-0.5 text-[11px] ${
                                isLight
                                  ? 'border-purple-200 bg-purple-50 text-purple-900'
                                  : 'border-white/10 bg-white/[0.06] text-purple-200'
                              }`}
                            >
                              {DEFAULT_PREFIX}
                              {alias}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {cmd.examples.length > 0 && (
                      <div>
                        <p className="mono mb-1.5 text-[9px] text-emerald-400">EXAMPLES</p>
                        <div className="flex flex-wrap gap-2">
                          {cmd.examples.map((example) => {
                            const formatted = `${DEFAULT_PREFIX}${example}`;
                            const exKey = `${cmd.name}-ex-${example}`;
                            return (
                              <button
                                key={example}
                                type="button"
                                onClick={() => void handleCopyText(exKey, formatted)}
                                className={`code-mono inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] transition hover:border-emerald-400 ${
                                  isLight
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                    : 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
                                }`}
                              >
                                <span>{formatted}</span>
                                {copiedKey === exKey ? <Check size={11} /> : <Copy size={11} className="opacity-70" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {cmd.options && cmd.options.length > 0 && (
                      <div>
                        <p className="mono mb-1.5 text-[9px] text-fuchsia-400">OPTIONS & CHOICES</p>
                        <div className="space-y-1.5">
                          {cmd.options.map((opt) => (
                            <div
                              key={opt.name}
                              className={`rounded-xl border p-2.5 ${
                                isLight ? 'border-purple-100 bg-purple-50/50' : 'border-white/10 bg-black/25'
                              }`}
                            >
                              <div className="flex flex-wrap items-center gap-2">
                                <code className="code-mono font-bold text-amber-400">{opt.name}</code>
                                <span className="text-[11px] opacity-75">{opt.description}</span>
                                {opt.required && (
                                  <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[9px] font-bold text-rose-400">
                                    REQUIRED
                                  </span>
                                )}
                              </div>
                              {opt.choices && opt.choices.length > 0 && (
                                <div className="mt-1.5 flex flex-wrap gap-1">
                                  {opt.choices.map((choice) => (
                                    <span
                                      key={choice}
                                      className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                                        isLight ? 'bg-white text-purple-900' : 'bg-white/10 text-white/85'
                                      }`}
                                    >
                                      {choice}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {(cmd.requirements.length > 0 || cmd.cooldown) && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {cmd.requirements.map((req) => (
                          <span
                            key={req}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                              isLight
                                ? 'border-purple-200 bg-purple-50 text-purple-800'
                                : 'border-purple-400/25 bg-purple-500/15 text-purple-200'
                            }`}
                          >
                            <Lock size={10} /> {req}
                          </span>
                        ))}
                        {cmd.cooldown && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                              isLight
                                ? 'border-slate-200 bg-slate-100 text-slate-700'
                                : 'border-white/15 bg-white/[0.06] text-white/75'
                            }`}
                          >
                            <Clock size={10} /> {cmd.cooldown}s cooldown
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
