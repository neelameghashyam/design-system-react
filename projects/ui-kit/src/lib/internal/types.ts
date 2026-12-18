import type { ComponentType, ReactElement, SVGProps } from 'react';

export type Size = 'sm' | 'md' | 'lg';

/** Which side of its trigger a floating panel opens on. It flips when there is no room. */
export type Side = 'top' | 'right' | 'bottom' | 'left';
export type Align = 'start' | 'center' | 'end';

/** What a message is about. */
export type Status = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

/** Props the kit passes to an icon component. lucide-react icons accept them all. */
export type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };

/** An icon: a component such as lucide-react's `Mail`, or an element such as `<Mail />`. */
export type IconSource = ComponentType<IconProps> | ReactElement;
