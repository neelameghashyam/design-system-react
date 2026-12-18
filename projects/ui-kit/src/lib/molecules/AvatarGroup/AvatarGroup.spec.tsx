import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { AvatarGroup } from './AvatarGroup';

it('shows up to max people and counts the rest', () => {
  render(<AvatarGroup aria-label="Team" max={2} people={[{ name: 'Ada Lovelace' }, { name: 'Grace Hopper' }, { name: 'Alan Turing' }]} />);
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
  expect(screen.getByRole('img', { name: '1 more' })).toHaveTextContent('+1');
});
