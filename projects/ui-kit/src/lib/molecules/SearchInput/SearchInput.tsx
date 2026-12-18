import { Search, X } from 'lucide-react';
import { useRef } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { Input, type InputProps } from '../../atoms/Input/Input';
import { useControllableState } from '../../hooks/useControllableState';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { mergeRefs } from '../../internal/refs';

export interface SearchInputProps extends Omit<InputProps, 'value' | 'defaultValue' | 'type' | 'icon'> {
  value?: string;
  defaultValue?: string;
  /** Shows a button that empties the field. */
  clearable?: boolean;
  clearLabel?: string;
}

/** A field for searching, with a search icon and a button to clear it. */
export function SearchInput({ value, defaultValue = '', onValueChange, clearable = true, clearLabel, placeholder, className, ref, ...props }: SearchInputProps) {
  const [current, setCurrent] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const text = useText({ clearLabel, placeholder }, { clearLabel: 'clearSearch', placeholder: 'search' });
  const input = useRef<HTMLInputElement>(null);
  return (
    <Input
      ref={mergeRefs(ref, input)}
      type="search"
      icon={Search}
      placeholder={text.placeholder}
      className={cx('cu-search', className)}
      value={current}
      onValueChange={setCurrent}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && current) {
          event.preventDefault();
          setCurrent('');
        }
      }}
      suffix={
        clearable &&
        current && (
          <button
            type="button"
            className="cu-control__button"
            aria-label={text.clearLabel}
            onClick={() => {
              setCurrent('');
              input.current?.focus();
            }}
          >
            <Icon icon={X} size="sm" />
          </button>
        )
      }
      {...props}
    />
  );
}
