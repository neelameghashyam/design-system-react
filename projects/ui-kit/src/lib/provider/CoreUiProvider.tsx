import { Direction } from 'radix-ui';
import { useEffect, useMemo, type ReactNode } from 'react';
import { SettingsContext, type CoreUiSettings, type LinkComponent, type Theme } from './context';
import { defaultMessages, type CoreUiMessages } from './messages';

export interface CoreUiProviderProps {
  /**
   * Colour theme. Sets `data-theme` on the `<html>` element, which switches the design
   * tokens. Leave it out to manage that attribute yourself.
   */
  theme?: Theme;
  /** BCP 47 language tag, such as `de-DE`, for dates and numbers. Default: `en`. */
  locale?: string;
  /** Translations. Leave out a text to keep its English default. */
  messages?: Partial<CoreUiMessages>;
  /** Reading direction, for right-to-left languages. Default: `ltr`. */
  dir?: 'ltr' | 'rtl';
  /** Renders every link of the kit, so they go through your router. */
  linkComponent?: LinkComponent;
  children?: ReactNode;
}

/**
 * Sets the kit up for an app: theme, language, texts and links. Optional: without it the
 * components use the light theme's tokens, English and plain `<a>` elements.
 */
export function CoreUiProvider({ theme, locale = 'en', messages, dir = 'ltr', linkComponent, children }: CoreUiProviderProps) {
  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme;
  }, [theme]);

  const settings = useMemo<CoreUiSettings>(
    () => ({ locale, messages: { ...defaultMessages, ...messages }, linkComponent }),
    [locale, messages, linkComponent]
  );

  return (
    <SettingsContext.Provider value={settings}>
      <Direction.Provider dir={dir}>{children}</Direction.Provider>
    </SettingsContext.Provider>
  );
}
