import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CoreUiProvider } from './CoreUiProvider';
import { useLocale, useMessages, useText } from './context';

function Texts({ closeLabel }: { closeLabel?: string }) {
  const messages = useMessages();
  const text = useText({ closeLabel }, { closeLabel: 'close' });
  return (
    <p>
      {useLocale()} {messages.cancel} {text.closeLabel}
    </p>
  );
}

describe('CoreUiProvider', () => {
  it('works without a provider, in English', () => {
    render(<Texts />);
    expect(screen.getByText('en Cancel Close')).toBeInTheDocument();
  });

  it('merges translations over the defaults', () => {
    render(
      <CoreUiProvider locale="de-DE" messages={{ cancel: 'Abbrechen' }}>
        <Texts />
      </CoreUiProvider>
    );
    expect(screen.getByText('de-DE Abbrechen Close')).toBeInTheDocument();
  });

  it("lets a component's prop win over the message", () => {
    render(
      <CoreUiProvider messages={{ close: 'Schließen' }}>
        <Texts closeLabel="Dismiss" />
      </CoreUiProvider>
    );
    expect(screen.getByText('en Cancel Dismiss')).toBeInTheDocument();
  });

  it('sets the theme on the html element', () => {
    render(<CoreUiProvider theme="dark" />);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
