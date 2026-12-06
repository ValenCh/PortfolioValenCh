import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles/globals.css';
import App from './App';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// En producción el HTML llega prerenderizado: se hidrata. En desarrollo, se monta.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
