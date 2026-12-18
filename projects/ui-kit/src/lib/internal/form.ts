import { createContext, useContext } from 'react';

/** Messages by field name. */
export type FormErrors = Record<string, string | undefined>;

export interface FormContextValue {
  errors: FormErrors;
  disabled: boolean;
}

export const FormContext = createContext<FormContextValue | null>(null);

/** The Form's message for a field, if the field is inside a Form. */
export function useFormError(name: string | undefined): string | undefined {
  const form = useContext(FormContext);
  return name ? form?.errors[name] : undefined;
}
