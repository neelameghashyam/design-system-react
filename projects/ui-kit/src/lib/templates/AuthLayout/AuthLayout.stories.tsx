import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button/Button';
import { Checkbox } from '../../atoms/Checkbox/Checkbox';
import { Link } from '../../atoms/Link/Link';
import { FormField } from '../../molecules/FormField/FormField';
import { InputPassword } from '../../molecules/InputPassword/InputPassword';
import { Form } from '../../organisms/Form/Form';
import { AuthLayout } from './AuthLayout';

const meta = {
  title: 'Templates/AuthLayout',
  component: AuthLayout,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    brand: 'Acme',
    title: 'Sign in',
    description: 'Welcome back. Sign in to continue.',
    footer: (
      <>
        New here? <Link href="#sign-up">Create an account</Link>
      </>
    ),
    children: (
      <Form>
        <FormField label="Email" name="email" type="email" autoComplete="email" required />
        <FormField label="Password" name="password" required>
          <InputPassword autoComplete="current-password" />
        </FormField>
        <Checkbox name="remember" label="Keep me signed in" />
        <Button type="submit" block>
          Sign in
        </Button>
      </Form>
    ),
  },
} satisfies Meta<typeof AuthLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignIn: Story = {};
