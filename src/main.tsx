import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/mitr/latin-500.css';
import '@fontsource/mitr/latin-600.css';
import '@fontsource-variable/anuphan/wght.css';
import '@fontsource/space-mono/latin-400.css';
import '@fontsource/space-mono/latin-700.css';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
