import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Collapsible } from './Collapsible';

it('opens from its button', async () => {
  const onOpenChange = vi.fn();
  render(
    <Collapsible title="More" onOpenChange={onOpenChange}>
      Details
    </Collapsible>
  );
  const button = screen.getByRole('button', { name: 'More' });
  expect(button).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(screen.getByText('Details')).toBeVisible();
});
