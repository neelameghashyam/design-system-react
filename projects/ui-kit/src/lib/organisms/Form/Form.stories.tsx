import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { Checkbox } from '../../atoms/Checkbox/Checkbox';
import { FormField } from '../../molecules/FormField/FormField';
import { InputPassword } from '../../molecules/InputPassword/InputPassword';
import { Select } from '../../molecules/Select/Select';
import { Form, type FormProps } from './Form';

const meta: Meta<FormProps> = {
  title: 'Organisms/Form',
  component: Form,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<FormProps>;

export const SignUp: Story = {
  args: {
    validate: (values) => ({
      email: String(values.email ?? '').includes('@') ? undefined : 'Enter an email address, like name@example.com.',
      password: String(values.password ?? '').length >= 8 ? undefined : 'Use 8 characters or more.',
      plan: values.plan ? undefined : 'Choose a plan.',
    }),
    onSubmit: async (values, { setErrors }) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      if (values.email === 'taken@example.com') setErrors({ email: 'That email already has an account.' });
    },
    children: ({ submitting }) => (
      <>
        <FormField label="Email" name="email" type="email" required autoComplete="email" />
        <FormField label="Password" name="password" required hint="8 characters or more.">
          <InputPassword autoComplete="new-password" />
        </FormField>
        <FormField label="Plan" name="plan" required>
          <Select items={[{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }]} />
        </FormField>
        <Checkbox name="news" label="Send me product news" />
        <Button type="submit" loading={submitting}>
          Create account
        </Button>
      </>
    ),
  },
};
