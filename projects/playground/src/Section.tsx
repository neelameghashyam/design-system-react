import type { ReactNode } from 'react';

/** One component or topic on a catalogue page. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = title.toLowerCase().replace(/\W+/g, '-');
  return (
    <section className="playground-section" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="playground-demo">{children}</div>
    </section>
  );
}
