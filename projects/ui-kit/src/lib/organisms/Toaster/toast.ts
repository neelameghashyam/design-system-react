import { useSyncExternalStore } from 'react';
import type { IconSource, Status } from '../../internal/types';
import { warn } from '../../internal/warn';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: Status;
  icon?: IconSource;
  /** Milliseconds on screen, or `Infinity`. Errors stay until closed, others 5 seconds. */
  duration?: number;
  action?: ToastAction;
}

export interface Toast extends ToastOptions {
  id: number;
  /** Goes up with each update, which shows and announces the toast again. */
  version: number;
}

// Toasts only come from what people do in a browser, so one list for the page is safe:
// a server never adds any.
let toasts: Toast[] = [];
let toasters = 0;
let lastId = 0;
const listeners = new Set<() => void>();
const empty: Toast[] = [];

function set(next: Toast[]) {
  toasts = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The toasts to show, for `<Toaster />`. */
export function useToasts(): Toast[] {
  return useSyncExternalStore(
    subscribe,
    () => toasts,
    () => empty
  );
}

/** Counts the Toasters on the page, to warn when there is none. */
export function registerToaster() {
  toasters++;
  return () => {
    toasters--;
  };
}

/** Shows a short message. The app needs one `<Toaster />`. Returns its id. */
function add(options: ToastOptions): number {
  const id = ++lastId;
  set([...toasts, { ...options, id, version: 0 }]);
  // Not right away: the Toaster may mount after the component that adds the toast.
  setTimeout(() => {
    if (!toasters) warn('useToast', 'nothing is shown without a `<Toaster />` in the app.');
  });
  return id;
}

/** Changes a toast, such as from "Saving…" to "Saved". Does nothing once it has closed. */
function update(id: number, options: Partial<ToastOptions>) {
  set(toasts.map((toast) => (toast.id === id ? { ...toast, ...options, version: toast.version + 1 } : toast)));
}

/** Closes one toast, or all of them. */
function remove(id?: number) {
  set(id === undefined ? [] : toasts.filter((toast) => toast.id !== id));
}

/** Adds, updates and closes toasts from anywhere, also outside components. */
export const toast = { add, update, remove };

/**
 * Shows short messages:
 *
 *     const toast = useToast();
 *     toast.add({ title: 'Saved', variant: 'success' });
 */
export function useToast() {
  return toast;
}
