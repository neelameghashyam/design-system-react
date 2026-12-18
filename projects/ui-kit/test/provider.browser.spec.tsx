import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { CoreUiProvider } from '../src';

it('switches the theme of the page in a real browser', async () => {
  const { rerender } = render(<CoreUiProvider theme="dark" />);
  expect(document.documentElement.dataset.theme).toBe('dark');
  rerender(<CoreUiProvider theme="light" />);
  expect(document.documentElement.dataset.theme).toBe('light');
});
