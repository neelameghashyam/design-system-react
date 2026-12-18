# Core UI for React — Design System

A React component library with the same tokens, look and accessibility standards as the
[Vue design system](https://github.com/neelameghashyam/design-system-vue). It is a monorepo
with a **Storybook** for component docs and a **Playground** app that shows the components
together in real pages. It is published as `@neelameghashyam/ui-kit-react` on **GitHub Packages**.

- **How it is built and why:** [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)
- **How to work on it:** [CONTRIBUTING.md](CONTRIBUTING.md)
- **What changed in each version:** [the changelog](projects/ui-kit/CHANGELOG.md)
- **Storybook:** https://neelameghashyam.github.io/design-system-react/ · **Playground:** https://neelameghashyam.github.io/design-system-react/playground/

## Structure

```
design-system-react/
├── projects/
│   ├── ui-kit/           # the publishable component library
│   │   ├── .storybook/   # Storybook config
│   │   └── src/
│   │       ├── lib/
│   │       │   ├── atoms/       # the smallest parts: Button, Input, Badge…
│   │       │   ├── molecules/   # atoms that work together: FormField, Select, Modal…
│   │       │   ├── organisms/   # complete parts of a page: Form, DataTable, Header…
│   │       │   ├── templates/   # page frames: DashboardLayout, PageLayout, AuthLayout
│   │       │   ├── hooks/       # useTheme (useToast and useConfirm sit with their components)
│   │       │   ├── provider/    # CoreUiProvider: theme, locale, messages, link component
│   │       │   └── internal/    # shared code that isn't exported
│   │       ├── docs/            # guides and the tokens page in Storybook
│   │       ├── styles/          # design tokens (_tokens.scss) and shared styles
│   │       └── index.ts         # public API
│   └── playground/       # every component live, a page per layer, plus example pages
├── tools/                # generator, style check, package check, changelog
└── .github/workflows/    # CI, releases, Storybook and playground site
```

## Getting started

Requires Node 22.13 or later and pnpm (the version is pinned in `package.json`; run
`corepack enable` once). CI uses the Node version in `.nvmrc`.

```bash
pnpm install

pnpm storybook             # component docs → http://localhost:6006
pnpm dev                   # playground     → http://localhost:5173
pnpm build                 # the publishable library, in projects/ui-kit/dist
pnpm test                  # unit and browser tests
pnpm check                 # everything CI runs
```

| Script | What it checks |
|---|---|
| `pnpm lint` | Code problems, React hook rules, accessibility mistakes, that no layer imports from a higher one, and that styles use tokens, `rem` and logical properties |
| `pnpm typecheck` | Types of the library, its stories and tests, and the playground |
| `pnpm test:unit` | Component behaviour in jsdom, with React Testing Library |
| `pnpm test:browser` | Keyboard, focus, high contrast, and axe over every story in both themes, in Playwright |
| `pnpm test:coverage` | All tests, failing when coverage drops below the limits |
| `pnpm size` | Bundle size against `.size-limit.json` |
| `pnpm check:package` | That the packed library installs, type-checks, builds and renders on a server in a new React app |

## Adding a component

```bash
pnpm generate atoms ColorSwatch
pnpm generate molecules ColorPicker
```

This creates the component, its styles, stories and test in the right layer and exports
it. [CONTRIBUTING.md](CONTRIBUTING.md) has the standards every component meets.

## Using it in an app

Add a `.npmrc` to the app:

```
@neelameghashyam:registry=https://npm.pkg.github.com
```

GitHub Packages needs a token with the `read:packages` scope, even for public packages:

```bash
npm login --scope=@neelameghashyam --auth-type=legacy --registry=https://npm.pkg.github.com
pnpm add @neelameghashyam/ui-kit-react
```

```tsx
import { Button, CoreUiProvider } from '@neelameghashyam/ui-kit-react';
import '@neelameghashyam/ui-kit-react/styles';

export function App() {
  return (
    <CoreUiProvider theme="light">
      <Button>Save</Button>
    </CoreUiProvider>
  );
}
```

Requires React 19. The library styles only its own components, in the CSS layer `ui-kit`,
so an app's own CSS always wins. To make the page itself match:

```css
body {
  margin: 0;
  font-family: var(--font-family-base);
  color: var(--color-text);
  background: var(--color-bg);
}
```

## Design tokens and themes

Colours, spacing, radii, typography, shadows and motion live in
`projects/ui-kit/src/styles/_tokens.scss` as CSS custom properties, with the same values as
the Vue kit. `<CoreUiProvider theme="dark">` sets `data-theme="dark"` on `<html>`; change that
attribute, or use `useTheme()`, to switch at runtime.
