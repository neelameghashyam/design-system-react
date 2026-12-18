import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { InputNumber, parseNumber } from './InputNumber';

describe('InputNumber', () => {
  it('steps with the arrow keys and stays within its limits', async () => {
    const onValueChange = vi.fn();
    render(<InputNumber aria-label="Guests" defaultValue={2} min={1} max={3} onValueChange={onValueChange} />);
    const input = screen.getByRole('spinbutton', { name: 'Guests' });
    input.focus();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    expect(onValueChange).toHaveBeenLastCalledWith(3);
    expect(input).toHaveAttribute('aria-valuenow', '3');
    await userEvent.keyboard('{Home}');
    expect(onValueChange).toHaveBeenLastCalledWith(1);
  });

  it('reads typed numbers on blur, and empty as null', async () => {
    const onValueChange = vi.fn();
    render(<InputNumber aria-label="Price" defaultValue={5} onValueChange={onValueChange} />);
    const input = screen.getByRole('spinbutton');
    await userEvent.clear(input);
    await userEvent.type(input, '1,234.5');
    await userEvent.tab();
    expect(onValueChange).toHaveBeenLastCalledWith(1234.5);
    expect(input).toHaveValue('1,234.5');
    await userEvent.clear(input);
    await userEvent.tab();
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });

  it('steps with its buttons', async () => {
    const onValueChange = vi.fn();
    render(<InputNumber aria-label="Count" defaultValue={1} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
    await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
    await userEvent.click(screen.getByRole('button', { name: 'Decrease' }));
    expect(onValueChange).toHaveBeenLastCalledWith(2);
  });

  it('parses numbers in other locales', () => {
    expect(parseNumber('1.234,5 €', 'de-DE')).toBe(1234.5);
    expect(parseNumber('-7', 'en')).toBe(-7);
    expect(parseNumber('abc', 'en')).toBeNull();
  });
});
