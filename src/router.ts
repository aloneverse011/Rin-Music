import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | 'home'
  | 'features'
  | 'commands'
  | 'team'
  | 'support';

const ROUTE_PATHS: Record<AppRoute, string> = {
  home: '/',
  features: '/features',
  commands: '/commands',
  team: '/team',
  support: '/support',
};

export function resolveRouteFromPath(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (normalized === '/' || normalized === '/home') return 'home';
  if (normalized === '/features') return 'features';
  if (normalized === '/commands' || normalized === '/cmds') return 'commands';
  if (normalized === '/team') return 'team';
  if (normalized === '/support') return 'support';
  return 'home';
}

export function getPathForRoute(route: AppRoute): string {
  return ROUTE_PATHS[route];
}

export function useAppRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [transitionId, setTransitionId] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromPath(window.location.pathname);
      setRoute(next);
      setTransitionId((n) => n + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target: AppRoute) => {
    const targetPath = getPathForRoute(target);
    const currentNormalized = window.location.pathname.replace(/\/+$/, '') || '/';

    setIsTransitioning(true);
    window.setTimeout(() => setIsTransitioning(false), 480);

    if (currentNormalized !== targetPath) {
      window.history.pushState({ route: target }, '', targetPath);
    }

    setRoute(target);
    setTransitionId((n) => n + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { route, navigate, transitionId, isTransitioning };
}
