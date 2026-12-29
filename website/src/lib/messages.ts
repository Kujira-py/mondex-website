export type Locale = 'en' | 'de';
export const localeCookie = 'mondex-language';
export function resolveLocale(value: string | undefined): Locale {
  return value === 'de' ? 'de' : 'en';
}
