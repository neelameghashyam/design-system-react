import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar, initials } from './Avatar';

describe('Avatar', () => {
  it('shows initials named for screen readers', () => {
    render(<Avatar name="Ada King Lovelace" />);
    expect(screen.getByRole('img', { name: 'Ada King Lovelace' })).toHaveTextContent('AL');
  });

  it('takes the first letters of the first and last word', () => {
    expect(initials('  grace  ')).toBe('G');
    expect(initials('Émile Zola')).toBe('ÉZ');
    expect(initials('')).toBe('');
  });

  it('is hidden from screen readers when the name is shown next to it', () => {
    const { container } = render(<Avatar name="Ada" alt="" />);
    expect(container.querySelector('.cu-avatar__fallback')).toHaveAttribute('aria-hidden', 'true');
  });
});
