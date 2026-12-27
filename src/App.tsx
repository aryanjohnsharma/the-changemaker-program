import { useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';
import { ChangemakerPage } from './pages/ChangemakerPage';

function normalizePath(pathname: string): '/' | '/changemaker' {
  const cleaned = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (cleaned === '/changemaker') return '/changemaker';
  return '/';
}

export function App() {
  const [route, setRoute] = useState<'/' | '/changemaker'>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title =
      route === '/changemaker'
        ? 'The Changemaker Program — Almas Virani'
        : 'Almas Virani';
  }, [route]);

  const navigate = (path: string) => {
    const nextRoute = normalizePath(path);
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (route === '/changemaker') {
    return <ChangemakerPage onNavigate={navigate} />;
  }

  return <HomePage onNavigate={navigate} />;
}

export default App;
