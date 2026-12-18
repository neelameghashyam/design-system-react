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

/**
 * Any validator that follows https://standardschema.dev, such as Zod, Valibot or ArkType.
 * Only the parts a form needs, so the kit depends on none of them.
 */
export interface FormSchema<Output = unknown> {
  readonly '~standard': {
    readonly version: 1;
    readonly vendor: string;
    readonly validate: (value: unknown) => SchemaResult<Output> | Promise<SchemaResult<Output>>;
    readonly types?: { readonly input: unknown; readonly output: Output } | undefined;
  };
}

type SchemaResult<Output> = { readonly value: Output; readonly issues?: undefined } | { readonly issues: readonly SchemaIssue[] };

interface SchemaIssue {
  readonly message: string;
  readonly path?: readonly (PropertyKey | { readonly key: PropertyKey })[] | undefined;
}

/** The first message of each field. Nested fields use dots: `address.city`. */
export function issuesToErrors(issues: readonly SchemaIssue[]): FormErrors {
  const errors: FormErrors = {};
  for (const { message, path = [] } of issues) {
    const name = path.map((part) => String(typeof part === 'object' ? part.key : part)).join('.');
    errors[name] ??= message;
  }
  return errors;
}

/** A value from a form: text, a file, or several of them for a name that repeats. */
export type FormValue = FormDataEntryValue | FormDataEntryValue[] | FormValues;
export interface FormValues {
  [name: string]: FormValue;
}

/**
 * The values of a form as an object. A name that repeats, such as checkboxes, gives an array,
 * and dots nest: `address.city` gives `{ address: { city } }`.
 */
export function formValues(form: HTMLFormElement): FormValues {
  const data = new FormData(form);
  const values: FormValues = {};
  for (const name of new Set(data.keys())) {
    const all = data.getAll(name);
    const keys = name.split('.');
    let target = values;
    for (const key of keys.slice(0, -1)) target = (target[key] ??= {}) as FormValues;
    target[keys[keys.length - 1]!] = all.length > 1 ? all : all[0]!;
  }
  return values;
}
