export type Lang = 'en' | 'ru';

export const languages: Lang[] = ['en', 'ru'];

export const defaultLang: Lang = 'en';

export const langPath: Record<Lang, string> = { en: '/', ru: '/ru/' };

export const LANG_STORAGE_KEY = 'lang';

export function isLang(value: string): value is Lang {
  return (languages as string[]).includes(value);
}

export function langFromPath(pathname: string): Lang {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return (
    languages.find((lang) => lang !== defaultLang && path.startsWith(langPath[lang])) ?? defaultLang
  );
}
