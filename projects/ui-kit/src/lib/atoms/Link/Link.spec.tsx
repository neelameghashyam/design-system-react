import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CoreUiProvider } from '../../provider/CoreUiProvider';
import type { LinkComponent } from '../../provider/context';
import { Link } from './Link';

describe('Link', () => {
  it('renders an anchor', () => {
    render(<Link href="/docs">Docs</Link>);
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs');
  });

  it('opens external links safely in a new tab, and says so', () => {
    render(
      <Link href="https://example.com" external>
        Example
      </Link>
    );
    const link = screen.getByRole('link', { name: /^Example\s*\(opens in a new tab\)$/ });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('has no address when disabled', () => {
    render(
      <Link href="/docs" disabled>
        Docs
      </Link>
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).not.toHaveAttribute('href');
    expect(link).toHaveAttribute('aria-disabled', 'true');
  });

  it("uses the app's link component", () => {
    const AppLink: LinkComponent = ({ href, children, ...props }) => (
      <a data-router="yes" href={href} {...props}>
        {children}
      </a>
    );
    render(
      <CoreUiProvider linkComponent={AppLink}>
        <Link href="/home">Home</Link>
      </CoreUiProvider>
    );
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('data-router', 'yes');
  });

  it('styles its child with asChild', () => {
    render(
      <Link asChild underline="always">
        <a href="/x">Child</a>
      </Link>
    );
    expect(screen.getByRole('link', { name: 'Child' })).toHaveClass('cu-link', 'cu-link--underline-always');
  });
});
