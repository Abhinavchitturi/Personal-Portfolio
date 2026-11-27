# Abhinav Chitturi · Portfolio

**🌐 Live: [abhinavchitturi.vercel.app](https://abhinavchitturi.vercel.app)**

My personal portfolio: projects, achievements, travels and a bit about me. Pushes to `main` deploy automatically on Vercel.

[![Home page](docs/screenshots/home.jpg)](https://abhinavchitturi.vercel.app)

## Screenshots

| | |
|---|---|
| **Selected work** | **Every project, with covers** |
| [![Featured work](docs/screenshots/work.jpg)](https://abhinavchitturi.vercel.app) | [![All projects](docs/screenshots/projects.jpg)](https://abhinavchitturi.vercel.app/projects) |
| **Project pages with screen galleries** | **Achievements** |
| [![Chalk project page](docs/screenshots/project.jpg)](https://abhinavchitturi.vercel.app/projects/chalk) | [![Achievements spotlight](docs/screenshots/achievements.jpg)](https://abhinavchitturi.vercel.app/achievements) |
| **Beyond the code** | **Places I've been** |
| [![Interests](docs/screenshots/interests.jpg)](https://abhinavchitturi.vercel.app) | [![Travel maps](docs/screenshots/places.jpg)](https://abhinavchitturi.vercel.app) |
| **About** | **On a phone** |
| [![About page](docs/screenshots/about.jpg)](https://abhinavchitturi.vercel.app/about) | <img src="docs/screenshots/mobile.jpg" alt="Home page on a phone" width="260"> |

## About this project

A personal portfolio with a private admin panel. Everything on the public site (your profile, projects, achievements, experience, résumé, links and skills) is stored in a database and edited from `/admin`. No code changes needed.

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lenis · WebGL (hand-written shader) · libSQL/SQLite · Vercel Blob (optional, for uploads in production)

## Design notes

- **Hero:** a domain-warped fBm fragment shader that drifts toward your cursor and fades out as you scroll; falls back to a CSS gradient without WebGL.
- **Motion:** masked word reveals, scroll-lit intro text, magnetic buttons, 3D tilt + spotlight cards, a cursor-following project preview, a scroll-filled timeline, page transitions.
- **Navigation:** ⌘K / Ctrl+K command palette over every page, project and link.
- **Accessibility:** respects `prefers-reduced-motion` (animations, smooth scroll, shader and custom cursor all switch off), the custom cursor only appears on mouse devices, and focus rings are visible.
