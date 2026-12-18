# Security

## Reporting a problem

Please don't open a public issue. Report it privately through
[a security advisory](https://github.com/neelameghashyam/design-system-react/security/advisories/new).

## Supported versions

Only the latest minor version gets fixes. Before 1.0.0 that means the newest 0.x release.

## What the kit does to stay safe

- It never renders HTML from props as markup: there is no `dangerouslySetInnerHTML`.
- Links with `target="_blank"` get `rel="noopener noreferrer"`.
- It has three runtime dependencies: `radix-ui`, `class-variance-authority` and `lucide-react`.
  Dependabot proposes updates every week, and CI must pass before they are merged.
