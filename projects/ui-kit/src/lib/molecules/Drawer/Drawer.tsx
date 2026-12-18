import { DialogBase, type DialogProps } from '../../internal/DialogBase';
import type { Size } from '../../internal/types';

export interface DrawerProps extends DialogProps {
  /** `start` and `end` follow the reading direction. */
  side?: 'start' | 'end' | 'top' | 'bottom';
  size?: Size | 'full';
}

/** A panel that slides in from an edge of the screen. */
export function Drawer({ side = 'end', size = 'md', ...props }: DrawerProps) {
  return <DialogBase base="cu-drawer" modifiers={[`cu-drawer--${side}`, `cu-drawer--${size}`]} {...props} />;
}
