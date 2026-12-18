import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/cx';

export interface FooterProps extends ComponentProps<'footer'> {
  companyName?: string;
  year?: number;
  /** Links, such as to the privacy policy. */
  links?: ReactNode;
  /** Replaces the copyright line. */
  children?: ReactNode;
}

/** The bottom of a page: copyright and links. */
export function Footer({ companyName = 'Your Company', year = new Date().getFullYear(), links, children, className, ...props }: FooterProps) {
  return (
    <footer className={cx('cu-footer', className)} {...props}>
      {children ?? (
        <span>
          © {year} {companyName}. All rights reserved.
        </span>
      )}
      {links && <div className="cu-footer__links">{links}</div>}
    </footer>
  );
}
