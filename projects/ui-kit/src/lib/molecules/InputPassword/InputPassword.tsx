import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Icon } from '../../atoms/Icon/Icon';
import { Input, type InputProps } from '../../atoms/Input/Input';
import { useText } from '../../provider/context';

export interface InputPasswordProps extends Omit<InputProps, 'type' | 'suffix'> {
  showLabel?: string;
  hideLabel?: string;
}

/** A password field with a button that shows what was typed. */
export function InputPassword({ showLabel, hideLabel, disabled, ...props }: InputPasswordProps) {
  const [visible, setVisible] = useState(false);
  const text = useText({ showLabel, hideLabel }, { showLabel: 'showPassword', hideLabel: 'hidePassword' });
  return (
    <Input
      type={visible ? 'text' : 'password'}
      autoCapitalize="off"
      spellCheck={false}
      disabled={disabled}
      {...props}
      suffix={
        <button
          type="button"
          className="cu-control__button"
          aria-label={visible ? text.hideLabel : text.showLabel}
          aria-pressed={visible}
          disabled={disabled}
          onClick={() => setVisible((v) => !v)}
        >
          <Icon icon={visible ? EyeOff : Eye} />
        </button>
      }
    />
  );
}
