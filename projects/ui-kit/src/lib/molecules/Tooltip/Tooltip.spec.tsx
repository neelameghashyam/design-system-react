import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { Tooltip } from './Tooltip';

it('opens on focus and describes its trigger', async () => {
  render(
    <Tooltip content="Copies the link">
      <button aria-label="Copy">C</button>
    </Tooltip>
  );
  await userEvent.tab();
  expect(await screen.findByRole('tooltip')).toHaveTextContent('Copies the link');
  expect(screen.getByRole('button', { name: 'Copy' })).toHaveAccessibleDescription('Copies the link');
});

it('renders only its trigger when disabled', () => {
  render(
    <Tooltip content="Hint" disabled>
      <button>Trigger</button>
    </Tooltip>
  );
  expect(screen.getByRole('button', { name: 'Trigger' })).not.toHaveAttribute('data-state');
});
