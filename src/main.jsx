import './index.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import Site from './Site.jsx'

const root = document.getElementById('root');
const props = { path: window.location.pathname, buildTime: Number(root.dataset.buildTime) || Date.now() };
const app = <StrictMode><Site {...props} /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
