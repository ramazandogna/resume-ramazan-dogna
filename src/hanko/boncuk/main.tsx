import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { printSignature } from '../../signature';
import Boncuk from './Boncuk';
import '../hanko.css';
import './boncuk.css';

printSignature();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Boncuk />
  </StrictMode>
);
