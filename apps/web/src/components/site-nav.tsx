import { cn } from '@repo/ui';
import { Link } from '../routing/link';
import { useNavigation } from '../routing/navigation-context';
import { findRoute, matchRoute } from '../routing/routes';

const NAV_ROUTES = (['home', 'apps', 'articles', 'changelog', 'about'] as const).map(findRoute);

export function SiteNav({
  ariaLabel = 'サイト内',
  className,
  linkClassName,
  onNavigate,
}: {
  ariaLabel?: string;
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
} = {}) {
  const { location } = useNavigation();
  const active = matchRoute(location.pathname);
  const activeId = location.pathname.startsWith('/entry/')
    ? 'articles'
    : location.pathname.startsWith('/products/')
      ? 'apps'
      : active?.id;

  return (
    <nav aria-label={ariaLabel} className={cn('flex shrink-0 gap-1', className)}>
      {NAV_ROUTES.map((route) => {
        const isActive = route.id === activeId;

        return (
          <Link
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'whitespace-nowrap rounded-full px-3 py-1.5 text-sm no-underline transition-colors',
              isActive
                ? 'bg-secondary text-secondary-foreground'
                : 'text-muted-foreground hover:text-foreground',
              linkClassName,
            )}
            key={route.id}
            onClick={onNavigate}
            to={route.id}
          >
            {route.navLabel}
          </Link>
        );
      })}
    </nav>
  );
}
