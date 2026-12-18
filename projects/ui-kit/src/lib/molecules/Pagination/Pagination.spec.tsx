import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { pageList } from '../../internal/pages';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('marks the current page and moves between pages', async () => {
    const onPageChange = vi.fn();
    render(<Pagination total={100} defaultPage={1} onPageChange={onPageChange} />);
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenLastCalledWith(2);
    await userEvent.click(screen.getByRole('button', { name: 'Page 10' }));
    expect(onPageChange).toHaveBeenLastCalledWith(10);
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  });

  it('renders links with getHref', () => {
    render(<Pagination total={30} getHref={(page) => `?page=${page}`} />);
    expect(screen.getByRole('link', { name: 'Page 2' })).toHaveAttribute('href', '?page=2');
  });

  it('keeps the same number of slots on every page', () => {
    expect(pageList(1, 20, 1)).toEqual([1, 2, 3, 4, 5, null, 20]);
    expect(pageList(10, 20, 1)).toEqual([1, null, 9, 10, 11, null, 20]);
    expect(pageList(20, 20, 1)).toEqual([1, null, 16, 17, 18, 19, 20]);
    expect(pageList(2, 4, 1)).toEqual([1, 2, 3, 4]);
  });
});
