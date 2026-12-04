import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Home as HomeIcon,
  LifeBuoy,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import { BOT_NAME, FALLBACK_BOT_AVATAR, INVITE_URL, SUPPORT_URL } from '../data/botMeta';
import { TOTAL_PUBLIC_COMMANDS } from '../data/commands';
import { AppRoute, getPathForRoute } from '../router';
import { ThemeMode } from './AmbientCanvas';

interface NavbarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  botAvatar: string;
  botSynced: boolean;
}

const NAV_LINKS: Array<{
  route: AppRoute;
  label: string;
  icon: typeof HomeIcon;
  badge?: string;
}> = [
  { route: 'home', label: 'Home', icon: HomeIcon },
  { route: 'features', label: 'Features', icon: Sparkles },
  { route: 'commands', label: 'Commands', icon: Terminal, badge: String(TOTAL_PUBLIC_COMMANDS) },
  { route: 'team', label: 'Team', icon: Users },
  { route: 'support', label: 'Support', icon: LifeBuoy },
];

export function Navbar({
  route,
  onNavigate,
  theme,
  onToggleTheme,
  botAvatar,
  botSynced,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pulsingRoute, setPulsingRoute] = useState<AppRoute | null>(null);
  const [avatarSrc, setAvatarSrc] = useState(botAvatar);
  const isLight = theme === 'light';

  useEffect(() => {
    setAvatarSrc(botAvatar || FALLBACK_BOT_AVATAR);
  }, [botAvatar]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, target: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setPulsingRoute(target);
    window.setTimeout(() => setPulsingRoute(null), 380);
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className={`gh-header ${scrolled ? 'gh-header-scrolled' : ''}`}>
      <div className="wrap">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href={getPathForRoute('home')}
            onClick={(e) => handleNavClick(e, 'home')}
            data-testid="link-home"
            className={`group flex shrink-0 items-center gap-2.5 rounded-xl px-1.5 py-1 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97] ${
              isLight ? 'text-[#16142b]' : 'text-[#f5f3ff]'
            }`}
          >
            <span className="relative">
              <img
                src={avatarSrc}
                alt={`${BOT_NAME} avatar`}
                onError={() => setAvatarSrc(FALLBACK_BOT_AVATAR)}
                className="brand-avatar h-9 w-9 rounded-full object-cover transition duration-300 group-hover:rotate-3"
              />
              {botSynced && (
                <span
                  title="Current Discord profile synced"
                  className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#080717] bg-emerald-400"
                />
              )}
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[17px] font-extrabold tracking-[-.04em]">{BOT_NAME}</span>
              <span className={`mono mt-0.5 text-[8px] ${isLight ? 'text-purple-700/75' : 'text-amber-300/80'}`}>
                MUSIC BOT
              </span>
            </span>
          </a>

          {/* Desktop GitHub-inspired Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map(({ route: itemRoute, label, icon: Icon, badge }) => {
              const isActive = route === itemRoute;
              const isPulsing = pulsingRoute === itemRoute;
              return (
                <a
                  key={itemRoute}
                  href={getPathForRoute(itemRoute)}
                  onClick={(e) => handleNavClick(e, itemRoute)}
                  data-active={isActive ? 'true' : 'false'}
                  data-testid={`link-nav-${itemRoute}`}
                  className={`gh-nav-item group ${isPulsing ? 'nav-click-pulse' : ''}`}
                >
                  <Icon
                    size={14}
                    className={`transition-transform duration-200 group-hover:scale-110 ${
                      isActive
                        ? isLight
                          ? 'text-purple-700'
                          : 'text-amber-300'
                        : isLight
                        ? 'text-purple-600/70'
                        : 'text-purple-300/75'
                    }`}
                  />
                  <span>{label}</span>
                  {badge && (
                    <span
                      className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                        isActive
                          ? isLight
                            ? 'bg-purple-600 text-white'
                            : 'bg-amber-400/20 text-amber-300'
                          : isLight
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-white/10 text-purple-200/85'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? 'Switch to Dark mode' : 'Switch to Light mode'}
              data-testid="button-theme-toggle"
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-[12px] font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                isLight
                  ? 'border-purple-200 bg-white text-[#1e1b4b] hover:border-purple-400 hover:bg-purple-50'
                  : 'border-purple-400/30 bg-white/[0.05] text-[#f5f3ff] hover:border-purple-400/60 hover:bg-purple-500/20'
              }`}
            >
              <span
                className={`grid h-5 w-5 place-items-center rounded-full ${
                  isLight ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-400/20 text-amber-300'
                }`}
              >
                {isLight ? <Moon size={12} /> : <Sun size={12} />}
              </span>
              <span>{isLight ? 'Dark' : 'Light'}</span>
            </button>

            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="link-support-nav"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-[12px] font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                isLight
                  ? 'border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100'
                  : 'border-rose-400/35 bg-rose-500/15 text-rose-200 hover:border-rose-400/65 hover:bg-rose-500/25'
              }`}
            >
              <LifeBuoy size={13} />
              <span>Support Server</span>
            </a>

            <a
              href={INVITE_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="link-invite-nav"
              className="btn-primary !rounded-xl !px-4 !py-2 !text-[12px]"
            >
              <span>Add {BOT_NAME}</span>
              <ArrowRight size={13} />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? 'Switch to Dark mode' : 'Switch to Light mode'}
              data-testid="button-theme-toggle-mobile"
              className={`grid h-9 w-9 cursor-pointer place-items-center rounded-xl border transition active:scale-90 ${
                isLight
                  ? 'border-purple-200 bg-white text-indigo-600'
                  : 'border-purple-400/35 bg-purple-500/15 text-amber-300'
              }`}
            >
              {isLight ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              data-testid="button-mobile-menu"
              className={`grid h-9 w-9 cursor-pointer place-items-center rounded-xl border transition active:scale-90 ${
                isLight
                  ? 'border-purple-200 bg-white text-[#16142b]'
                  : 'border-purple-400/30 bg-white/[0.06] text-[#f5f3ff]'
              }`}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className={`mobile-drawer-enter mb-4 rounded-2xl border p-3 shadow-2xl lg:hidden ${
              isLight
                ? 'border-purple-200 bg-white/95 text-[#16142b]'
                : 'border-purple-400/30 bg-[#0d0b24]/95 text-[#f5f3ff]'
            }`}
          >
            <div className="grid gap-1">
              {NAV_LINKS.map(({ route: itemRoute, label, icon: Icon, badge }) => {
                const isActive = route === itemRoute;
                return (
                  <a
                    key={itemRoute}
                    href={getPathForRoute(itemRoute)}
                    onClick={(e) => handleNavClick(e, itemRoute)}
                    data-testid={`link-mobile-${itemRoute}`}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition active:scale-[0.98] ${
                      isActive
                        ? isLight
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-purple-500/25 text-white'
                        : isLight
                        ? 'hover:bg-purple-50'
                        : 'hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={16} className={isActive ? (isLight ? 'text-purple-700' : 'text-amber-300') : 'opacity-75'} />
                      <span>{label}</span>
                    </span>
                    {badge && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          isLight ? 'bg-purple-200/80 text-purple-800' : 'bg-amber-400/20 text-amber-300'
                        }`}
                      >
                        {badge}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 border-t pt-3 sm:grid-cols-2">
              <a
                href={SUPPORT_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                data-testid="link-support-mobile"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition active:scale-95 ${
                  isLight
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : 'border-rose-400/40 bg-rose-500/15 text-rose-200'
                }`}
              >
                <LifeBuoy size={15} />
                Support Server
              </a>
              <a
                href={INVITE_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                data-testid="link-invite-mobile"
                className="btn-primary !rounded-xl !py-2.5 !text-sm"
              >
                Add {BOT_NAME}
                <ArrowRight size={15} />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
