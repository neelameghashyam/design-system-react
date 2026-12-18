import { CoreUiProvider } from '@neelameghashyam/ui-kit-react';

export function App() {
  return (
    <CoreUiProvider theme="light">
      <main className="playground">
        <h1>Core UI for React</h1>
        <p>Every component, a page per layer, and example pages.</p>
      </main>
    </CoreUiProvider>
  );
}
