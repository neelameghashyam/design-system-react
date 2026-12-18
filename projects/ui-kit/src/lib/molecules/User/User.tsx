import type { ComponentProps, ReactNode } from 'react';
import { Avatar } from '../../atoms/Avatar/Avatar';
import { Link } from '../../atoms/Link/Link';
import { cx } from '../../internal/cx';
import type { Size } from '../../internal/types';

export interface UserProps extends Omit<ComponentProps<'span'>, 'children'> {
  name: string;
  /** A second line, such as a role or an email address. */
  description?: ReactNode;
  /** Address of a picture. Shows initials without it. */
  avatar?: string;
  size?: Size;
  /** Makes a link of it, to the person's profile for example. */
  href?: string;
}

/** A person's avatar with their name, and a second line under it. */
export function User({ name, description, avatar, size = 'md', href, className, ...props }: UserProps) {
  const content = (
    <>
      <Avatar name={name} alt="" src={avatar} size={size} />
      <span className="cu-user__text">
        <span className="cu-user__name">{name}</span>
        {description && <span className="cu-user__description">{description}</span>}
      </span>
    </>
  );
  if (href !== undefined) {
    return (
      <Link href={href} unstyled className={cx('cu-user', className)}>
        {content}
      </Link>
    );
  }
  return (
    <span className={cx('cu-user', className)} {...props}>
      {content}
    </span>
  );
}
