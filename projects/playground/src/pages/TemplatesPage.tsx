import { Card, Link, PageLayout } from '@neelameghashyam/ui-kit-react';

const examples = [
  { href: '#/examples/sign-in', title: 'Sign in', description: 'AuthLayout with a Form.' },
  { href: '#/examples/dashboard', title: 'Dashboard', description: 'DashboardLayout with a Header, Sidebar, PageLayout and DataTable.' },
  { href: '#/examples/settings', title: 'Settings', description: 'Tabs and a Form that checks its values.' },
];

export function TemplatesPage() {
  return (
    <PageLayout title="Templates" description="Layouts of whole pages, shown in example pages." breadcrumb={[{ label: 'Home', href: '#/' }, { label: 'Templates' }]}>
      <div className="playground-grid">
        {examples.map((example) => (
          <Card key={example.href} title={<Link href={example.href}>{example.title}</Link>} headingLevel={2}>
            {example.description}
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}
