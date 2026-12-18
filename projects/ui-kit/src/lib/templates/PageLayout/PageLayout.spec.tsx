import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PageLayout } from './PageLayout';

it('shows the breadcrumb, the main heading and the actions', () => {
  render(
    <PageLayout title="Orders" breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Orders' }]} actions={<button type="button">New</button>}>
      List
    </PageLayout>
  );
  expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1, name: 'Orders' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'New' })).toBeInTheDocument();
});
