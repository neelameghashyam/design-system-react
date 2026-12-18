import { Menu } from 'lucide-react';
import { useEffect, useId, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { SkipLink } from '../../internal/SkipLink';
import { Drawer } from '../../molecules/Drawer/Drawer';

export interface DashboardLayoutProps {
  /** Usually a Header. */
  header?: ReactNode;
  /** Usually a Sidebar. Moves into a menu on small screens, where a function gets `true`. */
  sidebar?: ReactNode | ((inMenu: boolean) => ReactNode);
  /** Extra information next to the content, and below it on small screens. */
  aside?: ReactNode;
  footer?: ReactNode;
  skipLabel?: string;
  /** Names the menu that holds the sidebar on small screens. */
  menuLabel?: string;
  className?: string;
  children?: ReactNode;
}

/** An app with a header, a sidebar and the page, which collapses to a menu on small screens. */
export function DashboardLayout({ header, sidebar, aside, footer, skipLabel, menuLabel, className, children }: DashboardLayoutProps) {
  const text = useText({ skipLabel, menuLabel }, { skipLabel: 'skipToContent', menuLabel: 'menu' });
  const mainId = useId();
  const [open, setOpen] = useState(false);
  const renderSidebar = (inMenu: boolean) => (typeof sidebar === 'function' ? sidebar(inMenu) : sidebar);

  // The sidebar fills the window below the header, whatever height that has.
  const top = useRef<HTMLDivElement>(null);
  const [topHeight, setTopHeight] = useState(0);
  useEffect(() => {
    const element = top.current;
    if (!element || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => setTopHeight(element.offsetHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  /** The menu has done its work once a link is followed. */
  const closeOnLink = (event: MouseEvent) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  };

  return (
    <div className={cx('cu-dashboard', className)} style={{ '--cu-dashboard-top': `${topHeight}px` } as CSSProperties}>
      <SkipLink target={mainId} label={text.skipLabel} />
      {(header != null || sidebar != null) && (
        <div ref={top} className={cx('cu-dashboard__top', header == null && 'cu-dashboard__top--menu-only')}>
          {sidebar != null && (
            <button type="button" className="cu-control__button cu-dashboard__menu" aria-label={text.menuLabel} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
              <Icon icon={Menu} />
            </button>
          )}
          {header != null && <div className="cu-dashboard__header">{header}</div>}
        </div>
      )}
      <div className="cu-dashboard__body">
        {sidebar != null && <div className="cu-dashboard__sidebar">{renderSidebar(false)}</div>}
        <div className="cu-dashboard__page">
          <div className="cu-dashboard__content">
            <main id={mainId} className="cu-dashboard__main" tabIndex={-1}>
              {children}
            </main>
            {aside != null && <aside className="cu-dashboard__aside">{aside}</aside>}
          </div>
          {footer}
        </div>
      </div>
      {sidebar != null && (
        <Drawer className="cu-dashboard__drawer" open={open} onOpenChange={setOpen} side="start" size="sm" title={text.menuLabel} onClick={closeOnLink}>
          {renderSidebar(true)}
        </Drawer>
      )}
    </div>
  );
}
