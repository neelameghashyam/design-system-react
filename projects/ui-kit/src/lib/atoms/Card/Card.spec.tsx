import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Card } from './Card';

it('shows a title at the given level, a description and a footer', () => {
  render(
    <Card title="Plan" description="For teams" footer={<button>Buy</button>} headingLevel={2}>
      Body
    </Card>
  );
  expect(screen.getByRole('heading', { level: 2, name: 'Plan' })).toBeInTheDocument();
  expect(screen.getByText('For teams')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Buy' }).parentElement).toHaveClass('cu-card__footer');
});

it('has no header without a title', () => {
  const { container } = render(<Card variant="soft">Body</Card>);
  expect(container.querySelector('.cu-card__header')).toBeNull();
  expect(container.firstChild).toHaveClass('cu-card--soft', 'cu-card--padded');
});
