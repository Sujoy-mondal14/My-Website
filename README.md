# Sujoy Mondal — Portfolio Frontend

A single-page React + Vite + Tailwind CSS v4 portfolio with smooth section navigation, dynamic GitHub project fetching, interactive animations, and plug-and-play sub-project routing at `/project/<name>`.

## Features

- **Single-Page Layout with Scroll-Spy Navigation**: Clicking navbar links (`HOME`, `TECH STACK`, `PROJECTS`, `CONTACT`, `COMING SOON`) smoothly scrolls to the corresponding section, with `ResizeObserver` target locking so async project loads never shift the landing position.
- **Home Hero**: Dual editorial profile cards displaying GitHub (`Sujoy-mondal14`) and LinkedIn avatars (with local fallback `/Linkdln_profilePhoto.jpg`).
- **Interactive Tech Stack Journey**: Proportional SVG roadmap (`aspect-[800/1480]`) with scroll-driven `<clipPath>` progress reveal, percentage-pinned milestone nodes (`01`–`07`), and a YouTube branch.
- **Dynamic GitHub Projects**: Folder-card grid powered by the backend `/api/v1/projects` endpoint (with direct GitHub API and local mock fallbacks), sorting (`Recent`, `Oldest`, `Famous`), loading skeletons, debounced infinite scroll, and a manual load-more trigger.
- **Interactive Contact Scene**: Animated low-poly carrier pigeon holding a glowing envelope that drops and unfolds into a contact modal (`Email`, `GitHub`, `LinkedIn`).
- **Coming Soon Section**: Upcoming services preview with waitlist form and smooth back-to-top link.
- **Auto-Discovered Sub-Projects (`/project`)**: Any project folder placed under `src/pages/<ProjectName>/` is automatically lazy-loaded and routed at `/project/<slug>` and `/<slug>` via `import.meta.glob` in `src/App.jsx`.

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router 8**
- **Motion** (`motion/react`) & **React Hot Toast** (used by `AgencyAi`)
- **Terser** (production minification with console/debugger stripping)
- **Oxlint** (linting)

## Folder Structure

```text
frontend/src/
├── App.jsx                        # Single-page portfolio + dynamic /project registry
├── main.jsx                       # Router entrypoint
├── css/
│   ├── protfolio_index.css        # Global Tailwind v4 styles & keyframes
│   └── agency_ai.css              # AgencyAi scoped stylesheet
├── utils/
│   └── protfolio/
│       └── api.js                 # Centralized fetch client (15s timeout, CORS)
├── services/
│   └── protfolio/
│       ├── profileService.js      # /api/v1/profile fetch + fallback
│       └── projectService.js      # /api/v1/projects + GitHub fallback
├── components/
│   ├── Header.jsx                 # Fixed navbar with scroll-spy & brand mark
│   ├── Footer.jsx                 # Shared footer placeholder
│   └── AgencyAi_components/       # Components for the AgencyAi sub-project
├── assets/
│   └── AgencyAi_assets/           # Images & icons for AgencyAi
└── pages/
    ├── ProjectsPage.jsx           # Standalone copy kept for structure compatibility
    ├── protfolio/                 # Main portfolio sections
    │   ├── HomePage.jsx
    │   ├── TechStackPage.jsx
    │   ├── ProjectsPage.jsx
    │   ├── ContactPage.jsx
    │   └── ComingSoonPage.jsx
    └── AgencyAi/
        └── AgencyAiApp.jsx        # Hosted at /project/agency-ai & /agency-ai
```

## Adding a New Sub-Project

No edits to `App.jsx` or `main.jsx` are required. Create folders following the existing naming convention:

```text
src/pages/<MyProject>/<MyProject>App.jsx   # Or App.jsx / index.jsx / <MyProject>.jsx
src/components/<MyProject>_components/     # Optional
src/assets/<MyProject>_assets/             # Optional
src/services/<MyProject>/                  # Optional
src/utils/<MyProject>/                     # Optional
src/css/<my_project>.css                   # Optional (auto-loaded when matched)
```

Once created, the project is automatically listed at `/project` and accessible at:
- `/project/<my-project>` (supports kebab-case, exact folder name, or lowercase compact match, plus nested routes)
- `/<my-project>`

## Environment Variables

Copy `.env.example` to `.env.local` (development) or configure `.env.production` (production):

```env
# Base URL of the Express / AWS Lambda backend (no trailing slash, no /api/v1 suffix)
VITE_API_BASE_URL=http://localhost:5001

# Optional override for the LinkedIn avatar image
VITE_LINKEDIN_AVATAR=
```

## Scripts

Run from `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server (proxies `/api` to `http://localhost:5001`) |
| `npm run build` | Build optimized production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across `src/` |
| `npm run build:zip` | Build `dist/` and package it into `dist.zip` |

Or from the repository root:

```bash
npm run dev:frontend     # Start frontend dev server
npm run dev:backend      # Start backend dev server
npm run build:frontend   # Build frontend production bundle
npm run build:lambda     # Bundle backend + frontend/dist for AWS Lambda
```


