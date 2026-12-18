import { ChevronDown } from 'lucide-react';
import { Accordion as RadixAccordion } from 'radix-ui';
import type { ReactNode } from 'react';
import { Icon, renderIcon } from '../../atoms/Icon/Icon';
import { useControllableState } from '../../hooks/useControllableState';
import { cx } from '../../internal/cx';
import type { IconSource } from '../../internal/types';

export interface AccordionItem {
  value: string;
  title: ReactNode;
  content?: ReactNode;
  icon?: IconSource;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Values of the open items. Optional: the accordion keeps track without it. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Lets several items be open at once. */
  multiple?: boolean;
  /** Level of the titles, to fit the headings of the page around it. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Renders an item's content, instead of `item.content`. */
  renderContent?: (item: AccordionItem) => ReactNode;
  className?: string;
}

/** Sections that open and close one under the other. */
export function Accordion({ items, value, defaultValue = [], onValueChange, multiple = false, headingLevel = 3, renderContent, className }: AccordionProps) {
  const [open, setOpen] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const Heading = `h${headingLevel}` as const;

  const parts = items.map((item) => (
    <RadixAccordion.Item key={item.value} value={item.value} disabled={item.disabled} className="cu-accordion__item">
      <RadixAccordion.Header asChild>
        <Heading className="cu-accordion__heading">
          <RadixAccordion.Trigger className="cu-disclosure">
            {renderIcon(item.icon)}
            {item.title}
            <Icon icon={ChevronDown} size="sm" className="cu-disclosure__icon" />
          </RadixAccordion.Trigger>
        </Heading>
      </RadixAccordion.Header>
      <RadixAccordion.Content className="cu-accordion__content">
        <div className="cu-accordion__body">{renderContent ? renderContent(item) : item.content}</div>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  ));

  return multiple ? (
    <RadixAccordion.Root type="multiple" value={open} onValueChange={setOpen} className={cx('cu-accordion', className)}>
      {parts}
    </RadixAccordion.Root>
  ) : (
    <RadixAccordion.Root
      type="single"
      collapsible
      value={open[0] ?? ''}
      onValueChange={(next) => setOpen(next ? [next] : [])}
      className={cx('cu-accordion', className)}
    >
      {parts}
    </RadixAccordion.Root>
  );
}
