import { useEffect, useState } from 'react';

const normalizeRoute = (hash) => {
  const route = hash.replace(/^#/, '').trim();
  return route || '/';
};

export function useHashRoute() {
  const [route, setRoute] = useState(() => normalizeRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(normalizeRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute) => {
    const normalized = nextRoute.startsWith('/') ? nextRoute : `/${nextRoute}`;
    if (normalizeRoute(window.location.hash) === normalized) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = normalized;
  };

  return { route, navigate };
}
