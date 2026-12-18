import { AuthLayout, Button, Checkbox, Form, FormField, InputPassword, Link, useToast } from '@neelameghashyam/ui-kit-react';

export function SignInExample() {
  const toast = useToast();
  return (
    <AuthLayout
      brand="Acme"
      title="Sign in"
      description="Welcome back."
      footer={
        <>
          New here? <Link href="#/templates">Back to the templates</Link>
        </>
      }
    >
      <Form
        validate={(values) => ({
          email: String(values.email ?? '').includes('@') ? undefined : 'Enter an email address, like name@example.com.',
          password: values.password ? undefined : 'Enter your password.',
        })}
        onSubmit={async (values, { setErrors }) => {
          await new Promise((resolve) => setTimeout(resolve, 600));
          if (values.password !== 'secret') return setErrors({ password: 'That password is not right. Try “secret”.' });
          toast.add({ title: 'Signed in', variant: 'success' });
          window.location.hash = '#/examples/dashboard';
        }}
      >
        {({ submitting }) => (
          <>
            <FormField label="Email" name="email" type="email" autoComplete="email" required />
            <FormField label="Password" name="password" required>
              <InputPassword autoComplete="current-password" />
            </FormField>
            <Checkbox name="remember" label="Keep me signed in" />
            <Button type="submit" block loading={submitting}>
              Sign in
            </Button>
          </>
        )}
      </Form>
    </AuthLayout>
  );
}
