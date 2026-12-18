import { createContext, useContext, type AnchorHTMLAttributes, type ComponentType, type Ref } from 'react';
import { defaultMessages, type CoreUiMessages } from './messages';

/** A component that renders a link, such as a wrapper around your router's `Link`. */
export type LinkComponent = ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; ref?: Ref<HTMLAnchorElement> }>;

export type Theme = 'light' | 'dark';

export interface CoreUiSettings {
  locale: string;
  messages: CoreUiMessages;
  linkComponent?: LinkComponent | undefined;
}

export const SettingsContext = createContext<CoreUiSettings>({ locale: 'en', messages: defaultMessages });

/** The app's texts, merged over the English defaults. */
export function useMessages(): CoreUiMessages {
  return useContext(SettingsContext).messages;
}

/** The component's `locale` prop, or the app's locale. */
export function useLocale(locale?: string): string {
  const settings = useContext(SettingsContext);
  return locale ?? settings.locale;
}

/** The app's link component, if it set one. */
export function useLinkComponent(): LinkComponent | undefined {
  return useContext(SettingsContext).linkComponent;
}

/** Each prop has the type of its message, so a translation can replace either. */
type Texts<M> = { [K in keyof M]: CoreUiMessages[M[K] & keyof CoreUiMessages] };

/**
 * A component's texts: each prop when the app sets it, otherwise the app's message.
 * `useText(props, { closeLabel: 'close' })` gives `text.closeLabel`.
 */
export function useText<const M extends Record<string, keyof CoreUiMessages>>(props: object, map: M): Texts<M> {
  const messages = useMessages();
  const values = props as Record<string, unknown>;
  const text = {} as Record<string, unknown>;
  for (const [prop, key] of Object.entries(map)) text[prop] = values[prop] ?? messages[key];
  return text as Texts<M>;
}
