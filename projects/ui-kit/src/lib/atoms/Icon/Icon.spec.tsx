import { render, screen } from '@testing-library/react';
import { Mail } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { Icon } from './Icon';

describe('Icon', () => {
  it('is hidden from screen readers without a label', () => {
    const { container } = render(<Icon icon={Mail} />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('svg')).toHaveClass('cu-icon', 'cu-icon--md');
  });

  it('is an image with a label', () => {
    render(<Icon icon={<Mail className="mine" />} label="Email" size="lg" />);
    const icon = screen.getByRole('img', { name: 'Email' });
    expect(icon).toHaveClass('cu-icon--lg', 'mine');
  });
});
