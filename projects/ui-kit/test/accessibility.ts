import axe from 'axe-core';
import { expect } from 'vitest';

/**
 * Checks the page with axe, the accessibility engine of browser dev tools, and fails with a
 * readable list of what is wrong. Runs in a real browser, where colours and layout are real.
 */
export async function expectNoAxeViolations(context: Element = document.body) {
  const { violations } = await axe.run(context, {
    resultTypes: ['violations'],
    rules: {
      // A story or test shows one piece, not a whole page with landmarks.
      region: { enabled: false },
      'landmark-one-main': { enabled: false },
      'page-has-heading-one': { enabled: false },
    },
  });
  const report = violations.flatMap((violation) =>
    violation.nodes.map((node) => `${violation.id} (${violation.impact}): ${violation.help}\n    at ${node.target.join(' ')}\n    ${node.failureSummary?.replace(/\n/g, '\n    ')}`)
  );
  expect(report, report.join('\n\n')).toEqual([]);
}

/** Animations would make axe read colours halfway through a fade. */
export function stopAnimations() {
  const style = document.createElement('style');
  style.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; }';
  document.head.append(style);
  return () => style.remove();
}
