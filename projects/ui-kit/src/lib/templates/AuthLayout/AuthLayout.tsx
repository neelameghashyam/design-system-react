import { useId, type ReactNode } from 'react';
import { Card } from '../../atoms/Card/Card';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { SkipLink } from '../../internal/SkipLink';

export interface AuthLayoutProps {
  title?: ReactNode;
  description?: ReactNode;
  /** Your logo or name, above the card. */
  brand?: ReactNode;
  /** Below the card, such as a link to sign up instead. */
  footer?: ReactNode;
  skipLabel?: string;
  className?: string;
  children?: ReactNode;
}

/** One form in the middle of the screen: signing in, signing up, a new password. */
export function AuthLayout({ title, description, brand, footer, skipLabel, className, children }: AuthLayoutProps) {
  const text = useText({ skipLabel }, { skipLabel: 'skipToContent' });
  const mainId = useId();
  return (
    <div className={cx('cu-auth', className)}>
      <SkipLink target={mainId} label={text.skipLabel} />
      {brand && <header className="cu-auth__brand">{brand}</header>}
      <main id={mainId} className="cu-auth__main" tabIndex={-1}>
        <Card>
          {title && <h1 className="cu-auth__title">{title}</h1>}
          {description && <p className="cu-auth__description">{description}</p>}
          <div className="cu-auth__content">{children}</div>
        </Card>
      </main>
      {footer && <footer className="cu-auth__footer">{footer}</footer>}
    </div>
  );
}
