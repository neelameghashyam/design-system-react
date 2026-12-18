import { Toast as RadixToast } from 'radix-ui';
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import { useEffect } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Icon, renderIcon } from '../../atoms/Icon/Icon';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import type { IconSource, Status } from '../../internal/types';
import { registerToaster, useToast, useToasts, type Toast } from './toast';

const ICONS: Record<Status, IconSource> = { neutral: Info, info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleAlert };

export interface ToasterProps {
  position?: 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end';
  /** How many to show. The newest win, and older ones come back when there is room. */
  max?: number;
  /** Name of the area for screen readers. F8 moves focus there. */
  label?: string;
  closeLabel?: string;
}

const duration = ({ duration, variant }: Toast) => duration ?? (variant === 'danger' ? Infinity : 5000);

/** Where the toasts of `useToast` show. Put one in the app, next to its routes. */
export function Toaster({ position = 'bottom-end', max = 5, label, closeLabel }: ToasterProps) {
  const text = useText({ label, closeLabel }, { label: 'notifications', closeLabel: 'close' });
  const toasts = useToasts().slice(-max);
  const { remove } = useToast();

  useEffect(() => registerToaster(), []);

  return (
    <RadixToast.Provider label={text.label} swipeDirection={position.endsWith('start') ? 'left' : 'right'}>
      {toasts.map((toast) => (
        <RadixToast.Root
          key={`${toast.id}-${toast.version}`}
          className={cx('cu-toast', `cu-toast--${toast.variant ?? 'neutral'}`)}
          type={toast.variant === 'danger' ? 'foreground' : 'background'}
          duration={duration(toast)}
          open
          onOpenChange={(open) => !open && remove(toast.id)}
        >
          {renderIcon(toast.icon ?? ICONS[toast.variant ?? 'neutral'], 'md', 'cu-toast__icon')}
          <div className="cu-toast__content">
            <RadixToast.Title className="cu-toast__title">{toast.title}</RadixToast.Title>
            {toast.description && <RadixToast.Description className="cu-toast__description">{toast.description}</RadixToast.Description>}
            {toast.action && (
              <RadixToast.Action asChild altText={toast.action.label}>
                <Button className="cu-toast__action" variant="link" size="sm" onClick={toast.action.onClick}>
                  {toast.action.label}
                </Button>
              </RadixToast.Action>
            )}
          </div>
          <RadixToast.Close className="cu-control__button" aria-label={text.closeLabel}>
            <Icon icon={X} size="sm" />
          </RadixToast.Close>
        </RadixToast.Root>
      ))}
      <RadixToast.Viewport className={cx('cu-toaster', `cu-toaster--${position}`)} label={`${text.label} ({hotkey})`} />
    </RadixToast.Provider>
  );
}
