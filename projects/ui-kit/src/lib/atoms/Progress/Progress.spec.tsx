import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Progress } from './Progress';

it('reports the percentage, clamped', () => {
  render(<Progress label="Upload" value={30} max={60} showValue />);
  expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveAttribute('aria-valuenow', '50');
  expect(screen.getByText('50%')).toBeInTheDocument();
});

it('has no value when the time left is unknown', () => {
  render(<Progress label="Loading" />);
  expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
});
