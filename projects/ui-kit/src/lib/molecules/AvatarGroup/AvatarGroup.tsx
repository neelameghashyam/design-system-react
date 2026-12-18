import type { ComponentProps } from 'react';
import { Avatar } from '../../atoms/Avatar/Avatar';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import type { Size } from '../../internal/types';

export interface AvatarGroupPerson {
  name: string;
  src?: string;
}

export interface AvatarGroupProps extends ComponentProps<'ul'> {
  people: AvatarGroupPerson[];
  /** How many to show before "+3". */
  max?: number;
  size?: Size;
  moreLabel?: (count: number) => string;
}

/** Overlapping avatars of a few people, and how many more there are. */
export function AvatarGroup({ people, max = 4, size = 'md', moreLabel, className, ...props }: AvatarGroupProps) {
  const text = useText({ moreLabel }, { moreLabel: 'moreAvatars' });
  const shown = people.slice(0, max);
  const more = people.length - shown.length;
  return (
    <ul className={cx('cu-avatar-group', `cu-avatar-group--${size}`, className)} {...props}>
      {shown.map((person, index) => (
        <li key={index}>
          <Avatar name={person.name} src={person.src} size={size} />
        </li>
      ))}
      {more > 0 && (
        <li>
          <span className="cu-avatar-group__more" role="img" aria-label={text.moreLabel(more)}>
            +{more}
          </span>
        </li>
      )}
    </ul>
  );
}
