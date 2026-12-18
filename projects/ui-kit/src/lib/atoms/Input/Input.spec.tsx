import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Input } from './Input';

describe('Input', () => {
  it('reports the text as it is typed', async () => {
    const onValueChange = vi.fn();
    const onChange = vi.fn();
    render(<Input aria-label="Name" onValueChange={onValueChange} onChange={onChange} />);
    await userEvent.type(screen.getByRole('textbox', { name: 'Name' }), 'Ada');
    expect(onValueChange).toHaveBeenLastCalledWith('Ada');
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('puts class and style on the box and the rest on the input', () => {
    const { container } = render(<Input aria-label="Name" className="outer" maxLength={5} />);
    expect(container.firstChild).toHaveClass('cu-control-wrap', 'outer');
    expect(screen.getByRole('textbox')).toHaveAttribute('maxlength', '5');
  });

  it('describes its error and marks itself invalid', () => {
    render(<Input aria-label="Email" error="Enter an email" aria-describedby="hint" />);
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter an email');
    expect(input.getAttribute('aria-describedby')).toMatch(/^hint /);
  });

  it('focuses the input when the box is clicked', async () => {
    const { container } = render(<Input aria-label="Name" />);
    await userEvent.click(container.querySelector('.cu-control')!);
    expect(screen.getByRole('textbox')).toHaveFocus();
  });
});
