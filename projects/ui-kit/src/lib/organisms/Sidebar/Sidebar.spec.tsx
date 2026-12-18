import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Sidebar } from './Sidebar';

it('narrows to icons with its toggle', async () => {
  const onCollapsedChange = vi.fn();
  render(<Sidebar title="Workspace" collapsible items={[{ label: 'Home', href: '/' }]} onCollapsedChange={onCollapsedChange} />);
  expect(screen.getByRole('complementary', { name: 'Workspace' })).toBeInTheDocument();
  const toggle = screen.getByRole('button', { name: 'Show only icons' });
  await userEvent.click(toggle);
  expect(onCollapsedChange).toHaveBeenCalledWith(true);
  expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
});
