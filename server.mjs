import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const dist = resolve(root, "dist");
const indexFile = resolve(dist, "index.html");
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid PORT: ${process.env.PORT}`);
}

if (!existsSync(indexFile)) {
  throw new Error("Website files are missing. Run `npm run build` first.");
}

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const TEAM_MEMBERS = [
  { role: "Owner", id: "1432748732339720306" },
  { role: "Developer", id: "1430876821645295738" },
];

async function fetchDiscordMember(member) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(`https://discordlookup.mesalytic.moe/v1/user/${member.id}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const data = await res.json();
      return {
        role: member.role,
        id: data.id || member.id,
        username: data.username || null,
        globalName: data.global_name || data.username || null,
        avatar: data.avatar?.link || null,
        banner: data.banner?.link || null,
        source: "live",
      };
    }
  } catch {
    // Try secondary public lookup below
  } finally {
    clearTimeout(timeout);
  }

  const fallbackController = new AbortController();
  const fallbackTimeout = setTimeout(() => fallbackController.abort(), 3500);
  try {
    const res = await fetch(`https://japi.rest/discord/v1/user/${member.id}`, {
      signal: fallbackController.signal,
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const payload = await res.json();
      const data = payload?.data || payload;
      return {
        role: member.role,
        id: data?.id || member.id,
        username: data?.username || null,
        globalName: data?.global_name || data?.username || null,
        avatar: data?.avatarURL || null,
        banner: data?.bannerURL || null,
        source: "live",
      };
    }
  } catch {
    // Fall back to configured Discord ID if external lookup is unavailable
  } finally {
    clearTimeout(fallbackTimeout);
  }

  return {
    role: member.role,
    id: member.id,
    username: null,
    globalName: null,
    avatar: null,
    banner: null,
    source: "registry",
  };
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || "/", "http://localhost").pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  if (pathname === "/api/team") {
    const members = await Promise.all(TEAM_MEMBERS.map(fetchDiscordMember));
    const payload = JSON.stringify({
      fetchedAt: new Date().toISOString(),
      members,
    });
    response.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    response.end(payload);
    return;
  }

  const filePath = resolve(dist, `.${pathname}`);
  if (filePath !== dist && !filePath.startsWith(`${dist}${sep}`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  let selectedFile = filePath;
  if (existsSync(selectedFile) && statSync(selectedFile).isDirectory()) {
    selectedFile = resolve(selectedFile, "index.html");
  }

  if (!existsSync(selectedFile)) {
    const acceptsHtml = request.headers.accept?.includes("text/html");
    if (acceptsHtml) {
      selectedFile = indexFile;
    } else {
      response.writeHead(404).end("Not found");
      return;
    }
  }

  const cacheControl = selectedFile === indexFile
    ? "no-cache"
    : "public, max-age=86400";
  response.statusCode = 200;
  response.setHeader("Content-Type", mimeTypes[extname(selectedFile).toLowerCase()] || "application/octet-stream");
  response.setHeader("Cache-Control", cacheControl);
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(selectedFile).pipe(response);
});

server.listen(port, host, () => {
  console.info(`Rin website listening on http://${host}:${port}`);
});
