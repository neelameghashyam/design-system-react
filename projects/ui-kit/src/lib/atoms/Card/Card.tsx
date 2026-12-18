import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';

const card = cva('cu-card', {
  variants: {
    variant: { elevated: 'cu-card--elevated', outline: 'cu-card--outline', soft: 'cu-card--soft' },
    padded: { true: 'cu-card--padded' },
  },
  defaultVariants: { variant: 'elevated', padded: true },
});

export interface CardProps extends Omit<ComponentProps<'div'>, 'title'>, VariantProps<typeof card> {
  title?: ReactNode;
  description?: ReactNode;
  /** Replaces the title and description. */
  header?: ReactNode;
  /** Actions at the bottom, such as buttons. */
  footer?: ReactNode;
  /** Level of the title, to fit the headings of the page around it. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

/** A box that groups related content. */
export function Card({ variant, padded, title, description, header, footer, headingLevel = 3, className, children, ...props }: CardProps) {
  const Heading = `h${headingLevel}` as const;
  const hasHeader = header ?? (title || description);
  return (
    <div className={cx(card({ variant, padded }), className)} {...props}>
      {hasHeader && (
        <div className="cu-card__header">
          {header ?? (
            <>
              {title && <Heading className="cu-card__title">{title}</Heading>}
              {description && <p className="cu-card__description">{description}</p>}
            </>
          )}
        </div>
      )}
      {children}
      {footer && <div className="cu-card__footer">{footer}</div>}
    </div>
  );
}
