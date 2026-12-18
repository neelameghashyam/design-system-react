import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Server-side tests run without a DOM.
if (typeof document !== 'undefined') {
  // jsdom has no pointer capture, which Radix uses for swiping toasts.
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.setPointerCapture ??= () => {};
  Element.prototype.releasePointerCapture ??= () => {};

  afterEach(() => {
    cleanup();
    delete document.documentElement.dataset.theme;
  });
}
