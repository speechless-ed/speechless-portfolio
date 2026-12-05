import { useEffect, useState } from 'react';

// Tiny hash router: "#/admin" shows the editor, everything else is the portfolio.
// Section links such as "#about" stay on the portfolio.
function readRoute() {
  return window.location.hash.startsWith('#/admin') ? 'admin' : 'site';
}

export function useHashRoute() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
