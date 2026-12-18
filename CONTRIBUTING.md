# Contributing

## Set up

Node 22.13 or later (`.nvmrc` names the version CI uses) and pnpm (`corepack enable`).

```bash
pnpm install
pnpm exec playwright install chromium-headless-shell   # once, for the browser tests
pnpm storybook                                         # components on their own
pnpm dev                                               # the playground
```

## Make a change

1. Branch from `main`.
2. For a new component, run `pnpm generate <layer> <Name>`. A layer may import only from
   its own layer or a lower one: atoms, then molecules, organisms and templates.
3. Meet [the standards](#standards) below.
4. Run `pnpm check`. It runs everything CI runs except the other browsers.
5. Open a pull request. CI must pass.

## Standards

Every component:

- **Has an idiomatic React API.** Values are `value` / `defaultValue` / `onValueChange`, booleans
  `checked` / `defaultChecked` / `onCheckedChange`, overlays `open` / `defaultOpen` /
  `onOpenChange`. Every controlled prop works uncontrolled too. Other props spread onto the
  element that matters, and `ref` reaches it.
- **Works with the keyboard alone**, with a visible focus ring, also in Windows
  high-contrast mode.
- **Passes the accessibility checks** in its stories, in the light and dark themes. The
  browser tests run axe over every story.
- **Uses tokens only**: colours, spacing, sizes, radii, shadows and timing come from
  `_tokens.scss`. Sizes are in `rem`, so they follow the reader's font size.
- **Uses logical properties** (`margin-inline-start`, not `margin-left`), so right-to-left
  pages work.
- **Has no fixed English text**: every word on screen comes from a prop, children or the
  kit's messages, so apps can translate it.
- **Has tests** for its events, keys and states.
- **Has stories** for its variants and states, and a realistic example.
- **Renders on a server**: no `window` or `document` while rendering.

Class names follow `cu-<block>__<element>--<modifier>`, the same names as the Vue kit, and
are part of the public API: apps style them.

## Versions and releases

The kit follows [semantic versioning](https://semver.org).

| Change | Version |
|---|---|
| Fix that changes no API | patch |
| New component, prop, token | minor |
| Removed or renamed API, or a changed default | major (before 1.0.0: minor) |

**To release**, in a pull request:

1. Raise the version in `projects/ui-kit/package.json`.
2. Rename `## Unreleased` in `projects/ui-kit/CHANGELOG.md` to `## <version>`. CI fails if the
   section is missing.
3. Merge. The release workflow runs every check, publishes the package, tags the merge
   commit and writes the GitHub release from the changelog. Don't tag by hand.

A version with a hyphen, such as `1.0.0-rc.1`, is published under `next`.

## Deprecating

1. Mark it `@deprecated` in the JSDoc, saying what to use instead.
2. Warn once in development with `warn()` from `internal/warn.ts`.
3. List it under "Deprecated" in the changelog.
4. Remove it in the next major version at the earliest.

## Supported browsers

The last two versions of Chrome, Edge, Firefox and Safari, on desktop and mobile.

## Screen readers

Automated checks catch about half of accessibility problems. Before a release that adds or
changes an interactive component, try it with NVDA and Firefox on Windows and VoiceOver and
Safari on macOS or iOS: its name, role and state are read, and messages such as toasts are
announced.
