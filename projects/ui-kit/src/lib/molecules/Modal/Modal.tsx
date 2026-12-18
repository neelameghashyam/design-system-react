import { DialogBase, type DialogProps } from '../../internal/DialogBase';
import type { Size } from '../../internal/types';

export interface ModalProps extends DialogProps {
  size?: Size | 'full';
}

/** A dialog in the middle of the page that blocks the rest until it closes. */
export function Modal({ size = 'md', ...props }: ModalProps) {
  return <DialogBase base="cu-modal" modifiers={[`cu-modal--${size}`]} {...props} />;
}

export type { DialogProps };
