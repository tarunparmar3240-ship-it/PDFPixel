// main.jsx — application entry point.
// WHY: This is where React mounts to the DOM. We wrap <App /> in <BrowserRouter>
//      so routing (URL <-> component) works across the WHOLE app. BrowserRouter
//      uses the browser's History API, giving clean URLs (/merge-pdf) instead of
//      hash URLs (/#/merge-pdf).
// HOW: createRoot renders <StrictMode><BrowserRouter><App/></BrowserRouter></StrictMode>
//      into #root. StrictMode double-invokes renders in dev to surface bugs.
// WHEN: Runs once on page load.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
        <Analytics />
    </BrowserRouter>
  </StrictMode>,
)