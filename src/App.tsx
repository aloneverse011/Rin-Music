import { useCallback, useEffect, useRef, useState } from 'react';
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
  { role: 'Owner', id: '1432748732339720306', username: null, globalName: null, avatar: null, banner: null, status: 'failed', synced: false, live: false },
  { role: 'Owner', id: '1419921126234259517', username: null, globalName: null, avatar: null, banner: null, status: 'failed', synced: false, live: false },
  { role: 'Developer', id: '1430876821645295738', username: null, globalName: null, avatar: null, banner: null, status: 'failed', synced: false, live: false },
  { role: 'Developer', id: '1541178412926902326', username: null, globalName: null, avatar: null, banner: null, status: 'failed', synced: false, live: false },
  { role: 'Developer', id: '1555011996909305868', username: null, globalName: null, avatar: null, banner: null, status: 'failed', synced: false, live: false },
  { role: 'Support Team', id: '1465666051886026803', username: null, globalName: null, avatar: null, banner: null, status: 'failed', synced: false, live: false },
  { role: 'Support Team', id: '1390378063425962156', username: null, globalName: null, avatar: null, banner: null, status: 'failed', synced: false, live: false },
];

const INITIAL_BOT_PROFILE: BotProfile = {
  name: BOT_NAME,
  username: null,
  globalName: null,
  discriminator: null,
  avatar: FALLBACK_BOT_AVATAR,
  fallbackAvatar: FALLBACK_BOT_AVATAR,
  banner: null,
  accentColor: null,
  status: 'failed',
  synced: false,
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
  const [teamLoading, setTeamLoading] = useState(true);
  const [teamSyncedAt, setTeamSyncedAt] = useState<string | null>(null);
  const [teamSyncMessage, setTeamSyncMessage] = useState<string | null>(null);

  const botInFlightRef = useRef<Promise<void> | null>(null);
  const teamInFlightRef = useRef<Promise<void> | null>(null);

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
    if (botInFlightRef.current) {
      return botInFlightRef.current;
    }

    const requestPromise = (async () => {
      try {
        const res = await fetch(
          `/api/bot-profile${forceRefresh ? '?refresh=1' : ''}`,
          { cache: 'no-store' }
        );
        if (!res.ok) return;
        const data = (await res.json()) as BotProfile;
        if (!data || typeof data !== 'object') return;

        const isFetched = data.status === 'fetched' && Boolean(data.synced ?? data.live ?? true);
        setBotProfile((prev) => {
          const prevFetched = prev.status === 'fetched' && Boolean(prev.synced ?? prev.live);
          if (!isFetched && prevFetched) {
            return prev;
          }
          return {
            ...data,
            name: BOT_NAME,
            avatar: data.avatar || FALLBACK_BOT_AVATAR,
            synced: isFetched,
            live: isFetched,
          };
        });

        if (isFetched && data.avatar) {
          const favicon = document.querySelector('link[rel="icon"]');
          if (favicon) {
            favicon.setAttribute('href', data.avatar);
          }
        }
      } catch {
        // Keep current/fallback bot profile on network error
      } finally {
        botInFlightRef.current = null;
      }
    })();

    botInFlightRef.current = requestPromise;
    return requestPromise;
  }, []);

  const fetchTeam = useCallback(async (forceRefresh = false) => {
    if (teamInFlightRef.current) {
      return teamInFlightRef.current;
    }

    const requestPromise = (async () => {
      setTeamLoading(true);
      if (forceRefresh) {
        setTeamSyncMessage('Refreshing Discord profiles...');
      }

      try {
        const res = await fetch(`/api/team${forceRefresh ? '?refresh=1' : ''}`, {
          cache: 'no-store',
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || !Array.isArray(data.members) || data.members.length === 0) {
          setTeamSyncMessage('Profile sync failed. Keeping available card data.');
          return;
        }

        const incomingMembers = data.members as TeamMember[];
        setTeamMembers((prevMembers) => {
          const prevMap = new Map(prevMembers.map((member) => [member.id, member]));
          return incomingMembers.map((incoming) => {
            const incomingSynced =
              incoming.status === 'fetched' && Boolean(incoming.synced ?? incoming.live ?? true);
            const normalizedIncoming: TeamMember = {
              ...incoming,
              synced: incomingSynced,
              live: incomingSynced,
            };
            const prevMember = prevMap.get(incoming.id);
            const prevSynced =
              Boolean(prevMember) &&
              prevMember!.status === 'fetched' &&
              Boolean(prevMember!.synced ?? prevMember!.live);
            if (!incomingSynced && prevSynced) {
              return prevMember!;
            }
            return normalizedIncoming;
          });
        });

        const synced = incomingMembers.filter(
          (m) => m.status === 'fetched' && Boolean(m.synced ?? m.live ?? true)
        ).length;
        setTeamSyncedAt(data.fetchedAt || new Date().toISOString());

        if (synced === incomingMembers.length) {
          setTeamSyncMessage(forceRefresh ? `${synced}/${incomingMembers.length} profiles refreshed.` : null);
        } else if (synced > 0) {
          setTeamSyncMessage(`${synced}/${incomingMembers.length} profiles synced; some lookups returned fallback cards.`);
        } else {
          setTeamSyncMessage('Discord profile provider did not return user data (0/7 synced).');
        }
      } catch {
        setTeamSyncMessage('Unable to reach /api/team endpoint.');
      } finally {
        setTeamLoading(false);
        teamInFlightRef.current = null;
      }
    })();

    teamInFlightRef.current = requestPromise;
    return requestPromise;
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
            teamSyncMessage={teamSyncMessage}
            onRefreshTeam={() => {
              void fetchBotProfile(true);
              void fetchTeam(true);
            }}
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
