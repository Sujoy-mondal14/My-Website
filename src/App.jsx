import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import ComingSoonPage from './pages/ComingSoonPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import TechStackPage from './pages/TechStackPage.jsx'

const SECTION_IDS = ['home', 'tech-stack', 'projects', 'contact', 'coming-soon']

function App({ initialSection }) {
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
