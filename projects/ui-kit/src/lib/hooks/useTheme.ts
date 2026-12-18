import { useCallback, useSyncExternalStore } from 'react';
import type { Theme } from '../provider/context';

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

/**
 * The current theme, and a function that switches it. Follows `data-theme` on `<html>`,
 * however it changes.
 */
export function useTheme(): [theme: Theme, setTheme: (theme: Theme) => void] {
  const theme = useSyncExternalStore(subscribe, read, (): Theme => 'light');
  const setTheme = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
  }, []);
  return [theme, setTheme];
}
