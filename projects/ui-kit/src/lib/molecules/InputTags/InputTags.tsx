import { X } from 'lucide-react';
import { useRef, useState, type ComponentProps, type KeyboardEvent } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { useField } from '../../internal/field';
import { FieldError } from '../../internal/FieldError';
import type { Size } from '../../internal/types';

export interface InputTagsProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'size' | 'onChange'> {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Most tags allowed. Unlimited by default. */
  max?: number;
  /** A character that adds the tag, as well as Enter. */
  separator?: string;
  size?: Size;
  error?: string;
  removeLabel?: (tag: string) => string;
}

/** A field for several short values, such as email addresses or labels. */
export function InputTags({
  value,
  defaultValue = [],
  onValueChange,
  max = Infinity,
  separator = ',',
  size = 'md',
  error,
  removeLabel,
  disabled,
  placeholder,
  name,
  className,
  style,
  ...props
}: InputTagsProps) {
  const [tags, setTags] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const text = useText({ removeLabel }, { removeLabel: 'remove' });
  const { control, errorId, invalid, field } = useField({ error, ...props });

  const add = (raw: string) => {
    const fresh = raw
      .split(separator)
      .map((tag) => tag.trim())
      .filter((tag, index, all) => tag && !tags.includes(tag) && all.indexOf(tag) === index);
    if (fresh.length) setTags([...tags, ...fresh].slice(0, Math.max(tags.length, max)));
    setDraft('');
  };

  const remove = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
    input.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && draft.trim()) {
      event.preventDefault();
      add(draft);
    } else if (event.key === 'Backspace' && !draft && tags.length) {
      setTags(tags.slice(0, -1));
    }
  };

  const fieldName = name ?? field?.name;

  return (
    <div className={cx('cu-control-wrap', className)} style={style}>
      {/* Clicking the box focuses the text field, like a native control. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <div
        className={cx('cu-control cu-control--tags', `cu-control--${size}`, invalid && 'cu-control--error', disabled && 'cu-control--disabled')}
        onClick={(event) => event.target === event.currentTarget && input.current?.focus()}
      >
        {tags.map((tag) => (
          <span key={tag} className="cu-tag">
            {tag}
            <button type="button" className="cu-tag__remove" aria-label={text.removeLabel(tag)} disabled={disabled} onClick={() => remove(tag)}>
              <Icon icon={X} size="sm" />
            </button>
          </span>
        ))}
        <input
          ref={input}
          className="cu-control__native"
          value={draft}
          placeholder={tags.length ? undefined : placeholder}
          disabled={disabled || tags.length >= max}
          onChange={(event) => {
            const next = event.target.value;
            if (next.includes(separator)) add(next);
            else setDraft(next);
          }}
          onKeyDown={onKeyDown}
          onBlur={() => draft.trim() && add(draft)}
          onPaste={(event) => {
            const pasted = event.clipboardData.getData('text');
            if (pasted.includes(separator) || pasted.includes('\n')) {
              event.preventDefault();
              add(pasted.replace(/\n/g, separator));
            }
          }}
          {...props}
          {...control}
          name={undefined}
        />
      </div>
      {fieldName && tags.map((tag) => <input key={tag} type="hidden" name={fieldName} value={tag} />)}
      <FieldError id={errorId} error={error} />
    </div>
  );
}
