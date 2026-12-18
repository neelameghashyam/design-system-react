import { AlertDialog } from 'radix-ui';
import { useRef, type ReactNode } from 'react';
import { Button } from '../../atoms/Button/Button';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** For actions that can't be undone. Focus then starts on Cancel. */
  danger?: boolean;
  /** Keeps the dialog open and blocks both buttons while the app works. */
  loading?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  children?: ReactNode;
  className?: string;
}

/** Asks a yes or no question before an action. See also `useConfirm`. */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
  children,
  className,
}: ConfirmDialogProps) {
  const text = useText({ confirmLabel, cancelLabel }, { confirmLabel: 'confirm', cancelLabel: 'cancel' });
  const cancelButton = useRef<HTMLButtonElement>(null);
  const confirmButton = useRef<HTMLButtonElement>(null);

  const cancel = () => {
    if (loading) return;
    onCancel?.();
    onOpenChange?.(false);
  };

  return (
    <AlertDialog.Root open={open} onOpenChange={(next) => !next && cancel()}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="cu-modal-overlay cu-dialog-overlay">
          <AlertDialog.Content
            className={cx('cu-modal', 'cu-modal--sm', className)}
            onOpenAutoFocus={(event) => {
              // A dialog has to start somewhere, and here the safest button is best.
              event.preventDefault();
              (danger ? cancelButton : confirmButton).current?.focus();
            }}
            onEscapeKeyDown={(event) => loading && event.preventDefault()}
            {...(description ? {} : { 'aria-describedby': undefined })}
          >
            <header className="cu-modal__header cu-dialog__header">
              <div>
                <AlertDialog.Title>{title}</AlertDialog.Title>
                {description && <AlertDialog.Description className="cu-dialog__description">{description}</AlertDialog.Description>}
              </div>
            </header>
            {children && <div className="cu-modal__body cu-dialog__body">{children}</div>}
            <footer className="cu-modal__footer cu-dialog__footer">
              <Button ref={cancelButton} variant="ghost" disabled={loading} onClick={cancel}>
                {text.cancelLabel}
              </Button>
              <Button ref={confirmButton} variant={danger ? 'danger' : 'primary'} loading={loading} onClick={onConfirm}>
                {text.confirmLabel}
              </Button>
            </footer>
          </AlertDialog.Content>
        </AlertDialog.Overlay>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
