import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import '@/styles/index.css'
import App from '@/app/App'

// index.html carries fallback metadata for crawlers that don't run JS.
// Each page renders its own <title>/<meta>, so remove the fallbacks first.
document.querySelectorAll('[data-static-meta]').forEach((el) => el.remove())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
