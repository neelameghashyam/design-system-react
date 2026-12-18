# Changelog

What changed in each version of `@neelameghashyam/ui-kit-react`. It follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
[semantic versioning](https://semver.org/).

## [Unreleased]

## [0.1.0] - 2026-12-19

The first version: the components, tokens and themes of the Vue design system, for React 19.

### Added

- **Set-up:** `CoreUiProvider` for the theme, language, texts, reading direction and the
  app's link component; `useTheme`.
- **Tokens and themes:** colours, spacing, radii, typography, shadows and motion as CSS
  custom properties, in a light and a dark theme, and high-contrast support. All styles are
  in the CSS layer `ui-kit`, so an app's own CSS wins.
- **22 atoms:** Avatar, Badge, Button, Card, Checkbox, Chip, Container, Divider, Icon, Input,
  Kbd, Label, Link, Progress, Rating, Skeleton, Slider, Spinner, Switch, Textarea, Toggle,
  VisuallyHidden.
- **30 molecules:** Accordion, Alert, AvatarGroup, Breadcrumb, Calendar, CheckboxGroup,
  Collapsible, Combobox, ConfirmDialog with `useConfirm`, ContextMenu, DatePicker, Drawer,
  DropdownMenu, FieldGroup, FileUpload, FormField, InputNumber, InputPassword, InputTags,
  Modal, Pagination, PinInput, Popover, RadioGroup, SearchInput, Select, Stepper, Tabs,
  Tooltip, User.
- **12 organisms:** CommandPalette, DataTable, DescriptionList, EmptyState, Footer, Form,
  Header, NavigationMenu, Sidebar, Timeline, Toaster with `useToast`, Tree.
- **3 templates:** AuthLayout, DashboardLayout, PageLayout.
- Forms that check their values with any Standard Schema validator, such as Zod, or plain
  code, and show each error in its field.
- Server rendering: every component renders with `react-dom/server`.
