import { useEffect, useRef, useState } from 'react'

const CANVAS_WIDTH = 800
const CANVAS_HEIGHT = 1480

const techStages = [
  {
    id: 'start',
    x: 400,
    y: 75,
    align: 'right',
    number: null,
    title: 'Start',
    emoji: '🏁',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    badges: [],
  },
  {
    id: 'c',
    x: 390,
    y: 225,
    align: 'left',
    number: '01',
    title: 'C/C++',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.45)',
    badges: [{ label: 'Tech', color: '#38bdf8' }],
    icon: 'C',
  },
  {
    id: 'java',
    x: 270,
    y: 390,
    align: 'right',
    number: '02',
    title: 'Java',
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.45)',
    badges: [{ label: 'Tech', color: '#ef4444' }],
    icon: '☕',
  },
  {
    id: 'html-css-js',
    x: 500,
    y: 560,
    align: 'left',
    number: '03',
    title: 'HTML, CSS & JS',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.45)',
    badges: [{ label: 'Tech', color: '#a855f7' }],
    icons: ['H5', 'C3', 'JS'],
    iconColors: ['#e34f26', '#1572b6', '#f7df1e'],
  },
  {
    id: 'react',
    x: 310,
    y: 750,
    align: 'right',
    number: '04',
    title: 'React.js',
    color: '#61dafb',
    glowColor: 'rgba(97, 218, 251, 0.45)',
    badges: [],
    icon: '⚛',
  },
  {
    id: 'node-mongo',
    x: 480,
    y: 940,
    align: 'left',
    number: '05',
    title: 'Node.js & MongoDB',
    color: '#22c55e',
    glowColor: 'rgba(34, 197, 94, 0.45)',
    badges: [{ label: 'Backend', color: '#22c55e' }],
    icons: ['N', 'M', 'DB'],
    iconColors: ['#339933', '#47a248', '#13aa52'],
  },
  {
    id: 'aws',
    x: 330,
    y: 1130,
    align: 'right',
    number: '06',
    title: 'AWS',
    subtitle: '(EC2 & Lambda)',
    color: '#f97316',
    glowColor: 'rgba(249, 115, 22, 0.45)',
    badges: [{ label: 'Cloud', color: '#ff9900' }],
    icon: '☁',
  },
  {
    id: 'python',
    x: 440,
    y: 1310,
    align: 'right',
    number: '07',
    title: 'Python',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.45)',
    badges: [{ label: 'AI / Scripting', color: '#3776ab' }],
    icon: '🐍',
  },
]

const MAIN_ROAD_PATH = `
  M 400,30
  L 400,75
  C 400,125 390,170 390,225
  C 390,300 270,300 270,390
  C 270,480 500,470 500,560
  C 500,660 310,650 310,750
  C 310,850 480,840 480,940
  C 480,1040 330,1030 330,1130
  C 330,1230 440,1220 440,1310
  C 440,1360 425,1380 425,1410
`

const YOUTUBE_BRANCH_PATH = `
  M 500,560
  C 565,575 615,620 615,680
  C 615,740 635,775 635,830
`

function TechStackPage() {
  const [visibleStages, setVisibleStages] = useState(new Set([0, 1]))
  const [pathProgress, setPathProgress] = useState(0.15)
  const [sectionInView, setSectionInView] = useState(false)
  const pageRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    let rafId = null

    const updateProgress = () => {
      if (!pageRef.current || !containerRef.current) return
      const sectionRect = pageRef.current.getBoundingClientRect()
      const canvasRect = containerRef.current.getBoundingClientRect()

      // Track whether scroll progress bar should be active for this section
      const inView = sectionRect.top < window.innerHeight * 0.7 && sectionRect.bottom > window.innerHeight * 0.25
      setSectionInView(inView)

      // Measure how far the viewport focus line (65% down screen) has traveled through the roadmap canvas
      const focusY = window.innerHeight * 0.65 - canvasRect.top
      const progress = Math.min(Math.max(focusY / canvasRect.height, 0), 1)
      setPathProgress(progress)

      const activeY = progress * CANVAS_HEIGHT
      const activeSet = new Set([0])
      techStages.forEach((stage, idx) => {
        if (activeY >= stage.y - 120) {
          activeSet.add(idx)
        }
      })
      setVisibleStages(activeSet)
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateProgress)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    updateProgress()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      id="tech-stack"
      ref={pageRef}
      className="bg-[radial-gradient(ellipse_at_50%_0%,#161d2a_0%,#0b0e14_45%,#06080d_100%)] relative pt-24 md:pt-28 pb-20 md:pb-28 overflow-hidden select-none border-t border-white/5"
    >
      {/* Section-scoped vertical progress widget */}
      <div
        className={`fixed left-3 md:left-7 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-30 pointer-events-none transition-opacity duration-300 ${
          sectionInView ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="text-white/40 text-base leading-none">⌃</span>
        <div className="w-0.75 h-16 bg-white/10 rounded-full overflow-hidden">
          <div
            className="w-full bg-linear-to-b from-emerald-500 via-sky-400 to-amber-500 rounded-full transition-all duration-100"
            style={{ height: `${pathProgress * 100}%` }}
          />
        </div>
        <span className="text-white/40 text-base leading-none">⌄</span>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24">
        {/* Compact Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 md:mb-10 border-b border-white/10 pb-5">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-[3px] uppercase text-sky-400">
              02 // ENGINEERING JOURNEY
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mt-1">
              TECH STACK
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm text-slate-400 max-w-sm">
            Scroll along the timeline to trace my progression from low-level fundamentals to cloud-native systems.
          </p>
        </div>

        {/* Main Roadmap Canvas — proportional 800:1480 coordinate system */}
        <div
          ref={containerRef}
          className="relative w-full max-w-195 aspect-800/1480 mx-auto"
        >
          {/* SVG Road Layer */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="roadGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="16%" stopColor="#38bdf8" />
                <stop offset="32%" stopColor="#ef4444" />
                <stop offset="48%" stopColor="#a855f7" />
                <stop offset="62%" stopColor="#61dafb" />
                <stop offset="75%" stopColor="#22c55e" />
                <stop offset="88%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#eab308" />
              </linearGradient>
              <clipPath id="roadRevealClip">
                <rect x="0" y="0" width={CANVAS_WIDTH} height={Math.max(40, pathProgress * CANVAS_HEIGHT)} />
              </clipPath>
            </defs>

            {/* Background muted dashed road */}
            <path
              d={MAIN_ROAD_PATH}
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="3.5"
              strokeDasharray="12 8"
            />

            {/* Progressive colored road revealed cleanly via clipPath */}
            <path
              d={MAIN_ROAD_PATH}
              fill="none"
              stroke="url(#roadGradient)"
              strokeWidth="4.5"
              strokeDasharray="12 8"
              clipPath="url(#roadRevealClip)"
            />

            {/* YouTube red dashed branch road */}
            <path
              d={YOUTUBE_BRANCH_PATH}
              fill="none"
              stroke="rgba(239,68,68,0.45)"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              clipPath="url(#roadRevealClip)"
            />
          </svg>

          {/* Milestones — Each dot is pinned via percentage (left, top) matching exact SVG coordinates */}
          {techStages.map((stage, index) => {
            const isVisible = visibleStages.has(index)
            const leftPercent = (stage.x / CANVAS_WIDTH) * 100
            const topPercent = (stage.y / CANVAS_HEIGHT) * 100

            return (
              <div
                key={stage.id}
                className={`absolute z-10 transition-all duration-700 pointer-events-auto ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`}
                style={{
                  left: `${leftPercent}%`,
                  top: `${topPercent}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {/* Glowing Node Dot directly on road */}
                <div className="relative w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                  <div
                    className="absolute w-16 h-16 sm:w-24 sm:h-24 rounded-full blur-2xl opacity-60 pointer-events-none"
                    style={{ backgroundColor: stage.glowColor }}
                  />
                  <div
                    className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full border-2 border-white relative z-10 shadow-lg"
                    style={{
                      backgroundColor: stage.color,
                      boxShadow: `0 0 16px ${stage.color}`,
                    }}
                  />
                </div>

                {/* Node Label & Badges */}
                <div
                  className={`absolute top-1/2 -translate-y-1/2 flex items-center gap-2 sm:gap-3 whitespace-nowrap ${
                    stage.align === 'right'
                      ? 'left-full pl-2.5 sm:pl-3.5 text-left flex-row'
                      : 'right-full pr-2.5 sm:pr-3.5 text-right flex-row-reverse'
                  }`}
                >
                  {stage.badges.length > 0 && (
                    <span
                      className="hidden sm:inline-block text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded text-white shadow-sm"
                      style={{ backgroundColor: stage.badges[0].color }}
                    >
                      {stage.badges[0].label}
                    </span>
                  )}

                  <div className="flex items-center gap-1 sm:gap-1.5">
                    <span className="font-sans text-xs sm:text-base md:text-xl font-bold text-white tracking-wide drop-shadow">
                      {stage.number && (
                        <span className="text-slate-400 font-normal mr-1">{stage.number}.</span>
                      )}
                      {stage.title}
                      {stage.subtitle && (
                        <span className="hidden sm:inline text-slate-400 font-normal text-sm ml-1.5">
                          {stage.subtitle}
                        </span>
                      )}
                    </span>
                    {stage.emoji && <span className="text-base sm:text-xl ml-0.5">{stage.emoji}</span>}
                  </div>

                  {stage.icons ? (
                    <div className="hidden sm:flex gap-1">
                      {stage.icons.map((icon, ii) => (
                        <span
                          key={ii}
                          className="inline-flex items-center justify-center w-6 h-6 rounded text-[10px] font-black text-white shadow"
                          style={{ backgroundColor: stage.iconColors?.[ii] || stage.color }}
                        >
                          {icon}
                        </span>
                      ))}
                    </div>
                  ) : stage.icon ? (
                    <span
                      className="hidden sm:inline-flex items-center justify-center w-6 h-6 rounded text-xs font-bold text-white shadow"
                      style={{ backgroundColor: stage.color }}
                    >
                      {stage.icon}
                    </span>
                  ) : null}
                </div>
              </div>
            )
          })}

          {/* YouTube Content Creation Branch Node 1 */}
          <div
            className={`absolute z-10 transition-all duration-700 ${
              visibleStages.has(3) ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
            style={{
              left: `${(615 / CANVAS_WIDTH) * 100}%`,
              top: `${(680 / CANVAS_HEIGHT) * 100}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="relative w-5 h-5 sm:w-7 sm:h-7 flex items-center justify-center">
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-red-500 border border-white shadow-md shadow-red-500/50" />
              <div className="absolute w-12 h-12 sm:w-16 sm:h-16 rounded-full blur-xl bg-red-500/30" />
            </div>
            <div className="absolute right-full sm:right-auto sm:left-full top-1/2 -translate-y-1/2 pr-2.5 sm:pr-0 sm:pl-3 whitespace-nowrap text-right sm:text-left">
              <p className="font-sans text-[11px] sm:text-xs font-semibold text-white/85">YouTube Content</p>
              <p className="hidden sm:flex text-[11px] text-white/50 items-center gap-1.5">
                <span className="text-red-500">▶</span> Channel &amp; Tech Videos
              </p>
            </div>
          </div>

          {/* YouTube Content Creation Branch Node 2 */}
          <div
            className={`absolute z-10 transition-all duration-700 ${
              visibleStages.has(3) ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
            style={{
              left: `${(635 / CANVAS_WIDTH) * 100}%`,
              top: `${(830 / CANVAS_HEIGHT) * 100}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="relative w-5 h-5 sm:w-7 sm:h-7 flex items-center justify-center">
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-red-500 border border-white shadow-md shadow-red-500/50" />
              <div className="absolute w-12 h-12 sm:w-16 sm:h-16 rounded-full blur-xl bg-red-500/30" />
            </div>
            <div className="hidden sm:block absolute left-full top-1/2 -translate-y-1/2 pl-3 whitespace-nowrap text-left">
              <p className="text-[11px] text-white/60 flex items-center gap-1.5">
                <span className="text-red-500">▶</span> Video Production &amp; Community
              </p>
            </div>
          </div>

          {/* Journey Continues script text at road end */}
          <div
            className="absolute z-10 text-center whitespace-nowrap transition-all duration-1000"
            style={{
              left: `${(425 / CANVAS_WIDTH) * 100}%`,
              top: `${(1425 / CANVAS_HEIGHT) * 100}%`,
              transform: 'translate(-50%, 0)',
            }}
          >
            <p className="font-display italic text-lg sm:text-2xl md:text-3xl text-white/65">
              and the journey continues...
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechStackPage
