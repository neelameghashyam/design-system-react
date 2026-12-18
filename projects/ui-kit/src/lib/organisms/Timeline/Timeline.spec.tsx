import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Timeline } from './Timeline';

it('lists events in order, with machine-readable times and status for screen readers', () => {
  render(<Timeline items={[{ title: 'Placed', time: 'Monday', dateTime: '2026-03-09', status: 'success', statusLabel: 'done' }, { title: 'Shipped' }]} />);
  const items = screen.getAllByRole('listitem');
  expect(items).toHaveLength(2);
  expect(items[0]).toHaveTextContent('Placed (done)');
  expect(screen.getByText('Monday')).toHaveAttribute('datetime', '2026-03-09');
});
