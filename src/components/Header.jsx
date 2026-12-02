const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'tech-stack', label: 'TECH STACK' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'contact', label: 'CONTACT' },
  { id: 'coming-soon', label: 'COMING SOON' },
]

function Header({ activeSection = 'home', onNavigate }) {
  const handleClick = (e, id) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate(id)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 md:h-20 bg-black/75 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 lg:pl-12 lg:pr-24 flex items-center justify-between gap-4">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 sm:gap-7 md:gap-9 overflow-x-auto w-full sm:w-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`relative shrink-0 font-sans text-[11px] sm:text-xs md:text-sm font-semibold tracking-[1.8px] md:tracking-[2px] uppercase transition-colors duration-300 py-1.5 cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-white after:transition-all after:duration-300 ${
                  isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Compact mobile/tablet brand aperture */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, 'home')}
          aria-label="Scroll to top"
          className="hidden sm:flex lg:hidden items-center justify-center shrink-0 group cursor-pointer"
        >
          <svg
            className="w-6 h-6 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] transition-transform duration-700 group-hover:rotate-90"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="14.31" y1="8" x2="20.05" y2="17.94" />
            <line x1="9.69" y1="8" x2="21.17" y2="8" />
            <line x1="7.38" y1="12" x2="13.12" y2="2.06" />
            <line x1="9.69" y1="16" x2="3.95" y2="6.06" />
            <line x1="14.31" y1="16" x2="2.83" y2="16" />
            <line x1="16.62" y1="12" x2="10.88" y2="21.94" />
          </svg>
        </a>
      </div>

      {/* Desktop right-edge vertical studio signature */}
      <a
        href="#home"
        onClick={(e) => handleClick(e, 'home')}
        aria-label="Studio logo — back to top"
        className="hidden lg:flex fixed right-6 top-6 z-50 flex-col items-center gap-4 group cursor-pointer"
      >
        <svg
          className="w-7 h-7 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] transition-transform duration-700 group-hover:rotate-90"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="14.31" y1="8" x2="20.05" y2="17.94" />
          <line x1="9.69" y1="8" x2="21.17" y2="8" />
          <line x1="7.38" y1="12" x2="13.12" y2="2.06" />
          <line x1="9.69" y1="16" x2="3.95" y2="6.06" />
          <line x1="14.31" y1="16" x2="2.83" y2="16" />
          <line x1="16.62" y1="12" x2="10.88" y2="21.94" />
        </svg>
        <span className="[writing-mode:vertical-rl] font-sans text-[10px] font-semibold tracking-[4.5px] uppercase text-white/70 group-hover:text-white transition-colors">
          PLAY IT RIGHT
        </span>
      </a>
    </header>
  )
}

export default Header
