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
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const BOT_CLIENT_ID = "1578030647761440878";
const BOT_FALLBACK_AVATAR = "/rin-avatar.jpg";

const TEAM_MEMBERS = [
  { role: "Owner", id: "1432748732339720306" },
  { role: "Owner", id: "1419921126234259517" },
  { role: "Developer", id: "1430876821645295738" },
  { role: "Developer", id: "1541178412926902326" },
  { role: "Developer", id: "1555011996909305868" },
  { role: "Support Team", id: "1465666051886026803" },
  { role: "Support Team", id: "1390378063425962156" },
];

const CACHE_TTL_MS = 5 * 60 * 1000;
const FAILURE_TTL_MS = 30 * 1000;
const MANUAL_REFRESH_COOLDOWN_MS = 15 * 1000;
const PROVIDER_TIMEOUT_MS = 3200;

const profileCache = new Map();
const inFlightRequests = new Map();
const providerCooldowns = new Map();
let lastManualTeamRefreshAt = 0;
let lastManualBotRefreshAt = 0;

function getDiscordToken() {
  return (
    process.env.DISCORD_BOT_TOKEN?.trim() ||
    process.env.DISCORD_TOKEN?.trim() ||
    ""
  );
}

function isProviderOnCooldown(provider) {
  const until = providerCooldowns.get(provider) || 0;
  return Date.now() < until;
}

function setProviderCooldown(provider, ms) {
  providerCooldowns.set(provider, Date.now() + ms);
}

function normalizeCdnMediaUrl(url, size) {
  if (!url || typeof url !== "string") return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "cdn.discordapp.com" && !parsed.searchParams.has("size")) {
      parsed.searchParams.set("size", String(size));
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

function formatAccentHex(colorValue) {
  if (typeof colorValue === "number" && Number.isFinite(colorValue) && colorValue > 0) {
    return `#${colorValue.toString(16).padStart(6, "0")}`;
  }
  if (typeof colorValue === "string" && /^#[0-9a-f]{6}$/i.test(colorValue.trim())) {
    return colorValue.trim();
  }
  return null;
}

function buildDiscordCdnAvatar(userId, avatarHash, discriminator) {
  if (avatarHash) {
    const ext = avatarHash.startsWith("a_") ? "gif" : "png";
    return `https://cdn.discordapp.com/avatars/${userId}/${avatarHash}.${ext}?size=512`;
  }
  if (discriminator && discriminator !== "0") {
    const index = Number(discriminator) % 5;
    return `https://cdn.discordapp.com/embed/avatars/${Number.isFinite(index) ? index : 0}.png`;
  }
  try {
    const index = Number((BigInt(userId) >> 22n) % 6n);
    return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
  } catch {
    return null;
  }
}

function buildDiscordCdnBanner(userId, bannerHash) {
  if (!bannerHash) return null;
  const ext = bannerHash.startsWith("a_") ? "gif" : "png";
  return `https://cdn.discordapp.com/banners/${userId}/${bannerHash}.${ext}?size=1024`;
}

async function fetchJsonWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS);
  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "User-Agent": "RinWebsite/2.0 (+https://discord.gg/6txD3UU2xR)",
        ...(options.headers || {}),
      },
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchFromDiscordApi(userId, token) {
  if (!token || isProviderOnCooldown("discord-api")) return null;
  try {
    const res = await fetchJsonWithTimeout(`https://discord.com/api/v10/users/${userId}`, {
      headers: { Authorization: `Bot ${token}` },
    });
    if (res.status === 429) {
      const retryAfterSec = Number(res.headers.get("retry-after") || 30);
      setProviderCooldown("discord-api", Math.min(120_000, Math.max(5_000, retryAfterSec * 1000)));
      return null;
    }
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.id || !data?.username) return null;
    return {
      id: data.id,
      username: data.username,
      globalName: data.global_name || data.username,
      discriminator: data.discriminator && data.discriminator !== "0" ? data.discriminator : null,
      avatar: buildDiscordCdnAvatar(data.id, data.avatar, data.discriminator),
      banner: buildDiscordCdnBanner(data.id, data.banner),
      accentColor: formatAccentHex(data.accent_color),
      provider: "discord-api",
    };
  } catch {
    return null;
  }
}

async function fetchFromJapi(userId) {
  if (isProviderOnCooldown("japi")) return null;
  try {
    const res = await fetchJsonWithTimeout(`https://japi.rest/discord/v1/user/${userId}`);
    if (res.status === 429) {
      const retryAfterSec = Number(res.headers.get("retry-after") || 30);
      setProviderCooldown("japi", Math.min(120_000, Math.max(5_000, retryAfterSec * 1000)));
      return null;
    }
    if (!res.ok) return null;
    const payload = await res.json();
    const data = payload?.data || payload;
    if (!data?.id || !data?.username) return null;
    const avatar =
      normalizeCdnMediaUrl(data.avatarURL, 512) ||
      buildDiscordCdnAvatar(data.id, data.avatar, data.discriminator);
    const banner =
      normalizeCdnMediaUrl(data.bannerURL, 1024) ||
      buildDiscordCdnBanner(data.id, data.banner);
    return {
      id: data.id,
      username: data.username,
      globalName: data.global_name || data.username,
      discriminator: data.discriminator && data.discriminator !== "0" ? data.discriminator : null,
      avatar,
      banner,
      accentColor: formatAccentHex(data.accent_color) || formatAccentHex(data.banner_color),
      provider: "japi",
    };
  } catch {
    return null;
  }
}

async function fetchFromMesalytic(userId) {
  if (isProviderOnCooldown("mesalytic")) return null;
  try {
    const res = await fetchJsonWithTimeout(`https://discordlookup.mesalytic.moe/v1/user/${userId}`);
    if (res.status === 429) {
      const retryAfterSec = Number(res.headers.get("retry-after") || 45);
      setProviderCooldown("mesalytic", Math.min(120_000, Math.max(5_000, retryAfterSec * 1000)));
      return null;
    }
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.id || !data?.username) return null;
    return {
      id: data.id,
      username: data.username,
      globalName: data.global_name || data.username,
      discriminator: data.discriminator && data.discriminator !== "0" ? data.discriminator : null,
      avatar: normalizeCdnMediaUrl(data.avatar?.link, 512),
      banner: normalizeCdnMediaUrl(data.banner?.link, 1024),
      accentColor: formatAccentHex(data.accent_color) || formatAccentHex(data.banner?.color),
      provider: "mesalytic",
    };
  } catch {
    setProviderCooldown("mesalytic", 45_000);
    return null;
  }
}

async function lookupDiscordProfile(userId, forceRefresh = false) {
  const cached = profileCache.get(userId);
  if (!forceRefresh && cached && Date.now() < cached.expiresAt) {
    return cached.value;
  }

  if (inFlightRequests.has(userId)) {
    return inFlightRequests.get(userId);
  }

  const job = (async () => {
    const token = getDiscordToken();
    let profile = null;

    if (token) {
      profile = await fetchFromDiscordApi(userId, token);
    }
    if (!profile) {
      profile = await fetchFromJapi(userId);
    }
    if (!profile) {
      profile = await fetchFromMesalytic(userId);
    }

    const fetchedAt = new Date().toISOString();

    if (profile) {
      const entry = {
        ...profile,
        status: "fetched",
        live: true,
        fetchedAt,
      };
      profileCache.set(userId, {
        value: entry,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });
      return entry;
    }

    const failedEntry = {
      id: userId,
      username: null,
      globalName: null,
      discriminator: null,
      avatar: null,
      banner: null,
      accentColor: null,
      provider: null,
      status: "failed",
      live: false,
      fetchedAt,
    };

    profileCache.set(userId, {
      value: failedEntry,
      expiresAt: Date.now() + FAILURE_TTL_MS,
    });
    return failedEntry;
  })().finally(() => {
    inFlightRequests.delete(userId);
  });

  inFlightRequests.set(userId, job);
  return job;
}

async function getTeamPayload(forceRefresh = false) {
  const now = Date.now();
  const allowForce = forceRefresh && now - lastManualTeamRefreshAt >= MANUAL_REFRESH_COOLDOWN_MS;
  if (allowForce) {
    lastManualTeamRefreshAt = now;
  }

  const profiles = await Promise.all(
    TEAM_MEMBERS.map(async (member) => {
      const result = await lookupDiscordProfile(member.id, allowForce);
      return {
        role: member.role,
        id: result.id || member.id,
        username: result.username,
        globalName: result.globalName,
        avatar: result.avatar,
        banner: result.banner,
        accentColor: result.accentColor,
        status: result.status,
        live: result.live,
        provider: result.provider,
      };
    })
  );

  const liveCount = profiles.filter((m) => m.live).length;
  return {
    fetchedAt: new Date().toISOString(),
    total: profiles.length,
    liveCount,
    failedCount: profiles.length - liveCount,
    cached: !allowForce,
    members: profiles,
  };
}

async function getBotProfilePayload(forceRefresh = false) {
  const now = Date.now();
  const allowForce = forceRefresh && now - lastManualBotRefreshAt >= MANUAL_REFRESH_COOLDOWN_MS;
  if (allowForce) {
    lastManualBotRefreshAt = now;
  }

  const result = await lookupDiscordProfile(BOT_CLIENT_ID, allowForce);
  const avatar = result.live && result.avatar ? result.avatar : BOT_FALLBACK_AVATAR;

  return {
    name: "Rin",
    username: result.username,
    globalName: result.globalName,
    discriminator: result.discriminator,
    avatar,
    fallbackAvatar: BOT_FALLBACK_AVATAR,
    banner: result.banner,
    status: result.status,
    live: result.live,
    provider: result.provider,
    fetchedAt: result.fetchedAt,
  };
}

async function warmAndRefreshProfiles() {
  try {
    await Promise.all([getBotProfilePayload(true), getTeamPayload(true)]);
  } catch {
    // Non-fatal background refresh error
  }
}

void warmAndRefreshProfiles();
const refreshTimer = setInterval(() => {
  void warmAndRefreshProfiles();
}, CACHE_TTL_MS);
refreshTimer.unref?.();

function sendJson(request, response, statusCode, data) {
  const payload = JSON.stringify(data);
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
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
      sendJson(request, response, 200, data);
    } catch {
      sendJson(request, response, 500, {
        fetchedAt: new Date().toISOString(),
        total: TEAM_MEMBERS.length,
        liveCount: 0,
        failedCount: TEAM_MEMBERS.length,
        members: TEAM_MEMBERS.map((member) => ({
          role: member.role,
          id: member.id,
          username: null,
          globalName: null,
          avatar: null,
          banner: null,
          accentColor: null,
          status: "failed",
          live: false,
          provider: null,
        })),
      });
    }
    return;
  }

  if (pathname === "/api/bot-profile") {
    try {
      const data = await getBotProfilePayload(forceRefresh);
      sendJson(request, response, 200, data);
    } catch {
      sendJson(request, response, 200, {
        name: "Rin",
        username: null,
        globalName: null,
        discriminator: null,
        avatar: BOT_FALLBACK_AVATAR,
        fallbackAvatar: BOT_FALLBACK_AVATAR,
        banner: null,
        status: "failed",
        live: false,
        provider: null,
        fetchedAt: new Date().toISOString(),
      });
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
