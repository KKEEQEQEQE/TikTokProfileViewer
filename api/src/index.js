const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "Content-Type"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { ...JSON_HEADERS, "cache-control": "no-store" }
  });
}

function isTikTokUrl(value) {
  try {
    const url = new URL(value);
    return ["www.tiktok.com", "tiktok.com", "m.tiktok.com"].includes(url.hostname)
      && url.protocol === "https:";
  } catch {
    return false;
  }
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: JSON_HEADERS });
    }

    if (request.method !== "GET") {
      return json({ error: "method_not_allowed", message: "Use GET for API requests." }, 405);
    }

    if (url.pathname === "/health") {
      return json({ ok: true, service: "tokview-api", version: "0.1.0" });
    }

    if (url.pathname === "/v1/profile") {
      const username = (url.searchParams.get("username") || "").replace(/^@/, "");
      if (!/^[A-Za-z0-9._]{1,24}$/.test(username)) {
        return json({ error: "invalid_username", message: "Provide a valid TikTok username." }, 400);
      }
      return json({
        error: "authorization_required",
        message: "TikTok's official Display API requires the account owner to authorize TokView. It does not provide arbitrary username lookup.",
        username,
        available: false,
        next_step: "Configure TikTok Login Kit and Display API OAuth before enabling account-owner profile lookup."
      }, 501);
    }

    if (url.pathname === "/v1/oembed") {
      const target = url.searchParams.get("url");
      if (!target || !isTikTokUrl(target)) {
        return json({ error: "invalid_url", message: "Provide an HTTPS TikTok video URL." }, 400);
      }

      try {
        const endpoint = new URL("https://www.tiktok.com/oembed");
        endpoint.searchParams.set("url", target);
        const response = await fetch(endpoint, {
          headers: { "accept": "application/json" },
          signal: AbortSignal.timeout(10000)
        });
        if (!response.ok) {
          return json({
            error: "provider_error",
            message: "TikTok's oEmbed service did not return an embed.",
            provider_status: response.status
          }, 502);
        }
        const data = await response.json();
        return json({
          provider: "TikTok oEmbed",
          title: data.title || null,
          author_name: data.author_name || null,
          author_url: data.author_url || null,
          html: data.html || null,
          thumbnail_url: data.thumbnail_url || null,
          width: data.width || null,
          height: data.height || null
        });
      } catch {
        return json({ error: "upstream_unavailable", message: "Could not reach TikTok's oEmbed service." }, 502);
      }
    }

    return json({
      error: "not_found",
      routes: ["/health", "/v1/profile?username=...", "/v1/oembed?url=..."]
    }, 404);
  }
};
