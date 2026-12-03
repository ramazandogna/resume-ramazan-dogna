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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <AppRouter />
    </LangProvider>
  </StrictMode>
);
