import { en } from './en';
import { mr } from './mr';
import type { Locale, PageKey, SiteCopy } from './types';

export const pagePaths: Record<PageKey, string> = {
  home: '/',
  about: '/about/',
  products: '/products/',
  testimonials: '/testimonials/',
  contact: '/contact/',
};

export function getCopy(locale: Locale): SiteCopy {
  return locale === 'mr' ? mr : en;
}

export function getLocalizedPath(locale: Locale, page: PageKey): string {
  const base = pagePaths[page];
  if (locale === 'mr') {
    return base === '/' ? '/mr/' : `/mr${base}`;
  }
  return base;
}

export function getAlternatePaths(page: PageKey): { en: string; mr: string } {
  return {
    en: getLocalizedPath('en', page),
    mr: getLocalizedPath('mr', page),
  };
}
