# React Design System — Implementation Plan

A React component library, published as `@neelameghashyam/ui-kit-react`, that shares the
visual identity, engineering standards and quality bar of the Vue design system
([`neelameghashyam/design-system-vue`](https://github.com/neelameghashyam/design-system-vue),
published as `@neelameghashyam/ui-kit`).

It is a library, not an app: everything here serves apps that install it from a registry.

---

## 1. What the Vue repository does today

Findings come from the source, not only the README.

| Area | What the Vue repo does | Keep in React? |
|---|---|---|
| Layout | Monorepo: `projects/ui-kit` (library), `projects/playground` (Vite app with a page per layer and example pages), `tools/` (Node scripts), `api/` (API report) | Yes, same layout |
| Package manager | npm workspaces, `package-lock.json`, Node ≥ 22.19, `.nvmrc` = 24 | pnpm workspaces (asked for) |
| Package | `@neelameghashyam/ui-kit`, ESM only, `exports` for `.` and `./styles` (`dist/index.css`), published to GitHub Packages, `sideEffects: ["*.css","*.scss"]` | Same shape |
| Headless layer | `reka-ui` (the Vue port of Radix) | `radix-ui`, the original |
| Components | 22 atoms, 30 molecules, 12 organisms, 3 templates, plus `useToast` and `useConfirm` | All of them (checklist in §7) |
| Layer rule | ESLint `no-restricted-imports`: a layer imports only from its own layer or lower ones, never from the barrel | Same rule |
| Styling | Global BEM classes with a `cu-` prefix (`cu-button--primary`), SCSS, all values from CSS custom properties in `_tokens.scss`. Shared partials: `_control`, `_menu`, `_disclosure`, `_nav`, `_forced-colors`, `_mixins` | Same classes, same tokens |
| Cascade | A PostCSS plugin (`tools/css-layer.mjs`) wraps every style in `@layer ui-kit`, so an app's unlayered CSS always wins without `!important` | Same plugin |
| Base styles | Only the kit's own elements (`:where([class^='cu-'])`); box-sizing, font; reduced-motion kill switch | Same |
| Themes | Light in `:root`, dark in `[data-theme='dark']` (only colours and shadows change), forced-colours mode maps tokens to system colours | Same |
| Style lint | `tools/check-styles.mjs`: colours only in token files, sizes ≥ 4px in rem, logical properties only; "on purpose" comment to opt out | Same script, adapted to `.scss` files only |
| i18n | `createCoreUi({ messages, locale })`; every built-in string is in `CoreUiMessages`; a component prop wins over the message | Same, through a React context provider |
| Routing | `Link` uses vue-router when the app has one | No router dependency: a `linkComponent` in the provider, plus `asChild` |
| Accessibility | Keyboard-only use, visible focus ring that survives high-contrast mode, axe over every story in both themes, WCAG 2.2 AA, screen-reader checklist before releases | Same standard |
| Dev warnings | `warn()` that bundlers strip in production (icon-only buttons without a name, …) | Same |
| Storybook | Storybook 11, `addon-docs` (MDX guides: Getting Started, Theming, Forms; a Tokens page), `addon-a11y`, theme toolbar, sorted Getting Started → Atoms → Templates | Same, with `@storybook/react-vite` |
| Tests | Vitest projects: `unit` (jsdom, `*.spec.ts`) and `browser` (Playwright, `*.browser.spec.ts`): keyboard, overlays, forced colours, phones, axe over every story in both themes, screenshot comparisons. Coverage thresholds that only go up | Same split; React Testing Library for unit tests |
| Quality gates | `npm run check`: lint, typecheck, changelog check, tests with coverage, build, API report, `size-limit`, and `check-package` (packs the library, installs it in a throwaway app, type-checks, builds and server-renders it) | Same gates, phased in |
| Generator | `tools/generate.mjs <layer> <Name>`: component, story, spec, barrel export | Same, writes `.tsx` + `.scss` |
| CI/CD | `ci.yml` (all checks in Chromium + browser tests in Firefox and WebKit), `release.yml` (publishes when `package.json` has an untagged version, tags, writes release notes from the changelog; pre-releases under `next`), `storybook.yml` (Storybook + playground to GitHub Pages), `screenshots.yml` (regenerates approved images on CI), Dependabot, CODEOWNERS, issue and PR templates | Same, phased in; screenshots later (§9) |
| Docs | README with scripts table, CONTRIBUTING with the component standards, versioning and deprecation rules, SECURITY, package README listing components, CHANGELOG with `## Unreleased` | Same |

## 2. Stack and the decisions behind it

| Concern | Choice | Why |
|---|---|---|
| UI runtime | React 19 (peer `^19`) | `ref` is a plain prop, so no `forwardRef` boilerplate in 70 components; React 18 is two years behind |
| Language | TypeScript `~6.0` | `typescript-eslint` supports `< 6.1`; matches the Vue repo |
| Build | Vite 8 library mode + `vite-plugin-dts` | Same as Vue; one ESM bundle, one CSS file, `.d.ts` files |
| Headless behaviour | `radix-ui` (the single package) | Focus management, dismissal, collision-aware positioning, ARIA for dialogs, menus, select, tabs… The single package keeps one version for all primitives |
| Variants | `class-variance-authority` | Maps typed props to the existing BEM classes, so TypeScript knows every variant and the CSS stays plain SCSS |
| Styling | SCSS + CSS custom properties, global BEM classes in `@layer ui-kit` | Same visual language and override story as Vue. **Not** CSS Modules: hashed names would stop apps from targeting `.cu-button` |
| Icons | `lucide-react` | The Vue kit already draws Lucide icons; the React package imports only the icons it uses, and apps pass any React element for their own |
| Docs | Storybook 11 (`react-vite`, `addon-docs`, `addon-a11y`) | Same as Vue |
| Tests | Vitest 5 (unit in jsdom 29, browser in Playwright), React Testing Library, `user-event`, `jest-dom`, `axe-core` | Same split as Vue. jsdom 29 because 30+ needs Node 22.22 |
| Lint | ESLint 9 flat config, `typescript-eslint`, `react-hooks`, `jsx-a11y`, `storybook` | `jsx-a11y` does not support ESLint 10 yet |
| Package manager | pnpm 12 workspaces | Asked for; strict `node_modules` catches undeclared dependencies |

**Changes from the proposed stack, and why**

- **ESLint 9 instead of 10**: `eslint-plugin-jsx-a11y` has no ESLint 10 support. Moving up is a one-line change later.
- **No date library**: Calendar and DatePicker use ISO strings (`"2026-01-31"`) and `Intl` for names and the first day of the week. Vue needed `@internationalized/date` for reka-ui; Radix has no calendar, so the kit owns this small piece of logic.
- **No router dependency**: `Link` and everything that navigates renders `<a>` by default; apps hand in their router's link once via `<CoreUiProvider linkComponent={…}>`, or per use with `asChild`.
- **No form library**: `Form` reads values with `FormData` and validates with any [Standard Schema](https://standardschema.dev) (Zod, Valibot, ArkType) or a plain function, as in Vue. Apps can still use React Hook Form with the controls, which are all standard controlled/uncontrolled inputs.
- **Screenshot tests and the API report are deferred** (§9). They need images produced on CI and a reviewed baseline, which only pays off once components settle.

## 3. Repository structure

```
design-system-react/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml            # lint, types, styles, unit + browser tests, build, size, package check, Storybook build
│   │   ├── release.yml       # publish untagged versions of the package to GitHub Packages, tag, release notes
│   │   └── storybook.yml     # Storybook + playground to GitHub Pages
│   ├── ISSUE_TEMPLATE/       # bug.yml, feature.yml, config.yml
│   ├── CODEOWNERS
│   ├── dependabot.yml
│   └── pull_request_template.md
├── projects/
│   ├── ui-kit/               # the published package
│   │   ├── .storybook/       # main.ts, preview.tsx, preview.css
│   │   ├── src/
│   │   │   ├── docs/         # GettingStarted.mdx, Theming.mdx, Forms.mdx, Tokens.stories.tsx
│   │   │   ├── lib/
│   │   │   │   ├── atoms/        # Button/Button.tsx, Button.scss, Button.stories.tsx, Button.spec.tsx, index.ts
│   │   │   │   ├── molecules/
│   │   │   │   ├── organisms/
│   │   │   │   ├── templates/
│   │   │   │   ├── hooks/        # useTheme, useControllableState
│   │   │   │   ├── provider/     # CoreUiProvider, messages, theme
│   │   │   │   └── internal/     # not exported: types, warn, ids, field context, menu/option types
│   │   │   ├── styles/       # _tokens.scss, _mixins.scss, _control.scss, _menu.scss, _forced-colors.scss, main.scss
│   │   │   └── index.ts      # the public API
│   │   ├── test/             # browser tests, axe helper, story sweep
│   │   ├── CHANGELOG.md
│   │   ├── README.md
│   │   ├── package.json
│   │   ├── vite.config.ts
│   │   └── vitest.config.ts
│   └── playground/           # Vite + React app: a page per layer and example pages
├── tools/
│   ├── css-layer.mjs         # wraps kit styles in @layer ui-kit
│   ├── check-styles.mjs      # tokens, rem, logical properties
│   ├── generate.mjs          # scaffolds a component
│   ├── changelog.mjs         # checks the changelog, prints release notes
│   └── check-package.mjs     # installs the packed library in a new React app and builds it
├── eslint.config.mjs
├── package.json              # private root: scripts and dev dependencies
├── pnpm-workspace.yaml
├── tsconfig.json             # strict base config
├── .size-limit.json
├── .nvmrc  .npmrc  .gitattributes  .editorconfig
├── README.md  CONTRIBUTING.md  SECURITY.md
└── IMPLEMENTATION_PLAN.md
```

Each component lives in its own folder: `Button.tsx`, `Button.scss`, `Button.stories.tsx`,
and `Button.spec.tsx` when it has behaviour worth a unit test. The layer's `index.ts` exports
the component and its prop types; the layer's `index.scss` forwards its styles; `styles/main.scss`
pulls in every layer. Components do not import CSS, so the JavaScript bundle has no side
effects and tree-shakes fully.

## 4. Architecture decisions

1. **One CSS file, opt-in.** Apps import `@neelameghashyam/ui-kit-react/styles` once. Styles are in
   `@layer ui-kit`; the app's own CSS wins without `!important`.
2. **Stable class names are API.** `cu-<block>__<element>--<modifier>`, the same names as in
   Vue. CVA turns props into these classes:
   ```ts
   const button = cva('cu-button', {
     variants: { variant: { primary: 'cu-button--primary', … }, size: { sm: 'cu-button--sm', … } },
     defaultVariants: { variant: 'primary', size: 'md' },
   });
   ```
3. **Idiomatic React APIs instead of `v-model`.**
   | Vue | React |
   |---|---|
   | `v-model` / `modelValue` | `value` + `defaultValue` + `onValueChange(value)` (text inputs also keep `onChange`) |
   | `v-model` on boolean controls | `checked` + `defaultChecked` + `onCheckedChange` |
   | `v-model:open` | `open` + `defaultOpen` + `onOpenChange` |
   | named slots | props that take `ReactNode` (`footer`, `actions`, `icon`) or compound parts where structure varies |
   | `$attrs` fall-through | rest props spread onto the meaningful element; `ref` is a regular prop (React 19) |
   | `<component :is>` | `asChild` (Radix `Slot`) |
   | `provide/inject` | React context |
   Every controlled prop has an uncontrolled default through one internal hook
   (`useControllableState`).
4. **Provider is optional.** `<CoreUiProvider theme locale messages linkComponent>` sets
   `data-theme` on `<html>` and supplies translations; without it, components use English
   defaults. A component's own label prop always wins over a message.
5. **Server rendering safe.** No `window` or `document` during render; the bundle starts with
   `'use client'` so Next.js App Router treats the components as client components.
6. **Accessibility is a requirement, not a feature.** Radix gives the ARIA patterns; the kit
   adds names (every icon-only control needs one, with a dev warning), error wiring
   (`aria-invalid`, `aria-describedby`), visible focus via the shared `focus-ring` mixin,
   forced-colours support, reduced motion, and translatable texts.
7. **Layers enforced by lint.** atoms → molecules → organisms → templates; no imports from
   the barrel inside the library.
8. **Dependencies:** `radix-ui`, `class-variance-authority`, `lucide-react` are dependencies;
   `react` and `react-dom` are peers. Nothing else ships.

## 5. Design consistency

The React kit copies the Vue tokens file value for value (`_tokens.scss`), including the
dark theme and the forced-colours mapping, and keeps the same BEM class names and SCSS
partials. Concretely shared:

- **Colours:** primary `#2f6f4f` (dark theme `#6fbf95`), secondary, danger, warning, success,
  info, their `-light` tints and `-dark` text shades, neutrals, overlay, focus ring
  (derived from primary with `color-mix`).
- **Typography:** Inter / system-ui; sizes xs 0.75 → xl 1.75rem; weights 600/700; line
  heights 1.25/1.5.
- **Spacing:** `--space-1` 0.25rem … `--space-7` 3rem.
- **Radius:** sm 0.25rem, md 0.5rem, lg 1rem, pill.
- **Shadows:** sm/md/lg, stronger in dark.
- **Control heights:** 2 / 2.5 / 3rem, so buttons and inputs line up.
- **Layers (z-index) and motion** tokens.

`tools/check-styles.mjs` keeps it that way: colours only in token files, rem sizes,
logical properties.

## 6. Implementation roadmap

Every step is a branch and a pull request; CI must pass before merging.

### Phase 1 — Repository and architecture setup
- **Tasks:** pnpm workspace; root `package.json` with scripts; strict `tsconfig.json`;
  ESLint flat config with the layer rule; `.nvmrc` (24), `.npmrc` (GitHub Packages scope),
  `.gitattributes` (LF), `.editorconfig`; README, CONTRIBUTING, SECURITY; GitHub templates,
  CODEOWNERS, Dependabot; first `ci.yml` (install, lint, typecheck).
- **Files:** `package.json`, `pnpm-workspace.yaml`, `tsconfig.json`, `eslint.config.mjs`,
  `.github/**`, docs, empty package folders.
- **Dependencies:** `typescript`, `eslint`, `@eslint/js`, `typescript-eslint`, `globals`.
- **Acceptance:** `pnpm install` and `pnpm lint` and `pnpm typecheck` pass locally and in CI.
- **Risks:** pnpm/Node version drift between machines → `packageManager` field and `.nvmrc`.

### Phase 2 — React and TypeScript foundation
- **Tasks:** `projects/ui-kit` package (Vite library build, `vite-plugin-dts`, externals,
  `'use client'` banner); Vitest config with `unit` and `browser` projects; RTL set-up;
  Storybook skeleton; playground app skeleton; internal helpers (`warn`, `useControllableState`,
  shared types); `CoreUiProvider` with messages and `linkComponent`; `tools/css-layer.mjs`;
  `tools/generate.mjs`.
- **Dependencies:** `react`, `react-dom`, `@types/react(-dom)`, `vite`, `@vitejs/plugin-react`,
  `vite-plugin-dts`, `sass`, `vitest`, `@vitest/browser-playwright`, `@vitest/coverage-v8`,
  `playwright`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`,
  `@testing-library/jest-dom`, `@testing-library/dom`, `storybook`, `@storybook/react-vite`,
  `@storybook/addon-docs`, `@storybook/addon-a11y`, `eslint-plugin-react-hooks`,
  `eslint-plugin-jsx-a11y`, `eslint-plugin-storybook`; runtime `radix-ui`,
  `class-variance-authority`, `lucide-react`.
- **Acceptance:** `pnpm build` emits `dist/index.mjs`, `dist/index.d.ts`, `dist/index.css`;
  `pnpm test` runs; `pnpm generate atoms Foo` scaffolds a compiling component.
- **Risks:** Storybook/Vite major mismatches → pin Storybook packages to one exact version.

### Phase 3 — Design tokens and theming
- **Tasks:** port `_tokens.scss`, `_mixins.scss`, `_forced-colors.scss`, base styles and
  reduced motion; shared partials (`_control`, `_menu`, `_disclosure`, `_nav`); theme switch
  in the provider and a `useTheme` hook; Storybook theme toolbar; Tokens page and Theming /
  Getting Started guides; `tools/check-styles.mjs` in `pnpm lint`.
- **Acceptance:** tokens identical to Vue; switching the toolbar switches every token;
  style check passes.
- **Risks:** `color-mix()` needs current browsers — same support matrix as Vue (last two
  versions).

### Phase 4 — Basic components (atoms)
- **Tasks:** Icon, VisuallyHidden, Spinner, Button, Link, Badge, Card, Divider, Kbd, Label,
  Container, Skeleton; then Input, Textarea, Checkbox, Switch, Slider, Progress, Rating,
  Toggle, Avatar, Chip. Each with stories (variants, states, a realistic example) and tests
  for its events, keys and states.
- **Acceptance:** stories render in both themes; unit tests pass; no layer violations.
- **Risks:** controlled/uncontrolled bugs → one shared hook, tested once.

### Phase 5 — Advanced components (molecules)
- **Tasks:** overlays and disclosure (Accordion, Alert, Collapsible, Tabs, Tooltip, Popover,
  Modal, Drawer, ConfirmDialog, DropdownMenu, ContextMenu); form molecules (FormField,
  FieldGroup, CheckboxGroup, RadioGroup, Select, InputNumber, InputPassword, InputTags,
  SearchInput, PinInput, FileUpload); the rest (Combobox, Calendar, DatePicker, Pagination,
  Stepper, Breadcrumb, AvatarGroup, User).
- **Acceptance:** keyboard patterns of the WAI-ARIA practices; focus returns to the trigger
  after overlays close; FormField wires label, description and error to any control.
- **Risks:** Combobox and Calendar have no Radix primitive → own implementation following the
  ARIA combobox and grid patterns, with browser tests.

### Phase 6 — Complex components (organisms and templates)
- **Tasks:** Form (+ Standard Schema), DataTable (sort, pages, selection, expandable rows,
  loading, empty), DescriptionList, EmptyState, Timeline, Toaster + `useToast`, `useConfirm`,
  Header, Footer, NavigationMenu, Sidebar, Tree, CommandPalette; templates AuthLayout,
  DashboardLayout, PageLayout.
- **Acceptance:** every organism renders on the server (`renderToString`) without errors;
  DataTable and Tree keyboard models covered by tests.
- **Risks:** scope creep in DataTable → same feature list as Vue, no virtualisation.

### Phase 7 — Storybook and testing
- **Tasks:** Forms guide; browser tests: axe over every story in both themes, keyboard flows
  for overlays and composite widgets, forced colours, phone widths; coverage thresholds;
  playground pages for every layer and example pages; CI browser matrix (Firefox, WebKit).
- **Acceptance:** zero axe violations; thresholds enforced in CI.
- **Risks:** flaky browser tests → no fixed sleeps, `expect.poll`, animations off in tests.

### Phase 8 — Publishing and CI/CD
- **Tasks:** package `exports`, `files`, `sideEffects`, `publishConfig`; `CHANGELOG.md` and
  `tools/changelog.mjs`; `tools/check-package.mjs`; `size-limit`; `release.yml`;
  `storybook.yml` (Pages); package README; first version.
- **Acceptance:** `pnpm check` passes; the packed tarball installs, type-checks, builds and
  server-renders in a new React app; a merge with a new version publishes and tags.
- **Risks:** GitHub Packages auth for consumers → documented `.npmrc` and token scope.

## 7. Component migration checklist

Legend: Radix = primitive it builds on; "own" = implemented in the kit; "native" = a native
HTML control styled by the kit. All done in 0.1.0.

**Atoms (22)**
- [x] Avatar (Radix Avatar) · [x] Badge · [x] Button (Slot for `asChild`) · [x] Card
- [x] Checkbox (native) · [x] Chip · [x] Container · [x] Divider (Radix Separator)
- [x] Icon (lucide-react) · [x] Input · [x] Kbd · [x] Label (Radix Label) · [x] Link
- [x] Progress (own) · [x] Rating (own, radio group pattern) · [x] Skeleton
- [x] Slider (native range) · [x] Spinner · [x] Switch (native checkbox, switch role) · [x] Textarea
- [x] Toggle (Radix Toggle) · [x] VisuallyHidden (own)

**Molecules (30)**
- [x] Accordion (Radix) · [x] Alert · [x] AvatarGroup · [x] Breadcrumb (+ DropdownMenu for collapsed items)
- [x] Calendar (own, grid pattern) · [x] CheckboxGroup · [x] Collapsible (Radix) · [x] Combobox (own, Popover)
- [x] ConfirmDialog (Radix AlertDialog) · [x] ContextMenu (Radix) · [x] DatePicker (Popover + Calendar)
- [x] Drawer (Radix Dialog) · [x] DropdownMenu (Radix) · [x] FieldGroup · [x] FileUpload (own)
- [x] FormField · [x] InputNumber (own, spinbutton) · [x] InputPassword · [x] InputTags (own)
- [x] Modal (Radix Dialog) · [x] Pagination · [x] PinInput (own) · [x] Popover (Radix)
- [x] RadioGroup (Radix) · [x] SearchInput · [x] Select (Radix Select; `multiple` via Popover listbox)
- [x] Stepper · [x] Tabs (Radix) · [x] Tooltip (Radix) · [x] User

**Organisms (12)**
- [x] CommandPalette (Dialog + own listbox) · [x] DataTable · [x] DescriptionList · [x] EmptyState
- [x] Footer · [x] Form · [x] Header · [x] NavigationMenu · [x] Sidebar · [x] Timeline
- [x] Toaster (Radix Toast) · [x] Tree (own, tree pattern)

**Templates (3)**
- [x] AuthLayout · [x] DashboardLayout · [x] PageLayout

**Hooks:** [x] useToast (with `toast` for code outside components) · [x] useConfirm · [x] useTheme

### Changes from the plan during implementation

- **Counts.** The Vue kit has 30 molecules and 12 organisms; the plan's 29 and 13 were
  miscounted. All of them are ported.
- **Native controls.** Checkbox, Switch and Slider are native inputs instead of Radix
  primitives. They take part in forms, `FormData` and browser validation without hidden
  inputs, and stay small. Progress and VisuallyHidden are a few lines of the kit's own.
- **Option values are strings.** Select, Combobox, RadioGroup, CheckboxGroup and Tree take
  string values only, like native form controls, so values survive `FormData` unchanged.
- **Where hooks live.** `useToast` sits with the Toaster (organisms) and `useConfirm` with
  ConfirmDialog (molecules), next to what they render; `hooks/` has `useTheme` and the
  internal `useControllableState`. `useConfirm` returns `[confirm, dialogElement]`.
- **Form values.** `Form` reads values with `FormData` (dots nest, repeated names make
  arrays) instead of binding a state object, so controlled and uncontrolled fields both work.
- **Active links.** Without a router dependency, NavigationMenu, Header and Sidebar mark the
  current page from a `currentPath` prop, or an item's `active`.
- **Size budgets** use `.size-limit.json` with a small script of the kit's own
  (`tools/size.mjs`, built on Vite and zlib) instead of the `size-limit` package, to avoid
  more dependencies.
- **Package check** installs the tarball with npm rather than pnpm, which also proves that
  the package works outside the workspace's package manager.
- **Not yet:** the API report with `api-extractor` and screenshot tests stay in "Later" (§9).

## 8. Testing and publishing strategy

**Testing pyramid**
1. *Static:* TypeScript strict, ESLint (hooks, jsx-a11y, layer rule, Storybook), style check.
2. *Unit (jsdom, fast):* React Testing Library + `user-event`, one spec per component with
   behaviour: events, controlled and uncontrolled use, keys, states, labels and error wiring.
3. *Browser (Playwright through Vitest):* axe over every story in light and dark; keyboard
   flows for overlays, menus and composite widgets; forced colours; a phone viewport.
4. *Package:* `check-package` installs the tarball in a fresh Vite + React app, type-checks
   with `skipLibCheck: false`, builds it, and renders a page with `react-dom/server`.
5. *Size:* `.size-limit.json` budgets (`tools/size.mjs`) for "Button only", "a simple form", "everything", and the CSS.

Coverage thresholds sit just under the current numbers and only go up.

**Publishing**
- Registry: GitHub Packages, scope `@neelameghashyam`, like the Vue kit.
- Version source of truth: `projects/ui-kit/package.json`. Semantic versioning; a version with
  a hyphen goes out under the `next` tag.
- `release.yml` runs on every push to `main`: when that version has no `v<version>` tag, it
  runs all checks, publishes, tags the merge commit and writes the GitHub release from the
  `CHANGELOG.md` section. Merging without a version change publishes nothing.
- `storybook.yml` deploys Storybook, with the playground under `/playground/`, to GitHub Pages.

**Consuming**
```bash
# .npmrc
@neelameghashyam:registry=https://npm.pkg.github.com
pnpm add @neelameghashyam/ui-kit-react
```
```tsx
import { Button, CoreUiProvider } from '@neelameghashyam/ui-kit-react';
import '@neelameghashyam/ui-kit-react/styles';

<CoreUiProvider theme="light"><Button>Save</Button></CoreUiProvider>
```

## 9. Milestones

| Milestone | Contents | Done when |
|---|---|---|
| M1 Foundation | Phases 1–3 | Tokens, provider, build, tests and Storybook run in CI |
| M2 Atoms | Phase 4 | 22 atoms with stories and tests |
| M3 Molecules | Phase 5 | 30 molecules |
| M4 Organisms | Phase 6 | 12 organisms, 3 templates, hooks |
| M5 Quality | Phase 7 | axe sweep, browser tests, playground |
| M6 0.1.0 | Phase 8 | First published version, Storybook on Pages |
| Later | — | Screenshot tests with CI-made baselines, API report with `api-extractor`, codemods for breaking changes |

## 10. Constraints kept

- The Vue repository is only read, never changed.
- No Tailwind; SCSS and CSS custom properties are the styling system.
- No Vue patterns carried over (no `v-model`-style single prop, no slots-by-name objects, no global plugin).
- Three runtime dependencies; `react` and `react-dom` as peers.
- Installable in any React 19 app with any bundler that understands ESM and CSS imports.
