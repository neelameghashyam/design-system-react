import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@neelameghashyam/ui-kit-react/styles';
import { App } from './App';
import './playground.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
