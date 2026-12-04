# Rin — Official Website

Modern React + Vite + Tailwind CSS v4 website with a lightweight Node.js backend (`server.mjs`) serving automatic Discord profile lookups, public command documentation, team profiles, and support pages.

## Features

- **GitHub-inspired Sticky Navigation**: Smooth page transitions across Home (`/`), Features (`/features`), Commands (`/commands`), Team (`/team`), and Support (`/support`).
- **Public Command Browser**: Instant search, category filters, premium category cards, expandable options/aliases/examples, and copy command usage across 7 public categories (`Config`, `Favourite`, `Filters`, `Giveaway`, `Information`, `Music`, `Utility`).
- **Dynamic Discord Lookups**:
  - `GET /api/team` — Parallel server-side lookup with caching, timeouts, and rate-limit protection for Owners, Developers, and Support Team members.
  - `GET /api/bot-profile` — Current Discord avatar, banner, and profile metadata for Rin with `/rin-avatar.jpg` fallback.
- **Dark & Light Themes**: Persisted to `localStorage` with automatic first-visit system theme detection.

## Quick Start (VPS / Production)

Requires **Node.js 22.12 or newer**:

```bash
npm install
npm run build
PORT=3000 npm start
```

Open `http://YOUR_VPS_IP:3000`.

### Optional Environment Variables

- `PORT` — HTTP server port (default `3000`)
- `HOST` — Bind address (default `0.0.0.0`)
- `DISCORD_BOT_TOKEN` or `DISCORD_TOKEN` — Optional server-side Discord Bot token used solely in `server.mjs` to query the official Discord REST API (`v10`) before falling back to public lookup providers. **Never expose tokens in `VITE_*` variables or client-side code.**

## Development

```bash
# Terminal 1: Start API + static server (after an initial build)
npm run build && npm start

# Terminal 2: Start Vite dev server (proxies /api/* to localhost:3000)
npm run dev
```

## Project Structure

- `server.mjs` — Node.js HTTP server with `/api/team`, `/api/bot-profile`, caching, SPA fallback, and static `dist/` serving
- `src/` — React 19 + TypeScript application (`components/`, `pages/`, `data/`, `router.ts`)
- `public/rin-avatar.jpg` — Local fallback avatar & Open Graph branding asset
- `dist/` — Production build output
