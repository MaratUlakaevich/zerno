import type { Locale } from "@/i18n/routing";

export type Localized = Record<Locale, string>;

export function pickL(value: Localized, locale: string): string {
  return (value as Record<string, string>)[locale] ?? value.ru;
}
