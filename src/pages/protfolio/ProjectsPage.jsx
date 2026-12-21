import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchProjects } from '../../services/protfolio/projectService.js'

const TODAY_DATE = new Date().toLocaleDateString()

const SORT_OPTIONS = [
  { key: 'recent', label: 'Recent' },
  { key: 'oldest', label: 'Oldest' },
  { key: 'famous', label: 'Famous' },
]

function FolderCard({ project }) {
  return (
    <a
      href={project.html_url || `https://github.com/Sujoy-mondal14/${project.name}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center text-center gap-3 transition-transform duration-300 hover:-translate-y-1 group cursor-pointer h-full"
    >
      {/* Folder Icon — clean, vibrant blue folder with smooth geometry */}
      <div className="relative w-full max-w-[230px] aspect-[1.3/1] transition-transform duration-300 group-hover:scale-[1.03]">
        {/* Back folder tab */}
        <div className="absolute top-0 left-2.5 w-[42%] h-[24%] bg-[#60a5fa] rounded-t-xl z-10 shadow-sm"></div>
        {/* Main folder body */}
        <div className="absolute top-[18%] left-0 right-0 bottom-0 bg-[#38bdf8] rounded-2xl shadow-md overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1/4 bg-white/20 rounded-t-2xl"></div>
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-black/10"></div>
        </div>
      </div>

      {/* Title capsule pill */}
      <div className="inline-flex items-center justify-center bg-white rounded-full px-4 py-1.5 max-w-full shadow-md">
        <span className="font-sans text-xs sm:text-sm font-bold text-[#1e1b4b] truncate">
          {project.name}
        </span>
      </div>

      {/* Description box */}
      {project.description && (
        <div className="inline-flex items-center justify-center rounded-lg px-3.5 py-1.5 bg-black/20 max-w-full text-[11px] sm:text-xs text-white/90 text-center leading-relaxed backdrop-blur-xs line-clamp-2">
          <span>{project.description}</span>
        </div>
      )}
    </a>
  )
}

function FolderSkeleton() {
  return (
    <div className="flex flex-col items-center text-center gap-3 animate-pulse">
      <div className="relative w-full max-w-[230px] aspect-[1.3/1]">
        <div className="absolute top-0 left-2.5 w-[42%] h-[24%] bg-sky-300/30 rounded-t-xl"></div>
        <div className="absolute top-[18%] left-0 right-0 bottom-0 bg-sky-300/20 rounded-2xl"></div>
      </div>
      <div className="h-8 w-36 bg-white/25 rounded-full"></div>
      <div className="h-10 w-48 bg-black/20 rounded-lg"></div>
    </div>
  )
}

function ProjectsPage({ suspendAutoLoadRef }) {
  const [projects, setProjects] = useState([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(false)
  const [sortBy, setSortBy] = useState('recent')
  const [total, setTotal] = useState(0)
  const loaderRef = useRef(null)

  const loadProjects = useCallback(async (pageNum, sort, append = false) => {
    setLoading(true)
    try {
      const data = await fetchProjects({ page: pageNum, sortBy: sort })
      setProjects((prev) => (append ? [...prev, ...data.projects] : data.projects))
      setHasMore(data.hasMore)
      setTotal(data.total)
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error('Failed to fetch projects:', err)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const handleSortChange = (newSort) => {
    if (newSort === sortBy) return
    setSortBy(newSort)
    setPage(1)
    loadProjects(1, newSort, false)
  }

  const handleLoadMore = () => {
    if (!hasMore || loading) return
    const nextPage = page + 1
    setPage(nextPage)
    loadProjects(nextPage, sortBy, true)
  }

  // Initial load
  useEffect(() => {
    loadProjects(1, sortBy, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Debounced infinite scroll so fast navbar jumps past this section don't shift layout mid-scroll
  useEffect(() => {
    let settleTimer = null

    const observer = new IntersectionObserver(
      (entries) => {
        if (suspendAutoLoadRef?.current) return
        if (entries[0].isIntersecting && hasMore && !loading) {
          settleTimer = setTimeout(() => {
            if (suspendAutoLoadRef?.current) return
            const nextPage = page + 1
            setPage(nextPage)
            loadProjects(nextPage, sortBy, true)
          }, 220)
        } else if (settleTimer) {
          clearTimeout(settleTimer)
        }
      },
      { threshold: 0.2 }
    )

    const el = loaderRef.current
    if (el) observer.observe(el)

    return () => {
      if (settleTimer) clearTimeout(settleTimer)
      if (el) observer.unobserve(el)
    }
  }, [hasMore, loading, page, sortBy, loadProjects, suspendAutoLoadRef])

  return (
    <section id="projects" className="bg-[#17689d] relative pt-16 md:pt-20">
      {/* Cream Editorial Sub-Header Strip positioned cleanly below fixed navbar */}
      <div className="bg-[#fffff6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24 py-3.5 flex flex-wrap justify-between items-center gap-2">
          <div className="font-sans font-bold text-sm md:text-base tracking-wider text-[#1e1b4b]">
            <span>𝓢𝓾𝓳𝓸𝔂</span>
          </div>
          <div className="font-sans font-semibold text-xs sm:text-sm md:text-base tracking-wide text-[#1e1b4b]">
            <span>I&apos;m a human being</span>
          </div>
          <div className="font-sans font-bold text-xs sm:text-sm md:text-base text-[#1e1b4b]">
            <span>{TODAY_DATE}</span>
          </div>
        </div>

        {/* Services Banner Tab */}
        <div className="flex justify-center pt-3">
          <div className="bg-[#17689d] rounded-t-3xl px-8 md:px-14 pt-5 pb-3.5 inline-flex items-center gap-4 shadow-sm">
            <span className="text-white font-bold text-base sm:text-lg md:text-xl tracking-wider">
              MY PROJECTS
            </span>
            <span className="text-white text-base sm:text-lg md:text-xl">⟶</span>
          </div>
        </div>
      </div>

      {/* Main Content Container aligned to page grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24 pt-8 pb-16">
        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center pb-8 gap-4">
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={`px-5 sm:px-6 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 border cursor-pointer ${
                  sortBy === opt.key
                    ? 'bg-white text-[#17689d] border-white shadow-md'
                    : 'text-white border-white/30 bg-white/10 hover:bg-white/20'
                }`}
                onClick={() => handleSortChange(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span className="text-white/80 text-xs sm:text-sm font-medium tracking-wide">
            {total} public repositories
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10 items-start min-h-[290px]">
          {projects.length === 0 && loading
            ? Array.from({ length: 4 }).map((_, idx) => <FolderSkeleton key={`skel-${idx}`} />)
            : projects.map((project, index) => (
                <FolderCard key={`${sortBy}-${project.id}-${index}`} project={project} />
              ))}
        </div>

        {/* Loading / Infinite Scroll & Manual Fallback Trigger */}
        <div ref={loaderRef} className="pt-10 flex flex-col items-center gap-3">
          {loading && (
            <div className="flex gap-2 py-2">
              <span className="w-2.5 h-2.5 rounded-full bg-white/70 animate-ping"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-white/70 animate-ping delay-150"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-white/70 animate-ping delay-300"></span>
            </div>
          )}
          {!loading && hasMore && (
            <button
              type="button"
              onClick={handleLoadMore}
              className="px-6 py-2 rounded-full text-xs font-bold tracking-wider uppercase text-white border border-white/35 bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
            >
              Load More Projects
            </button>
          )}
          {!hasMore && projects.length > 0 && (
            <p className="text-white/65 text-xs sm:text-sm font-medium tracking-wide">
              All {projects.length} projects loaded
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default ProjectsPage
