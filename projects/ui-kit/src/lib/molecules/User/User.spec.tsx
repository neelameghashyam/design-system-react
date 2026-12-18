import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { User } from './User';

it('shows the name and second line, as a link with href', () => {
  render(<User name="Ada Lovelace" description="Engineer" href="/ada" />);
  expect(screen.getByRole('link', { name: /Ada Lovelace/ })).toHaveAttribute('href', '/ada');
  expect(screen.getByText('Engineer')).toBeInTheDocument();
});
