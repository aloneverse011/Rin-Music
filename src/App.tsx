import { useCallback, useEffect, useState } from 'react';
import { AmbientCanvas, ThemeMode } from './components/AmbientCanvas';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import {
  BOT_NAME,
  BotProfile,
  FALLBACK_BOT_AVATAR,
  TeamMember,
} from './data/botMeta';
import { CommandsPage } from './pages/CommandsPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HomePage } from './pages/HomePage';
import { SupportPage } from './pages/SupportPage';
import { TeamPage } from './pages/TeamPage';
import { AppRoute, useAppRouter } from './router';

const THEME_STORAGE_KEY = 'rin-theme';

const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  { role: 'Owner', id: '1432748732339720306', username: null, globalName: null, avatar: null, banner: null, status: 'failed', live: false },
  { role: 'Owner', id: '1419921126234259517', username: null, globalName: null, avatar: null, banner: null, status: 'failed', live: false },
  { role: 'Developer', id: '1430876821645295738', username: null, globalName: null, avatar: null, banner: null, status: 'failed', live: false },
  { role: 'Developer', id: '1541178412926902326', username: null, globalName: null, avatar: null, banner: null, status: 'failed', live: false },
  { role: 'Developer', id: '1555011996909305868', username: null, globalName: null, avatar: null, banner: null, status: 'failed', live: false },
  { role: 'Support Team', id: '1465666051886026803', username: null, globalName: null, avatar: null, banner: null, status: 'failed', live: false },
  { role: 'Support Team', id: '1390378063425962156', username: null, globalName: null, avatar: null, banner: null, status: 'failed', live: false },
];

const INITIAL_BOT_PROFILE: BotProfile = {
  name: BOT_NAME,
  username: null,
  globalName: null,
  discriminator: null,
  avatar: FALLBACK_BOT_AVATAR,
  fallbackAvatar: FALLBACK_BOT_AVATAR,
  banner: null,
  status: 'failed',
  live: false,
};

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

const ROUTE_TITLES: Record<AppRoute, string> = {
  home: `${BOT_NAME} — Music belongs in the room`,
  features: `${BOT_NAME} — Features`,
  commands: `${BOT_NAME} — Commands`,
  team: `${BOT_NAME} — Team`,
  support: `${BOT_NAME} — Support`,
};

function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const { route, navigate, transitionId, isTransitioning } = useAppRouter();

  const [botProfile, setBotProfile] = useState<BotProfile>(INITIAL_BOT_PROFILE);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(INITIAL_TEAM_MEMBERS);
  const [teamLoading, setTeamLoading] = useState(false);
  const [teamSyncedAt, setTeamSyncedAt] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#f6f4ff' : '#070616');
    }
  }, [theme]);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  const fetchBotProfile = useCallback(async (forceRefresh = false) => {
    try {
      const res = await fetch(`/api/bot-profile${forceRefresh ? '?refresh=1' : ''}`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const data = (await res.json()) as BotProfile;
        if (data) {
          setBotProfile({
            ...data,
            name: BOT_NAME,
            avatar: data.avatar || FALLBACK_BOT_AVATAR,
          });
          if (data.live && data.avatar) {
            const favicon = document.querySelector('link[rel="icon"]');
            if (favicon) {
              favicon.setAttribute('href', data.avatar);
            }
          }
        }
      }
    } catch {
      // Keep fallback avatar
    }
  }, []);

  const fetchTeam = useCallback(async (forceRefresh = false) => {
    setTeamLoading(true);
    try {
      const res = await fetch(`/api/team${forceRefresh ? '?refresh=1' : ''}`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const data = await res.json();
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

  useEffect(() => {
    void fetchBotProfile(false);
    void fetchTeam(false);

    const intervalId = window.setInterval(() => {
      void fetchBotProfile(false);
      void fetchTeam(false);
    }, 5 * 60 * 1000);

    return () => window.clearInterval(intervalId);
  }, [fetchBotProfile, fetchTeam]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="page-shell aurora-canvas">
      <AmbientCanvas theme={theme} />

      {isTransitioning && <div key={`bar-${transitionId}`} className="route-progress-bar" aria-hidden="true" />}

      <Navbar
        route={route}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        botAvatar={botProfile.avatar}
        botSynced={botProfile.live}
      />

      <main key={`${route}-${transitionId}`} className="page-transition-enter relative z-20 flex-1">
        {route === 'home' && (
          <HomePage theme={theme} botProfile={botProfile} onNavigate={navigate} />
        )}
        {route === 'features' && (
          <FeaturesPage theme={theme} onNavigate={navigate} />
        )}
        {route === 'commands' && <CommandsPage theme={theme} />}
        {route === 'team' && (
          <TeamPage
            theme={theme}
            teamMembers={teamMembers}
            teamLoading={teamLoading}
            teamSyncedAt={teamSyncedAt}
            onRefreshTeam={() => void fetchTeam(true)}
          />
        )}
        {route === 'support' && (
          <SupportPage theme={theme} botProfile={botProfile} onNavigate={navigate} />
        )}
      </main>

      <Footer theme={theme} botAvatar={botProfile.avatar} onNavigate={navigate} />
    </div>
  );
}

export default App;
