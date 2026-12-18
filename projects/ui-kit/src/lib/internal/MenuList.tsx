import { Check, ChevronRight } from 'lucide-react';
import type { DropdownMenu } from 'radix-ui';
import { Icon, renderIcon } from '../atoms/Icon/Icon';
import { Kbd } from '../atoms/Kbd/Kbd';
import { Link } from '../atoms/Link/Link';
import { cx } from './cx';
import { toMenuGroups, type MenuItem, type MenuItems } from './menu';

/** DropdownMenu and ContextMenu have the same parts, so one list serves both. */
export type MenuParts = typeof DropdownMenu;

function ItemContent({ item }: { item: MenuItem }) {
  return (
    <>
      {renderIcon(item.icon)}
      <span className="cu-menu__text">
        {item.label}
        {item.description && <span className="cu-menu__description">{item.description}</span>}
      </span>
      {item.shortcut && <Kbd className="cu-menu__shortcut" keys={item.shortcut} size="sm" />}
    </>
  );
}

/** The items of a menu: groups, labels, links, checkboxes and submenus. */
export function MenuList({ items, parts: Menu }: { items: MenuItems; parts: MenuParts }) {
  const groups = toMenuGroups(items);
  const hasChecks = groups.some((group) => group.items.some((item) => item.checked !== undefined));

  return groups.map((group, index) => (
    <Menu.Group key={index}>
      {index > 0 && <Menu.Separator className="cu-menu__separator" />}
      {group.label && <Menu.Label className="cu-menu__label">{group.label}</Menu.Label>}
      {group.items.map((item, itemIndex) => {
        const spacer = hasChecks && <span className="cu-menu__check" />;
        if (item.children) {
          return (
            <Menu.Sub key={itemIndex}>
              <Menu.SubTrigger className="cu-menu__item" disabled={item.disabled} textValue={item.label}>
                {spacer}
                <ItemContent item={item} />
                <Icon icon={ChevronRight} size="sm" flip />
              </Menu.SubTrigger>
              <Menu.Portal>
                <Menu.SubContent className="cu-menu" sideOffset={4} alignOffset={-5}>
                  <MenuList items={item.children} parts={Menu} />
                </Menu.SubContent>
              </Menu.Portal>
            </Menu.Sub>
          );
        }
        if (item.checked !== undefined) {
          return (
            <Menu.CheckboxItem
              key={itemIndex}
              className="cu-menu__item"
              checked={item.checked}
              disabled={item.disabled}
              textValue={item.label}
              onCheckedChange={(checked) => item.onSelect?.(checked === true)}
              onSelect={(event) => event.preventDefault()}
            >
              <span className="cu-menu__check">
                <Menu.ItemIndicator>
                  <Icon icon={Check} size="sm" />
                </Menu.ItemIndicator>
              </span>
              <ItemContent item={item} />
            </Menu.CheckboxItem>
          );
        }
        const className = cx('cu-menu__item', item.danger && 'cu-menu__item--danger');
        if (item.href !== undefined) {
          return (
            <Menu.Item key={itemIndex} className={className} disabled={item.disabled} textValue={item.label} asChild onSelect={() => item.onSelect?.(false)}>
              <Link href={item.href} external={item.external} unstyled>
                {spacer}
                <ItemContent item={item} />
              </Link>
            </Menu.Item>
          );
        }
        return (
          <Menu.Item key={itemIndex} className={className} disabled={item.disabled} textValue={item.label} onSelect={() => item.onSelect?.(false)}>
            {spacer}
            <ItemContent item={item} />
          </Menu.Item>
        );
      })}
    </Menu.Group>
  ));
}
