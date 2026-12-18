import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Checkbox } from '../../atoms/Checkbox/Checkbox';
import { Textarea } from '../../atoms/Textarea/Textarea';
import { FormField } from './FormField';

describe('FormField', () => {
  it('labels and describes its default input', () => {
    render(<FormField label="Email" name="email" description="For receipts" hint="Never shared" required />);
    const input = screen.getByRole('textbox', { name: /Email/ });
    expect(input).toHaveAttribute('name', 'email');
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription('For receipts Never shared');
  });

  it('wires any control, and its error replaces the hint', () => {
    render(
      <FormField label="Bio" hint="Short" error="Too long">
        <Textarea />
      </FormField>
    );
    const textarea = screen.getByRole('textbox', { name: 'Bio' });
    expect(textarea).toBeInvalid();
    expect(textarea).toHaveAccessibleDescription('Too long');
    expect(screen.queryByText('Short')).toBeNull();
  });

  it('works with a checkbox', () => {
    render(
      <FormField label="Terms">
        <Checkbox />
      </FormField>
    );
    expect(screen.getByRole('checkbox', { name: 'Terms' })).toBeInTheDocument();
  });
});
