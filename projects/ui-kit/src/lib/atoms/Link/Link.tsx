import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';
import { useLinkComponent, useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

export interface LinkProps extends ComponentProps<'a'> {
  /** Opens in a new tab, and tells screen readers so. */
  external?: boolean;
  /** Read after an external link. Default: the "opens in a new tab" message. */
  externalLabel?: string;
  disabled?: boolean;
  underline?: 'always' | 'hover' | 'none';
  /** Drops the link styling, for components that bring their own. */
  unstyled?: boolean;
  /** Styles your own element, such as a router link, instead of rendering one. */
  asChild?: boolean;
}

/**
 * A link. Goes through the app's `linkComponent` when the provider has one, so it uses the
 * app's router; external links always load a new page in a new tab.
 */
export function Link({
  href,
  external = false,
  externalLabel,
  disabled = false,
  underline = 'hover',
  unstyled = false,
  asChild = false,
  className,
  children,
  ...props
}: LinkProps) {
  const AppLink = useLinkComponent();
  const text = useText({ externalLabel }, { externalLabel: 'opensInNewTab' });
  const classes = cx(!unstyled && 'cu-link', !unstyled && `cu-link--underline-${underline}`, className) || undefined;

  if (asChild) {
    return (
      <Slot.Root className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }
  if (disabled) {
    return (
      // A disabled link has no address, so it cannot be followed or focused.
      <a role="link" aria-disabled="true" className={classes} {...props}>
        {children}
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
        <VisuallyHidden> {text.externalLabel}</VisuallyHidden>
      </a>
    );
  }
  if (AppLink && href !== undefined) {
    return (
      <AppLink href={href} className={classes} {...props}>
        {children}
      </AppLink>
    );
  }
  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
