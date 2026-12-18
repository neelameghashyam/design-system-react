import type { IconSource } from './types';

export interface OptionItem {
  label: string;
  value: string;
  description?: string;
  icon?: IconSource;
  disabled?: boolean;
}

export interface OptionGroup {
  label: string;
  items: OptionItem[];
}

export type Options = (OptionItem | OptionGroup)[];

/** Puts loose items into unlabelled groups, so lists only handle one shape. */
export function toGroups(options: Options): { label?: string; items: OptionItem[] }[] {
  const groups: { label?: string; items: OptionItem[] }[] = [];
  for (const option of options) {
    const last = groups[groups.length - 1];
    if ('items' in option) groups.push(option);
    else if (last && last.label === undefined) last.items.push(option);
    else groups.push({ items: [option] });
  }
  return groups;
}

export function flatten(options: Options): OptionItem[] {
  return options.flatMap((option) => ('items' in option ? option.items : [option]));
}
