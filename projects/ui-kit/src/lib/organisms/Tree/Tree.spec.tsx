import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Tree, type TreeNode } from './Tree';

const items: TreeNode[] = [
  { value: 'a', label: 'Alpha', children: [{ value: 'a1', label: 'Alpha one' }] },
  { value: 'b', label: 'Beta', lazy: true },
  { value: 'c', label: 'Gamma', disabled: true },
];

describe('Tree', () => {
  it('moves, opens and closes with the keyboard', async () => {
    const onValueChange = vi.fn();
    render(<Tree items={items} label="Files" onValueChange={onValueChange} />);
    const alpha = screen.getByRole('treeitem', { name: 'Alpha' });
    expect(alpha).toHaveAttribute('tabindex', '0');
    expect(alpha).toHaveAttribute('aria-expanded', 'false');
    alpha.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(alpha).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('treeitem', { name: 'Alpha one' })).toHaveFocus();
    expect(screen.getByRole('treeitem', { name: 'Alpha one' })).toHaveAttribute('aria-level', '2');
    await userEvent.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('a1');
    await userEvent.keyboard('{ArrowLeft}');
    expect(alpha).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.queryByRole('treeitem', { name: 'Alpha one' })).not.toBeInTheDocument();
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('treeitem', { name: 'Gamma' })).toHaveFocus();
  });

  it('loads children once, the first time an item opens', async () => {
    const loadChildren = vi.fn(async () => [{ value: 'b1', label: 'Beta one' }]);
    render(<Tree items={items} loadChildren={loadChildren} />);
    await userEvent.click(screen.getByRole('treeitem', { name: 'Beta' }));
    expect(await screen.findByRole('treeitem', { name: 'Beta one' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('treeitem', { name: 'Beta' }));
    await userEvent.click(screen.getByRole('treeitem', { name: 'Beta' }));
    expect(loadChildren).toHaveBeenCalledTimes(1);
  });

  it('selects several with multiple, and never a disabled item', async () => {
    const onValueChange = vi.fn();
    render(<Tree items={items} multiple onValueChange={onValueChange} />);
    expect(screen.getByRole('tree')).toHaveAttribute('aria-multiselectable', 'true');
    await userEvent.click(screen.getByRole('treeitem', { name: 'Alpha' }));
    await userEvent.click(screen.getByRole('treeitem', { name: 'Gamma' }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenLastCalledWith(['a']);
  });
});
