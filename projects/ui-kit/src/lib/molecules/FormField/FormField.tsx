import { useId, useMemo, type ComponentProps, type ReactNode } from 'react';
import { Input, type InputProps } from '../../atoms/Input/Input';
import { Label } from '../../atoms/Label/Label';
import { cx, joinIds } from '../../internal/cx';
import { FieldContext, type FieldContextValue } from '../../internal/field';
import { useFormError } from '../../internal/form';

export interface FormFieldProps extends Omit<InputProps, 'children'> {
  label: ReactNode;
  /** Identifies the field in a Form, and is passed to the control. */
  name?: string;
  required?: boolean;
  /** Under the label: what the field is for. */
  description?: ReactNode;
  /** Under the control: how to fill it in. The error replaces it. */
  hint?: ReactNode;
  error?: string;
  orientation?: 'vertical' | 'horizontal';
  /** The control. Without it, the field renders an Input with the other props. */
  children?: ReactNode;
  className?: string;
  style?: ComponentProps<'div'>['style'];
}

/**
 * A label, description, hint and error around any control. The control inside gets its id,
 * name, `aria-describedby`, `aria-invalid` and `aria-required` by itself.
 */
export function FormField({ label, name, required = false, description, hint, error, orientation = 'vertical', children, className, style, ...inputProps }: FormFieldProps) {
  const id = useId();
  const ids = { control: `${id}-control`, label: `${id}-label`, description: `${id}-description`, hint: `${id}-hint`, error: `${id}-error` };
  const formError = useFormError(name);
  const message = error ?? formError;

  const context = useMemo<FieldContextValue>(
    () => ({
      id: ids.control,
      labelId: ids.label,
      name,
      required,
      invalid: !!message,
      describedBy: joinIds(description && ids.description, message ? ids.error : hint && ids.hint),
    }),
    [ids.control, ids.label, ids.description, ids.error, ids.hint, name, required, message, description, hint]
  );

  return (
    <div className={cx('cu-form-field', `cu-form-field--${orientation}`, className)} style={style} data-invalid={message ? '' : undefined}>
      <div className="cu-form-field__heading">
        <Label id={ids.label} htmlFor={ids.control} required={required} className="cu-form-field__label">
          {label}
        </Label>
        {description && (
          <span id={ids.description} className="cu-form-field__hint">
            {description}
          </span>
        )}
      </div>
      <div className="cu-form-field__control">
        <FieldContext.Provider value={context}>{children ?? <Input {...inputProps} />}</FieldContext.Provider>
        {message ? (
          <span id={ids.error} className="cu-control-error">
            {message}
          </span>
        ) : (
          hint && (
            <span id={ids.hint} className="cu-form-field__hint">
              {hint}
            </span>
          )
        )}
      </div>
    </div>
  );
}
