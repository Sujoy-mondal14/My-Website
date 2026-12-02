import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import './index.css'
import App from './App.jsx'
import AgencyAiApp from './pages/AgencyAi/src/AgencyAiApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/tech-stack" element={<App initialSection="tech-stack" />} />
        <Route path="/projects" element={<App initialSection="projects" />} />
        <Route path="/contact" element={<App initialSection="contact" />} />
        <Route path="/coming-soon" element={<App initialSection="coming-soon" />} />
        <Route path="/agency-ai" element={<AgencyAiApp />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
