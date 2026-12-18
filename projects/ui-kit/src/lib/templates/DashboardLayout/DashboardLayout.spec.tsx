import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { DashboardLayout } from './DashboardLayout';

it('has landmarks and a menu that holds the sidebar', async () => {
  render(
    <DashboardLayout header={<header>Acme</header>} sidebar={(inMenu) => <nav aria-label="Side">{inMenu ? 'in menu' : 'beside'}</nav>} aside="Tips">
      Content
    </DashboardLayout>
  );
  expect(screen.getByRole('main')).toHaveTextContent('Content');
  expect(screen.getByRole('complementary')).toHaveTextContent('Tips');
  await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
  expect(await screen.findByRole('dialog', { name: 'Menu' })).toHaveTextContent('in menu');
});
