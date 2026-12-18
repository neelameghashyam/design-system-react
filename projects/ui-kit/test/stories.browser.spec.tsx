import { composeStories, setProjectAnnotations } from '@storybook/react-vite';
import { render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterAll, beforeAll, describe, it } from 'vitest';
import preview from '../.storybook/preview';
import { expectNoAxeViolations, stopAnimations } from './accessibility';

// Every story, in both themes, has to render and pass axe: that covers colour contrast,
// names, roles and ARIA of each component in each state the stories show.
setProjectAnnotations([preview]);

const modules = import.meta.glob<Record<string, unknown>>('../src/**/*.stories.tsx', { eager: true });

let restore: () => void;
beforeAll(() => {
  restore = stopAnimations();
});
afterAll(() => restore());

for (const [path, module] of Object.entries(modules)) {
  const title = path.replace(/^.*\/([^/]+)\.stories\.tsx$/, '$1');
  describe(title, () => {
    for (const theme of ['light', 'dark'] as const) {
      const stories = composeStories(module as Parameters<typeof composeStories>[0], { initialGlobals: { theme } });
      for (const [name, Story] of Object.entries(stories) as [string, ComponentType][]) {
        it(`${name} (${theme})`, async () => {
          const { baseElement } = render(<Story />);
          // Images, portals and effects settle first.
          await new Promise((resolve) => setTimeout(resolve, 50));
          await expectNoAxeViolations(baseElement);
        });
      }
    }
  });
}
