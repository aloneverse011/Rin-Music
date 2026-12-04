import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildBotFailurePayload,
  buildProfileCacheHeaders,
  buildTeamFailurePayload,
  CACHE_TTL_MS,
  getBotProfilePayload,
  getTeamPayload,
} from "./lib/discordProfiles.js";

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
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

async function warmAndRefreshProfiles() {
  try {
    await Promise.allSettled([
      getBotProfilePayload(true, { bypassCooldown: true }),
      getTeamPayload(true, { bypassCooldown: true }),
    ]);
  } catch (err) {
    console.warn("[server] Background profile refresh error:", err);
  }
}

void warmAndRefreshProfiles();
const refreshTimer = setInterval(() => {
  void warmAndRefreshProfiles();
}, CACHE_TTL_MS);
refreshTimer.unref?.();

function sendJson(request, response, statusCode, data, extraHeaders = {}) {
  const payload = JSON.stringify(data);
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    ...extraHeaders,
  });
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  response.end(payload);
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
    return;
  }

  let parsedUrl;
  let pathname;
  try {
    parsedUrl = new URL(request.url || "/", "http://localhost");
    pathname = decodeURIComponent(parsedUrl.pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  const forceRefresh = parsedUrl.searchParams.get("refresh") === "1";

  if (pathname === "/api/team") {
    try {
      const data = await getTeamPayload(forceRefresh);
      const cacheHeaders = buildProfileCacheHeaders({
        forceRefresh,
        hasSuccess: data.syncedCount > 0,
      });
      sendJson(request, response, 200, data, {
        ...cacheHeaders,
        "Cache-Control": "no-store",
      });
    } catch (err) {
      console.error("[server] /api/team error:", err);
      sendJson(
        request,
        response,
        500,
        buildTeamFailurePayload(err?.message || "Failed to fetch team profiles")
      );
    }
    return;
  }

  if (pathname === "/api/bot-profile") {
    try {
      const data = await getBotProfilePayload(forceRefresh);
      const cacheHeaders = buildProfileCacheHeaders({
        forceRefresh,
        hasSuccess: data.status === "fetched",
      });
      sendJson(request, response, 200, data, {
        ...cacheHeaders,
        "Cache-Control": "no-store",
      });
    } catch (err) {
      console.error("[server] /api/bot-profile error:", err);
      sendJson(
        request,
        response,
        500,
        buildBotFailurePayload(err?.message || "Failed to fetch bot profile")
      );
    }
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
    const isSpaRoute = !extname(pathname) && !pathname.startsWith("/api/");
    if (acceptsHtml || isSpaRoute) {
      selectedFile = indexFile;
    } else {
      response.writeHead(404).end("Not found");
      return;
    }
  }

  const cacheControl =
    selectedFile === indexFile ? "no-cache" : "public, max-age=86400";
  response.statusCode = 200;
  response.setHeader(
    "Content-Type",
    mimeTypes[extname(selectedFile).toLowerCase()] || "application/octet-stream"
  );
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
