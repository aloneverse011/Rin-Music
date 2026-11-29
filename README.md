# Rin Bot website — VPS package

This package contains the full website source and a built copy that can be served by Node.js.

## Quick start on a VPS

Install Node.js 22.12 or newer, extract this ZIP, and run:

```bash
cd rin-bot-vps
PORT=3000 node server.mjs
```

Open `http://YOUR_VPS_IP:3000`. The ZIP includes the built website, so this quick start does not need `npm install`.

## Rebuild after editing the source

```bash
npm install
npm run build
PORT=3000 npm start
```

The Node server listens on `0.0.0.0` by default. Set `PORT` to the port your VPS or reverse proxy expects. For a public domain, point your web server or reverse proxy at this port and enable HTTPS there.

## Project files

- `src/` — React page and styles
- `public/rin-avatar.jpg` — Rin avatar image
- `dist/` — production-ready static site
- `server.mjs` — lightweight Node.js static file server
- `vite.config.js` — build and local preview configuration
