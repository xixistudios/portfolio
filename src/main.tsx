import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/fonts.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './styles/variables.css';
import './styles/typography.css';
import './styles/globals.css';
import { App } from './App';

const root = document.getElementById('root')!;
const app = <React.StrictMode><App /></React.StrictMode>;
const normalize = (path: string) => path.replace(/\/$/, '');
if (root.dataset.path && normalize(root.dataset.path) === normalize(location.pathname)) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
