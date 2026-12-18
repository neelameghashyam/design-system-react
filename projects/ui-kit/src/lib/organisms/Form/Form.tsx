import { useEffect, useMemo, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { FormContext, formValues, issuesToErrors, type FormErrors, type FormSchema, type FormValues } from '../../internal/form';

export type { FormErrors, FormSchema, FormValue, FormValues } from '../../internal/form';

export interface FormHelpers {
  /** Shows errors the app found itself, such as from a server, and goes to the first. */
  setErrors: (errors: FormErrors) => void;
  /** Empties the form and its errors. */
  reset: () => void;
}

export interface FormState {
  submitting: boolean;
  errors: FormErrors;
}

export interface FormProps<Output = FormValues> extends Omit<ComponentProps<'form'>, 'onSubmit' | 'onInvalid' | 'children'> {
  /** Checks the values, such as a Zod or Valibot schema. Anything that supports Standard Schema. */
  schema?: FormSchema<Output>;
  /** Checks the values with plain code, after `schema`. Returns messages by field name. */
  validate?: (values: FormValues) => FormErrors | Promise<FormErrors>;
  /**
   * Gets the result of the schema, or the form's values. While its promise is pending, the
   * form can't be submitted again.
   */
  onSubmit?: (values: Output, helpers: FormHelpers) => unknown;
  /** Submitting was refused because of these. */
  onInvalid?: (errors: FormErrors) => void;
  disabled?: boolean;
  /** Fields, and buttons. A function gets whether it is submitting and the errors. */
  children?: ReactNode | ((state: FormState) => ReactNode);
}

const FOCUSABLE = 'input:not([type="hidden"]), textarea, select, button, [tabindex="0"]';

/**
 * A form that checks its values on submit and shows each error in the FormField with that
 * name. Fields need only a `name`: the values come from the form itself, controlled or not.
 */
export function Form<Output = FormValues>({ schema, validate, onSubmit, onInvalid, disabled = false, className, children, ...props }: FormProps<Output>) {
  const form = useRef<HTMLFormElement>(null);
  const [submitting, setSubmitting] = useState(false);
  /** Errors from checking. Once shown, they go as soon as they are fixed. */
  const [found, setFound] = useState<FormErrors>({});
  /** Errors the app set. Each holds until its field changes. */
  const [given, setGiven] = useState<FormErrors>({});
  const [focusError, setFocusError] = useState(0);
  const latest = useRef(0);

  const errors = useMemo(() => Object.fromEntries(Object.entries({ ...found, ...given }).filter(([, message]) => message)), [found, given]);

  useEffect(() => {
    if (!focusError) return;
    for (const control of form.current?.querySelectorAll('[data-invalid] .cu-form-field__control, [aria-invalid="true"]') ?? []) {
      const candidates = control.matches(FOCUSABLE) ? [control] : [...control.querySelectorAll(FOCUSABLE)];
      const target = candidates.find((element) => (element as HTMLElement).tabIndex >= 0 && !element.matches(':disabled') && !element.closest('[aria-hidden="true"]'));
      if (target) return (target as HTMLElement).focus();
    }
  }, [focusError]);

  const check = async () => {
    const run = ++latest.current;
    const values = formValues(form.current!);
    const result = await schema?.['~standard'].validate(values);
    const problems = { ...(await validate?.(values)), ...(result?.issues && issuesToErrors(result.issues)) };
    return {
      errors: Object.fromEntries(Object.entries(problems).filter(([, message]) => message)),
      value: (result && !result.issues ? result.value : values) as Output,
      current: run === latest.current,
    };
  };

  const helpers: FormHelpers = {
    setErrors: (next) => {
      setGiven(next);
      setFocusError((n) => n + 1);
    },
    reset: () => form.current?.reset(),
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || disabled) return;
    setSubmitting(true);
    try {
      const result = await check();
      setFound(result.errors);
      setGiven({});
      if (Object.keys(result.errors).length) {
        onInvalid?.(result.errors);
        setFocusError((n) => n + 1);
      } else {
        await onSubmit?.(result.value, helpers);
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Fixes count while typing; new problems wait for the next submit.
  const recheck = async (event: FormEvent<HTMLFormElement>) => {
    const name = (event.target as HTMLInputElement).name;
    if (name && given[name]) setGiven(({ [name]: _, ...rest }) => rest);
    if (!Object.keys(found).length) return;
    const result = await check();
    if (!result.current) return;
    setFound((previous) => Object.fromEntries(Object.keys(previous).filter((key) => result.errors[key]).map((key) => [key, result.errors[key]])));
  };

  const context = useMemo(() => ({ errors, disabled }), [errors, disabled]);

  return (
    <form
      ref={form}
      className={cx('cu-form', className)}
      noValidate
      aria-busy={submitting || undefined}
      onSubmit={submit}
      onChange={recheck}
      onReset={() => {
        latest.current++;
        setFound({});
        setGiven({});
      }}
      {...props}
    >
      <FormContext.Provider value={context}>
        <fieldset className="cu-form__fields" disabled={disabled}>
          {typeof children === 'function' ? children({ submitting, errors }) : children}
        </fieldset>
      </FormContext.Provider>
    </form>
  );
}
