import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { expect, it } from 'vitest';
import { useConfirm } from './useConfirm';

function Demo({ onConfirm }: { onConfirm?: () => unknown }) {
  const [confirm, dialog] = useConfirm();
  const [answer, setAnswer] = useState('');
  return (
    <>
      <button
        type="button"
        onClick={async () => {
          try {
            setAnswer(String(await confirm({ title: 'Delete it?', confirmLabel: 'Delete', onConfirm })));
          } catch (error) {
            setAnswer(`failed: ${(error as Error).message}`);
          }
        }}
      >
        Ask
      </button>
      <output>{answer}</output>
      {dialog}
    </>
  );
}

it('resolves true or false', async () => {
  render(<Demo />);
  await userEvent.click(screen.getByRole('button', { name: 'Ask' }));
  await userEvent.click(await screen.findByRole('button', { name: 'Delete' }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('true'));
  await userEvent.click(screen.getByRole('button', { name: 'Ask' }));
  await userEvent.click(await screen.findByRole('button', { name: 'Cancel' }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('false'));
});

it('rejects when the work fails', async () => {
  render(
    <Demo
      onConfirm={() => {
        throw new Error('offline');
      }}
    />
  );
  await userEvent.click(screen.getByRole('button', { name: 'Ask' }));
  await userEvent.click(await screen.findByRole('button', { name: 'Delete' }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('failed: offline'));
});
