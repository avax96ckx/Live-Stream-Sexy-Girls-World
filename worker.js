/**
 * LIVE STREAM SEXY GIRL'S WORLD — Cloudflare Worker API proxy
 * Required Worker secrets/vars:
 *   STRIPCASH_API_KEY  (secret)
 *   STRIPCASH_USER_ID  (text variable; your Stripcash userId from your default link)
 */
const API_URL = "https://go.septaent.com/app/models-ext/models";

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
      ...extra
    }
  });
}

function isAllowedForViewer(model, request) {
  if (!model || model.status !== "public") return false;
  const cf = request.cf || {};
  const country = String(cf.country || "").toLowerCase();
  const region = String(cf.regionCode || "").toLowerCase();
  const languageHeader = String(request.headers.get("Accept-Language") || "").toLowerCase();
  const geo = model.geobans || {};
  const blockedCountries = Array.isArray(geo.blockedCountries) ? geo.blockedCountries.map(x => String(x).toLowerCase()) : [];
  const blockedLanguages = Array.isArray(geo.blockedLanguages) ? geo.blockedLanguages.map(x => String(x).toLowerCase()) : [];
  const blockedRegions = geo.blockedRegions || {};
  if (country && blockedCountries.includes(country)) return false;
  if (country && region) {
    const regions = Array.isArray(blockedRegions[country]) ? blockedRegions[country].map(x => String(x).toLowerCase()) : [];
    if (regions.includes(region)) return false;
  }
  if (blockedLanguages.some(lang => new RegExp("(?:^|[,;\\s])" + lang.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&") + "(?:[-,;\\s]|$)", "i").test(languageHeader))) return false;
  return true;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/models") {
      if (env.ASSETS) return env.ASSETS.fetch(request);
      return new Response("Not found", { status: 404 });
    }
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400"
      }});
    }
    if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
    if (!env.STRIPCASH_API_KEY) return json({ error: "Missing STRIPCASH_API_KEY Worker secret" }, 500);
    if (!env.STRIPCASH_USER_ID) return json({ error: "Missing STRIPCASH_USER_ID Worker variable" }, 500);

    // Cache for 25 seconds: Stripcash refreshes model data every 30 seconds
    // and its API rate limit is one request per 5 seconds.
    const cache = caches.default;
    const cacheKey = new Request(new URL("/_cache/stripcash-models", url.origin).toString(), { method: "GET" });
    const cached = await cache.match(cacheKey);
    if (cached) {
      const payload = await cached.json();
      payload.models = (payload.models || []).filter(m => isAllowedForViewer(m, request));
      return json(payload);
    }

    const upstream = new URL(API_URL);
    upstream.searchParams.set("userId", env.STRIPCASH_USER_ID);
    upstream.searchParams.set("tag", "girls");
    upstream.searchParams.set("limit", "1000");
    upstream.searchParams.set("status", "public");
    upstream.searchParams.set("strict", "1");

    let response;
    try {
      response = await fetch(upstream.toString(), {
        headers: {
          "Authorization": "Bearer " + env.STRIPCASH_API_KEY,
          "Accept": "application/json"
        }
      });
    } catch {
      return json({ error: "Could not reach Stripcash API" }, 502);
    }
    if (!response.ok) {
      const detail = await response.text();
      return json({ error: "Stripcash API request failed", upstreamStatus: response.status, detail: detail.slice(0, 500) }, 502);
    }
    let payload;
    try { payload = await response.json(); }
    catch { return json({ error: "Stripcash returned invalid JSON" }, 502); }
    if (!payload || !Array.isArray(payload.models)) {
      return json({ error: "Unexpected Stripcash response: models array missing" }, 502);
    }

    const stored = new Response(JSON.stringify(payload), {
      headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=25" }
    });
    await cache.put(cacheKey, stored);
    payload.models = payload.models.filter(m => isAllowedForViewer(m, request));
    return json(payload);
  }
};
