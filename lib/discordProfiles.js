const BOT_CLIENT_ID = "1578030647761440878";
export const BOT_FALLBACK_AVATAR = "/rin-avatar.jpg";

export const TEAM_MEMBERS = [
  { role: "Owner", id: "1432748732339720306" },
  { role: "Owner", id: "1419921126234259517" },
  { role: "Developer", id: "1430876821645295738" },
  { role: "Developer", id: "1541178412926902326" },
  { role: "Developer", id: "1555011996909305868" },
  { role: "Support Team", id: "1465666051886026803" },
  { role: "Support Team", id: "1390378063425962156" },
];

export const CACHE_TTL_MS = 5 * 60 * 1000;
export const FAILURE_TTL_MS = 30 * 1000;
export const MANUAL_REFRESH_COOLDOWN_MS = 3 * 1000;
export const PROVIDER_TIMEOUT_MS = 5500;
export const FALLBACK_PROVIDER_TIMEOUT_MS = 3500;
export const LOOKUP_CONCURRENCY = 4;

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

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function buildDiscordProfileUrl(userId) {
  return `https://discord.com/users/${userId}`;
}

export function normalizeCdnMediaUrl(url, size) {
  if (!url || typeof url !== "string") return null;
  try {
    const parsed = new URL(url);
    if (
      parsed.hostname === "cdn.discordapp.com" &&
      !parsed.searchParams.has("size")
    ) {
      parsed.searchParams.set("size", String(size));
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

export function formatAccentHex(colorValue, { ignoreBlack = false } = {}) {
  if (
    typeof colorValue === "number" &&
    Number.isFinite(colorValue) &&
    colorValue > 0
  ) {
    return `#${colorValue.toString(16).padStart(6, "0")}`;
  }
  if (
    typeof colorValue === "string" &&
    /^#[0-9a-f]{6}$/i.test(colorValue.trim())
  ) {
    const hex = colorValue.trim().toLowerCase();
    if (ignoreBlack && hex === "#000000") return null;
    return hex;
  }
  return null;
}

export function buildDiscordCdnAvatar(userId, avatarHash, discriminator) {
  if (avatarHash) {
    const ext = avatarHash.startsWith("a_") ? "gif" : "png";
    return `https://cdn.discordapp.com/avatars/${userId}/${avatarHash}.${ext}?size=512`;
  }
  if (discriminator && discriminator !== "0") {
    const index = Number(discriminator) % 5;
    return `https://cdn.discordapp.com/embed/avatars/${
      Number.isFinite(index) ? index : 0
    }.png`;
  }
  try {
    const index = Number((BigInt(userId) >> 22n) % 6n);
    return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
  } catch {
    return null;
  }
}

export function buildDiscordCdnBanner(userId, bannerHash) {
  if (!bannerHash) return null;
  const ext = bannerHash.startsWith("a_") ? "gif" : "png";
  return `https://cdn.discordapp.com/banners/${userId}/${bannerHash}.${ext}?size=1024`;
}

async function fetchJsonResponse(url, options = {}, timeoutMs = PROVIDER_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "User-Agent": "RinWebsite/2.1 (+https://discord.gg/6txD3UU2xR)",
        ...(options.headers || {}),
      },
    });
    const retryAfter = res.headers.get("retry-after");
    let data = null;
    if (res.ok) {
      data = await res.json();
    }
    return { ok: res.ok, status: res.status, retryAfter, data };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchFromDiscordApi(userId, token) {
  if (!token || isProviderOnCooldown("discord-api")) {
    return { profile: null, error: null };
  }
  try {
    const res = await fetchJsonResponse(
      `https://discord.com/api/v10/users/${userId}`,
      { headers: { Authorization: `Bot ${token}` } }
    );
    if (res.status === 429) {
      const retryAfterSec = Number(res.retryAfter || 30);
      setProviderCooldown(
        "discord-api",
        Math.min(120_000, Math.max(5_000, retryAfterSec * 1000))
      );
      return { profile: null, error: "discord-api rate-limited (429)" };
    }
    if (!res.ok) {
      return { profile: null, error: `discord-api HTTP ${res.status}` };
    }
    const data = res.data;
    if (!data?.id || !data?.username) {
      return { profile: null, error: "discord-api incomplete payload" };
    }
    return {
      profile: {
        id: data.id,
        username: data.username,
        globalName: data.global_name || data.username,
        discriminator:
          data.discriminator && data.discriminator !== "0"
            ? data.discriminator
            : null,
        avatar: buildDiscordCdnAvatar(data.id, data.avatar, data.discriminator),
        banner: buildDiscordCdnBanner(data.id, data.banner),
        accentColor: formatAccentHex(data.accent_color, { ignoreBlack: true }),
        provider: "discord-api",
      },
      error: null,
    };
  } catch (err) {
    return {
      profile: null,
      error: `discord-api ${err?.name || "error"}: ${err?.message || "request failed"}`,
    };
  }
}

async function fetchFromJapi(userId) {
  if (isProviderOnCooldown("japi")) {
    return { profile: null, error: "japi on cooldown (recent 429)" };
  }

  let lastError = "japi request failed";
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const res = await fetchJsonResponse(
        `https://japi.rest/discord/v1/user/${userId}`
      );
      if (res.status === 429) {
        const retryAfterSec = Number(res.retryAfter || 30);
        setProviderCooldown(
          "japi",
          Math.min(120_000, Math.max(5_000, retryAfterSec * 1000))
        );
        return { profile: null, error: "japi rate-limited (429)" };
      }
      if (res.status >= 500 && attempt === 0) {
        lastError = `japi HTTP ${res.status}`;
        await sleep(250);
        continue;
      }
      if (!res.ok) {
        return { profile: null, error: `japi HTTP ${res.status}` };
      }

      const payload = res.data;
      const data = payload?.data || payload;
      if (!data?.id || !data?.username) {
        return { profile: null, error: "japi incomplete user payload" };
      }

      const avatar = data.avatar
        ? buildDiscordCdnAvatar(data.id, data.avatar, data.discriminator)
        : normalizeCdnMediaUrl(data.avatarURL, 512) ||
          buildDiscordCdnAvatar(data.id, null, data.discriminator);
      const banner = data.banner
        ? buildDiscordCdnBanner(data.id, data.banner)
        : normalizeCdnMediaUrl(data.bannerURL, 1024);

      return {
        profile: {
          id: data.id,
          username: data.username,
          globalName: data.global_name || data.username,
          discriminator:
            data.discriminator && data.discriminator !== "0"
              ? data.discriminator
              : null,
          avatar,
          banner,
          accentColor:
            formatAccentHex(data.accent_color, { ignoreBlack: true }) ||
            formatAccentHex(data.banner_color, { ignoreBlack: true }),
          provider: "japi",
        },
        error: null,
      };
    } catch (err) {
      lastError = `japi ${err?.name || "error"}: ${err?.message || "fetch failed"}`;
      if (attempt === 0) {
        await sleep(250);
      }
    }
  }

  return { profile: null, error: lastError };
}

async function fetchFromMesalytic(userId) {
  if (isProviderOnCooldown("mesalytic")) {
    return { profile: null, error: "mesalytic on cooldown" };
  }
  try {
    const res = await fetchJsonResponse(
      `https://discordlookup.mesalytic.moe/v1/user/${userId}`,
      {},
      FALLBACK_PROVIDER_TIMEOUT_MS
    );
    if (res.status === 429) {
      const retryAfterSec = Number(res.retryAfter || 45);
      setProviderCooldown(
        "mesalytic",
        Math.min(120_000, Math.max(5_000, retryAfterSec * 1000))
      );
      return { profile: null, error: "mesalytic rate-limited (429)" };
    }
    if (!res.ok) {
      return { profile: null, error: `mesalytic HTTP ${res.status}` };
    }
    const data = res.data;
    if (!data?.id || !data?.username) {
      return { profile: null, error: "mesalytic incomplete payload" };
    }
    return {
      profile: {
        id: data.id,
        username: data.username,
        globalName: data.global_name || data.username,
        discriminator:
          data.discriminator && data.discriminator !== "0"
            ? data.discriminator
            : null,
        avatar: normalizeCdnMediaUrl(data.avatar?.link, 512),
        banner: normalizeCdnMediaUrl(data.banner?.link, 1024),
        accentColor:
          formatAccentHex(data.accent_color, { ignoreBlack: true }) ||
          formatAccentHex(data.banner?.color, { ignoreBlack: true }),
        provider: "mesalytic",
      },
      error: null,
    };
  } catch (err) {
    setProviderCooldown("mesalytic", 45_000);
    return {
      profile: null,
      error: `mesalytic ${err?.name || "error"}: ${err?.message || "fetch failed"}`,
    };
  }
}

async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const currentIndex = nextIndex;
      nextIndex += 1;
      results[currentIndex] = await worker(items[currentIndex], currentIndex);
    }
  }

  const poolSize = Math.min(limit, Math.max(1, items.length));
  await Promise.allSettled(Array.from({ length: poolSize }, () => runWorker()));
  return results;
}

export async function lookupDiscordProfile(userId, forceRefresh = false) {
  const cachedRecord = profileCache.get(userId);
  if (!forceRefresh && cachedRecord && Date.now() < cachedRecord.expiresAt) {
    return { ...cachedRecord.value, fromCache: true };
  }

  if (inFlightRequests.has(userId)) {
    return inFlightRequests.get(userId);
  }

  const previousSuccess =
    cachedRecord?.value?.status === "fetched" ? cachedRecord.value : null;

  const job = (async () => {
    const token = getDiscordToken();
    const errors = [];
    let profile = null;

    if (token) {
      const discordResult = await fetchFromDiscordApi(userId, token);
      profile = discordResult.profile;
      if (discordResult.error) errors.push(discordResult.error);
    }

    if (!profile) {
      const japiResult = await fetchFromJapi(userId);
      profile = japiResult.profile;
      if (japiResult.error) errors.push(japiResult.error);
    }

    if (!profile) {
      const mesalyticResult = await fetchFromMesalytic(userId);
      profile = mesalyticResult.profile;
      if (mesalyticResult.error) errors.push(mesalyticResult.error);
    }

    const fetchedAt = new Date().toISOString();

    if (profile) {
      const entry = {
        ...profile,
        status: "fetched",
        synced: true,
        live: true,
        fetchedAt,
      };
      profileCache.set(userId, {
        value: entry,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });
      return { ...entry, fromCache: false };
    }

    const reason = errors.join("; ") || "All Discord profile providers failed";
    console.warn(`[rin-profiles] Lookup failed for ${userId}: ${reason}`);

    if (previousSuccess) {
      profileCache.set(userId, {
        value: previousSuccess,
        expiresAt: Date.now() + FAILURE_TTL_MS,
      });
      return { ...previousSuccess, fromCache: true };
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
      synced: false,
      live: false,
      error: reason,
      fetchedAt,
    };

    profileCache.set(userId, {
      value: failedEntry,
      expiresAt: Date.now() + FAILURE_TTL_MS,
    });
    return { ...failedEntry, fromCache: false };
  })().finally(() => {
    inFlightRequests.delete(userId);
  });

  inFlightRequests.set(userId, job);
  return job;
}

export async function getTeamPayload(
  forceRefresh = false,
  { bypassCooldown = false } = {}
) {
  const now = Date.now();
  const hasFailedCache = TEAM_MEMBERS.some(
    (member) => profileCache.get(member.id)?.value?.status !== "fetched"
  );
  const allowForce =
    forceRefresh &&
    (bypassCooldown ||
      hasFailedCache ||
      now - lastManualTeamRefreshAt >= MANUAL_REFRESH_COOLDOWN_MS);

  if (allowForce && !bypassCooldown) {
    lastManualTeamRefreshAt = now;
  }

  const settledMembers = await mapWithConcurrency(
    TEAM_MEMBERS,
    LOOKUP_CONCURRENCY,
    async (member) => {
      try {
        const result = await lookupDiscordProfile(member.id, allowForce);
        const memberId = result.id || member.id;
        return {
          id: memberId,
          role: member.role,
          username: result.username,
          globalName: result.globalName,
          avatar: result.avatar,
          banner: result.banner,
          accentColor: result.accentColor,
          profileUrl: buildDiscordProfileUrl(memberId),
          status: result.status,
          synced: result.status === "fetched",
          live: result.status === "fetched",
          provider: result.provider,
          fetchedAt: result.fetchedAt,
          ...(result.status === "failed" && result.error
            ? { error: result.error }
            : {}),
          _fromCache: Boolean(result.fromCache),
        };
      } catch (err) {
        const reason = err?.message || "Unexpected lookup exception";
        console.error(`[rin-profiles] Member ${member.id} crashed:`, err);
        return {
          id: member.id,
          role: member.role,
          username: null,
          globalName: null,
          avatar: null,
          banner: null,
          accentColor: null,
          profileUrl: buildDiscordProfileUrl(member.id),
          status: "failed",
          synced: false,
          live: false,
          provider: null,
          fetchedAt: new Date().toISOString(),
          error: reason,
          _fromCache: false,
        };
      }
    }
  );

  const members = settledMembers.map(({ _fromCache, ...publicMember }) => publicMember);
  const syncedCount = members.filter((m) => m.status === "fetched").length;
  const cached = !allowForce && settledMembers.every((m) => m._fromCache);

  return {
    fetchedAt: new Date().toISOString(),
    total: members.length,
    syncedCount,
    liveCount: syncedCount,
    failedCount: members.length - syncedCount,
    cached,
    members,
  };
}

export async function getBotProfilePayload(
  forceRefresh = false,
  { bypassCooldown = false } = {}
) {
  const now = Date.now();
  const botFailedCache = profileCache.get(BOT_CLIENT_ID)?.value?.status !== "fetched";
  const allowForce =
    forceRefresh &&
    (bypassCooldown ||
      botFailedCache ||
      now - lastManualBotRefreshAt >= MANUAL_REFRESH_COOLDOWN_MS);

  if (allowForce && !bypassCooldown) {
    lastManualBotRefreshAt = now;
  }

  const result = await lookupDiscordProfile(BOT_CLIENT_ID, allowForce);
  const isFetched = result.status === "fetched";
  const avatar = isFetched && result.avatar ? result.avatar : BOT_FALLBACK_AVATAR;

  return {
    name: "Rin",
    username: result.username,
    globalName: result.globalName,
    discriminator: result.discriminator,
    avatar,
    fallbackAvatar: BOT_FALLBACK_AVATAR,
    banner: result.banner,
    accentColor: result.accentColor ?? null,
    status: result.status,
    synced: isFetched,
    live: isFetched,
    provider: result.provider,
    fetchedAt: result.fetchedAt,
    cached: Boolean(result.fromCache && !allowForce),
    ...(result.status === "failed" && result.error ? { error: result.error } : {}),
  };
}

export function buildProfileCacheHeaders({ forceRefresh, hasSuccess }) {
  const policy =
    forceRefresh || !hasSuccess
      ? "no-store"
      : "public, max-age=0, s-maxage=300, stale-while-revalidate=60";

  return {
    "Cache-Control": policy,
    "CDN-Cache-Control": policy,
    "Vercel-CDN-Cache-Control": policy,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  };
}

export function buildTeamFailurePayload(errorMessage = "Failed to fetch team profiles") {
  const fetchedAt = new Date().toISOString();
  return {
    fetchedAt,
    total: TEAM_MEMBERS.length,
    syncedCount: 0,
    liveCount: 0,
    failedCount: TEAM_MEMBERS.length,
    cached: false,
    members: TEAM_MEMBERS.map((member) => ({
      id: member.id,
      role: member.role,
      username: null,
      globalName: null,
      avatar: null,
      banner: null,
      accentColor: null,
      profileUrl: buildDiscordProfileUrl(member.id),
      status: "failed",
      synced: false,
      live: false,
      provider: null,
      fetchedAt,
      error: errorMessage,
    })),
  };
}

export function buildBotFailurePayload(errorMessage = "Failed to fetch bot profile") {
  return {
    name: "Rin",
    username: null,
    globalName: null,
    discriminator: null,
    avatar: BOT_FALLBACK_AVATAR,
    fallbackAvatar: BOT_FALLBACK_AVATAR,
    banner: null,
    accentColor: null,
    status: "failed",
    synced: false,
    live: false,
    provider: null,
    fetchedAt: new Date().toISOString(),
    cached: false,
    error: errorMessage,
  };
}
