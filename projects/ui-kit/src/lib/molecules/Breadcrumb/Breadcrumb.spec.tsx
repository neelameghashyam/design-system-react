import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { Breadcrumb } from './Breadcrumb';

const items = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Kit', href: '/projects/kit' },
  { label: 'Settings' },
];

it('links the pages above and marks the current one', () => {
  render(<Breadcrumb items={items} />);
  expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');
  expect(screen.getByText('Settings')).toHaveAttribute('aria-current', 'page');
});

it('collapses the middle pages into a menu', async () => {
  render(<Breadcrumb items={items} max={2} />);
  expect(screen.queryByRole('link', { name: 'Projects' })).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Show hidden pages' }));
  expect(await screen.findByRole('menuitem', { name: 'Projects' })).toBeInTheDocument();
});
