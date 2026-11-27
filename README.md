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

## Run it locally

```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD and SESSION_SECRET
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (log in with `ADMIN_PASSWORD`)

On first request the database (`data/portfolio.db`) is created and filled with **sample content**. Replace it all from the admin panel. `npm run db:reset` wipes it and re-seeds the samples.

Generate a session secret with `openssl rand -hex 32`.

## What's where

| Path | What it is |
|---|---|
| `app/(site)/` | Public pages: home, `/projects`, `/projects/[slug]`, `/achievements`, `/about` |
| `app/admin/` | Admin login + panel (profile, projects, achievements, experience) |
| `app/admin/actions.ts` | All writes (server actions, validated with zod, admin-only) |
| `lib/schema.ts` | Tables + sample seed content |
| `lib/queries.ts` | All reads |
| `lib/auth.ts` | Password login → signed, httpOnly session cookie |
| `lib/upload.ts` | Image/PDF uploads (local folder in dev, Vercel Blob in prod) |
| `components/site/` | Shader hero, cursor, smooth scroll, ⌘K palette, motion primitives |

### Writing text in the admin
Bio and project write-ups support a tiny format: a blank line starts a new paragraph, `- ` starts a bullet, `## ` starts a heading.

## Deploy (free): Vercel + Turso

The local SQLite file won't persist on Vercel, so production uses [Turso](https://turso.tech) (hosted SQLite, same driver, free tier).

1. **Database:** create a Turso database and get its URL and an auth token:
   ```bash
   turso db create portfolio
   turso db show portfolio --url
   turso db tokens create portfolio
   ```
2. **Push this repo to GitHub**, then import it at [vercel.com/new](https://vercel.com/new).
3. **Environment variables** in Vercel → Settings → Environment Variables:
   | Name | Value |
   |---|---|
   | `ADMIN_PASSWORD` | a strong password |
   | `SESSION_SECRET` | `openssl rand -hex 32` |
   | `DATABASE_URL` | `libsql://…` from step 1 |
   | `DATABASE_AUTH_TOKEN` | token from step 1 |
   | `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` |
4. **Uploads (optional):** in Vercel → Storage, create a **Blob** store and connect it to the project. That adds `BLOB_READ_WRITE_TOKEN` automatically. Without it, paste image/résumé URLs instead of uploading.
5. **Deploy.** Tables and sample content are created on the first visit. Go to `/admin` and make it yours.
6. **Custom domain:** Vercel → Settings → Domains.

Any Node host works too (Railway, Render, Fly.io, a VPS): set the same variables and run `npm run build && npm start`. On a host with a persistent disk you can keep `DATABASE_URL=file:data/portfolio.db` and skip Turso and Blob.

## Design notes

- **Hero:** a domain-warped fBm fragment shader that drifts toward your cursor and fades out as you scroll; falls back to a CSS gradient without WebGL.
- **Motion:** masked word reveals, scroll-lit intro text, magnetic buttons, 3D tilt + spotlight cards, a cursor-following project preview, a scroll-filled timeline, page transitions.
- **Navigation:** ⌘K / Ctrl+K command palette over every page, project and link.
- **Accessibility:** respects `prefers-reduced-motion` (animations, smooth scroll, shader and custom cursor all switch off), the custom cursor only appears on mouse devices, and focus rings are visible.
