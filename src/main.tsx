import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { clearDemoStorage } from './components/AppState'

// Open the demo with ?reset to start every flow fresh (handy right before a recording).
if (new URLSearchParams(window.location.search).has('reset')) {
  clearDemoStorage()
  sessionStorage.removeItem('vikst-user')
  window.history.replaceState(null, '', '/')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
