// OPhoneLive — Cloudflare Worker
// Melayani situs OPhoneLive (GitHub Pages) di https://wartamimi.web.id/ophonelive/
// Rute yang dipasang di Cloudflare: wartamimi.web.id/*

const ORIGIN = "https://edulazycreator-beep.github.io";
const PREFIX = "/ophonelive";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Metode tidak didukung", {
        status: 405,
        headers: { allow: "GET, HEAD", "content-type": "text/plain; charset=utf-8" },
      });
    }

    // /ophonelive (tanpa garis miring) -> /ophonelive/
    if (pathname === PREFIX) {
      return Response.redirect(`${url.origin}${PREFIX}/${url.search}`, 301);
    }

    // Semua path lain (termasuk halaman depan) diarahkan ke situs OPhoneLive
    if (!pathname.startsWith(PREFIX + "/")) {
      return Response.redirect(`${url.origin}${PREFIX}/`, 302);
    }

    const target = new URL(pathname + url.search, ORIGIN);
    const upstream = await fetch(target.toString(), {
      method: request.method,
      headers: {
        accept: request.headers.get("accept") || "*/*",
        "accept-language": request.headers.get("accept-language") || "id,en;q=0.8",
        "user-agent": request.headers.get("user-agent") || "ophonelive-worker",
      },
      cf: { cacheEverything: true, cacheTtl: 600 },
    });

    const headers = new Headers(upstream.headers);
    // GitHub Pages kadang mengirim Location absolut ke github.io -> arahkan ke domain sendiri
    const location = headers.get("location");
    if (location && location.startsWith(ORIGIN)) {
      headers.set("location", url.origin + location.slice(ORIGIN.length));
    }
    headers.set("x-proxy", "ophonelive-worker");

    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers,
    });
  },
};
