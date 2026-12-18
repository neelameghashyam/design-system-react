import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Drawer } from './Drawer';

it('is a dialog at the chosen edge', () => {
  render(<Drawer open title="Filters" side="start" size="sm" />);
  expect(screen.getByRole('dialog', { name: 'Filters' })).toHaveClass('cu-drawer--start', 'cu-drawer--sm');
});
