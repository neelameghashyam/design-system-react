import { Check, TriangleAlert } from 'lucide-react';
import { useLayoutEffect, useRef, useState, type ComponentProps } from 'react';
import { Icon, renderIcon } from '../../atoms/Icon/Icon';
import { VisuallyHidden } from '../../atoms/VisuallyHidden/VisuallyHidden';
import { useControllableState } from '../../hooks/useControllableState';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import type { IconSource } from '../../internal/types';

export interface StepItem {
  title: string;
  description?: string;
  /** Replaces the number. */
  icon?: IconSource;
  /** Something in this step needs fixing. */
  error?: boolean;
  disabled?: boolean;
}

export interface StepperProps extends Omit<ComponentProps<'ol'>, 'onChange'> {
  items: StepItem[];
  /** Position of the current step, from 0. One past the end means all are done. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  orientation?: 'horizontal' | 'vertical';
  /** Only lets people go back, not skip ahead. */
  linear?: boolean;
  label?: string;
  completedLabel?: string;
  errorLabel?: string;
}

/** The steps of a longer task, such as a checkout, and how far along it is. */
export function Stepper({
  items,
  value,
  defaultValue = 0,
  onValueChange,
  orientation = 'horizontal',
  linear = true,
  label,
  completedLabel,
  errorLabel,
  className,
  ...props
}: StepperProps) {
  const [current, setCurrent] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const text = useText({ label, completedLabel, errorLabel }, { label: 'progress', completedLabel: 'stepCompleted', errorLabel: 'stepNeedsAttention' });

  // A horizontal stepper that does not fit shows only the current step's title. The width it
  // needs in full is kept, so it goes back once there is room again.
  const list = useRef<HTMLOListElement>(null);
  const [compact, setCompact] = useState(false);
  const titles = items.map((item) => item.title).join('\n');

  useLayoutEffect(() => {
    const element = list.current;
    if (!element || orientation !== 'horizontal' || typeof ResizeObserver === 'undefined') return;
    let fullWidth = 0;
    let isCompact = false;
    const fit = () => {
      if (!isCompact && element.scrollWidth > element.clientWidth) {
        fullWidth = element.scrollWidth;
        isCompact = true;
      } else if (isCompact && element.clientWidth >= fullWidth) {
        isCompact = false;
      }
      setCompact(isCompact);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    for (const step of element.querySelectorAll('.cu-stepper__button')) observer.observe(step);
    return () => {
      observer.disconnect();
      setCompact(false);
    };
  }, [orientation, titles]);

  return (
    <ol
      ref={list}
      className={cx('cu-stepper', `cu-stepper--${orientation}`, compact && orientation === 'horizontal' && 'cu-stepper--compact', className)}
      aria-label={text.label}
      {...props}
    >
      {items.map((item, index) => {
        const status = item.error ? 'error' : index < current ? 'done' : index === current ? 'current' : 'todo';
        const hidden = status === 'error' ? text.errorLabel : status === 'done' ? text.completedLabel : undefined;
        return (
          <li key={index} className={cx('cu-stepper__step', index < current && 'cu-stepper__step--done')}>
            <button
              type="button"
              className={cx('cu-stepper__button', `cu-stepper__button--${status}`)}
              disabled={item.disabled || (linear && index > current)}
              aria-current={index === current ? 'step' : undefined}
              onClick={() => setCurrent(index)}
            >
              <span className="cu-stepper__marker" aria-hidden="true">
                {status === 'error' ? (
                  <Icon icon={TriangleAlert} size="sm" />
                ) : status === 'done' ? (
                  <Icon icon={Check} size="sm" />
                ) : item.icon ? (
                  renderIcon(item.icon, 'sm')
                ) : (
                  index + 1
                )}
              </span>
              <span className="cu-stepper__text">
                <span className="cu-stepper__title">{item.title}</span>
                {hidden && <VisuallyHidden>, {hidden}</VisuallyHidden>}
                {item.description && <span className="cu-stepper__description">{item.description}</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
