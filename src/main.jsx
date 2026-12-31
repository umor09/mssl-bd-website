import '@fontsource-variable/archivo/wdth.css'
import './styles.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router'
import App from './App.jsx'

// The single-file review build has no server paths, so it keeps the route in memory.
const Router = import.meta.env.MODE === 'preview' ? MemoryRouter : BrowserRouter
const root = document.getElementById('root')
const app = (
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
)

if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
