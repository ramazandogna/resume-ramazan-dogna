import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { printSignature } from '../../signature';
import { known } from './address';
import Boncuk from './Boncuk';
import type { Words } from './copy';
import '../hanko.css';
import './boncuk.css';

const WORDS = import.meta.glob<Record<string, Words>>('./words/*.ts');

printSignature();

const root = document.getElementById('root')!, made = root.hasChildNodes();
// The build made a page for each language. The dev server has one page, and asks here.
const lang = known(made ? document.documentElement.lang
  : new URLSearchParams(location.search).get('lang') ?? localStorage.getItem('boncuk-lang') ?? navigator.language) ?? 'en';
document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

WORDS[`./words/${lang}.ts`]().then(words => {
  const page = <StrictMode><Boncuk lang={lang} t={words[lang]} /></StrictMode>;
  if (made) hydrateRoot(root, page);
  else createRoot(root).render(page);
});
