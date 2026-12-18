import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { NavigationItem } from '../../internal/navigation';
import { NavigationMenu } from './NavigationMenu';

const items: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Reports', children: [{ label: 'Sales', href: '/reports/sales' }] },
];

describe('NavigationMenu', () => {
  it('marks the current page and its section', () => {
    render(<NavigationMenu items={items} currentPath="/projects" />);
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it('opens a menu for items with children', async () => {
    render(<NavigationMenu items={items} />);
    await userEvent.click(screen.getByRole('button', { name: 'Reports' }));
    expect(await screen.findByRole('menuitem', { name: 'Sales' })).toBeInTheDocument();
  });

  it('opens the section of the current page when vertical, and toggles it', async () => {
    render(<NavigationMenu items={items} orientation="vertical" currentPath="/reports/sales" />);
    const reports = screen.getByRole('button', { name: 'Reports' });
    expect(reports).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Sales' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(reports);
    expect(screen.queryByRole('link', { name: 'Sales' })).not.toBeInTheDocument();
  });

  it('names icon-only links when collapsed', () => {
    render(<NavigationMenu items={items} orientation="vertical" collapsed />);
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });
});
