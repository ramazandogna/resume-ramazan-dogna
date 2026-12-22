import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Hanko from './Hanko';
import './hanko.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Hanko />
  </StrictMode>
);
