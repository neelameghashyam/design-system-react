import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Textarea } from './Textarea';

it('reports the text and its error', async () => {
  const onValueChange = vi.fn();
  render(<Textarea aria-label="Message" autoresize error="Too short" onValueChange={onValueChange} />);
  const textarea = screen.getByRole('textbox', { name: 'Message' });
  await userEvent.type(textarea, 'Hi');
  expect(onValueChange).toHaveBeenLastCalledWith('Hi');
  expect(textarea).toHaveAccessibleDescription('Too short');
  expect(textarea).toHaveClass('cu-textarea--autoresize', 'cu-control--error');
});
