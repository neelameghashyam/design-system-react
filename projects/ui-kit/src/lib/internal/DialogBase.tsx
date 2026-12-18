import { X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useRef, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { Icon } from '../atoms/Icon/Icon';
import { VisuallyHidden } from '../atoms/VisuallyHidden/VisuallyHidden';
import { useControllableState } from '../hooks/useControllableState';
import { useText } from '../provider/context';
import { cx } from './cx';

export interface DialogProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  /** Use with `onOpenChange`, or leave out and pass a `trigger`. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The element that opens the dialog, such as a Button. */
  trigger?: ReactElement;
  title?: ReactNode;
  description?: ReactNode;
  /** Allows closing with Escape, the backdrop and the close button. */
  dismissible?: boolean;
  closeLabel?: string;
  /** Actions at the bottom. A function gets `close`. */
  footer?: ReactNode | ((close: () => void) => ReactNode);
  /** The content. A function gets `close`. */
  children?: ReactNode | ((close: () => void) => ReactNode);
}

interface DialogBaseProps extends DialogProps {
  /** Block class, such as `cu-modal`. */
  base: string;
  modifiers: string[];
}

/** Modal and Drawer: a Radix dialog with the kit's header, body and footer. */
export function DialogBase({
  base,
  modifiers,
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  title,
  description,
  dismissible = true,
  closeLabel,
  footer,
  children,
  className,
  ...props
}: DialogBaseProps) {
  const [isOpen, setOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  const text = useText({ closeLabel }, { closeLabel: 'close' });
  const pressedBackdrop = useRef(false);
  const close = () => setOpen(false);
  const label = props['aria-label'];

  return (
    <Dialog.Root open={isOpen} onOpenChange={(next) => (next || dismissible) && setOpen(next)}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        {/* The backdrop closes the dialog only when a press both starts and ends on it. */}
        <Dialog.Overlay
          className={cx(`${base}-overlay`, 'cu-dialog-overlay')}
          onPointerDown={(event) => (pressedBackdrop.current = event.target === event.currentTarget)}
          onClick={(event) => {
            if (dismissible && pressedBackdrop.current && event.target === event.currentTarget) close();
          }}
        >
          <Dialog.Content
            className={cx(base, ...modifiers, className)}
            onEscapeKeyDown={(event) => !dismissible && event.preventDefault()}
            onInteractOutside={(event) => event.preventDefault()}
            {...(description ? {} : { 'aria-describedby': props['aria-describedby'] })}
            {...props}
          >
            {(title || dismissible) && (
              <header className={cx(`${base}__header`, 'cu-dialog__header')}>
                {title && (
                  <div>
                    <Dialog.Title>{title}</Dialog.Title>
                    {description && <Dialog.Description className="cu-dialog__description">{description}</Dialog.Description>}
                  </div>
                )}
                {dismissible && (
                  <Dialog.Close className={cx('cu-control__button', 'cu-dialog__close', `${base}__close`)} aria-label={text.closeLabel}>
                    <Icon icon={X} />
                  </Dialog.Close>
                )}
              </header>
            )}
            {!title && (
              <VisuallyHidden>
                <Dialog.Title>{label}</Dialog.Title>
              </VisuallyHidden>
            )}
            {children != null && (
              <div className={cx(`${base}__body`, 'cu-dialog__body')}>{typeof children === 'function' ? children(close) : children}</div>
            )}
            {footer != null && (
              <footer className={cx(`${base}__footer`, 'cu-dialog__footer')}>{typeof footer === 'function' ? footer(close) : footer}</footer>
            )}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
