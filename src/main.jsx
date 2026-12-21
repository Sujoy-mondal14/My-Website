import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import './css/protfolio_index.css'
import App, { DynamicProjectView, ProjectDirectoryIndex } from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/tech-stack" element={<App initialSection="tech-stack" />} />
        <Route path="/projects" element={<App initialSection="projects" />} />
        <Route path="/contact" element={<App initialSection="contact" />} />
        <Route path="/coming-soon" element={<App initialSection="coming-soon" />} />
        <Route path="/project" element={<ProjectDirectoryIndex />} />
        <Route path="/project/:projectName/*" element={<DynamicProjectView />} />
        <Route path="/:projectName/*" element={<DynamicProjectView fallbackToHome />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
