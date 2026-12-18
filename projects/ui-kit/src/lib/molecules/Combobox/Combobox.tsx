import { Check, ChevronDown, Plus, X } from 'lucide-react';
import { Popover } from 'radix-ui';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, renderIcon } from '../../atoms/Icon/Icon';
import { Spinner } from '../../atoms/Spinner/Spinner';
import { useControllableState } from '../../hooks/useControllableState';
import { useText } from '../../provider/context';
import { cx } from '../../internal/cx';
import { useField } from '../../internal/field';
import { FieldError } from '../../internal/FieldError';
import { flatten, toGroups, type OptionItem, type Options } from '../../internal/options';
import type { IconSource, Size } from '../../internal/types';

/** Fetches options for what was typed. Calls wait until typing pauses, and a newer one aborts the one before. */
export type OptionsLoader = (search: string, signal: AbortSignal) => Promise<Options>;

interface ComboboxBaseProps {
  items?: Options;
  /** Fetches options for what was typed, instead of filtering `items`. */
  loadItems?: OptionsLoader;
  /** Offers to add what was typed when nothing matches it exactly. See `onCreate`. */
  creatable?: boolean;
  /** The app adds the option, and selects it if it wants to. */
  onCreate?: (search: string) => void;
  loading?: boolean;
  placeholder?: string;
  size?: Size;
  icon?: IconSource;
  disabled?: boolean;
  required?: boolean;
  /** Name for forms. */
  name?: string;
  id?: string;
  error?: string;
  emptyText?: string;
  errorText?: string;
  openLabel?: string;
  createLabel?: (search: string) => string;
  removeLabel?: (label: string) => string;
  /** Renders an option, instead of its icon, label and description. */
  renderItem?: (item: OptionItem) => ReactNode;
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export interface SingleComboboxProps extends ComboboxBaseProps {
  multiple?: false;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

export interface MultipleComboboxProps extends ComboboxBaseProps {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export type ComboboxProps = SingleComboboxProps | MultipleComboboxProps;

const DEBOUNCE = 250;

/** Lower case without accents, so "Zurich" finds "Zürich". */
const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const toArray = (value: string | string[] | null | undefined) => (Array.isArray(value) ? value : value ? [value] : []);

/** A text field that filters a list of options as people type, for long or remote lists. */
export function Combobox(props: ComboboxProps) {
  const {
    items = [],
    loadItems,
    creatable = false,
    onCreate,
    loading = false,
    placeholder,
    size = 'md',
    icon,
    disabled = false,
    required,
    name,
    id,
    error,
    emptyText,
    errorText,
    openLabel,
    createLabel,
    removeLabel,
    renderItem,
    className,
  } = props;
  const multiple = props.multiple === true;
  const text = useText(
    { placeholder, emptyText, errorText, openLabel, createLabel, removeLabel },
    { placeholder: 'search', emptyText: 'noResults', errorText: 'loadOptionsFailed', openLabel: 'showOptions', createLabel: 'addOption', removeLabel: 'remove' }
  );
  const { control, errorId, invalid, field } = useField({ error, id, required, 'aria-describedby': props['aria-describedby'] });
  const [selected, setSelected] = useControllableState<string[]>({
    value: props.value === undefined ? undefined : toArray(props.value),
    defaultValue: toArray(props.defaultValue),
    onChange: (next) => {
      if (props.multiple) props.onValueChange?.(next);
      else props.onValueChange?.(next[0] ?? null);
    },
  });

  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  /** What was typed since the list opened, or null while the field shows the chosen label. */
  const [search, setSearch] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const query = (search ?? '').trim();

  // Remote options ---------------------------------------------------------------
  const [remote, setRemote] = useState<{ results: Options; fetching: boolean; failed: boolean }>({ results: [], fetching: false, failed: false });
  const [known, setKnown] = useState(() => new Map<string, OptionItem>());
  const loader = useRef(loadItems);
  useEffect(() => {
    loader.current = loadItems;
  });
  const remoteMode = !!loadItems;
  useEffect(() => {
    if (!remoteMode || !open) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setRemote((previous) => ({ ...previous, fetching: true, failed: false }));
      loader.current?.(query, controller.signal).then(
        (results) => {
          if (controller.signal.aborted) return;
          setRemote({ results, fetching: false, failed: false });
          setKnown((previous) => new Map([...previous, ...flatten(results).map((item) => [item.value, item] as const)]));
        },
        () => !controller.signal.aborted && setRemote({ results: [], fetching: false, failed: true })
      );
    }, DEBOUNCE);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [remoteMode, open, query]);

  // Options ----------------------------------------------------------------------
  const source = remoteMode ? remote.results : items;
  const wanted = remoteMode ? '' : normalize(query);
  const groups = toGroups(source)
    .map((group) => ({ ...group, items: wanted ? group.items.filter((item) => normalize(item.label).includes(wanted)) : group.items }))
    .filter((group) => group.items.length);
  const visible = groups.flatMap((group) => group.items);
  const offsets = groups.map((_, g) => groups.slice(0, g).reduce((total, group) => total + group.items.length, 0));
  const canCreate = creatable && !!query && !visible.some((item) => normalize(item.label) === normalize(query));
  const count = visible.length + (canCreate ? 1 : 0);
  const optionId = (index: number) => `${listId}-${index}`;

  const labelOf = (value: string) => flatten(items).find((item) => item.value === value)?.label ?? known.get(value)?.label ?? value;

  useEffect(() => {
    if (open) document.getElementById(`${listId}-${active}`)?.scrollIntoView?.({ block: 'nearest' });
  }, [open, active, listId]);

  // Actions ----------------------------------------------------------------------
  const close = () => {
    setOpen(false);
    setSearch(null);
  };

  const remember = (item: OptionItem) => {
    if (!known.has(item.value)) setKnown((previous) => new Map(previous).set(item.value, item));
  };

  const choose = (index: number) => {
    if (index === visible.length && canCreate) {
      onCreate?.(query);
      return close();
    }
    const item = visible[index];
    if (!item || item.disabled) return;
    remember(item);
    if (multiple) {
      setSelected(selected.includes(item.value) ? selected.filter((v) => v !== item.value) : [...selected, item.value]);
      setSearch('');
    } else {
      setSelected([item.value]);
      close();
    }
  };

  const step = (from: number, by: number) => {
    for (let i = 1; i <= count; i++) {
      const next = (from + by * i + count * i) % count;
      if (next === visible.length || !visible[next]?.disabled) return next;
    }
    return from;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(event.key === 'ArrowUp' ? Math.max(0, count - 1) : 0);
      } else if (count) setActive(step(active, event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Enter' && open && count) {
      event.preventDefault();
      choose(active);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      close();
    } else if (event.key === 'Backspace' && multiple && !search && selected.length) {
      setSelected(selected.slice(0, -1));
    } else if (event.key === 'Tab' && open) {
      close();
    }
  };

  const fieldName = name ?? field?.name;
  const status = remote.fetching || loading;

  return (
    <div className={cx('cu-control-wrap', className)}>
      <Popover.Root open={open && !disabled} onOpenChange={(next) => !next && close()}>
        <Popover.Anchor asChild>
          {/* Clicking the box focuses the text field, like a native control. */}
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
          <div
            ref={anchor}
            className={cx(
              'cu-control cu-combobox',
              `cu-control--${size}`,
              invalid && 'cu-control--error',
              disabled && 'cu-control--disabled',
              multiple && selected.length > 0 && 'cu-control--tags'
            )}
            onClick={(event) => event.target === event.currentTarget && input.current?.focus()}
          >
            {renderIcon(icon, 'md', 'cu-input__icon')}
            {multiple &&
              selected.map((value) => (
                <span key={value} className="cu-tag">
                  {labelOf(value)}
                  <button
                    type="button"
                    className="cu-tag__remove"
                    aria-label={text.removeLabel(labelOf(value))}
                    disabled={disabled}
                    onClick={() => setSelected(selected.filter((v) => v !== value))}
                  >
                    <Icon icon={X} size="sm" />
                  </button>
                </span>
              ))}
            <input
              ref={input}
              type="text"
              role="combobox"
              autoComplete="off"
              aria-autocomplete="list"
              aria-expanded={open}
              aria-controls={open ? listId : undefined}
              aria-activedescendant={open && count ? optionId(active) : undefined}
              aria-label={props['aria-label']}
              className="cu-control__native"
              placeholder={multiple && selected.length ? undefined : text.placeholder}
              disabled={disabled}
              value={search ?? (multiple || !selected[0] ? '' : labelOf(selected[0]))}
              onChange={(event) => {
                setSearch(event.target.value);
                setOpen(true);
                setActive(0);
              }}
              onClick={() => setOpen(true)}
              onKeyDown={onKeyDown}
              {...control}
              name={undefined}
            />
            {status && <Spinner size="sm" />}
            <button
              type="button"
              tabIndex={-1}
              className="cu-control__button"
              aria-label={text.openLabel}
              aria-expanded={open}
              disabled={disabled}
              onClick={() => {
                if (open) close();
                else setOpen(true);
                input.current?.focus();
              }}
            >
              <Icon icon={ChevronDown} />
            </button>
          </div>
        </Popover.Anchor>
        <Popover.Portal>
          <Popover.Content
            className="cu-menu cu-menu--match-trigger"
            role="presentation"
            align="start"
            sideOffset={4}
            collisionPadding={8}
            onOpenAutoFocus={(event) => event.preventDefault()}
            onCloseAutoFocus={(event) => event.preventDefault()}
            onInteractOutside={(event) => {
              if (anchor.current?.contains(event.target as Node)) event.preventDefault();
            }}
          >
            <div id={listId} role="listbox" aria-multiselectable={multiple || undefined} aria-label={props['aria-label']} aria-labelledby={field?.labelId} className="cu-combobox__viewport">
              {groups.map((group, g) => (
                  <div key={g} role="group" aria-label={group.label}>
                    {group.label && (
                      <div className="cu-menu__label" aria-hidden="true">
                        {group.label}
                      </div>
                    )}
                    {group.items.map((item, i) => {
                      const position = (offsets[g] ?? 0) + i;
                      const on = selected.includes(item.value);
                      return (
                        // Options are chosen through the combobox's keyboard handling.
                        // eslint-disable-next-line jsx-a11y/click-events-have-key-events
                        <div
                          key={item.value}
                          id={optionId(position)}
                          role="option"
                          tabIndex={-1}
                          aria-selected={on}
                          aria-disabled={item.disabled || undefined}
                          data-disabled={item.disabled ? '' : undefined}
                          data-highlighted={position === active ? '' : undefined}
                          className="cu-menu__item"
                          onMouseDown={(event) => event.preventDefault()}
                          onMouseMove={() => position !== active && setActive(position)}
                          onClick={() => choose(position)}
                        >
                          <span className="cu-menu__check">{on && <Icon icon={Check} size="sm" />}</span>
                          <span className="cu-menu__text">
                            {renderItem ? (
                              renderItem(item)
                            ) : (
                              <>
                                {renderIcon(item.icon, 'sm', 'cu-menu__icon')}
                                {item.label}
                                {item.description && <span className="cu-menu__description">{item.description}</span>}
                              </>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
              ))}
              {canCreate && (
                // eslint-disable-next-line jsx-a11y/click-events-have-key-events
                <div
                  id={optionId(visible.length)}
                  role="option"
                  tabIndex={-1}
                  aria-selected={false}
                  data-highlighted={active === visible.length ? '' : undefined}
                  className="cu-menu__item"
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseMove={() => setActive(visible.length)}
                  onClick={() => choose(visible.length)}
                >
                  <span className="cu-menu__check">
                    <Icon icon={Plus} size="sm" />
                  </span>
                  <span className="cu-menu__text">{text.createLabel(query)}</span>
                </div>
              )}
            </div>
            {!count && !remote.fetching && (
              <div className="cu-menu__empty" role="status">
                {remote.failed ? text.errorText : text.emptyText}
              </div>
            )}
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      {fieldName && selected.map((value) => <input key={value} type="hidden" name={fieldName} value={value} disabled={disabled} />)}
      <FieldError id={errorId} error={error} />
    </div>
  );
}
