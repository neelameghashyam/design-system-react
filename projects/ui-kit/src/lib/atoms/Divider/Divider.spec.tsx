import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Divider } from './Divider';

it('is a separator with an orientation', () => {
  render(<Divider orientation="vertical" />);
  expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
});

it('can be decorative, or carry a label', () => {
  const { container, rerender } = render(<Divider decorative />);
  expect(screen.queryByRole('separator')).toBeNull();
  rerender(<Divider label="or" />);
  expect(container.firstChild).toHaveTextContent('or');
});
