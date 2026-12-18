// Bundlers replace this with a constant and drop the warnings from production.
declare const process: { env: { NODE_ENV?: string } };

const warned = new Set<string>();

/** Warns once per message, in development only. */
export function warn(component: string, message: string) {
  if (process.env.NODE_ENV === 'production') return;
  const text = `[ui-kit] ${component}: ${message}`;
  if (warned.has(text)) return;
  warned.add(text);
  console.warn(text);
}
