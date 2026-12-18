import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { Header } from './Header';

it('shows the product, links and a menu that closes when a link is followed', async () => {
  render(<Header productName="Acme" items={[{ label: 'Projects', href: '#projects' }]} />);
  expect(screen.getByRole('banner')).toHaveTextContent('Acme');
  await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
  const dialog = await screen.findByRole('dialog', { name: 'Acme' });
  await userEvent.click(dialog.querySelector('a')!);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
