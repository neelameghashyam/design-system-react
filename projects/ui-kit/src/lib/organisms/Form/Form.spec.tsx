import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FormField } from '../../molecules/FormField/FormField';
import { formValues, type FormSchema } from '../../internal/form';
import { Form } from './Form';

const validate = (values: Record<string, unknown>) => ({ email: String(values.email ?? '').includes('@') ? undefined : 'Enter an email.' });

describe('Form', () => {
  it('shows errors in the fields on submit, focuses the first, and clears them once fixed', async () => {
    const onSubmit = vi.fn();
    const onInvalid = vi.fn();
    render(
      <Form validate={validate} onSubmit={onSubmit} onInvalid={onInvalid}>
        <FormField label="Name" name="name" />
        <FormField label="Email" name="email" />
        <button type="submit">Save</button>
      </Form>
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onInvalid).toHaveBeenCalledWith({ email: 'Enter an email.' });
    const email = screen.getByRole('textbox', { name: 'Email' });
    expect(email).toHaveAccessibleDescription('Enter an email.');
    expect(email).toHaveFocus();
    await userEvent.type(email, 'a@b.c');
    expect(email).not.toHaveAttribute('aria-invalid');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).toHaveBeenCalledWith({ name: '', email: 'a@b.c' }, expect.anything());
  });

  it('uses a Standard Schema and shows errors the app sets', async () => {
    const schema: FormSchema<{ email: string }> = {
      '~standard': { version: 1, vendor: 'test', validate: (value) => ({ value: { email: String((value as { email: string }).email).trim() } }) },
    };
    render(
      <Form schema={schema} onSubmit={(values, { setErrors }) => setErrors({ email: `${values.email} is taken.` })}>
        <FormField label="Email" name="email" defaultValue=" ada@example.com " />
        <button type="submit">Save</button>
      </Form>
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('ada@example.com is taken.')).toBeInTheDocument();
  });

  it('reads repeated and nested names', () => {
    const form = document.createElement('form');
    form.innerHTML = '<input name="tags" value="a"><input name="tags" value="b"><input name="address.city" value="Oslo">';
    expect(formValues(form)).toEqual({ tags: ['a', 'b'], address: { city: 'Oslo' } });
  });
});
