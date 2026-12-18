import { useCallback, useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { ConfirmDialog } from './ConfirmDialog';

export interface ConfirmOptions {
  title: ReactNode;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** For actions that can't be undone. */
  danger?: boolean;
  /**
   * Work to do before closing. The dialog shows that it's busy meanwhile. When it fails, the
   * dialog closes and `confirm()` rejects with the same error.
   */
  onConfirm?: () => unknown;
}

interface Pending {
  options: ConfirmOptions;
  open: boolean;
  loading: boolean;
}

/**
 * Asks a yes or no question. Render the element it returns, then:
 *
 *     const [confirm, confirmDialog] = useConfirm();
 *     if (await confirm({ title: 'Delete this project?', danger: true })) …
 *
 * Answers `false` when the component that asked goes away.
 */
export function useConfirm(): [(options: ConfirmOptions) => Promise<boolean>, ReactElement | null] {
  const [state, setState] = useState<Pending | null>(null);
  const settle = useRef<{ resolve: (answer: boolean) => void; reject: (error: unknown) => void } | null>(null);

  useEffect(
    () => () => {
      settle.current?.resolve(false);
      settle.current = null;
    },
    []
  );

  const confirm = useCallback(
    (options: ConfirmOptions) =>
      new Promise<boolean>((resolve, reject) => {
        settle.current?.resolve(false);
        settle.current = { resolve, reject };
        setState({ options, open: true, loading: false });
      }),
    []
  );

  const finish = (answer: boolean | { error: unknown }) => {
    const pending = settle.current;
    settle.current = null;
    setState((previous) => previous && { ...previous, open: false, loading: false });
    if (typeof answer === 'boolean') pending?.resolve(answer);
    else pending?.reject(answer.error);
  };

  const accept = async () => {
    const work = state?.options.onConfirm;
    if (!work) return finish(true);
    setState((previous) => previous && { ...previous, loading: true });
    try {
      await work();
      finish(true);
    } catch (error) {
      finish({ error });
    }
  };

  const { onConfirm: _, ...dialog } = state?.options ?? { title: '' };
  const element = state ? <ConfirmDialog {...dialog} open={state.open} loading={state.loading} onConfirm={accept} onCancel={() => finish(false)} /> : null;
  return [confirm, element];
}
