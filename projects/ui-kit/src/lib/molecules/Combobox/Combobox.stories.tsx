import type { Meta, StoryObj } from '@storybook/react-vite';
import { MapPin } from 'lucide-react';
import { useState } from 'react';
import type { OptionItem } from '../../internal/options';
import { Combobox, type ComboboxProps } from './Combobox';

const cities = ['Amsterdam', 'Berlin', 'Bengaluru', 'Lisbon', 'London', 'Madrid', 'Paris', 'São Paulo', 'Tokyo', 'Zürich'].map((city) => ({
  value: city.toLowerCase(),
  label: city,
}));

const meta: Meta<ComboboxProps> = {
  title: 'Molecules/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  args: { items: cities, 'aria-label': 'City', icon: MapPin },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<ComboboxProps>;

export const Default: Story = {};
export const Multiple: Story = { args: { multiple: true, defaultValue: ['berlin', 'tokyo'] } };
export const Remote: Story = {
  args: {
    items: [],
    loadItems: async (search: string, signal: AbortSignal) => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      signal.throwIfAborted();
      return cities.filter((city) => city.label.toLowerCase().startsWith(search.toLowerCase()));
    },
  },
};
export const Creatable: Story = {
  render: function Render(args: ComboboxProps) {
    const [items, setItems] = useState<OptionItem[]>(cities);
    const [value, setValue] = useState<string | null>(null);
    return (
      <Combobox
        {...(args as object)}
        items={items}
        value={value}
        onValueChange={setValue}
        creatable
        onCreate={(label) => {
          setItems([...items, { value: label.toLowerCase(), label }]);
          setValue(label.toLowerCase());
        }}
      />
    );
  },
};
export const WithError: Story = { args: { error: 'Choose a city.' } };
