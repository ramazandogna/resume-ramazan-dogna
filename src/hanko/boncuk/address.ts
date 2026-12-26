import { LANGUAGES, type Tongue } from './copy';

export const SITE = 'https://boncuk.ramazandogna.com';
export const pathOf = (lang: Tongue) => lang === 'en' ? '/' : `/${lang}/`;
/** Each language is a page of its own, made by the build. The dev server has one page only. */
export const linkTo = (lang: Tongue) => import.meta.env.PROD ? pathOf(lang) : `?lang=${lang}`;
export const known = (code: string | null | undefined) => LANGUAGES.find(([l]) => l === code?.toLowerCase().split('-')[0])?.[0];
