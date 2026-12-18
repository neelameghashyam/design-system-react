import { createContext, useContext, useId } from 'react';
import { joinIds } from './cx';

/** What FormField tells the control inside it. */
export interface FieldContextValue {
  id: string;
  labelId: string;
  name?: string | undefined;
  describedBy?: string | undefined;
  invalid: boolean;
  required: boolean;
  disabled?: boolean | undefined;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

interface FieldOptions {
  error?: string | undefined;
  id?: string | undefined;
  name?: string | undefined;
  required?: boolean | undefined;
  'aria-describedby'?: string | undefined;
}

/**
 * Connects a form control to the FormField around it, if there is one, and to its own error
 * message. The control's own props win over the field's.
 */
export function useField(options: FieldOptions) {
  const field = useContext(FieldContext);
  const errorId = useId();
  const invalid = !!options.error || !!field?.invalid;
  const required = options.required ?? field?.required ?? false;

  return {
    field,
    errorId,
    invalid,
    required,
    /** Attributes for the native control, or anything else a label can point at. */
    control: {
      id: options.id ?? field?.id,
      name: options.name ?? field?.name,
      'aria-invalid': invalid || undefined,
      'aria-required': required || undefined,
      'aria-describedby': joinIds(options['aria-describedby'], field?.describedBy, options.error && errorId),
    },
    /** Attributes for a group of controls, which is labelled by reference instead. */
    group: {
      'aria-labelledby': field?.labelId,
      'aria-invalid': invalid || undefined,
      'aria-required': required || undefined,
      'aria-describedby': joinIds(options['aria-describedby'], field?.describedBy, options.error && errorId),
    },
  };
}
