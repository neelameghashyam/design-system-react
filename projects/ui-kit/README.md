# @neelameghashyam/ui-kit-react

React components, design tokens and themes of the Core UI design system: 22 atoms,
30 molecules, 12 organisms and 3 page templates, accessible by keyboard and screen reader,
in light and dark, for React 19.

**Docs and live examples:** https://neelameghashyam.github.io/design-system-react/

## Install

The package is on GitHub Packages. Tell your package manager where the
`@neelameghashyam` scope lives, in a `.npmrc` next to your `package.json`:

```
@neelameghashyam:registry=https://npm.pkg.github.com
```

GitHub Packages asks for a login even for public packages. Use a personal access token
(classic) with the `read:packages` scope:

```bash
npm login --scope=@neelameghashyam --auth-type=legacy --registry=https://npm.pkg.github.com
```

In CI, set `//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}` in the `.npmrc` instead, and
pass the token as `NODE_AUTH_TOKEN`. Then:

```bash
npm install @neelameghashyam/ui-kit-react
# or: pnpm add @neelameghashyam/ui-kit-react / yarn add @neelameghashyam/ui-kit-react
```

`react` and `react-dom` 19 are peer dependencies: your app brings them.

## Use

Import the styles once, and put a `CoreUiProvider` around the app:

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

The kit's styles are all in the CSS layer `ui-kit`, so your own CSS always wins without
fighting specificity. To make the page match the components:

```css
body {
  margin: 0;
  font-family: var(--font-family-base);
  color: var(--color-text);
  background: var(--color-bg);
}
```

## The provider

| Prop | What it does |
|---|---|
| `theme` | `light` or `dark`. Sets `data-theme` on `<html>`; `useTheme()` reads it. |
| `locale` | Language for dates and numbers, such as `de-DE`. |
| `messages` | The kit's own texts, such as "Close" or "Next page", translated. |
| `dir` | `rtl` for right-to-left languages. |
| `linkComponent` | Your router's link, such as Next.js `Link`, so the kit's links use your router. |

## Theming

Every colour, space, radius and font size is a CSS custom property. Override them after
the import, in both themes:

```css
:root,
[data-theme='dark'] {
  --color-primary: #5b3fd6;
  --radius-md: 4px;
}
```

## Frameworks

The bundle starts with `"use client"`, so it works in React Server Components apps such as
Next.js: import components from server components and they render on the client. Every
component also renders on the server with `react-dom/server`.

## Size

The package is ES modules with `sideEffects` set, so bundlers keep only what you import:
a `Button` with its provider is about 4 kB gzipped, everything is about 82 kB, and the CSS
about 11 kB.

## Changes

See [CHANGELOG.md](./CHANGELOG.md).
