import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Combobox } from './Combobox';

const items = [
  { value: 'berlin', label: 'Berlin' },
  { value: 'bern', label: 'Bern', disabled: true },
  { value: 'zurich', label: 'Zürich' },
];

describe('Combobox', () => {
  it('filters as people type, ignoring accents, and chooses with the keyboard', async () => {
    const onValueChange = vi.fn();
    render(<Combobox aria-label="City" items={items} onValueChange={onValueChange} />);
    const input = screen.getByRole('combobox', { name: 'City' });
    await userEvent.type(input, 'zur');
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    await userEvent.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('zurich');
    expect(input).toHaveValue('Zürich');
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('skips disabled options with the arrow keys', async () => {
    const onValueChange = vi.fn();
    render(<Combobox aria-label="City" items={items} onValueChange={onValueChange} />);
    screen.getByRole('combobox').focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Zürich' }).id);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('keeps several values as tags with multiple', async () => {
    const onValueChange = vi.fn();
    render(<Combobox multiple aria-label="Cities" items={items} defaultValue={['berlin']} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.click(screen.getByRole('option', { name: 'Zürich' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['berlin', 'zurich']);
    await userEvent.click(screen.getByRole('button', { name: 'Remove Berlin' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['zurich']);
  });

  it('offers to add what was typed', async () => {
    const onCreate = vi.fn();
    render(<Combobox aria-label="City" items={items} creatable onCreate={onCreate} />);
    await userEvent.type(screen.getByRole('combobox'), 'Oslo');
    await userEvent.click(screen.getByRole('option', { name: 'Add “Oslo”' }));
    expect(onCreate).toHaveBeenCalledWith('Oslo');
  });

  it('loads options for what was typed', async () => {
    const loadItems = vi.fn(async (search: string) => items.filter((item) => item.label.startsWith(search)));
    render(<Combobox aria-label="City" loadItems={loadItems} />);
    await userEvent.type(screen.getByRole('combobox'), 'Ber');
    expect(await screen.findByRole('option', { name: 'Berlin' })).toBeInTheDocument();
    expect(loadItems).toHaveBeenLastCalledWith('Ber', expect.any(AbortSignal));
    expect(loadItems.mock.calls.length).toBeLessThan(3);
  });

  it('says when nothing matches', async () => {
    render(<Combobox aria-label="City" items={items} />);
    await userEvent.type(screen.getByRole('combobox'), 'xyz');
    expect(screen.getByRole('status')).toHaveTextContent('No results');
  });
});
