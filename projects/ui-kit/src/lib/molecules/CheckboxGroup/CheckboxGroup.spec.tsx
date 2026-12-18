import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { FormField } from '../FormField/FormField';
import { CheckboxGroup } from './CheckboxGroup';

const items = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
];

it('reports the checked values in the order of the items', async () => {
  const onValueChange = vi.fn();
  render(<CheckboxGroup items={items} defaultValue={['b']} onValueChange={onValueChange} aria-label="Letters" />);
  await userEvent.click(screen.getByRole('checkbox', { name: 'Alpha' }));
  expect(onValueChange).toHaveBeenLastCalledWith(['a', 'b']);
  await userEvent.click(screen.getByRole('checkbox', { name: 'Beta' }));
  expect(onValueChange).toHaveBeenLastCalledWith(['a']);
});

it('is named by its FormField', () => {
  render(
    <FormField label="Letters" name="letters">
      <CheckboxGroup items={items} />
    </FormField>
  );
  expect(screen.getByRole('group', { name: 'Letters' })).toBeInTheDocument();
  expect(screen.getByRole('checkbox', { name: 'Alpha' })).toHaveAttribute('name', 'letters');
});
