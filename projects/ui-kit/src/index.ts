/**
 * Core UI for React — public API. Everything exported here is what apps get from
 * `import { … } from '@neelameghashyam/ui-kit-react'`.
 */

// Styles, bundled into dist/index.css: apps import '@neelameghashyam/ui-kit-react/styles'.
import './styles/main.scss';

// Set-up
export * from './lib/provider';

// Hooks
export * from './lib/hooks';

// Shared types
export type { Align, IconProps, IconSource, Side, Size, Status } from './lib/internal/types';

// Components
export * from './lib/atoms';
export * from './lib/molecules';
export * from './lib/organisms';
export * from './lib/templates';
