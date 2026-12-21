import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import Header from './components/Header.jsx'
import ComingSoonPage from './pages/protfolio/ComingSoonPage.jsx'
import ContactPage from './pages/protfolio/ContactPage.jsx'
import HomePage from './pages/protfolio/HomePage.jsx'
import ProjectsPage from './pages/protfolio/ProjectsPage.jsx'
import TechStackPage from './pages/protfolio/TechStackPage.jsx'

const SECTION_IDS = ['home', 'tech-stack', 'projects', 'contact', 'coming-soon']

// Auto-discover any sub-project added under src/pages/<ProjectFolder>/ (supports App.jsx, <Name>App.jsx, index.jsx, or src/)
const projectModules = import.meta.glob([
  './pages/*/*.jsx',
  './pages/*/src/*.jsx',
  '!./pages/protfolio/**/*.jsx',
])

// Auto-discover project-specific stylesheets under src/css/
const projectStyles = import.meta.glob([
  './css/*.css',
  '!./css/protfolio_index.css',
])

const normalizeKey = (value) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()

const toCompactKey = (value) => value.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()

function buildProjectRegistry() {
  const grouped = new Map()

  for (const [filePath, loader] of Object.entries(projectModules)) {
    const match = filePath.match(/^\.\/pages\/([^/]+)\/(?:src\/)?([^/]+)\.jsx$/)
    if (!match) continue
    const [, folder, fileName] = match
    if (folder === 'protfolio') continue

    if (!grouped.has(folder)) {
      grouped.set(folder, [])
    }
    grouped.get(folder).push({ filePath, fileName, loader })
  }

  const cssByCompactKey = new Map()
  for (const [cssPath, cssLoader] of Object.entries(projectStyles)) {
    const cssMatch = cssPath.match(/^\.\/css\/([^/]+)\.css$/)
    if (cssMatch) {
      cssByCompactKey.set(toCompactKey(cssMatch[1]), cssLoader)
    }
  }

  const projects = []
  for (const [folder, files] of grouped.entries()) {
    const lowerFolder = folder.toLowerCase()
    const nonMainFiles = files.filter((f) => f.fileName.toLowerCase() !== 'main')
    const pool = nonMainFiles.length > 0 ? nonMainFiles : files

    const entry =
      pool.find((f) => f.fileName.toLowerCase() === `${lowerFolder}app`) ||
      pool.find((f) => f.fileName.toLowerCase() === 'app') ||
      pool.find((f) => f.fileName.toLowerCase() === 'index') ||
      pool.find((f) => f.fileName.toLowerCase() === lowerFolder) ||
      pool.find((f) => f.fileName.toLowerCase().endsWith('app')) ||
      pool[0]

    if (entry) {
      const compactKey = toCompactKey(folder)
      const loadCss = cssByCompactKey.get(compactKey)

      projects.push({
        folder,
        slug: normalizeKey(folder),
        compactKey,
        Component: lazy(async () => {
          if (loadCss) {
            await loadCss()
          }
          return entry.loader()
        }),
      })
    }
  }

  return projects
}

const DISCOVERED_PROJECTS = buildProjectRegistry()

export function DynamicProjectView({ fallbackToHome = false }) {
  const { projectName = '' } = useParams()

  const matched = useMemo(() => {
    const targetSlug = normalizeKey(projectName)
    const targetCompact = toCompactKey(projectName)
    return DISCOVERED_PROJECTS.find(
      (p) =>
        p.folder.toLowerCase() === projectName.toLowerCase() ||
        p.slug === targetSlug ||
        p.compactKey === targetCompact
    )
  }, [projectName])

  if (!matched) {
    if (fallbackToHome) {
      return <Navigate to="/" replace />
    }

    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center gap-4">
        <p className="font-mono text-xs tracking-[3px] uppercase text-sky-400">
          404 // Project Not Found
        </p>
        <h1 className="font-sans text-2xl sm:text-3xl font-bold">
          No project folder found for &ldquo;{projectName}&rdquo;
        </h1>
        <p className="text-slate-400 text-sm max-w-md">
          Create <code className="text-white">src/pages/{projectName}/{projectName}App.jsx</code> (or{' '}
          <code className="text-white">App.jsx</code> / <code className="text-white">index.jsx</code>) to auto-register it here.
        </p>
        <div className="flex gap-3 mt-2">
          <Link
            to="/project"
            className="px-5 py-2 rounded-full border border-white/25 text-white text-xs font-bold tracking-wider uppercase hover:bg-white/10 transition-colors"
          >
            All /project Apps
          </Link>
          <Link
            to="/"
            className="px-5 py-2 rounded-full bg-white text-black text-xs font-bold tracking-wider uppercase hover:bg-slate-200 transition-colors"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    )
  }

  const ProjectComponent = matched.Component

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black text-white flex items-center justify-center font-mono text-xs tracking-[3px] uppercase">
          Loading {matched.folder}...
        </div>
      }
    >
      <ProjectComponent />
    </Suspense>
  )
}

export function ProjectDirectoryIndex() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-20 flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-xs tracking-[3px] uppercase text-sky-400">
              LOCAL SHOWCASE SANDBOX
            </span>
            <h1 className="font-sans text-3xl sm:text-4xl font-black mt-2">
              /project Directory
            </h1>
          </div>
          <Link
            to="/"
            className="px-4 py-2 rounded-full border border-white/20 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white hover:border-white transition-colors"
          >
            ← Portfolio
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DISCOVERED_PROJECTS.map((proj) => (
            <Link
              key={proj.folder}
              to={`/project/${proj.slug}`}
              className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-sky-400 transition-colors flex items-center justify-between group"
            >
              <div>
                <div className="font-bold text-white">{proj.folder}</div>
                <div className="font-mono text-xs text-slate-400 mt-1">/project/{proj.slug}</div>
              </div>
              <span className="text-sky-400 text-lg transition-transform group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export function App({ initialSection }) {
  const [activeSection, setActiveSection] = useState(initialSection || 'home')
  const mainRef = useRef(null)
  const isProgrammaticScrollRef = useRef(false)
  const scrollTargetRef = useRef(null)
  const scrollTimeoutRef = useRef(null)
  const targetLockTimeoutRef = useRef(null)

  const clearScrollLocks = useCallback(() => {
    isProgrammaticScrollRef.current = false
    scrollTargetRef.current = null
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
    if (targetLockTimeoutRef.current) clearTimeout(targetLockTimeoutRef.current)
  }, [])

  const scrollToSection = useCallback((sectionId, behavior = 'smooth') => {
    const target = document.getElementById(sectionId)
    if (!target) return

    setActiveSection(sectionId)
    isProgrammaticScrollRef.current = true
    scrollTargetRef.current = sectionId

    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
    if (targetLockTimeoutRef.current) clearTimeout(targetLockTimeoutRef.current)

    target.scrollIntoView({ behavior, block: 'start' })

    // Re-check landing alignment after smooth scroll settles (handles any intermediate shifts)
    scrollTimeoutRef.current = setTimeout(() => {
      const el = document.getElementById(sectionId)
      if (el && scrollTargetRef.current === sectionId) {
        const rect = el.getBoundingClientRect()
        if (Math.abs(rect.top) > 12) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
      isProgrammaticScrollRef.current = false
    }, 950)

    // Keep ResizeObserver target lock active for 3s to compensate for late async API fetches
    targetLockTimeoutRef.current = setTimeout(() => {
      scrollTargetRef.current = null
    }, 3000)
  }, [])

  // Cancel any pending scroll lock if user manually interacts
  useEffect(() => {
    const onUserInput = () => {
      if (scrollTargetRef.current) {
        clearScrollLocks()
      }
    }

    window.addEventListener('wheel', onUserInput, { passive: true })
    window.addEventListener('touchstart', onUserInput, { passive: true })
    return () => {
      window.removeEventListener('wheel', onUserInput)
      window.removeEventListener('touchstart', onUserInput)
    }
  }, [clearScrollLocks])

  // Compensate if async sections (like Projects fetch) resize above the active navigation target
  useEffect(() => {
    const mainEl = mainRef.current
    if (!mainEl || typeof ResizeObserver === 'undefined') return

    const resizeObserver = new ResizeObserver(() => {
      const targetId = scrollTargetRef.current
      if (!targetId) return
      const target = document.getElementById(targetId)
      if (!target) return

      const topOffset = target.getBoundingClientRect().top
      if (Math.abs(topOffset) > 12) {
        target.scrollIntoView({
          behavior: isProgrammaticScrollRef.current ? 'smooth' : 'auto',
          block: 'start',
        })
      }
    })

    resizeObserver.observe(mainEl)
    return () => resizeObserver.disconnect()
  }, [])

  // Support direct entry via URL path or hash (e.g., /projects or #projects)
  useEffect(() => {
    const hashId = window.location.hash.replace('#', '')
    const targetId = initialSection || (SECTION_IDS.includes(hashId) ? hashId : null)
    if (targetId && targetId !== 'home') {
      const timer = setTimeout(() => scrollToSection(targetId), 120)
      return () => clearTimeout(timer)
    }
  }, [initialSection, scrollToSection])

  // Deterministic scroll-spy for single-page active nav highlighting
  useEffect(() => {
    let rafId = null

    const detectActiveSection = () => {
      if (isProgrammaticScrollRef.current) return

      const triggerPoint = window.innerHeight * 0.35
      let current = 'home'

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerPoint) {
          current = id
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'coming-soon'
      }

      setActiveSection(current)
    }

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(detectActiveSection)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    detectActiveSection()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
      if (targetLockTimeoutRef.current) clearTimeout(targetLockTimeoutRef.current)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-sky-500 selection:text-white relative">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />
      <main ref={mainRef} className="flex-1">
        <HomePage onNavigate={scrollToSection} />
        <TechStackPage />
        <ProjectsPage suspendAutoLoadRef={isProgrammaticScrollRef} />
        <ContactPage />
        <ComingSoonPage onNavigate={scrollToSection} />
      </main>
    </div>
  )
}

export default App
