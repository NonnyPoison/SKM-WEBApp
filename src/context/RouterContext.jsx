import { createContext, useContext, useEffect, useState } from 'react';

const RouterContext = createContext(null);

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

function stripBase(pathname) {
  if (BASE && pathname.startsWith(BASE)) {
    const rest = pathname.slice(BASE.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname || '/';
}

function withBase(to) {
  const clean = to.startsWith('/') ? to : `/${to}`;
  return BASE ? `${BASE}${clean}` : clean;
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => stripBase(window.location.pathname || '/'));

  useEffect(() => {
    const onPop = () => setPath(stripBase(window.location.pathname || '/'));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to) => {
    if (to === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', withBase(to));
    setPath(to);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}

export function RouteLink({ to, className, style, children, onClick, ...rest }) {
  const { navigate } = useRouter();
  return (
    <a
      href={withBase(to)}
      className={className}
      style={style}
      onClick={(e) => {
        e.preventDefault();
        if (onClick) onClick(e);
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
