import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ContextMenu } from './ContextMenu';

it('opens on right-click', async () => {
  render(
    <ContextMenu items={[{ label: 'Rename' }]}>
      <div>Area</div>
    </ContextMenu>
  );
  fireEvent.contextMenu(screen.getByText('Area'));
  expect(await screen.findByRole('menuitem', { name: 'Rename' })).toBeInTheDocument();
});
