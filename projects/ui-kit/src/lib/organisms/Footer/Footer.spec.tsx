import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Footer } from './Footer';

it('shows the copyright line and links', () => {
  render(<Footer companyName="Acme" year={2026} links={<a href="/privacy">Privacy</a>} />);
  expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 Acme. All rights reserved.');
  expect(screen.getByRole('link', { name: 'Privacy' })).toBeInTheDocument();
});
