import { useEffect, useRef, useState } from 'react';

/** Fetches results for what was typed. A newer call aborts the one before it. */
export type Loader<T> = (search: string, signal: AbortSignal) => Promise<T>;

const DEBOUNCE = 250;

/**
 * Results of a loader for a search, while `enabled`. Calls wait until typing pauses, and
 * results of an older search never replace newer ones.
 */
export function useRemote<T>(loader: Loader<T> | undefined, enabled: boolean, search: string) {
  const [state, setState] = useState<{ results: T | undefined; fetching: boolean; failed: boolean }>({ results: undefined, fetching: false, failed: false });
  const latest = useRef(loader);
  useEffect(() => {
    latest.current = loader;
  });
  const active = !!loader && enabled;

  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setState((previous) => ({ ...previous, fetching: true, failed: false }));
      latest.current?.(search, controller.signal).then(
        (results) => !controller.signal.aborted && setState({ results, fetching: false, failed: false }),
        () => !controller.signal.aborted && setState({ results: undefined, fetching: false, failed: true })
      );
    }, DEBOUNCE);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [active, search]);

  return state;
}
