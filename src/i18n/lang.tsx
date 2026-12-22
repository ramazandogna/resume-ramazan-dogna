import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'tr' | 'ja';

const LANGS: Lang[] = ['en', 'tr', 'ja'];
const STORAGE_KEY = 'lang';

// /rirekisho/ is the Japanese CV on its own address: always Japanese, and
// picking English or Turkish goes back to the home page, never into /old.
export const IS_RIREKISHO = window.location.pathname.startsWith('/rirekisho');

// ?lang= wins so a shared link opens in the intended language; then the
// visitor's last choice; then Turkish for Turkish browsers, English for all.
function initialLang(): Lang {
  if (IS_RIREKISHO) return 'ja';
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (LANGS.includes(fromUrl as Lang)) return fromUrl as Lang;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (LANGS.includes(stored as Lang)) return stored as Lang;
  return navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void } | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    const url = new URL(window.location.href);
    if (lang === 'en' || IS_RIREKISHO) url.searchParams.delete('lang');
    else url.searchParams.set('lang', lang);
    window.history.replaceState(null, '', url);
  }, [lang]);

  // Only an explicit choice is remembered; the browser-language default is not,
  // so it keeps following the browser until the visitor picks one.
  const choose = (next: Lang) => {
    localStorage.setItem(STORAGE_KEY, next);
    if (IS_RIREKISHO && next !== 'ja') return window.location.assign(`/?lang=${next}`);
    setLang(next);
  };

  return (
    <LangContext.Provider value={{ lang, setLang: choose }}>{children}</LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}
