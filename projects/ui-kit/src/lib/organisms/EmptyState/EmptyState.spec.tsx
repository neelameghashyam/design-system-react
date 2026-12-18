import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EmptyState } from './EmptyState';

it('shows a heading at the level asked for, and the action', () => {
  render(<EmptyState title="Nothing here" headingLevel={2} action={<button type="button">Add</button>} />);
  expect(screen.getByRole('heading', { level: 2, name: 'Nothing here' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
});
