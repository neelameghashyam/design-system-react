// @vitest-environment node
import { renderToString } from 'react-dom/server';
import { expect, it } from 'vitest';
import {
  Accordion,
  Breadcrumb,
  Button,
  Calendar,
  Combobox,
  CoreUiProvider,
  DataTable,
  DatePicker,
  DescriptionList,
  EmptyState,
  Form,
  FormField,
  Pagination,
  Select,
  Stepper,
  Tabs,
  Timeline,
  Toaster,
} from '../src';

it('renders on a server, where there is no DOM', () => {
  const html = renderToString(
    <CoreUiProvider theme="dark" locale="en-US">
      <Form>
        <FormField label="Email" name="email" />
        <FormField label="Plan" name="plan">
          <Select items={[{ value: 'free', label: 'Free' }]} />
        </FormField>
        <FormField label="City" name="city">
          <Combobox items={[{ value: 'oslo', label: 'Oslo' }]} />
        </FormField>
        <DatePicker aria-label="Due" defaultValue="2026-01-31" />
        <Button type="submit">Save</Button>
      </Form>
      <Calendar defaultValue="2026-01-15" />
      <DataTable columns={[{ key: 'name', label: 'Name', sortable: true }]} rows={[{ id: 1, name: 'Ada' }]} rowKey="id" selectable pageSize={10} />
      <DescriptionList items={[{ label: 'Plan', value: 'Team' }]} />
      <EmptyState title="Nothing here" />
      <Timeline items={[{ title: 'Created' }]} />
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Settings' }]} />
      <Pagination total={100} />
      <Stepper items={[{ title: 'One' }, { title: 'Two' }]} />
      <Tabs items={[{ value: 'a', label: 'A', content: 'First' }]} />
      <Accordion items={[{ value: 'a', title: 'A', content: 'First' }]} />
      <Toaster />
    </CoreUiProvider>
  );
  expect(html).toContain('January 2026');
  expect(html).toContain('Ada');
});
