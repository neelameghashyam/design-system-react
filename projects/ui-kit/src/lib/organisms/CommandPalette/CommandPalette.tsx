import { Search } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { renderIcon, Icon } from '../../atoms/Icon/Icon';
import { Kbd } from '../../atoms/Kbd/Kbd';
import { Link } from '../../atoms/Link/Link';
import { Spinner } from '../../atoms/Spinner/Spinner';
import { VisuallyHidden } from '../../atoms/VisuallyHidden/VisuallyHidden';
import { useControllableState } from '../../hooks/useControllableState';
import { useMessages } from '../../provider/context';
import type { MenuItem } from '../../internal/menu';
import { useRemote, type Loader } from '../../internal/remote';
import { normalize } from '../../internal/text';

export interface CommandItem extends Pick<MenuItem, 'label' | 'icon' | 'description' | 'shortcut' | 'disabled' | 'href' | 'external'> {
  /** Has to be unique. Also what "recent" remembers. */
  id: string;
  /** Other words people may search for. */
  keywords?: string[];
  onSelect?: () => void;
}

export interface CommandGroup {
  label: string;
  items: CommandItem[];
}

/** Its texts. Each one defaults to the app's messages. */
export interface CommandPaletteLabels {
  title: string;
  placeholder: string;
  recent: string;
  empty: string;
  failed: string;
}

export interface CommandPaletteProps {
  /** Optional. The keyboard shortcut opens it without this too. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  groups?: CommandGroup[];
  /** Fetches more groups for what was typed. They come after `groups`. */
  loadGroups?: Loader<CommandGroup[]>;
  /** The letter that opens it together with Ctrl, or ⌘ on a Mac. Pass `false` for none. */
  hotkey?: string | false;
  /** Where to remember recent choices in this browser. Leave out to not remember them. */
  recentKey?: string;
  /** Called with the chosen item, after its own `onSelect`. */
  onSelect?: (item: CommandItem) => void;
  labels?: Partial<CommandPaletteLabels>;
}

const RECENT_MAX = 5;

// Browsers can refuse storage, and then there is simply nothing recent.
function readRecent(key: string | undefined): string[] {
  if (!key || typeof localStorage === 'undefined') return [];
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

/** Search for anything to go to or do, opened with Ctrl+K or ⌘K. */
export function CommandPalette({ open, defaultOpen = false, onOpenChange, groups = [], loadGroups, hotkey = 'k', recentKey, onSelect, labels }: CommandPaletteProps) {
  const messages = useMessages();
  const text: CommandPaletteLabels = {
    title: messages.commandsTitle,
    placeholder: messages.search,
    recent: messages.recent,
    empty: messages.noResults,
    failed: messages.loadResultsFailed,
    ...labels,
  };
  const [isOpen, setOpenState] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  const [search, setSearch] = useState('');
  const [active, setActive] = useState(0);
  const [recentIds, setRecentIds] = useState(() => readRecent(recentKey));
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();

  const setOpen = (next: boolean) => {
    setOpenState(next);
    setSearch('');
    setActive(0);
  };

  const toggle = useRef(() => {});
  useEffect(() => {
    toggle.current = () => setOpen(!isOpen);
  });
  useEffect(() => {
    if (!hotkey) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== hotkey.toLowerCase() || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
      event.preventDefault(); // browsers use Ctrl+K for the address bar
      toggle.current();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hotkey]);

  // Results ----------------------------------------------------------------------
  const remote = useRemote(loadGroups, isOpen, search);
  const query = normalize(search.trim());
  const matches = ({ label, description, keywords = [] }: CommandItem) => [label, description ?? '', ...keywords].some((word) => normalize(word).includes(query));
  let shown: CommandGroup[];
  if (query) {
    shown = groups.map(({ label, items }) => ({ label, items: items.filter(matches) }));
  } else {
    const all = groups.flatMap(({ items }) => items);
    const recent = recentIds.flatMap((id) => all.find((item) => item.id === id) ?? []);
    shown = [{ label: text.recent, items: recent }, ...groups.map(({ label, items }) => ({ label, items: items.filter((item) => !recent.includes(item)) }))];
  }
  shown = [...shown, ...(remote.results ?? [])].filter(({ items }) => items.length);
  const flat = shown.flatMap(({ items }) => items);
  const enabled = flat.map((item, index) => (item.disabled ? -1 : index)).filter((index) => index >= 0);
  // Results can arrive or go while someone types; Enter then takes the first one.
  const current = enabled.includes(active) ? active : (enabled[0] ?? -1);
  const optionId = (index: number) => `${listId}-${index}`;

  useEffect(() => {
    if (isOpen && current >= 0) document.getElementById(`${listId}-${current}`)?.scrollIntoView?.({ block: 'nearest' });
  }, [isOpen, current, listId]);

  const remember = (id: string) => {
    if (!recentKey) return;
    const next = [id, ...readRecent(recentKey).filter((other) => other !== id)].slice(0, RECENT_MAX);
    setRecentIds(next);
    try {
      localStorage.setItem(recentKey, JSON.stringify(next));
    } catch {
      // Kept for as long as this page is open.
    }
  };

  const choose = (item: CommandItem) => {
    if (item.disabled) return;
    remember(item.id);
    setOpen(false);
    item.onSelect?.();
    onSelect?.(item);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!enabled.length) return;
    const at = enabled.indexOf(current);
    const moves: Record<string, number | undefined> = {
      ArrowDown: enabled[(at + 1) % enabled.length],
      ArrowUp: enabled[(at - 1 + enabled.length) % enabled.length],
    };
    if (event.key in moves) {
      event.preventDefault();
      setActive(moves[event.key]!);
    } else if (event.key === 'Enter' && current >= 0) {
      event.preventDefault();
      const item = flat[current]!;
      // A link is followed by clicking it, so the app's router sees it too.
      if (item.href !== undefined) document.getElementById(optionId(current))?.click();
      else choose(item);
    }
  };

  let position = -1;
  return (
    <Dialog.Root open={isOpen} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="cu-command-overlay cu-dialog-overlay" onClick={(event) => event.target === event.currentTarget && setOpen(false)}>
          <Dialog.Content
            className="cu-command"
            aria-describedby={undefined}
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              input.current?.focus();
            }}
            onInteractOutside={(event) => event.preventDefault()}
          >
            <VisuallyHidden>
              <Dialog.Title>{text.title}</Dialog.Title>
            </VisuallyHidden>
            <div className="cu-command__search">
              <Icon icon={Search} />
              <input
                ref={input}
                className="cu-control__native"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={current >= 0 ? optionId(current) : undefined}
                aria-label={text.title}
                placeholder={text.placeholder}
                autoComplete="off"
                spellCheck={false}
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
              />
              {remote.fetching && <Spinner size="sm" />}
            </div>
            <div id={listId} role="listbox" className="cu-command__list" aria-label={text.title}>
              {shown.map((group) => (
                <div key={group.label} role="group" aria-label={group.label}>
                  <div className="cu-menu__label" aria-hidden="true">
                    {group.label}
                  </div>
                  {group.items.map((item) => {
                    position += 1;
                    const index = position;
                    const shared = {
                      id: optionId(index),
                      role: 'option',
                      tabIndex: -1,
                      'aria-selected': index === current,
                      'aria-disabled': item.disabled || undefined,
                      'data-disabled': item.disabled ? '' : undefined,
                      'data-highlighted': index === current ? '' : undefined,
                      className: 'cu-menu__item',
                      onMouseMove: () => index !== current && !item.disabled && setActive(index),
                      onClick: () => choose(item),
                    };
                    const content = (
                      <>
                        {renderIcon(item.icon)}
                        <span className="cu-menu__text">
                          {item.label}
                          {item.description && <span className="cu-menu__description">{item.description}</span>}
                        </span>
                        {item.shortcut && <Kbd className="cu-menu__shortcut" keys={item.shortcut} size="sm" />}
                      </>
                    );
                    return item.href !== undefined ? (
                      <Link key={item.id} {...shared} href={item.href} external={item.external} unstyled>
                        {content}
                      </Link>
                    ) : (
                      <div key={item.id} {...shared}>
                        {content}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            {!flat.length && !remote.fetching && (
              <div className="cu-menu__empty" role="status">
                {remote.failed ? text.failed : text.empty}
              </div>
            )}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
