import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppRouter from './routers/Router';
import { LangProvider } from './i18n/lang';
import { printSignature } from './signature';
//styles
import 'virtual:uno.css';
import './styles/global.css';
import './styles/font.css';
import './styles/reset.css';

printSignature();

// Fade the boot loader out once fonts and the page are ready (shown for at
// least ~0.6s so it never just flickers, at most ~2.5s). Removing
// .is-loading lets the held-back sections rise in.
function finishBoot() {
  const boot = document.getElementById('boot');
  if (!boot) return;
  const pageLoaded = new Promise((resolve) =>
    document.readyState === 'complete'
      ? resolve(null)
      : window.addEventListener('load', () => resolve(null), { once: true })
  );
  const ready = Promise.all([document.fonts.ready, pageLoaded]);
  const cap = new Promise((resolve) => setTimeout(resolve, 2500));
  Promise.race([ready, cap]).then(() => {
    setTimeout(
      () => {
        boot.classList.add('is-done');
        document.documentElement.classList.remove('is-loading');
        boot.addEventListener('transitionend', () => boot.remove(), { once: true });
      },
      Math.max(0, 600 - performance.now())
    );
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <AppRouter />
    </LangProvider>
  </StrictMode>
);

finishBoot();
