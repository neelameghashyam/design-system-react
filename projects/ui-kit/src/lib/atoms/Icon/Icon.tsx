import { cloneElement, isValidElement, type ReactElement } from 'react';
import { cx } from '../../internal/cx';
import type { IconProps, IconSource, Size } from '../../internal/types';

export interface IconComponentProps {
  /** A component such as lucide-react's `Mail`, or an element such as `<Mail />`. */
  icon: IconSource;
  size?: Size;
  /** Describes the icon to screen readers. Leave out when text next to it says the same. */
  label?: string;
  /** Mirrors the icon on right-to-left pages, for arrows that mean back or forward. */
  flip?: boolean;
  className?: string;
}

/** An icon, sized by the kit's tokens and hidden from screen readers unless it has a label. */
export function Icon({ icon, size = 'md', label, flip, className }: IconComponentProps) {
  const props: IconProps = {
    className: cx('cu-icon', `cu-icon--${size}`, flip && 'cu-icon--flip', className),
    role: label ? 'img' : undefined,
    'aria-label': label,
    'aria-hidden': label ? undefined : true,
    focusable: 'false',
  };
  if (isValidElement(icon)) {
    const element = icon as ReactElement<IconProps>;
    return cloneElement(element, { ...props, className: cx(props.className, element.props.className) });
  }
  const Component = icon;
  return <Component {...props} />;
}

/** Renders an optional icon. For components that take an `icon` prop. */
export function renderIcon(icon: IconSource | undefined | null | false, size: Size = 'sm', className?: string) {
  return icon ? <Icon icon={icon} size={size} className={className} /> : null;
}
