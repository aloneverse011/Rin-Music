import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, LifeBuoy, Sparkles } from 'lucide-react';
import { BOT_NAME, FALLBACK_BOT_AVATAR, INVITE_URL, SUPPORT_URL } from '../data/botMeta';
import { AppRoute, getPathForRoute } from '../router';
import { ThemeMode } from './AmbientCanvas';

interface FooterProps {
  theme: ThemeMode;
  botAvatar: string;
  onNavigate: (route: AppRoute) => void;
}

const FOOTER_ROUTES: Array<{ route: AppRoute; label: string }> = [
  { route: 'home', label: 'Home' },
  { route: 'features', label: 'Features' },
  { route: 'commands', label: 'Commands' },
  { route: 'team', label: 'Team' },
  { route: 'support', label: 'Support' },
];

export function Footer({ theme, botAvatar, onNavigate }: FooterProps) {
  const isLight = theme === 'light';
  const [avatarSrc, setAvatarSrc] = useState(botAvatar);

  useEffect(() => {
    setAvatarSrc(botAvatar || FALLBACK_BOT_AVATAR);
  }, [botAvatar]);

  return (
    <footer
      className={`relative z-20 mt-auto border-t py-12 ${
        isLight
          ? 'border-purple-200/80 bg-white/60 text-[#16142b]'
          : 'border-purple-400/20 bg-[#080717]/80 text-[#f5f3ff]'
      }`}
    >
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3.5">
            <img
              src={avatarSrc}
              alt={`${BOT_NAME} avatar`}
              onError={() => setAvatarSrc(FALLBACK_BOT_AVATAR)}
              className="brand-avatar h-11 w-11 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-[-.04em]">{BOT_NAME}</span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                    isLight
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-amber-400/35 bg-amber-400/15 text-amber-300'
                  }`}
                >
                  <Sparkles size={10} /> Discord Music
                </span>
              </div>
              <p className={`mt-1 max-w-md text-[13px] ${isLight ? 'text-[#4b4770]' : 'text-white/65'}`}>
                Shared voice channel listening, 13 real-time audio filters, synced lyrics, Last.fm artist radio, and community tools.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={INVITE_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="link-invite-footer"
              className="btn-primary !px-4 !py-2.5 !text-[12px]"
            >
              Add {BOT_NAME}
              <ArrowRight size={13} />
            </a>
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="link-support-footer"
              className="btn-outline !px-4 !py-2.5 !text-[12px]"
            >
              <LifeBuoy size={13} />
              Support Server
              <ExternalLink size={11} />
            </a>
          </div>
        </div>

        <div
          className={`mt-8 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between ${
            isLight ? 'border-purple-200/80' : 'border-purple-400/15'
          }`}
        >
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold" aria-label="Footer navigation">
            {FOOTER_ROUTES.map((item) => (
              <a
                key={item.route}
                href={getPathForRoute(item.route)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className={`transition hover:underline ${
                  isLight ? 'text-[#4b4770] hover:text-purple-700' : 'text-purple-200/75 hover:text-amber-300'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noreferrer"
            data-testid="link-footer-powered"
            className={`footer-powered-link group inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 sm:self-auto ${
              isLight
                ? 'border-purple-300 bg-gradient-to-r from-purple-50 to-amber-50 text-purple-950'
                : 'border-purple-400/35 bg-gradient-to-r from-[#19143d] to-[#231247] text-purple-100'
            }`}
          >
            <span className="mono text-[10px] font-extrabold tracking-[.14em]">
              POWERED BY SILENT ERA
            </span>
            <ArrowRight size={12} className="text-amber-400 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
