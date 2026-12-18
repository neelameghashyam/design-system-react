import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Accordion } from './Accordion';

const items = [
  { value: 'a', title: 'First', content: 'One' },
  { value: 'b', title: 'Second', content: 'Two' },
];

it('opens one item at a time and reports it', async () => {
  const onValueChange = vi.fn();
  render(<Accordion items={items} onValueChange={onValueChange} headingLevel={2} />);
  await userEvent.click(screen.getByRole('button', { name: 'First' }));
  expect(onValueChange).toHaveBeenLastCalledWith(['a']);
  expect(screen.getByText('One')).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Second' }));
  expect(onValueChange).toHaveBeenLastCalledWith(['b']);
  expect(screen.getByRole('heading', { level: 2, name: 'Second' })).toBeInTheDocument();
});

it('keeps several open with multiple', async () => {
  const onValueChange = vi.fn();
  render(<Accordion items={items} multiple defaultValue={['a']} onValueChange={onValueChange} />);
  await userEvent.click(screen.getByRole('button', { name: 'Second' }));
  expect(onValueChange).toHaveBeenLastCalledWith(['a', 'b']);
});
