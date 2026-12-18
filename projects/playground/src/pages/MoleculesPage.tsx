import {
  Accordion,
  Alert,
  AvatarGroup,
  Breadcrumb,
  Button,
  Calendar,
  CheckboxGroup,
  Combobox,
  ConfirmDialog,
  DatePicker,
  Drawer,
  DropdownMenu,
  FileUpload,
  FormField,
  InputNumber,
  InputPassword,
  InputTags,
  Modal,
  Pagination,
  PinInput,
  Popover,
  RadioGroup,
  SearchInput,
  Select,
  Stepper,
  Tabs,
  Tooltip,
  User,
  useConfirm,
  useToast,
  PageLayout,
} from '@neelameghashyam/ui-kit-react';
import { Copy, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../Section';

const countries = [
  { label: 'Europe', items: [{ value: 'de', label: 'Germany' }, { value: 'fr', label: 'France' }, { value: 'nl', label: 'Netherlands' }] },
  { label: 'Asia', items: [{ value: 'in', label: 'India' }, { value: 'jp', label: 'Japan' }] },
];

export function MoleculesPage() {
  const toast = useToast();
  const [confirm, confirmDialog] = useConfirm();
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <PageLayout title="Molecules" breadcrumb={[{ label: 'Home', href: '#/' }, { label: 'Molecules' }]}>
      <Section title="Form fields">
        <div className="playground-form">
          <FormField label="Name" name="name" hint="As on your passport." />
          <FormField label="Password" name="password">
            <InputPassword />
          </FormField>
          <FormField label="Country" name="country">
            <Select items={countries} />
          </FormField>
          <FormField label="Languages" name="languages">
            <Select multiple items={countries} />
          </FormField>
          <FormField label="City" name="city" description="Type to filter.">
            <Combobox items={['Amsterdam', 'Berlin', 'Lisbon', 'Paris', 'Zürich'].map((city) => ({ value: city.toLowerCase(), label: city }))} />
          </FormField>
          <FormField label="Guests" name="guests">
            <InputNumber defaultValue={2} min={1} max={10} />
          </FormField>
          <FormField label="Invite" name="invite">
            <InputTags defaultValue={['ada@example.com']} placeholder="Add an email" />
          </FormField>
          <FormField label="Search" name="q">
            <SearchInput placeholder="Search projects" />
          </FormField>
          <FormField label="Due date" name="due">
            <DatePicker defaultValue="2026-12-24" />
          </FormField>
          <FormField label="Plan" name="plan">
            <RadioGroup items={[{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }]} defaultValue="free" />
          </FormField>
          <FormField label="Notify me about" name="notify">
            <CheckboxGroup items={[{ value: 'mentions', label: 'Mentions' }, { value: 'updates', label: 'Updates' }]} defaultValue={['mentions']} />
          </FormField>
          <FormField label="Code" name="code">
            <PinInput length={6} />
          </FormField>
          <FormField label="Attachments" name="files">
            <FileUpload multiple hint="Up to 5 MB each" maxSize={5_000_000} />
          </FormField>
        </div>
      </Section>
      <Section title="Overlays">
        <Modal title="Edit profile" trigger={<Button variant="outline">Modal</Button>} footer={(close) => <Button onClick={close}>Save</Button>}>
          <FormField label="Display name" name="display" defaultValue="Ada" />
        </Modal>
        <Drawer title="Filters" trigger={<Button variant="outline">Drawer</Button>}>
          Filters go here.
        </Drawer>
        <Popover trigger={<Button variant="outline">Popover</Button>}>A panel for more than a tooltip.</Popover>
        <Tooltip content="Copies the link">
          <Button variant="outline" icon={Copy}>
            Tooltip
          </Button>
        </Tooltip>
        <DropdownMenu
          items={[
            { label: 'Edit', icon: Pencil, shortcut: ['mod', 'E'] },
            { label: 'Delete', icon: Trash2, danger: true },
          ]}
        >
          <Button variant="outline">Menu</Button>
        </DropdownMenu>
        <Button variant="outline" onClick={() => setConfirmOpen(true)}>
          Confirm dialog
        </Button>
        <ConfirmDialog open={confirmOpen} onOpenChange={setConfirmOpen} title="Archive this project?" onConfirm={() => setConfirmOpen(false)} />
        <Button
          variant="danger"
          onClick={async () => {
            if (await confirm({ title: 'Delete this project?', description: 'This can’t be undone.', danger: true, confirmLabel: 'Delete' })) {
              toast.add({ title: 'Project deleted', variant: 'success' });
            }
          }}
        >
          useConfirm
        </Button>
        {confirmDialog}
        <Button variant="ghost" onClick={() => toast.add({ title: 'Saved', description: 'Your changes are live.', variant: 'success' })}>
          Toast
        </Button>
      </Section>
      <Section title="Messages">
        <div className="playground-stack">
          <Alert variant="info" title="Heads up" description="Maintenance on Sunday from 2 to 4." />
          <Alert variant="danger" title="Payment failed" description="Update your card to keep your plan." />
        </div>
      </Section>
      <Section title="Navigation">
        <div className="playground-stack">
          <Breadcrumb items={[{ label: 'Home', href: '#/' }, { label: 'Projects', href: '#/' }, { label: 'Kit', href: '#/' }, { label: 'Settings' }]} max={3} />
          <Pagination total={240} defaultPage={6} />
          <Stepper items={[{ title: 'Account' }, { title: 'Profile' }, { title: 'Billing' }]} defaultValue={1} />
          <Tabs
            items={[
              { value: 'overview', label: 'Overview', content: 'Overview of the project.' },
              { value: 'activity', label: 'Activity', badge: 4, content: 'Recent activity.' },
            ]}
          />
          <Accordion
            items={[
              { value: 'a', title: 'What is included?', content: 'Every component, with docs and tests.' },
              { value: 'b', title: 'Can I use my router?', content: 'Yes: pass `linkComponent` to the provider.' },
            ]}
          />
        </div>
      </Section>
      <Section title="People and dates">
        <User name="Ada Lovelace" description="ada@example.com" />
        <AvatarGroup aria-label="Team" people={['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson', 'Linus Torvalds'].map((name) => ({ name }))} max={3} />
        <Calendar defaultValue="2026-12-24" />
      </Section>
    </PageLayout>
  );
}
