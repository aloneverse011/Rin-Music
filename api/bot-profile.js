import {
  buildBotFailurePayload,
  buildProfileCacheHeaders,
  getBotProfilePayload,
} from "../lib/discordProfiles.js";

function applyHeaders(response, headers) {
  for (const [key, value] of Object.entries(headers)) {
    response.setHeader(key, value);
  }
}

export default async function handler(request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    response.statusCode = 405;
    response.end("Method not allowed");
    return;
  }

  let forceRefresh = false;
  try {
    const parsedUrl = new URL(
      request.url || "/api/bot-profile",
      "http://localhost"
    );
    forceRefresh = parsedUrl.searchParams.get("refresh") === "1";
  } catch {
    forceRefresh = request.query?.refresh === "1";
  }

  try {
    const data = await getBotProfilePayload(forceRefresh);
    const hasSuccess = data.status === "fetched";
    const headers = buildProfileCacheHeaders({ forceRefresh, hasSuccess });

    response.statusCode = 200;
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    applyHeaders(response, headers);

    if (request.method === "HEAD") {
      response.end();
      return;
    }
    response.end(JSON.stringify(data));
  } catch (err) {
    console.error("[api/bot-profile] Unexpected error:", err);
    const headers = buildProfileCacheHeaders({
      forceRefresh: true,
      hasSuccess: false,
    });
    response.statusCode = 500;
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    applyHeaders(response, headers);

    if (request.method === "HEAD") {
      response.end();
      return;
    }
    response.end(
      JSON.stringify(
        buildBotFailurePayload(err?.message || "Unexpected server error")
      )
    );
  }
}
