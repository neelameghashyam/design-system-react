import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Slider } from './Slider';

it('reports numbers and reads out the formatted value', () => {
  const onValueChange = vi.fn();
  render(<Slider aria-label="Distance" defaultValue={10} format={(v) => `${v} km`} showValue onValueChange={onValueChange} />);
  const slider = screen.getByRole('slider', { name: 'Distance' });
  expect(slider).toHaveAttribute('aria-valuetext', '10 km');
  fireEvent.change(slider, { target: { value: '30' } });
  expect(onValueChange).toHaveBeenCalledWith(30);
  expect(slider).toHaveAttribute('aria-valuetext', '30 km');
});
