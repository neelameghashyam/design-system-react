import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { useEffect, type ComponentProps } from 'react';
import { cx } from '../../internal/cx';
import type { IconSource } from '../../internal/types';
import { warn } from '../../internal/warn';
import { renderIcon } from '../Icon/Icon';
import { Link } from '../Link/Link';
import { Spinner } from '../Spinner/Spinner';

const button = cva('cu-button', {
  variants: {
    variant: {
      primary: 'cu-button--primary',
      secondary: 'cu-button--secondary',
      outline: 'cu-button--outline',
      soft: 'cu-button--soft',
      ghost: 'cu-button--ghost',
      link: 'cu-button--link',
      danger: 'cu-button--danger',
    },
    size: { sm: 'cu-button--sm', md: 'cu-button--md', lg: 'cu-button--lg' },
    /** Fills the width of its container. */
    block: { true: 'cu-button--block' },
    /** Equal width and height, for a button with only an icon. Needs an `aria-label`. */
    square: { true: 'cu-button--square' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type ButtonVariants = VariantProps<typeof button>;

export interface ButtonProps extends ComponentProps<'button'>, ButtonVariants {
  /** Shows a spinner and blocks clicks while something is in progress. */
  loading?: boolean;
  icon?: IconSource;
  trailingIcon?: IconSource;
  /** Renders a link that looks like a button. */
  href?: string;
  /** With `href`: opens in a new tab. */
  external?: boolean;
  /** Styles your own element, such as a router link, as the button. */
  asChild?: boolean;
}

export function Button({
  variant,
  size,
  block,
  square,
  loading = false,
  icon,
  trailingIcon,
  href,
  external,
  asChild = false,
  disabled = false,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  const inactive = disabled || loading;
  const classes = cx(button({ variant, size, block, square }), inactive && 'cu-button--inactive', loading && 'cu-button--loading', className);
  const iconSize = size === 'lg' ? 'md' : 'sm';
  const named = props['aria-label'] || props['aria-labelledby'] || props.title;

  useEffect(() => {
    if ((icon || square) && !named && !children) warn('Button', 'a button with only an icon needs an `aria-label`.');
  }, [icon, square, named, children]);

  const leading = loading ? <Spinner className="cu-button__spinner" size="sm" color="currentColor" aria-hidden /> : renderIcon(icon, iconSize);
  const trailing = renderIcon(trailingIcon, iconSize);

  if (asChild) {
    return (
      <Slot.Root className={classes} aria-busy={loading || undefined} {...props}>
        {leading}
        <Slot.Slottable>{children}</Slot.Slottable>
        {trailing}
      </Slot.Root>
    );
  }

  if (href !== undefined) {
    const { ref: _ref, ...anchorProps } = props as ComponentProps<'a'>;
    return (
      <Link href={href} external={external} disabled={inactive} unstyled className={classes} aria-busy={loading || undefined} {...anchorProps}>
        {leading}
        {children}
        {trailing}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={inactive} aria-busy={loading || undefined} {...props}>
      {leading}
      {children}
      {trailing}
    </button>
  );
}
