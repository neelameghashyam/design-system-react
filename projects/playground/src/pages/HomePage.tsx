import { Card, Link, PageLayout } from '@neelameghashyam/ui-kit-react';

const layers = [
  { href: '#/atoms', title: 'Atoms', description: 'Buttons, fields, badges and the other smallest pieces.' },
  { href: '#/molecules', title: 'Molecules', description: 'Atoms together: form fields, menus, dialogs, pickers.' },
  { href: '#/organisms', title: 'Organisms', description: 'Whole parts of a page: forms, tables, navigation.' },
  { href: '#/templates', title: 'Templates', description: 'Page layouts, and example pages built from all of it.' },
];

export function HomePage() {
  return (
    <PageLayout title="Core UI for React" description="Every component of the kit, a page per layer, and example pages.">
      <div className="playground-grid">
        {layers.map((layer) => (
          <Card key={layer.href} title={<Link href={layer.href}>{layer.title}</Link>} headingLevel={2}>
            {layer.description}
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}
