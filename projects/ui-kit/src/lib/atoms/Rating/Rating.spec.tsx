import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Rating } from './Rating';

it('is a group of named stars that reports the choice', async () => {
  const onValueChange = vi.fn();
  render(<Rating label="Rating" onValueChange={onValueChange} />);
  expect(screen.getByRole('radiogroup', { name: 'Rating' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('radio', { name: '4 stars' }));
  expect(onValueChange).toHaveBeenCalledWith(4);
  expect(screen.getByRole('radio', { name: '4 stars' })).toBeChecked();
});

it('moves between stars with the arrow keys', async () => {
  render(<Rating label="Rating" defaultValue={2} />);
  screen.getByRole('radio', { name: '2 stars' }).focus();
  await userEvent.keyboard('{ArrowRight}');
  expect(screen.getByRole('radio', { name: '3 stars' })).toBeChecked();
});

it('reads out a read-only rating', () => {
  render(<Rating readOnly value={3.5} />);
  expect(screen.getByRole('img', { name: 'Rated 3.5 out of 5' })).toBeInTheDocument();
});
