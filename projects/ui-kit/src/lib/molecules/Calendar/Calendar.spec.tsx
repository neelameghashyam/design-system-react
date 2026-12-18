import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { firstDayOfWeek, parseShort } from '../../internal/dates';
import { Calendar } from './Calendar';

const day = (name: string) => screen.getByRole('button', { name });

describe('Calendar', () => {
  it('shows the month of its value and marks the chosen day', () => {
    render(<Calendar locale="en-US" defaultValue="2026-01-15" />);
    expect(screen.getByRole('grid', { name: 'January 2026' })).toBeInTheDocument();
    expect(screen.getByRole('gridcell', { selected: true })).toHaveTextContent('15');
    expect(day('Thursday, January 15, 2026')).toHaveAttribute('tabindex', '0');
  });

  it('moves focus with the keyboard, across months, and chooses with Enter', async () => {
    const onValueChange = vi.fn();
    render(<Calendar locale="en-US" defaultValue="2026-01-15" onValueChange={onValueChange} />);
    day('Thursday, January 15, 2026').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(day('Friday, January 16, 2026')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{PageDown}');
    expect(day('Monday, February 23, 2026')).toHaveFocus();
    expect(screen.getByRole('grid', { name: 'February 2026' })).toBeInTheDocument();
    await userEvent.keyboard('{Home}');
    expect(day('Sunday, February 22, 2026')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('2026-02-22');
  });

  it('does not choose days outside min and max', async () => {
    const onValueChange = vi.fn();
    render(<Calendar locale="en-US" defaultValue="2026-01-15" min="2026-01-10" onValueChange={onValueChange} />);
    await userEvent.click(day('Friday, January 9, 2026'));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled();
  });

  it('reports a range once both days are chosen', async () => {
    const onValueChange = vi.fn();
    render(<Calendar range locale="en-US" defaultMonth="2026-01-01" onValueChange={onValueChange} />);
    await userEvent.click(day('Tuesday, January 20, 2026'));
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.click(day('Monday, January 12, 2026'));
    expect(onValueChange).toHaveBeenCalledWith({ start: '2026-01-12', end: '2026-01-20' });
  });

  it('starts weeks on the locale’s first day', () => {
    expect(firstDayOfWeek('en-US')).toBe(0);
    expect(firstDayOfWeek('de-DE')).toBe(1);
  });

  it('reads short dates in the locale’s order', () => {
    expect(parseShort('01/31/2026', 'en-US')).toBe('2026-01-31');
    expect(parseShort('31.1.26', 'de-DE')).toBe('2026-01-31');
    expect(parseShort('31/02/2026', 'en-GB')).toBeNull();
  });
});
