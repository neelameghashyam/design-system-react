import { CommandPalette, CoreUiProvider, DashboardLayout, Header, Kbd, Sidebar, Switch, Toaster, type CommandGroup, type NavigationItem } from '@neelameghashyam/ui-kit-react';
import { Atom, Boxes, Component, House, LayoutDashboard, LayoutTemplate, LogIn, Search, Settings } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { DashboardExample } from './examples/DashboardExample';
import { SettingsExample } from './examples/SettingsExample';
import { SignInExample } from './examples/SignInExample';
import { AtomsPage } from './pages/AtomsPage';
import { HomePage } from './pages/HomePage';
import { MoleculesPage } from './pages/MoleculesPage';
import { OrganismsPage } from './pages/OrganismsPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { useHashPath } from './useHashPath';

const pages: Record<string, () => ReactNode> = {
  '/': HomePage,
  '/atoms': AtomsPage,
  '/molecules': MoleculesPage,
  '/organisms': OrganismsPage,
  '/templates': TemplatesPage,
  '/examples/dashboard': DashboardExample,
  '/examples/settings': SettingsExample,
};

const navigation: NavigationItem[] = [
  { label: 'Home', href: '#/', icon: House },
  { label: 'Atoms', href: '#/atoms', icon: Atom },
  { label: 'Molecules', href: '#/molecules', icon: Component },
  { label: 'Organisms', href: '#/organisms', icon: Boxes },
  {
    label: 'Templates',
    icon: LayoutTemplate,
    children: [
      { label: 'Overview', href: '#/templates' },
      { label: 'Sign in', href: '#/examples/sign-in' },
      { label: 'Dashboard', href: '#/examples/dashboard' },
      { label: 'Settings', href: '#/examples/settings' },
    ],
  },
];

const commands: CommandGroup[] = [
  {
    label: 'Pages',
    items: [
      { id: 'home', label: 'Home', icon: House, href: '#/' },
      { id: 'atoms', label: 'Atoms', icon: Atom, href: '#/atoms', keywords: ['button', 'input', 'badge'] },
      { id: 'molecules', label: 'Molecules', icon: Component, href: '#/molecules', keywords: ['select', 'modal', 'date'] },
      { id: 'organisms', label: 'Organisms', icon: Boxes, href: '#/organisms', keywords: ['table', 'form', 'tree'] },
      { id: 'templates', label: 'Templates', icon: LayoutTemplate, href: '#/templates' },
    ],
  },
  {
    label: 'Examples',
    items: [
      { id: 'sign-in', label: 'Sign in', icon: LogIn, href: '#/examples/sign-in' },
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '#/examples/dashboard' },
      { id: 'settings', label: 'Settings', icon: Settings, href: '#/examples/settings' },
    ],
  },
];

/** Every component, a page per layer, and example pages, in the kit's own layout. */
export function App() {
  const path = useHashPath();
  const [dark, setDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const [searching, setSearching] = useState(false);
  const Page = pages[path] ?? HomePage;
  const currentPath = `#${path}`;

  return (
    <CoreUiProvider theme={dark ? 'dark' : 'light'}>
      {path === '/examples/sign-in' ? (
        <SignInExample />
      ) : (
        <DashboardLayout
          header={
            <Header
              brand={<a href="#/" className="playground-brand">Core UI</a>}
              actions={
                <>
                  <button type="button" className="playground-search" onClick={() => setSearching(true)}>
                    <Search aria-hidden="true" size={16} /> Search <Kbd keys={['mod', 'K']} size="sm" />
                  </button>
                  <Switch label="Dark" checked={dark} onCheckedChange={setDark} />
                </>
              }
            />
          }
          sidebar={<Sidebar title="Catalogue" items={navigation} currentPath={currentPath} collapsible />}
        >
          <Page key={path} />
        </DashboardLayout>
      )}
      <CommandPalette groups={commands} open={searching} onOpenChange={setSearching} recentKey="playground-commands" />
      <Toaster />
    </CoreUiProvider>
  );
}
