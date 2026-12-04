# Rin — Official Website

Modern React + Vite + Tailwind CSS v4 website with a lightweight Node.js backend (`server.mjs`) serving automatic Discord profile lookups, public command documentation, team profiles, and support pages.

## Features

- **GitHub-inspired Sticky Navigation**: Smooth page transitions across Home (`/`), Features (`/features`), Commands (`/commands`), Team (`/team`), and Support (`/support`).
- **Public Command Browser**: Instant search, category filters, premium category cards, expandable options/aliases/examples, and copy command usage across 7 public categories (`Config`, `Favourite`, `Filters`, `Giveaway`, `Information`, `Music`, `Utility`).
- **Dynamic Discord Lookups**:
  - `GET /api/team` — Parallel server-side lookup with caching, timeouts, and rate-limit protection for Owners, Developers, and Support Team members.
  - `GET /api/bot-profile` — Current Discord avatar, banner, and profile metadata for Rin with `/rin-avatar.jpg` fallback.
- **Dark & Light Themes**: Persisted to `localStorage` with automatic first-visit system theme detection.

## Quick Start (Vercel Deployment)

This repository includes Vercel Serverless Functions (`api/team.js`, `api/bot-profile.js`) and `vercel.json` routing:

- Push to `main` on GitHub or deploy directly via Vercel with Framework Preset `Vite`, Build Command `npm run build`, and Output Directory `dist`.
- Public Discord lookups use `https://japi.rest/discord/v1/user/:id` (with `https://discordlookup.mesalytic.moe/v1/user/:id` fallback) — no Discord bot token or API key is required.
- Successful responses are cached at the Vercel Edge CDN for 5 minutes (`s-maxage=300, stale-while-revalidate=60`); failed lookups use `no-store`, and manual `?refresh=1` requests bypass cache (`Cache-Control: no-store`).

## Quick Start (Node.js / VPS Production)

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

- `api/team.js` — Vercel Serverless Function serving `/api/team` and `/api/team?refresh=1`
- `api/bot-profile.js` — Vercel Serverless Function serving `/api/bot-profile` and `/api/bot-profile?refresh=1`
- `lib/discordProfiles.js` — Shared Discord profile lookup, concurrency pool, caching, and CDN URL builder
- `vercel.json` — Vercel build, SPA route rewrite, and `/api/*` routing configuration
- `server.mjs` — Node.js HTTP server reusing `lib/discordProfiles.js` with `/api/team`, `/api/bot-profile`, SPA fallback, and static `dist/` serving
- `src/` — React 19 + TypeScript application (`components/`, `pages/`, `data/`, `router.ts`)
- `public/rin-avatar.jpg` — Local fallback avatar & Open Graph branding asset
- `dist/` — Production build output
