import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FileUpload, accepts } from './FileUpload';

const pdf = new File(['hello'], 'a.pdf', { type: 'application/pdf' });
const png = new File(['x'.repeat(2000)], 'b.png', { type: 'image/png' });

describe('FileUpload', () => {
  it('adds chosen files, lists them and removes them', async () => {
    const onValueChange = vi.fn();
    render(<FileUpload aria-label="Files" multiple onValueChange={onValueChange} />);
    await userEvent.upload(screen.getByLabelText('Files'), [pdf, png]);
    expect(onValueChange).toHaveBeenLastCalledWith([pdf, png]);
    await userEvent.click(screen.getByRole('button', { name: 'Remove a.pdf' }));
    expect(onValueChange).toHaveBeenLastCalledWith([png]);
  });

  it('rejects files that are too large, and says why', async () => {
    const onReject = vi.fn();
    render(<FileUpload aria-label="Files" maxSize={1000} onReject={onReject} />);
    await userEvent.upload(screen.getByLabelText('Files'), png);
    expect(onReject).toHaveBeenCalledWith([{ file: png, reason: 'size' }]);
    expect(screen.getByRole('status')).toHaveTextContent('b.png is too large.');
  });

  it('matches accept lists', () => {
    expect(accepts(pdf, '.pdf')).toBe(true);
    expect(accepts(png, 'image/*')).toBe(true);
    expect(accepts(png, '.pdf,application/pdf')).toBe(false);
  });
});
