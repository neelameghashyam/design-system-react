import { render, screen } from '@testing-library/react';
import { commands, server, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { Button, Combobox, DropdownMenu, Modal, Select, Tabs } from '../src';

declare module 'vitest/browser' {
  interface BrowserCommands {
    emulateMedia: (media: { forcedColors?: 'active' | 'none'; reducedMotion?: 'reduce' | 'no-preference' }) => Promise<void>;
  }
}

// Real key presses in a real browser: focus, focus traps and the keys of each pattern.
describe('keyboard', () => {
  it('traps focus in a modal and gives it back when it closes', async () => {
    render(
      <Modal title="Edit profile" trigger={<Button>Edit</Button>} footer={<Button>Save</Button>}>
        <input aria-label="Name" />
      </Modal>
    );
    const trigger = screen.getByRole('button', { name: 'Edit' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const dialog = await screen.findByRole('dialog', { name: 'Edit profile' });
    await expect.poll(() => dialog.contains(document.activeElement)).toBe(true);
    for (let i = 0; i < 5; i++) {
      await userEvent.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
    await userEvent.keyboard('{Escape}');
    await expect.poll(() => document.activeElement).toBe(trigger);
  });

  it('moves through a menu with arrows and closes it with Escape', async () => {
    render(
      <DropdownMenu items={[{ label: 'Copy' }, { label: 'Paste' }]}>
        <Button>Actions</Button>
      </DropdownMenu>
    );
    const trigger = screen.getByRole('button', { name: 'Actions' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    await expect.poll(() => document.activeElement?.textContent).toContain('Copy');
    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(() => document.activeElement?.textContent).toContain('Paste');
    await userEvent.keyboard('{Escape}');
    await expect.poll(() => document.activeElement).toBe(trigger);
  });

  it('switches tabs with the arrow keys', async () => {
    render(
      <Tabs
        items={[
          { value: 'a', label: 'Account', content: 'Account settings' },
          { value: 'b', label: 'Billing', content: 'Billing settings' },
        ]}
      />
    );
    screen.getByRole('tab', { name: 'Account' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Billing settings');
  });

  it('chooses from a select with the keyboard', async () => {
    render(<Select aria-label="Fruit" items={[{ value: 'apple', label: 'Apple' }, { value: 'pear', label: 'Pear' }]} />);
    const trigger = screen.getByRole('combobox', { name: 'Fruit' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('listbox');
    // The list places focus on its first option once it is in position.
    await expect.poll(() => document.activeElement?.textContent).toBe('Apple');
    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(() => document.activeElement?.textContent).toBe('Pear');
    await userEvent.keyboard('{Enter}');
    await expect.poll(() => trigger.textContent).toContain('Pear');
  });

  it('filters and chooses in a combobox without leaving the text field', async () => {
    render(<Combobox aria-label="City" items={[{ value: 'oslo', label: 'Oslo' }, { value: 'rome', label: 'Rome' }]} />);
    const input = screen.getByRole('combobox', { name: 'City' });
    await userEvent.click(input);
    await userEvent.keyboard('ro{ArrowDown}{Enter}');
    expect(input).toHaveFocus();
    expect(input).toHaveValue('Rome');
  });
});

describe('forced colours', () => {
  afterEach(() => commands.emulateMedia({ forcedColors: 'none' }));

  // Only Chromium can pretend to be in high-contrast mode.
  it.skipIf(server.browser !== 'chromium')('keeps a visible focus ring when the system replaces colours', async () => {
    await commands.emulateMedia({ forcedColors: 'active' });
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    await userEvent.tab();
    expect(button).toHaveFocus();
    const style = getComputedStyle(button);
    expect(style.outlineStyle).toBe('solid');
    expect(style.outlineColor).not.toBe('rgba(0, 0, 0, 0)');
  });
});
