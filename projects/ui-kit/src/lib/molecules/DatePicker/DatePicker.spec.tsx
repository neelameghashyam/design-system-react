import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { DatePicker } from './DatePicker';

it('reads a typed date in the locale’s order', async () => {
  const onValueChange = vi.fn();
  render(<DatePicker aria-label="Due" locale="en-US" onValueChange={onValueChange} />);
  const input = screen.getByRole('textbox', { name: 'Due' });
  expect(input).toHaveAttribute('placeholder', 'mm/dd/yyyy');
  await userEvent.type(input, '1/31/2026');
  await userEvent.tab();
  expect(onValueChange).toHaveBeenCalledWith('2026-01-31');
  expect(input).toHaveValue('01/31/2026');
});

it('chooses a day from the calendar and closes it', async () => {
  const onValueChange = vi.fn();
  render(<DatePicker aria-label="Due" locale="en-US" defaultValue="2026-01-15" onValueChange={onValueChange} name="due" />);
  await userEvent.click(screen.getByRole('button', { name: 'Open calendar' }));
  expect(screen.getByRole('button', { name: 'Thursday, January 15, 2026' })).toHaveFocus();
  await userEvent.keyboard('{ArrowRight}{Enter}');
  expect(onValueChange).toHaveBeenCalledWith('2026-01-16');
  expect(screen.queryByRole('grid')).not.toBeInTheDocument();
  expect(document.querySelector('input[name="due"]')).toHaveValue('2026-01-16');
});

it('types a range in two fields', async () => {
  const onValueChange = vi.fn();
  render(<DatePicker range aria-label="Stay" locale="en-GB" onValueChange={onValueChange} />);
  expect(screen.getByRole('group', { name: 'Stay' })).toBeInTheDocument();
  await userEvent.type(screen.getByRole('textbox', { name: 'Start date' }), '02/03/2026');
  await userEvent.tab();
  expect(onValueChange).toHaveBeenLastCalledWith({ start: '2026-03-02', end: null });
});
