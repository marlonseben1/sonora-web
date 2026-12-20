import { App, configurarDependencias } from 'app';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento #root não encontrado no index.html');
}

configurarDependencias();

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
