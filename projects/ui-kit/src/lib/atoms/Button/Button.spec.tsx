import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Plus } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('is a button that reports clicks', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('cu-button', 'cu-button--primary', 'cu-button--md');
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('maps its props to classes', () => {
    render(
      <Button variant="danger" size="lg" block className="mine">
        Delete
      </Button>
    );
    expect(screen.getByRole('button')).toHaveClass('cu-button--danger', 'cu-button--lg', 'cu-button--block', 'mine');
  });

  it('blocks clicks and says it is busy while loading', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders a link with href', () => {
    render(<Button href="/next">Next</Button>);
    expect(screen.getByRole('link', { name: 'Next' })).toHaveClass('cu-button');
  });

  it('styles its child with asChild', () => {
    render(
      <Button asChild variant="soft">
        <a href="/x">Child</a>
      </Button>
    );
    expect(screen.getByRole('link', { name: 'Child' })).toHaveClass('cu-button--soft');
  });

  it('warns when an icon-only button has no name', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<Button icon={Plus} />);
    expect(spy).toHaveBeenCalledWith(expect.stringContaining('needs an `aria-label`'));
    spy.mockRestore();
  });
});
