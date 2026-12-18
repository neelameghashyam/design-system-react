import { Toggle as RadixToggle } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import type { IconSource, Size } from '../../internal/types';
import { renderIcon } from '../Icon/Icon';

export interface ToggleProps extends ComponentProps<typeof RadixToggle.Root> {
  icon?: IconSource;
  size?: Size;
}

/**
 * A button that stays pressed, such as "Bold" in an editor. Use `pressed` and
 * `onPressedChange`, or `defaultPressed`. An icon-only toggle needs an `aria-label`.
 */
export function Toggle({ icon, size = 'md', className, children, ...props }: ToggleProps) {
  return (
    <RadixToggle.Root className={cx('cu-toggle', `cu-toggle--${size}`, className)} {...props}>
      {renderIcon(icon, 'md')}
      {children}
    </RadixToggle.Root>
  );
}
