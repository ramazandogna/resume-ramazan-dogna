import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { printSignature } from '../signature';
import Hanko from './Hanko';
import './hanko.css';

printSignature();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Hanko />
  </StrictMode>
);
