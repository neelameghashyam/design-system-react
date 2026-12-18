import { act, renderHook, waitFor } from '@testing-library/react';
import { expect, it } from 'vitest';
import { useTheme } from './useTheme';

it('reads and switches the theme of the page', async () => {
  const { result } = renderHook(() => useTheme());
  expect(result.current[0]).toBe('light');
  act(() => result.current[1]('dark'));
  await waitFor(() => expect(result.current[0]).toBe('dark'));
  expect(document.documentElement.dataset.theme).toBe('dark');
});

it('follows changes made outside React', async () => {
  const { result } = renderHook(() => useTheme());
  document.documentElement.dataset.theme = 'dark';
  await waitFor(() => expect(result.current[0]).toBe('dark'));
});
