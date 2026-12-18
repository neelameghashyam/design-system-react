import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { DescriptionList } from './DescriptionList';

it('pairs terms with values and fills in missing ones', () => {
  render(<DescriptionList items={[{ label: 'Name', value: 'Ada' }, { label: 'Notes' }]} />);
  expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual(['Name', 'Notes']);
  expect(screen.getAllByRole('definition').map((value) => value.textContent)).toEqual(['Ada', '–']);
});
