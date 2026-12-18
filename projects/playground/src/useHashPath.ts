import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

/** The page from the address, such as `/atoms` for `#/atoms`. No router needed. */
export function useHashPath(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1) || '/',
    () => '/'
  );
}
