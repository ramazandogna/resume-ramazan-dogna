import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { printSignature } from '../signature';
import Hanko, { askedLang } from './Hanko';
import './hanko.css';

printSignature();

// The build wrote the page in English and in Turkish. The Japanese CV, and the dev server,
// start from nothing; index.html hides the written page when another one was asked for.
const root = document.getElementById('root')!, html = document.documentElement;
const made = root.hasChildNodes() && !('wait' in html.dataset);
const page = <StrictMode><Hanko start={made ? (html.lang === 'tr' ? 'tr' : 'en') : askedLang()} /></StrictMode>;
if (made) hydrateRoot(root, page);
else {
  root.replaceChildren();
  createRoot(root).render(page);
  delete html.dataset.wait;
}
