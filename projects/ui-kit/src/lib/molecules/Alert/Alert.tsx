import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import type { IconSource, Status } from '../../internal/types';

const ICONS: Record<Status, IconSource> = { neutral: Info, info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleAlert };

export interface AlertProps extends Omit<ComponentProps<'div'>, 'title'> {
  variant?: Status;
  title?: ReactNode;
  description?: ReactNode;
  /** Replaces the icon of the variant. Pass `false` for none. */
  icon?: IconSource | false;
  /** Shows a close button that calls `onClose`. */
  onClose?: () => void;
  closeLabel?: string;
  /** Buttons or links under the text. */
  actions?: ReactNode;
}

/** A message in the page, such as a warning above a form. Only errors interrupt screen readers. */
export function Alert({ variant = 'info', title, description, icon, onClose, closeLabel, actions, className, children, ...props }: AlertProps) {
  const text = useText({ closeLabel }, { closeLabel: 'close' });
  const shown = icon === false ? null : (icon ?? ICONS[variant]);
  const body = children ?? description;
  return (
    <div role={variant === 'danger' ? 'alert' : undefined} className={cx('cu-alert', `cu-alert--${variant}`, className)} {...props}>
      {shown && <Icon icon={shown} className="cu-alert__icon" />}
      <div className="cu-alert__content">
        {title && <p className="cu-alert__title">{title}</p>}
        {body && <div className="cu-alert__description">{body}</div>}
        {actions && <div className="cu-alert__actions">{actions}</div>}
      </div>
      {onClose && (
        <button type="button" className="cu-alert__close" aria-label={text.closeLabel} onClick={onClose}>
          <Icon icon={X} size="sm" />
        </button>
      )}
    </div>
  );
}
