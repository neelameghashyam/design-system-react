import { User } from 'lucide-react';
import { Avatar as RadixAvatar } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import type { IconSource, Size } from '../../internal/types';
import { Icon } from '../Icon/Icon';

export interface AvatarProps extends ComponentProps<'span'> {
  name?: string;
  src?: string;
  /** Defaults to `name`. Pass an empty string when the name is shown next to it. */
  alt?: string;
  /** Shown when there is no image and no name. */
  icon?: IconSource;
  size?: Size | 'xl';
}

/** The first letters of the first and last word. */
export function initials(name = ''): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return letters.map((word) => [...word!][0]!.toUpperCase()).join('');
}

/** A person's picture, or their initials while it loads or when it fails. */
export function Avatar({ name, src, alt, icon = User, size = 'md', className, ...props }: AvatarProps) {
  const label = alt ?? name;
  const letters = initials(name);
  return (
    <RadixAvatar.Root className={cx('cu-avatar', `cu-avatar--${size}`, className)} {...props}>
      {src && <RadixAvatar.Image src={src} alt={label ?? ''} />}
      <RadixAvatar.Fallback
        className="cu-avatar__fallback"
        role={label ? 'img' : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        delayMs={src ? 300 : undefined}
      >
        {letters || <Icon icon={icon} size={size === 'sm' ? 'sm' : 'md'} />}
      </RadixAvatar.Fallback>
    </RadixAvatar.Root>
  );
}
