export const locales = ['en', 'tl', 'zh'] as const;
export type Locale = typeof locales[number];
export const defaultLocale: Locale = 'en';

