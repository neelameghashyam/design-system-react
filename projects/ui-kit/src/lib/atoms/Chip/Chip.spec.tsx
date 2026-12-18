import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Chip } from './Chip';

it('caps big numbers and reads out its label', () => {
  const { container } = render(
    <Chip text={150} label="150 messages">
      Inbox
    </Chip>
  );
  expect(container.querySelector('.cu-chip__mark')).toHaveTextContent('99+');
  expect(screen.getByText('150 messages')).toHaveClass('cu-visually-hidden');
});

it('is a dot without text, and hides when asked', () => {
  const { container, rerender } = render(<Chip>Inbox</Chip>);
  expect(container.querySelector('.cu-chip__mark')).toHaveClass('cu-chip__mark--dot');
  rerender(<Chip show={false}>Inbox</Chip>);
  expect(container.querySelector('.cu-chip__mark')).toBeNull();
});
