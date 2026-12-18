import { useSyncExternalStore, type ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import type { Size } from '../../internal/types';

export interface KbdProps extends ComponentProps<'span'> {
  /** One or more keys. `mod` is ⌘ on a Mac and Ctrl elsewhere. */
  keys?: string | string[];
  size?: Size;
}

const isMac = () => /mac|iphone|ipad/i.test(navigator.userAgent);
const subscribe = () => () => {};

/** Keys to press, such as a keyboard shortcut. */
export function Kbd({ keys = [], size = 'md', className, children, ...props }: KbdProps) {
  const mac = useSyncExternalStore(subscribe, isMac, () => false);
  const shown = (Array.isArray(keys) ? keys : [keys]).map((key) => (key === 'mod' ? (mac ? '⌘' : 'Ctrl') : key));
  const kbd = cx('cu-kbd', `cu-kbd--${size}`);
  return (
    <span className={cx('cu-kbd-group', className)} {...props}>
      {shown.map((key, index) => (
        <kbd key={index} className={kbd}>
          {key}
        </kbd>
      ))}
      {children != null && <kbd className={kbd}>{children}</kbd>}
    </span>
  );
}
