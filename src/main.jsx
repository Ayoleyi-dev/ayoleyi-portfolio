import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The built site already has the page in its HTML (scripts/prerender.mjs). `npm run dev` starts empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
