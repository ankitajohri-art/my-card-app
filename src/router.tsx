import { useEffect, useState, type AnchorHTMLAttributes } from 'react';

/**
 * Minimal hash router. Routes are plain `#name` fragments (e.g. `#credit`),
 * which work on any static host, including GitHub Pages subpaths and
 * sandboxed embeds that don't allow `#/path` or pushState routing.
 */
export type Route = 'journey' | 'advisor' | 'credit' | 'fulfilment';

const ROUTES: Route[] = ['journey', 'advisor', 'credit', 'fulfilment'];

function parse(hash: string): Route {
  const name = hash.replace(/^#\/?/, '');
  return (ROUTES as string[]).includes(name) ? (name as Route) : 'journey';
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));
  useEffect(() => {
    const onChange = () => {
      setRoute(parse(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export function href(route: Route) {
  return route === 'journey' ? '#' : `#${route}`;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: Route };

export function Link({ to, ...rest }: LinkProps) {
  return <a href={href(to)} {...rest} />;
}

/** Link that gets the `active` class and aria-current when its route is showing. */
export function NavLink({ to, className, ...rest }: LinkProps) {
  const active = useRoute() === to;
  return (
    <a
      href={href(to)}
      className={[className, active ? 'active' : ''].filter(Boolean).join(' ') || undefined}
      aria-current={active ? 'page' : undefined}
      {...rest}
    />
  );
}
