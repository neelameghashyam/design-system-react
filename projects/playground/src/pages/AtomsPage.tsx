import {
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  Divider,
  Icon,
  Input,
  Kbd,
  Label,
  Link,
  PageLayout,
  Progress,
  Rating,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Textarea,
  Toggle,
} from '@neelameghashyam/ui-kit-react';
import { Bell, Bold, Italic, Mail, Plus, Search } from 'lucide-react';
import { Section } from '../Section';

export function AtomsPage() {
  return (
    <PageLayout title="Atoms" breadcrumb={[{ label: 'Home', href: '#/' }, { label: 'Atoms' }]}>
      <Section title="Button">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline" icon={Plus}>
          With icon
        </Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Delete</Button>
        <Button loading>Saving</Button>
        <Button variant="outline" square icon={Search} aria-label="Search" />
      </Section>
      <Section title="Badge, Chip and Avatar">
        <Badge>Neutral</Badge>
        <Badge variant="success">Paid</Badge>
        <Badge variant="warning">Due soon</Badge>
        <Badge variant="danger">Overdue</Badge>
        <Chip text={3} label="3 unread messages">
          <Icon icon={Bell} label="Notifications" />
        </Chip>
        <Avatar name="Ada Lovelace" />
        <Avatar name="Grace Hopper" size="lg" />
      </Section>
      <Section title="Fields">
        <div className="playground-stack">
          <Label htmlFor="atoms-email">Email</Label>
          <Input id="atoms-email" type="email" icon={Mail} placeholder="name@example.com" />
          <Input aria-label="Price" prefix="€" suffix="EUR" defaultValue="128.00" />
          <Input aria-label="With an error" defaultValue="not an email" error="Enter an email address." />
          <Textarea aria-label="Message" placeholder="Write a message…" />
        </div>
      </Section>
      <Section title="Choices">
        <div className="playground-stack">
          <Checkbox label="Send me product news" defaultChecked />
          <Checkbox label="Some of these" indeterminate />
          <Switch label="Dark mode" description="Follows your system when off." />
          <Slider aria-label="Volume" defaultValue={40} showValue />
          <Rating label="Rating" defaultValue={4} />
          <div className="playground-row">
            <Toggle icon={Bold} aria-label="Bold" defaultPressed />
            <Toggle icon={Italic} aria-label="Italic" />
          </div>
        </div>
      </Section>
      <Section title="Progress and loading">
        <div className="playground-stack">
          <Progress label="Upload" value={64} showValue />
          <Progress label="Storage" value={92} variant="warning" />
          <div className="playground-row">
            <Spinner />
            <Skeleton width="12rem" />
            <Skeleton shape="circle" width="2.5rem" height="2.5rem" />
          </div>
        </div>
      </Section>
      <Section title="Text">
        <p>
          Press <Kbd keys={['mod', 'K']} /> to search, or read the <Link href="#/molecules">molecules</Link>.
        </p>
        <Divider label="or" />
        <Card title="A card" description="Groups related content." headingLevel={3}>
          Cards hold anything.
        </Card>
      </Section>
    </PageLayout>
  );
}
