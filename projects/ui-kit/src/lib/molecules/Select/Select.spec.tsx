import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Select } from './Select';

const items = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
  { value: 'c', label: 'Gamma', disabled: true },
];

describe('Select', () => {
  it('shows the placeholder and the chosen option', () => {
    const { rerender } = render(<Select items={items} aria-label="Letter" value={null} />);
    expect(screen.getByRole('combobox', { name: 'Letter' })).toHaveTextContent('Select…');
    rerender(<Select items={items} aria-label="Letter" value="b" />);
    expect(screen.getByRole('combobox', { name: 'Letter' })).toHaveTextContent('Beta');
  });

  it('chooses several with multiple, and skips disabled options', async () => {
    const onValueChange = vi.fn();
    render(<Select multiple items={items} aria-label="Letters" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('combobox', { name: 'Letters' }));
    const listbox = screen.getByRole('listbox');
    expect(listbox).toHaveAttribute('aria-multiselectable', 'true');
    await userEvent.click(screen.getByRole('option', { name: 'Beta' }));
    await userEvent.click(screen.getByRole('option', { name: 'Alpha' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['a', 'b']);
    await userEvent.click(screen.getByRole('option', { name: 'Gamma' }));
    expect(onValueChange).toHaveBeenCalledTimes(2);
  });

  it('moves and chooses with the keyboard in multiple mode', async () => {
    const onValueChange = vi.fn();
    render(<Select multiple items={items} aria-label="Letters" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('combobox', { name: 'Letters' }));
    expect(screen.getByRole('option', { name: 'Alpha' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith(['b']);
  });
});
